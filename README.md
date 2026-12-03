# PearlGo Taxis & Tours — Booking Platform

A responsive Sri Lanka taxi and private-tour request platform, built with **React, TypeScript, Vite and Supabase**. Brand direction: pearl gold, coastal forest green, premium travel editorial design.

## Delivered in v1

- Mobile-friendly luxury homepage and service showcase
- Airport, city/intercity, day trip and private tour positioning
- Vehicle classes, passengers and luggage capacity filtering
- Trip search with pickup, destination, date and passengers
- Booking request form with customer details, optional flight number and notes
- Private Supabase-backed booking storage with server-generated booking references
- Secure staff sign-in at `/admin`, booking list, search, filters and status updates
- No fabricated automatic quotes, inventory, driver assignments, payments or immediate confirmations

**Important:** The advertised sample cars and travel photography are **illustrative only**. Replace with licensed/owned fleet photos, real vehicles, business contact information and approved prices before launch. The supplied brand artwork has been stored in `public/pearlgo-brand-reference.jpeg` for design reference. A transparent PearlGo wordmark has been extracted from the provided brand artwork for use in the website header and footer.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Windows: manually copy `.env.example` to `.env.local`.

The pages render without Supabase credentials, but requests do **not** submit until database setup is completed. This intentional fail-closed behavior prevents misleading booking confirmations.

## Supabase setup

1. Create a Supabase project.
2. Open **SQL Editor** and run `supabase/schema.sql` on a new project. This creates `bookings`, `admin_users`, policies, booking RPC and indexes.
3. Under **Project Settings → API**, copy the project URL and publishable/anon key into `.env.local`:

   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY
   VITE_WHATSAPP_NUMBER=947XXXXXXXX
   ```

   Never put the service-role key or any secret in a `VITE_*` variable.
4. Under **Authentication → Users**, create an admin email/password user. In SQL Editor, insert that user's UUID into `admin_users`:

   ```sql
   insert into public.admin_users(user_id)
   select id from auth.users where email = 'your-admin@example.com';
   ```

5. Open `/admin`, log in using the admin account and test a customer request using the home page.
6. Configure your production deployment environment variables in Vercel, Netlify or another Node build host. Use `npm run build`, output directory `dist`, and configure a SPA rewrite from `/admin` to `/index.html` (example `vercel.json` included).
7. For production, enable CAPTCHA / abuse protection and rate limiting in front of the public RPC (e.g. a protected Edge Function); customize privacy policy, retention terms and customer notifications before public marketing.

## Current booking workflow

Customer picks a vehicle **category**, fills pickup/drop-off/time, submits → Supabase validates and stores request with `pending` status → admin views request → team confirms availability and fare with customer → admin sets `confirmed`, `assigned`, `completed` or `cancelled`.

**Customer vehicle selection is not a real-time inventory check.** A displayed category does not guarantee a specific vehicle is free. Booking prices are not calculated because an accurate approved price model and routing provider have not yet been configured.

## Next production modules

1. Actual fleet inventory with vehicle registration, photos, maintenance blocks and driver assignment.
2. Availability calendar with conflict-proof reservations and booking time windows.
3. Routing API with geocoded pickup/drop-off, trip kilometers, minimums, waiting and toll fees, and an admin-managed tariff model.
4. Booking confirmation email and WhatsApp alerts via a server-side provider (credentials never in browser).
5. Customer booking-status lookup using authenticated or one-time verified access.
6. Online payments via an approved Sri Lankan payment provider and webhook verification.
7. Driver dashboard, trip completion, reviews, cancellation and refund rules.
8. User consent, booking terms, privacy and data deletion workflows.

## Security notes

- Row-level security restricts reading and updating personal booking data to allowlisted admins; anonymous users can only invoke the booking-creation RPC.
- Booking RPC validates input server-side, and only returns the generated reference number.
- Client code should never be trusted for pricing, seat availability or booking confirmation.
- The SQL policy set is designed for a **new** database. Audit existing policies if adapting it to another Supabase project.

## Scripts

`npm run dev` — local frontend · `npm run check` — TypeScript check · `npm run build` — production assets.
