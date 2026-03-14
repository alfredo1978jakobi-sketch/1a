'use client';

import { useState } from 'react';
import { createTicket } from '@/app/admin/actions';
import { MessageSquare, Send, CheckCircle, ArrowLeft, Shield, AlertCircle, RefreshCw } from 'lucide-react';
import Link from 'next/link';

export default function SupportPage() {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    const result = await createTicket(subject, message);
    
    if (result.success) {
      setStatus('success');
      setSubject('');
      setMessage('');
    } else {
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-background relative flex items-center justify-center p-6 overflow-hidden">
       {/* Background Decor */}
       <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-600/5 blur-[120px] rounded-full animate-float" />
       
       <Link href="/" className="absolute top-12 left-12 glass-panel p-4 rounded-2xl hover:bg-white/10 transition-colors z-20">
         <ArrowLeft className="w-6 h-6 text-gray-400" />
       </Link>

      <div className="glass-panel p-10 md:p-20 rounded-[3rem] max-w-2xl w-full relative z-10 border border-white/5">
        <div className="mb-12 animate-in fade-in slide-in-from-top duration-1000">
          <div className="bg-purple-500/10 w-20 h-20 rounded-3xl flex items-center justify-center mb-8 mx-auto border border-purple-500/20">
            <MessageSquare className="w-10 h-10 text-purple-400" />
          </div>
          <h1 className="text-4xl font-black text-white text-center uppercase italic tracking-tighter text-glow mb-4">Support Uplink</h1>
          <p className="text-gray-500 text-center font-mono text-[10px] uppercase tracking-[0.4em]">// Secure Communication Channel _ENCRYPTED</p>
        </div>

        {status === 'success' ? (
          <div className="py-20 text-center animate-in fade-in zoom-in duration-500">
            <div className="bg-green-500/10 w-24 h-24 rounded-full flex items-center justify-center mb-8 mx-auto border border-green-500/20">
               <CheckCircle className="w-12 h-12 text-green-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4 uppercase italic">Transmission Received</h2>
            <p className="text-gray-500 mb-12 font-medium max-w-sm mx-auto">Your requisition for assistance has been logged. An apothecary technician will respond via your session uplink soon.</p>
            <button 
              onClick={() => setStatus('idle')}
              className="px-10 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white hover:bg-white/10 transition-colors"
            >
              Send New Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-4">Subject Matter</label>
              <input 
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="TECHNICAL_ASSISTANCE"
                className="w-full bg-black/40 border-2 border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-gray-700 outline-none focus:border-purple-500/30 transition-all font-black"
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-4">Dossier / Message</label>
              <textarea 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="DESCRIBE_YOUR_ENQUIRY"
                rows={5}
                className="w-full bg-black/40 border-2 border-white/5 rounded-3xl px-6 py-4 text-white placeholder:text-gray-700 outline-none focus:border-purple-500/30 transition-all font-medium resize-none leading-relaxed"
                required
              />
            </div>

            {status === 'error' && (
              <div className="flex items-center gap-2 text-red-500 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl">
                <AlertCircle className="w-4 h-4" />
                <p className="text-[10px] font-black uppercase tracking-widest">System Overload: Handshake failed.</p>
              </div>
            )}

            <button 
              type="submit"
              disabled={status === 'loading'}
              className="premium-button w-full h-16 text-lg italic uppercase group"
            >
              {status === 'loading' ? (
                <div className="flex items-center justify-center gap-3">
                   <RefreshCw className="w-5 h-5 animate-spin" />
                   <span>Establishing...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-3">
                   <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                   <span className="group-hover:tracking-widest transition-all">Broadcast Requisition</span>
                </div>
              )}
            </button>
            
            <div className="pt-8 flex items-center justify-center gap-8 opacity-20">
              <Shield className="w-4 h-4 text-white" />
              <div className="w-px h-4 bg-white/20" />
              <p className="text-[8px] font-mono uppercase tracking-[0.5em] text-white">End-to-End Encrypted Node</p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
