import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import axios from 'axios';
import { db } from '@/server/db';
import { orders, orderItems } from '@/server/db/schema';

// Required for POST requests
export async function POST(req: Request) {
  try {
    const sessionCookie = cookies().get('session_id');
    const userId = sessionCookie?.value;
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { amount, orderId, customerName, customerEmail, shippingAddress, items } = await req.json();

    if (!amount || !orderId || !items) {
      return NextResponse.json({ error: 'Missing required order metadata.' }, { status: 400 });
    }

    // Initialize Order in DB as pending with shipping info
    await db.insert(orders).values({
      id: orderId,
      userId: userId,
      customerName,
      customerEmail,
      shippingAddress,
      totalAmount: amount.toString(),
      status: 'pending'
    });

    // Store Order Items
    for (const item of items) {
      await db.insert(orderItems).values({
        orderId: orderId,
        productId: item.id,
        productName: item.name,
        price: item.price.toString(),
        quantity: item.quantity
      });
    }

    const apiKey = process.env.OXAPAY_MERCHANT_KEY!; 
    const appUrl = process.env.APP_URL || 'http://localhost:3000';

    const payload = {
      merchant: apiKey,
      amount: parseFloat(amount).toFixed(2),
      currency: 'USD',
      orderId: orderId,
      callbackUrl: `${appUrl}/api/payment/oxapay/webhook`,
      returnUrl: `${appUrl}/order-success?orderId=${orderId}`,
    };

    const response = await axios.post('https://api.oxapay.com/merchants/request', payload);

    if (response.data && response.data.payLink) {
       return NextResponse.json({ payLink: response.data.payLink });
    } else {
       return NextResponse.json({ error: 'OxaPay returned an invalid response' }, { status: 500 });
    }
  } catch (error) {
    console.error('OxaPay Create Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
