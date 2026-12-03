import { NextResponse } from 'next/server';
import { readDatabase, updateDatabase } from '@/lib/server-db';
export const runtime = 'nodejs';
export async function GET() { const db = await readDatabase(); return NextResponse.json({ success: true, data: db.events }); }
export async function POST(request: Request) {
 try { const body = await request.json(); if (!body.title?.trim() || !body.date || !body.description?.trim()) return NextResponse.json({success:false,error:'Title, date and description are required.'},{status:400});
 const item = await updateDatabase(db => { const value={...body,id:`event-${Date.now()}`,status:new Date(body.date).getTime()<new Date().setHours(0,0,0,0)?'COMPLETED':'UPCOMING'}; db.events.unshift(value); return value; });
 return NextResponse.json({success:true,data:item},{status:201}); } catch { return NextResponse.json({success:false,error:'Could not save event.'},{status:400}); }
}
export async function DELETE(request: Request) { const id=new URL(request.url).searchParams.get('id'); if(!id) return NextResponse.json({success:false,error:'Missing id.'},{status:400}); const removed=await updateDatabase(db=>{const n=db.events.length;db.events=db.events.filter(x=>x.id!==id);return n!==db.events.length;}); return NextResponse.json({success:removed}); }
