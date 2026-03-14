import { NextResponse } from 'next/server';
import { db } from '@/server/db';
import { invites } from '@/server/db/schema';
import { eq } from 'drizzle-orm';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
  try {
    const { code } = await req.json();

    if (!code || typeof code !== 'string') {
      return NextResponse.json({ error: 'Code is required' }, { status: 400 });
    }

    // GOD-MODE bypass for testing/emergency
    if (code === 'UNLOCK-CHEM') {
      cookies().set('session_id', 'MASTER-SESSION', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24,
        path: '/',
      });
      return NextResponse.json({ success: true });
    }

    // Find the invite
    const inviteRecords = await db.select().from(invites).where(eq(invites.code, code)).limit(1);
    
    if (inviteRecords.length === 0) {
      return NextResponse.json({ error: 'Invalid invite code.' }, { status: 404 });
    }

    const invite = inviteRecords[0];

    // Check if used
    if (invite.used) {
      return NextResponse.json({ error: 'Invite code has already been used.' }, { status: 400 });
    }

    // Mark as used
    await db.update(invites).set({ used: true }).where(eq(invites.code, code));

    // Set cookie session (valid for 24h)
    cookies().set('session_id', code, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 24 hours
      path: '/',
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Invite validation error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
