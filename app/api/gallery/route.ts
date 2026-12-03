import { NextResponse } from 'next/server';
import { readDatabase, updateDatabase } from '@/lib/server-db';
export const runtime = 'nodejs';
export async function GET() { const db=await readDatabase(); return NextResponse.json({success:true,data:db.gallery}); }
export async function POST(request: Request) { try { const body=await request.json(); if(!body.title?.trim()||!body.imageUrl) return NextResponse.json({success:false,error:'A title and image are required.'},{status:400}); const item=await updateDatabase(db=>{const value={...body,id:`photo-${Date.now()}`};db.gallery.unshift(value);return value;}); return NextResponse.json({success:true,data:item},{status:201}); } catch { return NextResponse.json({success:false,error:'Could not save gallery photo.'},{status:400}); } }
export async function DELETE(request: Request) { const id=new URL(request.url).searchParams.get('id'); if(!id) return NextResponse.json({success:false,error:'Missing id.'},{status:400}); const removed=await updateDatabase(db=>{const n=db.gallery.length;db.gallery=db.gallery.filter(x=>x.id!==id);return n!==db.gallery.length;}); return NextResponse.json({success:removed}); }
