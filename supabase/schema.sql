-- PearlGo Taxis database. Run once in the Supabase SQL Editor.
-- Public users can submit booking requests through a restricted RPC only.
-- Only explicitly authorized admins can read/update bookings.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference text unique not null default ('PG-' || upper(substr(encode(gen_random_bytes(7),'hex'),1,10))),
  customer_name text not null check (char_length(customer_name) between 2 and 120),
  email text not null check (char_length(email) between 5 and 180),
  phone text not null check (char_length(phone) between 7 and 30),
  pickup text not null check (char_length(pickup) between 2 and 180),
  dropoff text not null check (char_length(dropoff) between 2 and 180),
  pickup_date date not null,
  pickup_time time not null,
  passengers int not null check (passengers between 1 and 12),
  bags int not null check (bags between 1 and 20),
  service text not null check (service in ('Airport Transfer','City / Intercity','Full-Day Hire','Private Tour','Other / Custom')),
  vehicle_id text not null check (vehicle_id in ('economy','premium','van')),
  flight_number text check (flight_number is null or char_length(flight_number) <= 30),
  notes text check (notes is null or char_length(notes) <= 1000),
  status text not null default 'pending' check (status in ('pending','confirmed','assigned','completed','cancelled')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists bookings_created_at_idx on public.bookings (created_at desc);
create index if not exists bookings_pickup_idx on public.bookings (pickup_date,pickup_time);
create index if not exists bookings_status_idx on public.bookings (status);

alter table public.bookings enable row level security;
alter table public.admin_users enable row level security;

create or replace function public.is_pearlgo_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admin_users where user_id = (select auth.uid()));
$$;
revoke all on function public.is_pearlgo_admin() from public;
grant execute on function public.is_pearlgo_admin() to authenticated;

create policy "Admins can read bookings" on public.bookings for select to authenticated using ((select public.is_pearlgo_admin()));
create policy "Admins can update bookings" on public.bookings for update to authenticated using ((select public.is_pearlgo_admin())) with check ((select public.is_pearlgo_admin()));

-- No direct anonymous SELECT/INSERT/UPDATE/DELETE grants on private customer records.
revoke all on table public.bookings from anon;
grant select, update on table public.bookings to authenticated;
revoke all on table public.admin_users from anon, authenticated;

-- SECURITY DEFINER validates its input and returns only a generated reference.
-- A production deployment should additionally enable edge/WAF rate limiting and CAPTCHA.
create or replace function public.create_booking_public(payload jsonb)
returns text language plpgsql security definer set search_path = '' as $$
declare
  new_ref text;
  ride_date date;
  ride_time time;
  pax integer;
  luggage integer;
  selected_vehicle text;
  selected_service text;
begin
  if payload is null or jsonb_typeof(payload) <> 'object' then
    raise exception 'Invalid booking request';
  end if;
  if (select count(*) from jsonb_object_keys(payload)) > 25 then
    raise exception 'Invalid booking request';
  end if;
  if length(trim(payload->>'customer_name')) not between 2 and 120
    or length(trim(payload->>'email')) not between 5 and 180
    or position('@' in coalesce(payload->>'email','')) < 2
    or length(trim(payload->>'phone')) not between 7 and 30
    or length(trim(payload->>'pickup')) not between 2 and 180
    or length(trim(payload->>'dropoff')) not between 2 and 180 then
    raise exception 'Invalid customer or route details';
  end if;
  ride_date := (payload->>'pickup_date')::date;
  ride_time := (payload->>'pickup_time')::time;
  pax := (payload->>'passengers')::integer;
  luggage := (payload->>'bags')::integer;
  selected_vehicle := payload->>'vehicle_id';
  selected_service := payload->>'service';
  if ride_date < (now() at time zone 'Asia/Colombo')::date
    or (ride_date = (now() at time zone 'Asia/Colombo')::date and ride_time <= (now() at time zone 'Asia/Colombo')::time)
    or ride_date > ((now() at time zone 'Asia/Colombo')::date + 365)
    or pax not between 1 and 12 or luggage not between 1 and 20 then
    raise exception 'Invalid travel date, time, passenger or luggage count';
  end if;
  if (selected_vehicle='economy' and (pax>3 or luggage>2))
     or (selected_vehicle='premium' and (pax>4 or luggage>4))
     or (selected_vehicle='van' and (pax>8 or luggage>7))
     or selected_vehicle not in ('economy','premium','van')
     or selected_service not in ('Airport Transfer','City / Intercity','Full-Day Hire','Private Tour','Other / Custom') then
    raise exception 'Invalid vehicle or service selection';
  end if;
  if char_length(coalesce(payload->>'flight_number','')) > 30 or char_length(coalesce(payload->>'notes','')) > 1000 then
    raise exception 'Invalid notes or flight information';
  end if;
  insert into public.bookings (customer_name,email,phone,pickup,dropoff,pickup_date,pickup_time,passengers,bags,service,vehicle_id,flight_number,notes)
  values(trim(payload->>'customer_name'),trim(payload->>'email'),trim(payload->>'phone'),trim(payload->>'pickup'),trim(payload->>'dropoff'),ride_date,ride_time,pax,luggage,selected_service,selected_vehicle,nullif(trim(payload->>'flight_number'),''),nullif(trim(payload->>'notes'),''))
  returning reference into new_ref;
  return new_ref;
end;
$$;
revoke all on function public.create_booking_public(jsonb) from public;
grant execute on function public.create_booking_public(jsonb) to anon, authenticated;

-- To grant admin access, create the account in Supabase Authentication > Users
-- and then run (replacing the email):
-- insert into public.admin_users(user_id)
-- select id from auth.users where email = 'your-admin@example.com';
-- Keep Supabase service_role keys private and NEVER place them in VITE_* env variables.
