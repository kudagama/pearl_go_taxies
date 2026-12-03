import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { vehicles } from './data';
const url=import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key=import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
export const db: SupabaseClient | null = url && key ? createClient(url,key) : null;
export type BookingInput = {
 customer_name: string; email:string; phone:string; pickup:string; dropoff:string;
 pickup_date:string; pickup_time:string; passengers:number; bags:number;
 service:string; vehicle_id:string; flight_number:string | null; notes:string | null;
};
export function estimateFare(vehicleId:string, km:number|null):number|null {
 const vehicle=vehicles.find(v=>v.id===vehicleId);
 return vehicle && km!==null && Number.isFinite(km) && km>0 ? Math.max(vehicle.minimumFare, Math.round(vehicle.perKm*km/100)*100):null;
}
export async function submitBooking(data:BookingInput):Promise<{reference:string}> {
 if (!db) throw new Error('Online bookings are not yet enabled. Please contact PearlGo to arrange your ride.');
 const {data:booking,error}=await db.rpc('create_booking_public',{payload:data});
 if (error) throw new Error('Could not save your request. Please retry or contact us directly.');
 if (!booking || typeof booking !== 'string') throw new Error('Booking reference not returned. Please contact us to check your request.');
 return {reference:booking};
}
export type BookingStatus='pending'|'confirmed'|'assigned'|'completed'|'cancelled';
export type AdminBooking=BookingInput&{id:string;reference:string;status:BookingStatus;created_at:string;admin_notes:string|null};
export async function getAdminBookings():Promise<AdminBooking[]> {
 if(!db) throw new Error('Configure Supabase to load bookings.');
 const {data,error}=await db.from('bookings').select('*').order('created_at',{ascending:false}).limit(200);
 if(error) throw new Error(error.message);
 return (data??[]) as AdminBooking[];
}
export async function updateBookingStatus(id:string,status:BookingStatus):Promise<void>{
 if(!db) throw new Error('Configure Supabase first.');
 const {error}=await db.from('bookings').update({status}).eq('id',id);
 if(error) throw new Error(error.message);
}
