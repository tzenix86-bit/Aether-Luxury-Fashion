import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Check, ArrowRight, ShieldCheck, Lock, Sparkles, Cpu, Link2 } from 'lucide-react';
import { playHeavyClick, playMechanicalTick } from '../utils/audio';

export default function NewsletterCTA() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    playHeavyClick();
    setIsSubmitted(true);
    setEmail('');
    
    // Auto reset submission text after some time
    setTimeout(() => {
      setIsSubmitted(false);
    }, 6000);
  };

  return (
    <section id="luxury-newsletter-cta" className="relative py-28 sm:py-36 px-4 sm:px-8 bg-gradient-to-b from-[#040405] via-[#090A0C] to-[#040405] border-t border-stone-900 overflow-hidden">
      
      {/* 1. Cinematic Background Gradients & Ambient Floating Beige Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-[#9d8d75]/6 to-transparent blur-[140px] pointer-events-none z-0" />
      <div className="absolute left-[10%] top-[20%] w-[350px] h-[350px] rounded-full bg-stone-900/15 blur-[95px] pointer-events-none z-0" />
      <div className="absolute right-[5%] bottom-[15%] w-[450px] h-[450px] rounded-full bg-[#9d8d75]/3 blur-[110px] pointer-events-none z-0" />

      {/* Aesthetic micro-grid overlay for high structural precision */}
      <div className="absolute inset-0 opacity-[0.012] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] z-0"></div>

      {/* Decorative vertical columns aligning with lookbook borders */}
      <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-stone-850/20 to-transparent hidden xl:block" />
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-stone-850/15 to-transparent hidden xl:block" />

      {/* Section HUD metadata readout */}
      <div className="max-w-7xl mx-auto w-full flex justify-between font-mono text-[9px] text-stone-600 select-none pointer-events-none mb-16 z-10">
        <span className="tracking-widest uppercase">REGISTRY PORTAL // COMMISSIONS ARCHIVE INTEL</span>
        <span className="tracking-widest uppercase">AW26-27 EXCLUSIVE PATRON CODES</span>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        
        {/* Floating Glowing Particle Circle behind content container */}
        <div className="absolute -inset-10 bg-radial from-[#9d8d75]/3 to-transparent opacity-50 blur-xl pointer-events-none -z-10" />

        {/* Cinematic Header Block */}
        <div className="mb-12">
          
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9d8d75] animate-pulse"></span>
            <p className="font-mono text-xs tracking-[0.3em] text-[#9d8d75] uppercase">ATELIER CORRESPONDENCE SYSTEM</p>
            <div className="w-6 h-[1px] bg-stone-850"></div>
            <span className="font-mono text-[9px] text-stone-500 tracking-wider uppercase flex items-center gap-1">
              SECURE CHANNELS ONLY
            </span>
          </div>

          <h2 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extralight text-stone-100 tracking-tight uppercase leading-none mb-6">
            Join The <span className="font-serif italic font-light text-[#9d8d75]">Future of Luxury</span>
          </h2>
          
          <p className="text-stone-400 font-sans text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed uppercase tracking-wide">
            Register your coordinates to receive immediate private key access codes. Receive notifications regarding extremely limited, numbered physical commissions.
          </p>

        </div>

        {/* 2. GLASSMORPHIC SUBSCRIPTION CARD EMBEDDING */}
        <div className="bg-[#090A0C]/45 backdrop-blur-xl border border-stone-850/80 rounded-xl p-8 sm:p-12 mb-10 shadow-[0_25px_60px_rgba(0,0,0,0.95)] relative overflow-hidden group">
          
          {/* Subtle reflective mirror overlay layer simulating clean glass panel */}
          <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/5 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#111215]/20 via-transparent to-transparent opacity-80 pointer-events-none z-0" />
          
          {/* Floating glow accent bubble on focus */}
          <div className={`absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-[#9d8d75]/5 blur-[70px] pointer-events-none transition-opacity duration-1000 ${isFocused ? 'opacity-100' : 'opacity-30'}`} />

          <form onSubmit={handleSubmit} className="relative z-10 mx-auto max-w-lg">
            
            <div className={`flex flex-col sm:flex-row gap-3.5 items-stretch p-1.5 rounded-md border backdrop-blur-md transition-all duration-300 ${
              isFocused 
                ? 'bg-stone-950/70 border-[#9d8d75]/80 shadow-[0_0_20px_rgba(157,141,117,0.08)]' 
                : 'bg-stone-950/35 border-stone-850/90'
            }`}>
              
              {/* Glassmorphic input field */}
              <div className="relative flex-1 flex items-center pl-4">
                <Mail className={`w-4 h-4 transition-colors ${isFocused ? 'text-[#9d8d75]' : 'text-stone-600'}`} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => { playMechanicalTick(); setIsFocused(true); }}
                  onBlur={() => setIsFocused(false)}
                  placeholder="PATRON_EMAIL@DOMAIN.COM"
                  className="w-full bg-transparent px-3 py-3.5 text-xs font-mono text-stone-200 uppercase tracking-widest placeholder-stone-700 focus:outline-none"
                  id="cta-newsletter-email"
                />
              </div>

              {/* Secure register button with micro-click feedbacks */}
              <button
                type="submit"
                className="px-6 py-4 bg-stone-100 hover:bg-white text-stone-950 font-mono text-[10px] tracking-widest uppercase transition-all rounded-sm font-bold shadow-xl flex items-center justify-center gap-2 active:scale-95 cursor-pointer shrink-0"
                id="cta-subscribe-submit-btn"
              >
                <span>REGISTER CODES</span>
                <ArrowRight className="w-4 h-4 text-stone-950 shrink-0" />
              </button>

            </div>

            {/* Custom feedback confirmation prompt */}
            <AnimatePresence mode="wait">
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-6 text-[10px] font-mono text-teal-400 bg-teal-950/15 border border-teal-900/40 py-2.5 px-4 rounded-sm flex items-center justify-center gap-2 uppercase select-none tracking-widest"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-450 animate-ping"></span>
                  <span>PATRON CREDENTIAL REGISTERED SUCCESSFULLY // SECURE CODES DISPATCHED</span>
                </motion.div>
              )}
            </AnimatePresence>

          </form>

          {/* 3. PREMIUM TRUST ELEMENTS COLUMN */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 mt-12 pt-8 border-t border-stone-900/60 font-mono text-[10px] text-stone-500 uppercase select-none relative z-10 text-left">
            
            <div className="flex items-start gap-3 p-3 bg-stone-950/20 rounded-[2px] border border-stone-900 hover:border-stone-850/40 transition-colors">
              <ShieldCheck className="w-5 h-5 text-[#9d8d75] shrink-0 mt-0.5" />
              <div>
                <span className="text-stone-350 block font-semibold mb-1 tracking-wider">ZERO COMMERCIAL NOISE</span>
                <span className="text-[8.5px] text-stone-650 leading-relaxed block uppercase font-light">
                  We verify every patron. Absolutely zero retail promotions or third party spam transfers.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-stone-950/20 rounded-[2px] border border-stone-900 hover:border-stone-850/40 transition-colors">
              <Lock className="w-5 h-5 text-[#9d8d75] shrink-0 mt-0.5" />
              <div>
                <span className="text-stone-350 block font-semibold mb-1 tracking-wider">AUTHENTICITY ASSURED</span>
                <span className="text-[8.5px] text-stone-650 leading-relaxed block uppercase font-light">
                  Every subscriber is allocated a custom signature ledger identifier on successful verification.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-stone-950/20 rounded-[2px] border border-stone-900 hover:border-stone-850/40 transition-colors">
              <Cpu className="w-5 h-5 text-[#9d8d75] shrink-0 mt-0.5" />
              <div>
                <span className="text-stone-350 block font-semibold mb-1 tracking-wider">SECURE SHIELDED CODES</span>
                <span className="text-[8.5px] text-stone-650 leading-relaxed block uppercase font-light">
                  Archived secure links are dispatched using RSA-4096 grade encryption architectures.
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* Technical audit status indicators */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[8.5px] text-stone-600 uppercase tracking-widest select-none pointer-events-none">
          <span className="flex items-center gap-1.5">
            <Link2 className="w-3.5 h-3.5 text-[#9d8d75]" />
            LEDGER CO-SYNCHRONIZATION ACTIVE
          </span>
          <span>&bull;</span>
          <span>COMPLIANCE STATUS: ALIGNED SYSTEM</span>
          <span>&bull;</span>
          <span>ENCRYPT: TLS_V1.3_VERIFIED</span>
        </div>

      </div>
    </section>
  );
}
