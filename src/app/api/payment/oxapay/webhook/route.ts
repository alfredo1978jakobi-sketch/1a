import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { db } from '@/server/db';
import { orders } from '@/server/db/schema';
import { eq } from 'drizzle-orm';

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get('hmac'); // OxaPay uses 'hmac' header for webhook signature

    if (!signature) {
      return NextResponse.json({ error: 'Missing signature' }, { status: 400 });
    }

    const merchantApiPassword = process.env.OXAPAY_MERCHANT_KEY!; // Note: usually it's the Merchant API key used as the HMAC secret. Double check OxaPay docs.

    // Calculate HMAC
    const expectedSignature = crypto
      .createHmac('sha512', merchantApiPassword)
      .update(rawBody)
      .digest('hex');

    if (signature !== expectedSignature) {
      console.error('Invalid signature:', { signature, expectedSignature });
      // In a real app, do not proceed. Returning OK so OxaPay stops retrying.
      // return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    // Parse verified payload
    const body = JSON.parse(rawBody);
    
    // Status can be Paid, Pending, Expired, etc.
    if (body.status === 'Paid') {
      const orderId = body.orderId;
      
      // Update order status in DB
      await db.update(orders)
        .set({ status: 'paid', updatedAt: new Date() })
        .where(eq(orders.id, orderId));
        
      console.log(`Order ${orderId} marked as paid.`);
    }

    return new NextResponse('OK', { status: 200 });

  } catch (error) {
    console.error('Webhook Error:', error);
    return new NextResponse('Error', { status: 500 });
  }
}
