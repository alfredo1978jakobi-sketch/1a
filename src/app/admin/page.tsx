'use client';

import { useState, useEffect } from 'react';
import { generateInviteCode, getDashboardStats, getOrders } from './actions';
import { Shield, Key, TrendingUp, Users, Copy, Check, RefreshCw, Layers, ShoppingBag, MessageSquare, Box, Terminal, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const [codes, setCodes] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    revenue: '0',
    availableInvites: 0,
    openTickets: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const statsResult = await getDashboardStats();
    if (statsResult.success && statsResult.stats) {
      setStats(statsResult.stats);
    }
    const ordersResult = await getOrders();
    if (ordersResult.success && ordersResult.orders) {
      setRecentOrders(ordersResult.orders.slice(0, 5));
    }
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    const result = await generateInviteCode();
    
    if (result.success && result.code) {
      setCodes((prev) => [result.code!, ...prev]);
      fetchData();
    } else {
      alert('Error generating code: ' + result.error);
    }
    
    setIsLoading(false);
  };

  const copyToClipboard = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen p-8 pt-32 max-w-7xl mx-auto bg-background relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8 animate-in fade-in slide-in-from-top duration-700">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-purple-500/10 p-2 rounded-lg border border-purple-500/20">
              <Shield className="w-6 h-6 text-purple-400" />
            </div>
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic text-glow">
              Command <span className="text-purple-500">Center</span>
            </h1>
          </div>
          <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">// Level 4 Authorization Cleared // Node: 0x82f</p>
        </div>

        <div className="flex gap-4">
          <Link href="/" className="glass-panel px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors">
            Exit Terminal
          </Link>
          <button 
            onClick={handleGenerate}
            disabled={isLoading}
            className="premium-button flex items-center gap-2 group"
          >
            {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Key className="w-4 h-4 group-hover:rotate-45 transition-transform" />}
            Generate Access Code
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
         {/* Stats */}
         {[
           { label: 'Total Requisitions', value: stats.totalOrders.toString(), icon: ShoppingBag, color: 'text-blue-400', link: '/admin/orders' },
           { label: 'Revenue (Aggregated)', value: `$${parseFloat(stats.revenue).toFixed(2)}`, icon: TrendingUp, color: 'text-green-400', link: '/admin/orders' },
           { label: 'Available Invites', value: stats.availableInvites.toString(), icon: Key, color: 'text-purple-400', link: '#' },
           { label: 'Open Communications', value: stats.openTickets.toString(), icon: MessageSquare, color: 'text-orange-400', link: '/admin/tickets' },
         ].map((stat, i) => (
           <Link href={stat.link} key={i} className="glass-panel p-6 rounded-2xl border-l-4 border-l-purple-500/50 hover:bg-white/[0.05] transition-all group">
             <div className="flex justify-between items-start mb-2">
               <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</span>
               <stat.icon className={`w-4 h-4 ${stat.color} opacity-40 group-hover:opacity-100 transition-opacity`} />
             </div>
             <div className="text-2xl font-black text-white">{stat.value}</div>
           </Link>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="glass-panel rounded-3xl overflow-hidden flex flex-col border border-white/5">
          <div className="bg-white/5 p-6 border-b border-white/5 flex items-center justify-between">
            <h2 className="text-lg font-black text-white uppercase italic tracking-tight">Access Log</h2>
            <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
          </div>
          <div className="p-6 flex-grow">
            {codes.length === 0 ? (
              <div className="h-48 flex flex-col items-center justify-center text-center opacity-40">
                <Key className="w-8 h-8 mb-4 text-gray-600" />
                <p className="text-xs font-mono uppercase tracking-widest text-gray-500">No session history</p>
              </div>
            ) : (
              <ul className="space-y-3">
                {codes.map((c, i) => (
                  <li key={i} className="bg-black/40 border border-white/5 p-4 rounded-xl flex justify-between items-center group hover:border-purple-500/30 transition-all">
                    <span className="font-mono text-sm tracking-[0.2em] text-purple-300 font-bold">{c}</span>
                    <button 
                      onClick={() => copyToClipboard(c, i)}
                      className="text-gray-500 hover:text-white transition-colors"
                    >
                      {copiedIndex === i ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="glass-panel lg:col-span-2 rounded-3xl overflow-hidden border border-white/5 relative group bg-black/20 flex flex-col">
          <div className="bg-white/5 p-6 border-b border-white/5 flex items-center justify-between">
            <h2 className="text-lg font-black text-white uppercase italic tracking-tight">Recent Acquisitions</h2>
            <Link href="/admin/orders" className="text-[10px] font-mono text-purple-400 uppercase tracking-widest hover:text-purple-300 flex items-center gap-2">
              Deep Scan <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="flex-grow">
             {recentOrders.length === 0 ? (
               <div className="p-12 flex flex-col items-center justify-center min-h-[300px] opacity-40">
                 <TrendingUp className="w-12 h-12 text-indigo-400/20 mb-4" />
                 <h3 className="text-white font-bold mb-2 uppercase italic">Awaiting Synthesis Data</h3>
                 <p className="text-gray-500 text-xs text-center max-w-xs font-mono tracking-widest uppercase">Requisition logs are currently offline</p>
               </div>
             ) : (
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                   <thead className="bg-white/5 border-b border-white/5">
                     <tr>
                       <th className="px-6 py-3 text-[8px] font-black uppercase tracking-widest text-gray-500">Node ID</th>
                       <th className="px-6 py-3 text-[8px] font-black uppercase tracking-widest text-gray-500">Subject</th>
                       <th className="px-6 py-3 text-[8px] font-black uppercase tracking-widest text-gray-500">Status</th>
                       <th className="px-6 py-3 text-[8px] font-black uppercase tracking-widest text-gray-500">Credits</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-white/5">
                     {recentOrders.map((order) => (
                       <tr key={order.id} className="hover:bg-white/[0.02] transition-colors group">
                         <td className="px-6 py-4 font-mono text-[10px] text-purple-300">#{order.id.slice(0, 8)}</td>
                         <td className="px-6 py-4">
                           <div className="flex flex-col">
                             <span className="text-[10px] text-white font-bold uppercase">{order.customerName || 'Anonymous'}</span>
                             <span className="text-[8px] text-gray-500 font-mono italic">{order.customerEmail || 'NO_IDENT'}</span>
                           </div>
                         </td>
                         <td className="px-6 py-4">
                           <span className="text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-gray-400">{order.status}</span>
                         </td>
                         <td className="px-6 py-4 font-black text-white text-[10px] tracking-widest">
                           ${parseFloat(order.totalAmount).toFixed(2)}
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
             )}
          </div>
          
          <div className="bg-white/5 p-6 border-t border-white/5 grid grid-cols-2 gap-4">
             <Link href="/admin/orders" className="flex items-center gap-3 p-4 bg-black/40 border border-white/5 rounded-2xl hover:border-purple-500/50 transition-all group">
               <ShoppingBag className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
               <span className="text-[10px] font-black text-white uppercase tracking-widest">Order Fulfillment</span>
             </Link>
             <Link href="/admin/tickets" className="flex items-center gap-3 p-4 bg-black/40 border border-white/5 rounded-2xl hover:border-purple-500/50 transition-all group">
               <MessageSquare className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
               <span className="text-[10px] font-black text-white uppercase tracking-widest">Support Uplink</span>
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
