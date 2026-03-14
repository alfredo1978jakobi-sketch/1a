'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Package, ArrowRight, FlaskConical, Boxes, ShieldCheck } from 'lucide-react';
import { useEffect } from 'react';
import { useCart } from '@/hooks/use-cart';

export default function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  const cart = useCart();

  // Clear cart on success
  useEffect(() => {
    cart.clearCart();
  }, []);

  return (
    <div className="min-h-screen bg-background relative flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-green-600/5 blur-[120px] rounded-full animate-float" />
      
      <div className="glass-panel p-12 md:p-16 rounded-[3.5rem] max-w-xl w-full text-center relative z-10 border border-white/5">
        <div className="mb-10 animate-in fade-in slide-in-from-top duration-1000">
          <div className="bg-green-500/10 w-24 h-24 rounded-[2rem] flex items-center justify-center mb-8 mx-auto border border-green-500/20 shadow-[0_0_30px_rgba(34,197,94,0.1)]">
            <CheckCircle className="w-12 h-12 text-green-400" />
          </div>
          <h1 className="text-5xl font-black text-white uppercase italic tracking-tighter text-glow mb-4">Synthesis Confirmed</h1>
          <p className="text-gray-500 font-mono text-[10px] uppercase tracking-[0.4em]">// Requisition Logged Successfully</p>
        </div>
        
        <div className="space-y-4 mb-12">
          <div className="bg-white/[0.03] border border-white/5 rounded-3xl p-8 text-left group hover:border-green-500/20 transition-all">
            <div className="flex justify-between items-center mb-6">
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-1">Dossier Tracking</span>
                <span className="text-green-300 font-mono text-sm tracking-widest font-bold">#{orderId?.slice(0, 12) || 'AUTH-0x38B'}</span>
              </div>
              <ShieldCheck className="w-5 h-5 text-green-500 opacity-20 group-hover:opacity-60 transition-opacity" />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <Package className="w-5 h-5 text-gray-500" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Protocol Status</span>
                  <span className="text-white text-xs font-bold transition-colors">Queueing for Molecular Synthesis</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <FlaskConical className="w-5 h-5 text-gray-500" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Est. Completion</span>
                  <span className="text-white text-xs font-bold transition-colors">48 - 72 Standard Units</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Link 
          href="/" 
          className="premium-button w-full h-16 flex items-center justify-center gap-3 italic uppercase group"
        >
          <span className="group-hover:tracking-widest transition-all">Return to Inventory</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
        
        <div className="mt-12 flex items-center justify-center gap-6 opacity-30">
          <Boxes className="w-4 h-4 text-white" />
          <div className="w-px h-4 bg-white/20" />
          <p className="text-[8px] font-mono uppercase tracking-[0.5em] text-white">Encrypted Confirmation v2.0</p>
        </div>
      </div>
    </div>
  );
}
