import { NextResponse } from 'next/server';
import { readDatabase, updateDatabase } from '@/lib/server-db';
export const runtime = 'nodejs';
export async function GET() { const db = await readDatabase(); return NextResponse.json({ success: true, data: db.contacts }); }
export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name?.trim() || !/^\S+@\S+\.\S+$/.test(body.email || '') || !body.subject?.trim() || !body.message?.trim())
      return NextResponse.json({ success: false, error: 'Please complete all required fields.' }, { status: 400 });
    const item = await updateDatabase(db => { const value = { ...body, id: `msg-${Date.now()}`, isRead: false, createdAt: new Date().toISOString() }; db.contacts.unshift(value); return value; });
    return NextResponse.json({ success: true, data: item }, { status: 201 });
  } catch { return NextResponse.json({ success: false, error: 'Could not save contact message.' }, { status: 400 }); }
}
export async function PATCH(request: Request) {
  try {
    const { id, isRead } = await request.json();
    const item = await updateDatabase(db => { const found = db.contacts.find(x => x.id === id); if (found) found.isRead = typeof isRead === 'boolean' ? isRead : !found.isRead; return found; });
    if (!item) return NextResponse.json({ success: false, error: 'Message not found.' }, { status: 404 });
    return NextResponse.json({ success: true, data: item });
  } catch { return NextResponse.json({ success: false, error: 'Could not update message.' }, { status: 400 }); }
}
