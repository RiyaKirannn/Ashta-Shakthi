import { NextResponse } from 'next/server';
import { readDatabase, updateDatabase } from '@/lib/server-db';

export const runtime = 'nodejs';
export async function GET() {
  const db = await readDatabase();
  return NextResponse.json({ success: true, data: db.volunteers });
}
export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.fullName?.trim() || !/^\S+@\S+\.\S+$/.test(body.email || '') || !body.phone || !body.consent) {
      return NextResponse.json({ success: false, error: 'Please provide valid volunteer details and consent.' }, { status: 400 });
    }
    const item = await updateDatabase(db => {
      const value = { ...body, id: `vol-${Date.now()}`, status: 'New', createdAt: new Date().toISOString() };
      db.volunteers.unshift(value); return value;
    });
    return NextResponse.json({ success: true, data: item }, { status: 201 });
  } catch { return NextResponse.json({ success: false, error: 'Could not save volunteer application.' }, { status: 400 }); }
}
export async function PATCH(request: Request) {
  try {
    const { id, status, notes } = await request.json();
    const item = await updateDatabase(db => {
      const found = db.volunteers.find(v => v.id === id);
      if (found) { if (status) found.status = status; if (notes !== undefined) found.notes = notes; }
      return found;
    });
    if (!item) return NextResponse.json({ success: false, error: 'Volunteer not found.' }, { status: 404 });
    return NextResponse.json({ success: true, data: item });
  } catch { return NextResponse.json({ success: false, error: 'Could not update volunteer.' }, { status: 400 }); }
}
