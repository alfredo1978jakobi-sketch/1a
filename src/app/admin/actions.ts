'use server';

import { db } from '@/server/db';
import { invites, orders, orderItems, tickets } from '@/server/db/schema';
import crypto from 'crypto';
import { cookies } from 'next/headers';
import { desc, eq, sql } from 'drizzle-orm';

export async function generateInviteCode() {
  try {
    const sessionCookie = cookies().get('session_id');
    const userId = sessionCookie?.value || 'system';
    
    const rawBytes = crypto.randomBytes(6);
    const hexString = rawBytes.toString('hex').toUpperCase();
    const newCode = `${hexString.slice(0, 4)}-${hexString.slice(4, 8)}-${hexString.slice(8, 12)}`;

    await db.insert(invites).values({
      code: newCode,
      createdBy: userId,
      used: false,
    });

    return { success: true, code: newCode };
  } catch (error: any) {
    console.error('Failed to generate code', error);
    return { success: false, error: error.message };
  }
}

export async function getOrders() {
  try {
    const allOrders = await db.select().from(orders).orderBy(desc(orders.createdAt));
    return { success: true, orders: allOrders };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function getOrderWithItems(orderId: string) {
  try {
    const order = await db.select().from(orders).where(eq(orders.id, orderId)).limit(1);
    const items = await db.select().from(orderItems).where(eq(orderItems.orderId, orderId));
    return { success: true, order: order[0], items };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function updateOrderStatus(orderId: string, status: string) {
  try {
    await db.update(orders).set({ status, updatedAt: new Date() }).where(eq(orders.id, orderId));
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function getDashboardStats() {
  try {
    const orderCounts = await db.select({ count: sql<number>`count(*)` }).from(orders);
    const totalRevenue = await db.select({ total: sql<string>`sum(total_amount)` }).from(orders).where(eq(orders.status, 'paid'));
    const inviteCount = await db.select({ count: sql<number>`count(*)` }).from(invites).where(eq(invites.used, false));
    const ticketCount = await db.select({ count: sql<number>`count(*)` }).from(tickets).where(eq(tickets.status, 'open'));
    
    return {
      success: true,
      stats: {
        totalOrders: orderCounts[0].count,
        revenue: totalRevenue[0].total || '0',
        availableInvites: inviteCount[0].count,
        openTickets: ticketCount[0].count
      }
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function getTickets() {
  try {
    const allTickets = await db.select().from(tickets).orderBy(desc(tickets.createdAt));
    return { success: true, tickets: allTickets };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function createTicket(subject: string, message: string) {
  try {
    const sessionCookie = cookies().get('session_id');
    const userId = sessionCookie?.value;
    if (!userId) return { success: false, error: 'Unauthorized' };

    await db.insert(tickets).values({
      userId,
      subject,
      message,
      status: 'open',
      priority: 'normal'
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
