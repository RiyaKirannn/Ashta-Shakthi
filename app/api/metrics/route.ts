import { NextResponse } from 'next/server';
import { readDatabase, updateDatabase } from '@/lib/server-db';
export const runtime = 'nodejs';
export async function GET() { const db = await readDatabase(); return NextResponse.json({ success: true, data: db.metrics }); }
export async function PUT(request: Request) {
  try {
    const { id, value } = await request.json();
    const item = await updateDatabase(db => { const found = db.metrics.find(x => x.id === id); if (found) found.value = String(value); return found; });
    if (!item) return NextResponse.json({ success: false, error: 'Metric not found.' }, { status: 404 });
    return NextResponse.json({ success: true, data: item });
  } catch { return NextResponse.json({ success: false, error: 'Could not update metric.' }, { status: 400 }); }
}
