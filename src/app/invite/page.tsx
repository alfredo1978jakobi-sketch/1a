'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function InvitePage() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/invite/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      
      if (res.ok) {
        // Invite code valid, redirect to shop
        router.push('/');
      } else {
        const data = await res.json();
        setError(data.error || 'Access Denied: Invalid signature.');
      }
    } catch (err) {
      setError('System Error: Communications array offline.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
       {/* Background Orbs */}
       <div className="absolute top-[30%] left-[20%] w-64 h-64 bg-purple-600/10 blur-[100px] rounded-full animate-float" />
       <div className="absolute bottom-[30%] right-[20%] w-80 h-80 bg-indigo-600/10 blur-[120px] rounded-full animate-float" style={{ animationDelay: '-3s' }} />

      <div className="glass-panel p-10 md:p-16 rounded-[2.5rem] max-w-lg w-full text-center relative z-10">
        <div className="mb-10 animate-in fade-in slide-in-from-top duration-1000">
          <h1 className="text-5xl font-black tracking-tighter text-white mb-3 uppercase italic text-glow">Private Access</h1>
          <p className="text-gray-500 font-mono text-[10px] uppercase tracking-[0.3em]">// Secure Terminal _A0.4</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative group">
            <input 
              type="text"
              value={code} 
              onChange={(e) => setCode(e.target.value.toUpperCase())} 
              placeholder="ENTER ACCESS SIGNATURE" 
              className="w-full px-6 py-5 bg-black/40 border-2 border-white/5 text-white rounded-2xl focus:outline-none focus:border-purple-500/50 placeholder:text-gray-700 text-center tracking-[0.4em] uppercase transition-all font-black text-lg group-hover:bg-black/60"
              required
            />
          </div>
          
          {error && (
            <div className="flex items-center justify-center gap-2 text-red-500 animate-in fade-in zoom-in duration-300">
              <div className="w-1 h-1 rounded-full bg-red-500 animate-pulse" />
              <p className="text-[10px] font-black uppercase tracking-widest">{error}</p>
            </div>
          )}
          
          <button 
            type="submit" 
            disabled={isLoading || code.length < 4}
            className="premium-button w-full h-16 text-lg group italic uppercase tracking-tighter"
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-3">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Decrypting...</span>
              </div>
            ) : (
              <span className="group-hover:tracking-widest transition-all">Establish Connection</span>
            )}
          </button>
        </form>
        
        <p className="mt-12 text-[10px] text-gray-700 font-mono uppercase tracking-widest">
          Auth ID: {Math.random().toString(36).substring(7).toUpperCase()}
        </p>
      </div>
    </div>
  );
}
