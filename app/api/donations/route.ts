import { NextResponse } from 'next/server';
import { readDatabase, updateDatabase } from '@/lib/server-db';
export const runtime = 'nodejs';
export async function GET() { const db = await readDatabase(); return NextResponse.json({ success: true, data: db.donations }); }
export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.donorName?.trim() || !/^\S+@\S+\.\S+$/.test(body.email || '') || !Number.isFinite(Number(body.amount)) || Number(body.amount) < 100)
      return NextResponse.json({ success: false, error: 'Please provide valid donation details.' }, { status: 400 });
    const item = await updateDatabase(db => {
      const now = new Date(); const serial = Math.floor(1000 + Math.random() * 9000);
      const value = { ...body, amount: Number(body.amount), id: `don-${Date.now()}`, transactionId: `TXN_DEMO_${Math.floor(100000 + Math.random() * 900000)}`, receiptNumber: `ASTHA/${now.getFullYear()}-${String(now.getFullYear()+1).slice(-2)}/${serial}`, paymentStatus: 'COMPLETED_DEMO', createdAt: now.toISOString() };
      db.donations.unshift(value); return value;
    });
    return NextResponse.json({ success: true, data: item }, { status: 201 });
  } catch { return NextResponse.json({ success: false, error: 'Could not record donation.' }, { status: 400 }); }
}
