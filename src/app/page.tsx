'use client';

import { useCart } from '@/hooks/use-cart';
import { ShoppingCart, Package, Terminal, FlaskConical, MessageSquare, Zap, Globe, Shield } from 'lucide-react';
import Link from 'next/link';

const PRODUCTS = [
  { id: 1, name: 'Cyber-Crystal Catalyst', price: '249.99', description: 'Pure crystalline structure for neural interface optimization.', image: 'flask-1' },
  { id: 2, name: 'Neon Synthetic Core', price: '299.99', description: 'High-density energy matrix for atmospheric stabilization.', image: 'flask-2' },
  { id: 3, name: 'Void-Black Resin', price: '399.50', description: 'Rare dark matter derivative for structural reinforcement.', image: 'flask-3' },
  { id: 4, name: 'Hyper-Fluid Coolant', price: '189.00', description: 'Super-cooled liquid for overclocked synthesis rigs.', image: 'flask-4' },
];

export default function ShopPage() {
  const cart = useCart();

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full animate-float" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full animate-float" style={{ animationDelay: '-4s' }} />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-gradient-to-tr from-purple-500 to-indigo-500 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              <FlaskConical className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white tracking-tighter uppercase italic">Chem<span className="text-purple-500">Shop</span></h1>
              <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">// Secure Terminal</p>
            </div>
          </div>

          <nav className="flex items-center gap-6">
            <Link href="/support" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-purple-500/50 transition-all group">
              <MessageSquare className="w-4 h-4 text-purple-400" />
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-white transition-colors text-glow">Support</span>
            </Link>
            <Link href="/admin" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-purple-500/50 transition-all group">
              <Terminal className="w-4 h-4 text-purple-400" />
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-white transition-colors text-glow">Terminal</span>
            </Link>
            <Link href="/checkout" className="glass-panel px-6 py-3 rounded-2xl flex items-center gap-4 hover:scale-105 transition-all group relative">
              <ShoppingCart className="w-5 h-5 text-purple-400" />
              <span className="font-bold text-white text-lg">${cart.total.toFixed(2)}</span>
              {cart.items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-purple-600 text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full shadow-lg border-2 border-background">
                  {cart.items.length}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </header>

      <main className="pt-40 pb-24 px-8 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="animate-in fade-in slide-in-from-left duration-1000">
            <h2 className="text-6xl font-black text-white tracking-tighter uppercase italic text-glow mb-4">Synthetic <span className="text-purple-500 italic">Inventory</span></h2>
            <p className="text-gray-500 font-mono text-sm tracking-widest uppercase">// Filter: High-Purity Compounds _v4.2</p>
          </div>
          <div className="flex gap-4 animate-in fade-in slide-in-from-right duration-1000">
             <div className="glass-panel px-6 py-4 rounded-2xl flex items-center gap-3 border-l-4 border-l-purple-500">
                <Zap className="w-4 h-4 text-purple-400" />
                <span className="text-xs font-black text-white uppercase tracking-widest">Instant Fulfillment</span>
             </div>
             <div className="glass-panel px-6 py-4 rounded-2xl flex items-center gap-3 border-l-4 border-l-indigo-500">
                <Shield className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-black text-white uppercase tracking-widest">Secure Uplink</span>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product, i) => (
            <div 
              key={product.id} 
              className="glass-panel p-8 rounded-[2.5rem] border border-white/5 hover:border-purple-500/30 transition-all duration-500 group relative flex flex-col justify-between h-[500px] overflow-hidden animate-in fade-in zoom-in duration-700"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative">
                <div className="w-full h-48 bg-gradient-to-br from-white/5 to-transparent rounded-3xl flex items-center justify-center mb-8 border border-white/5 group-hover:border-purple-500/20 transition-all">
                  <div className="p-4 bg-purple-500/10 rounded-full group-hover:scale-110 group-hover:rotate-12 transition-all duration-700">
                    <FlaskConical className="w-16 h-16 text-purple-400 opacity-20 group-hover:opacity-60" />
                  </div>
                </div>
                
                <h3 className="text-2xl font-black text-white mb-2 leading-tight uppercase italic group-hover:text-purple-400 transition-colors">{product.name}</h3>
                <p className="text-gray-500 text-xs font-medium mb-6 leading-relaxed line-clamp-2">{product.description}</p>
              </div>

              <div className="flex flex-col gap-4 mt-auto">
                <div className="flex justify-between items-center bg-black/40 p-4 rounded-2xl border border-white/5">
                  <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Rate</span>
                  <span className="text-xl font-black text-white tracking-widest">${product.price}</span>
                </div>
                
                <button 
                  onClick={() => cart.addItem(product)}
                  className="premium-button w-full h-14 text-sm tracking-[0.2em] font-black uppercase italic group"
                >
                  <span className="group-hover:tracking-[0.4em] transition-all">Initialize Synthesis</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="mt-24 border-t border-white/5 py-12 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4 opacity-40">
            <FlaskConical className="w-5 h-5 text-white" />
            <span className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Chem-Shop // Node v0.8.2</span>
          </div>
          <div className="flex gap-8">
            <Link href="/" className="text-[10px] font-black text-gray-500 uppercase tracking-widest hover:text-white transition-colors">Infrastructure</Link>
            <Link href="/" className="text-[10px] font-black text-gray-500 uppercase tracking-widest hover:text-white transition-colors">Privacy Protocls</Link>
            <Link href="/support" className="text-[10px] font-black text-gray-500 uppercase tracking-widest hover:text-white transition-colors">Support Uplink</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
