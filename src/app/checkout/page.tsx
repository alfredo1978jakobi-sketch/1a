'use client';

import { useCart } from '@/hooks/use-cart';
import { useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { ShoppingCart, ArrowRight, CreditCard } from 'lucide-react';

export default function CheckoutPage() {
  const cart = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Shipping State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckout = async () => {
    if (cart.items.length === 0) return;
    if (!formData.name || !formData.email || !formData.address) {
      setError('Please provide all shipping credentials.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const res = await axios.post('/api/payment/oxapay/create', { 
        amount: cart.total,
        orderId: 'ORD-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
        customerName: formData.name,
        customerEmail: formData.email,
        shippingAddress: formData.address,
        items: cart.items 
      });

      if (res.data.payLink) {
        window.location.href = res.data.payLink;
      } else {
        setError('Failed to generate payment link. Try again.');
      }
    } catch (err: any) {
      console.error(err);
      setError(err?.response?.data?.error || 'Payment initialization failed.');
    } finally {
      setIsLoading(false);
    }
  };

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center bg-background">
        <div className="glass-panel p-12 rounded-3xl max-w-md w-full animate-in fade-in zoom-in">
          <div className="bg-white/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10">
            <ShoppingCart className="w-8 h-8 text-gray-400" />
          </div>
          <h1 className="text-3xl font-black text-white mb-4 tracking-tighter uppercase italic">Inventory Empty</h1>
          <p className="text-gray-500 mb-8 font-medium">Your current requisition list is clear. No compounds selected for synthesis.</p>
          <Link href="/" className="premium-button inline-flex items-center gap-2">
            Return to Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 flex justify-center bg-background relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[20%] right-[10%] w-64 h-64 bg-purple-500/10 blur-[100px] rounded-full" />
      <div className="absolute bottom-[10%] left-[5%] w-96 h-96 bg-indigo-500/10 blur-[120px] rounded-full" />

      <div className="glass-panel p-10 rounded-[2.5rem] max-w-xl w-full relative z-10">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic text-glow">Checkout</h1>
            <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mt-1">// Secure Synthesis Requisition</p>
          </div>
          <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-xs font-mono text-purple-400">
            #ORD_{Date.now().toString().slice(-6)}
          </div>
        </div>
        
        <div className="space-y-3 mb-8 max-h-[240px] overflow-y-auto pr-2 custom-scrollbar">
          {cart.items.map((item) => (
            <div key={item.id} className="flex justify-between items-center bg-white/[0.02] p-4 rounded-2xl border border-white/5 hover:border-white/10 transition-colors group">
              <div className="flex flex-col">
                <span className="font-bold text-white group-hover:text-purple-300 transition-colors text-sm">{item.name}</span>
                <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest mt-1">Quantity: {item.quantity}</span>
              </div>
              <span className="text-white font-black text-base">${(parseFloat(item.price) * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="space-y-3 mb-8">
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4">// Shipping Requisition Details</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative group">
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="FULL_NAME"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-700 focus:border-purple-500/50 outline-none transition-all"
              />
            </div>
            <div className="relative group">
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="CONTACT_EMAIL"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-700 focus:border-purple-500/50 outline-none transition-all"
              />
            </div>
          </div>
          <textarea 
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            placeholder="SYNTHESIS_DELIVERY_COORDINATES (ADDRESS)"
            rows={3}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-700 focus:border-purple-500/50 outline-none transition-all resize-none"
          />
        </div>

        <div className="bg-white/5 border-t border-white/10 p-8 -mx-10 mb-10">
          <div className="flex justify-between items-center text-2xl font-black">
            <span className="text-gray-400 uppercase tracking-tighter scale-y-90">Total Value</span>
            <span className="text-white text-glow">${cart.total.toFixed(2)}</span>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl mb-6 flex items-center gap-3 animate-in slide-in-from-top duration-300">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <p className="text-red-400 text-xs font-bold uppercase tracking-wide">{error}</p>
          </div>
        )}

        <button 
          onClick={handleCheckout}
          disabled={isLoading}
          className="premium-button w-full h-16 flex items-center justify-center gap-3 text-lg group disabled:grayscale disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Initializing...</span>
            </>
          ) : (
            <>
              <CreditCard className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span>Authorize Payment</span>
            </>
          )}
        </button>
        
        <p className="mt-8 text-center text-[10px] text-gray-600 font-mono uppercase tracking-[0.2em]">
          Encrypted via OxaPay Protocol v2.1
        </p>
      </div>
    </div>
  );
}
