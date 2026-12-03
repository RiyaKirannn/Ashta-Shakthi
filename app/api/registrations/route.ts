import { NextResponse } from 'next/server';
import { readDatabase, updateDatabase } from '@/lib/server-db';
export const runtime='nodejs';
export async function GET(){const db=await readDatabase();return NextResponse.json({success:true,data:db.registrations});}
export async function POST(request:Request){try{const body=await request.json();if(!body.eventId||!body.fullName?.trim()||!body.email)return NextResponse.json({success:false,error:'Please complete the required registration details.'},{status:400});const item=await updateDatabase(db=>{const value={...body,id:`reg-${Date.now()}`,createdAt:new Date().toISOString()};db.registrations.unshift(value);return value;});return NextResponse.json({success:true,data:item},{status:201});}catch{return NextResponse.json({success:false,error:'Could not save registration.'},{status:400});}}
