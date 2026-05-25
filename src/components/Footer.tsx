import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  Instagram, 
  Twitter, 
  Youtube, 
  ChevronRight, 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  ArrowRight, 
  Check, 
  Lock, 
  ExternalLink,
  Cpu,
  Feather
} from 'lucide-react';
import { playHeavyClick, playMechanicalTick } from '../utils/audio';

interface FooterProps {
  utcTime?: string;
}

export default function Footer({ utcTime: propUtcTime }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [localTime, setLocalTime] = useState('');

  // Settle time update internally if not passed
  useEffect(() => {
    if (propUtcTime) return;
    const interval = setInterval(() => {
      const d = new Date();
      setLocalTime(d.toUTCString().replace('GMT', 'UTC'));
    }, 1000);
    return () => clearInterval(interval);
  }, [propUtcTime]);

  const displayTime = propUtcTime || localTime;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    playHeavyClick();
    setSubscribed(true);
    setEmail('');
    
    setTimeout(() => {
      setSubscribed(false);
    }, 5000);
  };

  const socialLinks = [
    { name: 'Instagram', icon: Instagram, url: 'https://instagram.com' },
    { name: 'X / Twitter', icon: Twitter, url: 'https://twitter.com' },
    { name: 'Youtube Journal', icon: Youtube, url: 'https://youtube.com' }
  ];

  return (
    <footer className="relative bg-[#1e1315] border-t border-stone-900/80 pt-24 pb-12 px-4 sm:px-8 overflow-hidden" id="luxury-system-footer">
      
      {/* Dynamic reflective glowing luxury projections */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[#9d8d75]/2 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] rounded-full bg-stone-900/15 blur-[100px] pointer-events-none z-0" />

      {/* Decorative vertical blueprint lines mapping out editorial margins */}
      <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-stone-900/40 via-stone-900/10 to-transparent hidden xl:block" />
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-stone-900/40 via-stone-900/10 to-transparent hidden xl:block" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* UPPER HUD HEADER */}
        <div className="flex justify-between font-mono text-[9px] text-stone-600 mb-16 select-none pointer-events-none">
          <span className="tracking-widest uppercase">SYSTEM TERMINAL // ATELIER COORDINATES</span>
          <span className="tracking-widest uppercase">EST. MILAN - TOKYO - CO-REG ARCHIVE</span>
        </div>

        {/* MAIN FOOTER COLUMNS CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-stone-900/50">
          
          {/* COLUMN 1: BRAND LOGO COMPOSITION & STATEMENT (4 Cols) */}
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3 select-none">
                <span className="w-2 h-2 rounded-full bg-[#9d8d75]"></span>
                <span className="font-sans text-xl lg:text-2xl font-light tracking-[0.5em] text-stone-100 uppercase">
                  AÉTHER
                </span>
              </div>
              
              <p className="text-stone-500 font-mono text-[10.5px] uppercase tracking-wider leading-relaxed max-w-sm">
                The permanent physical studio. Discarding trends to forge structural bags, apparel, and sensory atmospheres that withstand strict micro-geometric observation. Made exclusively by physical hand, registered onto secure digital ledger databases.
              </p>
            </div>

            {/* Quick specifications diagnostics table */}
            <div className="p-4 bg-stone-950/45 border border-stone-900 max-w-sm rounded-[2px] font-mono text-[8px] text-stone-600 space-y-1 select-none">
              <div className="flex justify-between text-stone-500 font-bold border-b border-stone-900 pb-1.5 mb-1.5">
                <span>SYSTEM PARAMETERS</span>
                <span>STATUS</span>
              </div>
              <div className="flex justify-between">
                <span>ENCRYPTION ARCH:</span>
                <span className="text-stone-400">AES-256 SECURED GCM</span>
              </div>
              <div className="flex justify-between">
                <span>TRANSACTION GATEWAY:</span>
                <span className="text-stone-400">CERTIFICATE STRIPE PROTOCOL</span>
              </div>
              <div className="flex justify-between">
                <span>STUDIO LEDGER STATUS:</span>
                <span className="text-teal-400">ALIGNED & ONLINE</span>
              </div>
            </div>

            {/* Premium Social Media Icons Links */}
            <div className="space-y-3">
              <span className="block font-mono text-[8px] text-stone-600 tracking-widest uppercase select-none">COMMUNITY CORRESPONDENCE</span>
              <div className="flex gap-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => playHeavyClick()}
                      onMouseEnter={() => playMechanicalTick()}
                      className="w-9 h-9 border border-stone-900 bg-stone-950/60 hover:bg-stone-900 hover:border-stone-700/80 rounded-sm flex items-center justify-center text-stone-500 hover:text-stone-200 transition-all cursor-pointer shadow-md group"
                      title={social.name}
                    >
                      <Icon className="w-4 h-4 text-stone-500 group-hover:scale-110 transition-transform" />
                    </a>
                  );
                })}
              </div>
            </div>

          </div>

          {/* COLUMN 2 & 3: CATEGORIES & ATELIER INFO LINKS (4 Cols) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            
            {/* Navigation links block 1 */}
            <div className="space-y-5">
              <span className="font-mono text-[9px] text-[#9d8d75] tracking-[0.25em] uppercase block select-none border-b border-stone-900/60 pb-2">
                STUDIO FEEDS
              </span>
              <ul className="space-y-3 font-mono text-[10px] text-stone-450 uppercase tracking-widest">
                <li>
                  <a href="#collection-lookbook" onClick={() => playHeavyClick()} className="hover:text-stone-100 transition-colors flex items-center gap-1 group">
                    <ChevronRight className="w-3 h-3 text-stone-700 group-hover:text-[#9d8d75] transition-colors" />
                    <span>01 / Leather Goods</span>
                  </a>
                </li>
                <li>
                  <a href="#collection-lookbook" onClick={() => playHeavyClick()} className="hover:text-stone-100 transition-colors flex items-center gap-1 group">
                    <ChevronRight className="w-3 h-3 text-stone-700 group-hover:text-[#9d8d75] transition-colors" />
                    <span>02 / Outerwear</span>
                  </a>
                </li>
                <li>
                  <a href="#collection-lookbook" onClick={() => playHeavyClick()} className="hover:text-stone-100 transition-colors flex items-center gap-1 group">
                    <ChevronRight className="w-3 h-3 text-stone-700 group-hover:text-[#9d8d75] transition-colors" />
                    <span>03 / Lensware</span>
                  </a>
                </li>
                <li>
                  <a href="#collection-lookbook" onClick={() => playHeavyClick()} className="hover:text-stone-100 transition-colors flex items-center gap-1 group">
                    <ChevronRight className="w-3 h-3 text-stone-700 group-hover:text-[#9d8d75] transition-colors" />
                    <span>04 / Olfactory Lab</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Navigation links block 2 */}
            <div className="space-y-5">
              <span className="font-mono text-[9px] text-[#9d8d75] tracking-[0.25em] uppercase block select-none border-b border-stone-900/60 pb-2">
                ATELIER CORE
              </span>
              <ul className="space-y-3 font-mono text-[10px] text-stone-450 uppercase tracking-widest">
                <li>
                  <a href="#atelier-custom-studio" onClick={() => playHeavyClick()} className="hover:text-stone-100 transition-colors flex items-center gap-1 group">
                    <ChevronRight className="w-3 h-3 text-stone-700 group-hover:text-[#9d8d75] transition-colors" />
                    <span>Bespoke Studio</span>
                  </a>
                </li>
                <li>
                  <a href="#ux-ui-case-study-behance" onClick={() => playHeavyClick()} className="hover:text-stone-100 transition-colors flex items-center gap-1 group">
                    <ChevronRight className="w-3 h-3 text-stone-700 group-hover:text-[#9d8d75] transition-colors" />
                    <span className="text-amber-400">UI/UX CASE STUDY</span>
                  </a>
                </li>
                <li>
                  <a href="#brand-philosophy-story" onClick={() => playHeavyClick()} className="hover:text-stone-100 transition-colors flex items-center gap-1 group">
                    <ChevronRight className="w-3 h-3 text-stone-700 group-hover:text-[#9d8d75] transition-colors" />
                    <span>Our Philosophy</span>
                  </a>
                </li>
                <li>
                  <a href="#atelier-testimonials" onClick={() => playHeavyClick()} className="hover:text-stone-100 transition-colors flex items-center gap-1 group">
                    <ChevronRight className="w-3 h-3 text-stone-700 group-hover:text-[#9d8d75] transition-colors" />
                    <span>Verified Reviews</span>
                  </a>
                </li>
                <li>
                  <a href="#booking" onClick={() => playHeavyClick()} className="hover:text-stone-100 transition-colors flex items-center gap-1 group">
                    <ChevronRight className="w-3 h-3 text-stone-700 group-hover:text-[#9d8d75] transition-colors" />
                    <span>Private Booking</span>
                  </a>
                </li>
              </ul>
            </div>

          </div>

          {/* COLUMN 4: NEWSLETTER QUICK SIGNUP & ATELIER CONTACT DETAILS (4 Cols) */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Quick Newsletter embed */}
            <div className="space-y-4">
              <span className="font-mono text-[9px] text-[#9d8d75] tracking-[0.25em] uppercase block select-none border-b border-stone-900/60 pb-2">
                RELEASE ALERTS REGISTER
              </span>
              <p className="text-stone-500 font-mono text-[10px] uppercase leading-relaxed">
                Receive immediate digital notifications for custom commissioning drops. Secure links only.
              </p>

              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className={`flex items-center p-1 rounded border overflow-hidden backdrop-blur-md transition-colors ${
                  isFocused ? 'bg-stone-950 border-[#9d8d75]/70' : 'bg-stone-950/50 border-stone-900'
                }`}>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => { playMechanicalTick(); setIsFocused(true); }}
                    onBlur={() => setIsFocused(false)}
                    placeholder="PATRON_EMAIL@DOMAIN.COM"
                    className="flex-1 bg-transparent px-3 py-2 text-[10px] font-mono text-stone-250 uppercase tracking-widest placeholder-stone-800 focus:outline-none"
                    id="footer-inline-email-field"
                  />
                  <button
                    type="submit"
                    className="p-2.5 bg-[#9d8d75]/10 hover:bg-[#9d8d75]/20 border border-[#9d8d75]/20 text-[#9d8d75] rounded-sm transition-colors active:scale-95 cursor-pointer max-w-[40px] flex items-center justify-center shrink-0"
                    title="Subscribe"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <AnimatePresence>
                  {subscribed && (
                    <motion.p
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-[8px] font-mono text-teal-400 uppercase tracking-widest"
                    >
                      &bull; CO-REG ACCESS SECURED DISPATCHING...
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </div>

            {/* Micro Details contact specs */}
            <div className="space-y-3 font-mono text-[9.5px] text-stone-450 uppercase tracking-widest">
              <span className="block font-mono text-[8px] text-stone-600 tracking-widest uppercase select-none">OFFICIAL CONTACT SECURES</span>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-stone-600 shrink-0" />
                  <span>VIA DELLE ARCHI 14, MILAN, IT</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-3.5 h-3.5 text-stone-600 shrink-0" />
                  <span>SERVICES@AETHERATELIER.ORG</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-stone-600 shrink-0" />
                  <span>+39 (02) 489-1055 &bull; SECURE VOIP</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* BOTTOM METADATA BAR WITH TICKING UTC CLOCK */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between font-mono text-[9px] text-stone-600 gap-6 uppercase select-none">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#9d8d75]" />
            <p>&copy; 2026 AÉTHER INC. VERIFIED REGISTERED LEDGER RIGHTS FOR ALL PHYSICAL PATTERNS PRESERVED.</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Live UTC time block */}
            <div className="flex items-center gap-2 border border-stone-900 bg-stone-950 hover:border-stone-850 px-3.5 py-1.5 text-[8.5px] rounded-[1px] text-stone-500 font-semibold select-all transition-colors">
              <Globe className="w-3 h-3 text-stone-600 animate-spin" style={{ animationDuration: '40s' }} />
              <span>TERRESTRIAL UTC CLOCK:</span>
              <span className="text-stone-300 tracking-widest font-mono font-bold">
                {displayTime || 'ACQUIRING UTC CONNEC...'}
              </span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
