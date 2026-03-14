'use client';

import { useState, useEffect } from 'react';
import { getTickets } from '../actions';
import { MessageSquare, Clock, CheckCircle, AlertCircle, ArrowLeft, RefreshCw, User, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function TicketsPage() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    setIsLoading(true);
    const result = await getTickets();
    if (result.success) {
      setTickets(result.tickets || []);
    }
    setIsLoading(false);
  };

  const statusIcons: Record<string, any> = {
    open: <Clock className="w-4 h-4 text-orange-400" />,
    'in-progress': <RefreshCw className="w-4 h-4 text-blue-400 animate-spin-slow" />,
    resolved: <CheckCircle className="w-4 h-4 text-green-400" />,
    closed: <AlertCircle className="w-4 h-4 text-gray-500" />,
  };

  return (
    <div className="min-h-screen p-8 pt-32 max-w-7xl mx-auto bg-background">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin" className="glass-panel p-2 rounded-lg hover:bg-white/10 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-400" />
        </Link>
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic text-glow">Communications</h1>
          <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mt-1">// Support Response Terminal</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="col-span-full py-24 text-center">
            <RefreshCw className="w-10 h-10 animate-spin mx-auto text-purple-500 opacity-20" />
          </div>
        ) : tickets.length === 0 ? (
          <div className="col-span-full glass-panel h-64 flex flex-col items-center justify-center opacity-40 rounded-[2.5rem]">
             <MessageCircle className="w-12 h-12 mb-4" />
             <p className="font-mono text-xs uppercase tracking-[0.3em]">Communications clear. No tickets active.</p>
          </div>
        ) : (
          tickets.map((t) => (
            <div key={t.id} className="glass-panel p-8 rounded-[2rem] border border-white/5 hover:border-purple-500/30 transition-all group">
              <div className="flex justify-between items-start mb-6">
                <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 border ${t.priority === 'urgent' ? 'bg-red-500/10 border-red-500/20 text-red-400' : 'bg-white/5 border-white/10 text-gray-400'}`}>
                  {t.priority}
                </div>
                <div className="flex items-center gap-2">
                  {statusIcons[t.status]}
                  <span className="text-[10px] font-black uppercase tracking-widest text-white">{t.status}</span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors uppercase italic">{t.subject}</h3>
              <p className="text-gray-500 text-sm line-clamp-3 mb-8 font-medium leading-relaxed">{t.message}</p>
              
              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                    <User className="w-4 h-4 text-gray-500" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 font-black uppercase tracking-tighter">Requester ID</span>
                    <span className="text-xs font-mono text-white">#{t.userId.slice(0, 8)}</span>
                  </div>
                </div>
                <button className="text-[10px] font-black text-purple-400 uppercase tracking-widest hover:text-purple-300">Open Log</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
