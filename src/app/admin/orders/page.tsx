'use client';

import { useState, useEffect } from 'react';
import { getOrders, updateOrderStatus } from '../actions';
import { Package, Truck, CheckCircle, Clock, AlertCircle, ShoppingBag, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setIsLoading(true);
    const result = await getOrders();
    if (result.success) {
      setOrders(result.orders || []);
    }
    setIsLoading(false);
  };

  const handleStatusUpdate = async (orderId: string, newStatus: string) => {
    const result = await updateOrderStatus(orderId, newStatus);
    if (result.success) {
      fetchOrders();
    }
  };

  const statusIcons: Record<string, any> = {
    pending: <Clock className="w-4 h-4 text-orange-400" />,
    paid: <CheckCircle className="w-4 h-4 text-blue-400" />,
    processing: <Package className="w-4 h-4 text-purple-400" />,
    shipped: <Truck className="w-4 h-4 text-indigo-400" />,
    delivered: <CheckCircle className="w-4 h-4 text-green-400" />,
    cancelled: <AlertCircle className="w-4 h-4 text-red-500" />,
  };

  return (
    <div className="min-h-screen p-8 pt-32 max-w-7xl mx-auto bg-background">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin" className="glass-panel p-2 rounded-lg hover:bg-white/10 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-400" />
        </Link>
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic text-glow">Order Management</h1>
          <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mt-1">// Requisition Fulfillment Center</p>
        </div>
      </div>

      <div className="glass-panel rounded-3xl overflow-hidden border border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 border-b border-white/5">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Order ID</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Customer</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Amount</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Date</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {isLoading ? (
                <tr>
                   <td colSpan={6} className="px-6 py-12 text-center text-gray-500 font-mono text-xs uppercase tracking-widest">
                     <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 opacity-20" />
                     Scanning database...
                   </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                   <td colSpan={6} className="px-6 py-24 text-center text-gray-500 flex flex-col items-center">
                     <ShoppingBag className="w-12 h-12 mb-4 opacity-10" />
                     <p className="font-mono text-xs uppercase tracking-widest">No requisitions found</p>
                   </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-6 py-5">
                      <span className="font-mono text-purple-300 text-sm font-bold">#{order.id.slice(0, 8)}</span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="text-white font-bold">{order.customerName || 'Anonymous'}</span>
                        <span className="text-[10px] text-gray-500">{order.customerEmail || 'No Email'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-white font-black">${parseFloat(order.totalAmount).toFixed(2)}</td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        {statusIcons[order.status] || <Clock className="w-4 h-4 text-gray-500" />}
                        <span className="text-[10px] font-black uppercase tracking-widest text-white">{order.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-xs text-gray-400 font-mono">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-5">
                      <select 
                        value={order.status}
                        onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                        className="bg-[#0a0a0c] border border-white/10 rounded-lg px-3 py-1 text-[10px] font-bold text-gray-400 focus:border-purple-500/50 outline-none hover:border-white/20 transition-all uppercase"
                      >
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import { RefreshCw } from 'lucide-react';
