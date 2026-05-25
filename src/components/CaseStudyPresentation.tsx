import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Cpu, 
  Heart, 
  ShoppingBag, 
  ExternalLink, 
  Compass, 
  Sliders, 
  Smartphone, 
  Monitor, 
  Check, 
  Copy, 
  Volume2, 
  Layers, 
  Figma, 
  Layout, 
  Compass as DesignIcon,
  Play,
  RotateCcw,
  Clock,
  Eye,
  ChevronRight,
  ShieldCheck,
  Award
} from 'lucide-react';
import { playHeavyClick, playMechanicalTick, playGlideWhoosh } from '../utils/audio';
import { PRODUCTS } from '../data/products';

export default function CaseStudyPresentation() {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const [animationPreset, setAnimationPreset] = useState<'spring' | 'glide' | 'micro'>('spring');
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [viewportIndex, setViewportIndex] = useState<number>(0); // 0: Desktop, 1: Mobile App

  const colors = [
    { name: 'DUSKY ROSE TEXTURE', hex: '#2a1b1d', usage: 'Dominant Canvas Layer & Organic Thermal Warmth' },
    { name: 'AÉTHER CHAMPAGNE', hex: '#9d8d75', usage: 'Elegant Accent Lights & Selection Indicators' },
    { name: 'DEEP ROSE SHADOW', hex: '#1e1315', usage: 'Deep Core Outlines, Shading & Footer Groundings' },
    { name: 'SOLAR ALABASTER', hex: '#fbfbfb', usage: 'Primary Typography & Editorial Direct Readouts' }
  ];

  const handleCopyColor = (hex: string) => {
    navigator.clipboard.writeText(hex);
    playMechanicalTick();
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const triggerAnimationDemo = () => {
    playGlideWhoosh();
    setIsPlayingDemo(true);
    setTimeout(() => {
      setIsPlayingDemo(false);
    }, 1500);
  };

  return (
    <section 
      id="ux-ui-case-study-behance" 
      className="relative py-28 sm:py-36 px-4 sm:px-8 bg-gradient-to-b from-[#1e1315] via-[#2a1b1d] to-[#1e1315] border-t border-stone-900 overflow-hidden"
    >
      {/* Cinematic grid overlays & floating lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-gradient-to-br from-[#9d8d75]/3 to-transparent blur-[160px] pointer-events-none z-0" />
      <div className="absolute right-[5%] top-[10%] w-[500px] h-[500px] rounded-full bg-stone-900/20 blur-[120px] pointer-events-none z-0" />
      
      {/* Technical micro lines indicating lookbook margins */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] z-0"></div>
      
      <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-stone-900/40 via-stone-850/15 to-transparent hidden xl:block" />
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-stone-900/40 via-stone-850/15 to-transparent hidden xl:block" />

      {/* Case Study HUD Registry Header */}
      <div className="max-w-7xl mx-auto w-full flex justify-between font-mono text-[9px] text-stone-600 select-none pointer-events-none mb-20 z-10">
        <span className="tracking-widest uppercase">REGISTRY EX-09 // TZENIX CASE STUDY ARCHIVES</span>
        <span className="tracking-widest uppercase">DOCUMENT REF: AE-UX-D2026</span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* BEHANCE CASE STUDY COVER */}
        <div className="relative border border-stone-850 rounded-2xl bg-[#3e2a2c]/50 backdrop-blur-xl p-8 sm:p-16 mb-24 overflow-hidden group shadow-[0_30px_70px_rgba(0,0,0,0.92)] text-left">
          {/* Subtle glossy glass glow sweep */}
          <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/5 to-transparent z-10" />
          <div className="absolute -right-32 -bottom-32 w-96 h-96 bg-[#9d8d75]/5 rounded-full blur-[100px] pointer-events-none" />

          {/* Agency Tag Banner */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <span className="font-mono text-[10px] tracking-[0.3em] text-[#9d8d75] uppercase">TZENIX AGENCY INTEL</span>
            </div>
            
            <div className="flex items-center gap-4 text-stone-550 font-mono text-[9px] uppercase tracking-widest bg-stone-950/80 border border-stone-900 px-3.5 py-1.5 rounded-sm">
              <span>PROJECT CODE: AÉ_AW26</span>
              <span>&bull;</span>
              <span>4K IMMERSIVE SHOWCASE</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-6">
              <h1 className="font-sans text-5xl sm:text-7xl lg:text-[100px] font-extralight text-stone-100 uppercase tracking-tighter leading-none">
                Atelier <br className="hidden sm:block" />
                <span className="font-serif italic text-[#9d8d75] font-light">Digitalization</span>
              </h1>
              
              <p className="font-sans text-[#a4a4ab] text-base sm:text-lg font-light max-w-2xl leading-relaxed">
                A masterclass in luxury e-commerce architecture. We transformed a physical Milanese clothing atelier into a living, responsive digital monument. Designed with rigid layout mathematics, responsive micro-frequencies, and ultra realistic material showcases.
              </p>
            </div>

            <div className="lg:col-span-4 border-l border-stone-900 lg:pl-10 space-y-4 font-mono text-[11px] text-stone-500 uppercase">
              <div>
                <span className="text-stone-300 block font-bold mb-1 tracking-wider">&raquo; ROLE MATRIX</span>
                <span className="text-[10px] text-stone-550 leading-relaxed block font-light">
                  Lead Interaction Design, Creative Technology, Sound Engineering, Visual Science.
                </span>
              </div>
              <div>
                <span className="text-stone-300 block font-bold mb-1 tracking-wider">&raquo; TIMING & DEPLOYMENT</span>
                <span className="text-[10px] text-stone-550 leading-relaxed block font-light">
                  AW26 Release Protocol, React Frame with Tailwind & Motion Engine, Cloud Run pods.
                </span>
              </div>
              <div>
                <span className="text-[#9d8d75] block font-bold mb-1 tracking-wider">&raquo; AWARD STATUS</span>
                <span className="text-[10px] text-stone-550 leading-relaxed block font-light flex items-center gap-1.5 font-bold">
                  <Award className="w-3.5 h-3.5 text-[#9d8d75] shrink-0" />
                  AWWWARDS SITE OF THE DAY PROTOTYPE
                </span>
              </div>
            </div>
          </div>
        </div>


        {/* MODULE 1: THE BRAND DESIGN SYSTEM */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-24 items-start text-left">
          
          {/* System Spec description */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9d8d75]" />
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#9d8d75] uppercase">VISUAL FOUNDATIONS</span>
            </div>

            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extralight text-stone-100 uppercase tracking-tight leading-none">
              Rigid <span className="font-serif italic font-light text-[#9d8d75]">Brand Science</span>
            </h2>

            <p className="text-stone-450 font-sans text-sm sm:text-base font-light leading-relaxed">
              We rejected generic web designs to return to brutal luxury principles: extreme white margins, asymmetrical text tables, and absolute focus on material texture. The design system relies on a high-contrast dark palette, balanced by elegant typography pairings representing both structural industrial tech and organic luxury.
            </p>

            <div className="p-4 bg-stone-950/45 border border-stone-900 rounded-[2px] font-mono text-[9px] text-stone-600 select-none space-y-1.5">
              <div className="text-stone-500 font-bold border-b border-stone-900 pb-2 mb-2 flex justify-between uppercase">
                <span>TYPOGRAPHY METRICS</span>
                <span>RATIO MODEL</span>
              </div>
              <div className="flex justify-between">
                <span>DISPLAY HEADINGS:</span>
                <span className="text-[#9d8d75]">INTER / TEXT-LIGHT SANS (4XL)</span>
              </div>
              <div className="flex justify-between">
                <span>EDITORIAL SERIFS:</span>
                <span className="text-[#9d8d75]">PLAYFAIR ITALIC MEDIUM</span>
              </div>
              <div className="flex justify-between">
                <span>INDEX METRICS:</span>
                <span className="text-stone-400">FIRA CODE MONO / LIGHT [9PX]</span>
              </div>
            </div>
          </div>

          {/* Color & Typography Showcase */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* COLOR CHIPS LIST */}
            <div className="space-y-4">
              <span className="font-mono text-[9px] text-stone-500 tracking-[0.2em] block uppercase select-none">
                01 / COUTURE SYSTEM THEME COLORS
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {colors.map((color) => (
                  <div 
                    key={color.name}
                    className="p-4 bg-stone-950/60 border border-stone-900 rounded-xl flex items-center justify-between gap-4 group hover:border-[#9d8d75]/30 transition-all cursor-pointer"
                    onClick={() => handleCopyColor(color.hex)}
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-lg border border-stone-800 shadow-inner shrink-0" 
                        style={{ backgroundColor: color.hex }}
                      />
                      <div className="text-left font-mono">
                        <span className="text-stone-200 block text-[10.5px] uppercase font-bold tracking-wider">{color.name}</span>
                        <span className="text-stone-600 block text-[9.5px] font-sans lowercase line-clamp-1">{color.usage}</span>
                      </div>
                    </div>

                    <button 
                      className="w-8 h-8 rounded-full bg-stone-900/40 border border-stone-850 hover:bg-stone-900 flex items-center justify-center text-stone-500 hover:text-stone-200 transition-all"
                      title="Copy Hex Code"
                    >
                      {copiedColor === color.hex ? (
                        <Check className="w-3.5 h-3.5 text-teal-400 animate-scale" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* TYPOGRAPHY CARD COMPOSITE */}
            <div className="bg-[#3e2a2c]/60 backdrop-blur-md border border-stone-850 rounded-xl p-6 text-left space-y-6">
              <span className="font-mono text-[9px] text-stone-550 block uppercase tracking-widest select-none">
                02 / ELEGANT EDITORIAL TYPOGRAPHY COMPOSURE
              </span>

              <div className="space-y-4">
                <div className="border-b border-stone-900 pb-4">
                  <span className="text-stone-650 font-mono text-[8px] block mb-1">DISP_SERIF_HEAD // ITALIC MEDIUM</span>
                  <p className="font-serif italic text-3xl sm:text-4xl text-[#9d8d75] font-light tracking-wide">
                    Atelier Atmospheric Essences
                  </p>
                </div>
                
                <div className="border-b border-stone-900 pb-4">
                  <span className="text-stone-650 font-mono text-[8px] block mb-1">DISP_SANS_HEAD // EXTRALIGHT EXTENDED</span>
                  <p className="font-sans text-2xl sm:text-3xl font-extralight text-stone-100 uppercase tracking-[0.3em] leading-none">
                    AÉTHER LUXURY SYSTEM
                  </p>
                </div>

                <div>
                  <span className="text-stone-650 font-mono text-[8px] block mb-1">DIAG_DATA // FIRA SYSTEM MONO</span>
                  <p className="font-mono text-[10px] text-stone-450 uppercase leading-relaxed tracking-wider">
                    MODULE STATUS: SYNCHRONIZED ARCHIVE // AW26 SERIES LEDGER OKAY // MILAN-TOKYO
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>


        {/* MODULE 2: INTERACTIVE DEVICE VIEWPORTS */}
        <div className="mb-24 text-center space-y-12">
          
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 bg-[#9d8d75]/10 border border-[#9d8d75]/20 px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9d8d75] animate-pulse" />
              <span className="font-mono text-[9px] tracking-widest text-[#9d8d75] uppercase font-bold">DEVICE SIMULATIONS AT WORK</span>
            </div>

            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extralight text-stone-100 uppercase tracking-tight">
              Responsive <span className="font-serif italic font-light text-[#9d8d75]">Viewport Science</span>
            </h2>

            <p className="text-stone-450 font-sans text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed">
              Experience the dual architecture. We mapped the lookbook across ultra wider layouts for cinema-grade desktops, alongside responsive thumb-optimized interaction grids on iPhones.
            </p>

            {/* Viewport Toggles */}
            <div className="flex items-center justify-center gap-3 pt-4">
              <button
                onClick={() => { playHeavyClick(); setViewportIndex(0); }}
                className={`px-5 py-2.5 rounded-full font-mono text-[10px] uppercase tracking-widest flex items-center gap-2 border cursor-pointer transition-colors ${
                  viewportIndex === 0 
                    ? 'bg-stone-100 border-white text-stone-950 font-bold' 
                    : 'bg-[#3e2a2c] border-stone-850 text-stone-400 hover:text-stone-200'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>MACBOOK SHOWCASE</span>
              </button>
              <button
                onClick={() => { playHeavyClick(); setViewportIndex(1); }}
                className={`px-5 py-2.5 rounded-full font-mono text-[10px] uppercase tracking-widest flex items-center gap-2 border cursor-pointer transition-colors ${
                  viewportIndex === 1 
                    ? 'bg-stone-100 border-white text-stone-950 font-bold' 
                    : 'bg-[#3e2a2c] border-stone-850 text-stone-400 hover:text-stone-200'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>NATIVE iOS APP</span>
              </button>
            </div>
          </div>

          {/* VIEW: DESKTOP SHOWCASE (MACBOOK PRO SIMULATOR) */}
          <AnimatePresence mode="wait">
            {viewportIndex === 0 && (
              <motion.div
                key="desktop-mockup"
                initial={{ opacity: 0, scale: 0.96, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -30 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-5xl mx-auto"
              >
                {/* Macbook Shell Wrapper Design */}
                <div className="relative w-full aspect-[16/10] bg-[#1e1315] p-3 rounded-2xl border-[3px] border-stone-800 shadow-[0_40px_100px_rgba(0,0,0,0.95)] overflow-hidden">
                  
                  {/* Outer Aluminium frame reflection */}
                  <div className="absolute top-0 bottom-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.015] to-transparent pointer-events-none z-20" />

                  {/* Macbook Notch bezel overlay */}
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-4 bg-stone-950 rounded-b-lg border-x border-b border-stone-900 z-30 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-850 block" />
                  </div>

                  {/* Screen Content */}
                  <div className="w-full h-full rounded-lg bg-[#24181a] border border-stone-850 overflow-hidden relative flex flex-col pt-3 pb-3">
                    
                    {/* Simulated OS Control Header */}
                    <div className="px-4 pb-2 border-b border-stone-900/60 flex justify-between items-center select-none font-mono text-[8px] text-stone-500">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-rose-500/80" />
                        <span className="w-2 h-2 rounded-full bg-amber-500/80" />
                        <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                        <span className="ml-1 text-stone-400">browser_secured_gate.html</span>
                      </div>
                      <div className="flex items-center gap-2 bg-stone-950 border border-stone-900 px-3 py-1 rounded-[2px] text-stone-450 uppercase tracking-widest lowercase">
                        https://aetheratelier.org/inventory
                      </div>
                      <div>SEC_SSL ON</div>
                    </div>

                    {/* Desktop simulation contents */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-none relative">
                      
                      {/* Virtual Lookbook Card Display with hover reflections */}
                      <div className="grid grid-cols-3 gap-3">
                        {PRODUCTS.slice(0, 3).map((p, idx) => (
                          <div 
                            key={p.id}
                            className="bg-stone-950/70 border border-stone-900/80 rounded p-2.5 text-left relative overflow-hidden group/desk cursor-pointer"
                          >
                            <div className="aspect-[3/4] bg-stone-900 rounded-sm mb-2 overflow-hidden relative border border-stone-950">
                              <img src={p.image} alt={p.name} className="w-full h-full object-cover filter brightness-[85%] grayscale-[10%]" referrerPolicy="no-referrer" />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                              <span className="absolute bottom-2 left-2.5 font-mono text-[7px] text-stone-450 uppercase tracking-widest">AÉ_SKU_{idx + 1}</span>
                            </div>

                            <div className="flex justify-between items-start">
                              <h4 className="font-sans text-[10px] font-light text-stone-200 tracking-wider uppercase">{p.name}</h4>
                              <span className="font-mono text-[10px] text-[#9d8d75] font-semibold">${p.price}</span>
                            </div>
                            <p className="font-sans text-[8.5px] text-stone-500 line-clamp-1 mt-1 uppercase">{p.description}</p>
                          </div>
                        ))}
                      </div>

                      {/* Editorial branding statement banner inside simulated desktop screen */}
                      <div className="bg-[#3e2a2c] border border-stone-900 rounded p-6 flex justify-between items-center text-left">
                        <div className="space-y-1">
                          <p className="font-mono text-[7.5px] text-[#9d8d75] tracking-widest uppercase">THE AW26 ATMOSPHERE JOURNALS</p>
                          <h3 className="font-sans text-lg font-light text-stone-100 uppercase tracking-wider">Metals Meet Fluid Botanical Form</h3>
                        </div>

                        <button className="px-5 py-2.5 bg-stone-100 hover:bg-white text-stone-950 font-mono text-[8px] font-bold tracking-widest uppercase rounded-sm">
                          ACCESS COLLECTION RECORD
                        </button>
                      </div>

                    </div>

                  </div>

                </div>

                {/* Base of laptop wrapper */}
                <div className="w-[107%] -ml-[3.5%] h-5 bg-[#1e1e1f] border-t border-stone-600 rounded-b-xl shadow-2xl relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-1.5 bg-stone-850 rounded-b-lg" />
                </div>
              </motion.div>
            )}

            {viewportIndex === 1 && (
              <motion.div
                key="mobile-mockup"
                initial={{ opacity: 0, scale: 0.96, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -30 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-[340px] mx-auto"
              >
                {/* Realistic iOS simulator (iPhone 15 frame size replica) */}
                <div className="relative w-full aspect-[9/19.5] rounded-[52px] border-[5.5px] border-stone-800 bg-[#1e1315] p-2.5 shadow-[0_35px_80px_rgba(0,0,0,0.95)] z-10 overflow-hidden text-left">
                  
                  {/* Reflective shine edge */}
                  <div className="absolute top-0 bottom-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/[0.015] to-transparent pointer-events-none z-45" />

                  {/* Top Status Bar indicator */}
                  <div className="absolute top-2.5 inset-x-7 h-6 z-40 flex justify-between items-center text-stone-300 font-sans font-bold text-[10.5px] tracking-wider px-2 select-none pointer-events-none">
                    <div>12:00</div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[9px]">5G</span>
                      <div className="w-2.5 h-1.5 bg-stone-300 rounded-[1px]" />
                    </div>
                  </div>

                  {/* Dynamic Island bar pill */}
                  <div className="absolute top-[16px] left-1/2 -translate-x-1/2 z-45 pointer-events-none select-none">
                    <div className="w-[100px] h-[18px] bg-stone-950 rounded-full border border-stone-900 flex items-center justify-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9d8d75] animate-pulse"></span>
                      <span className="font-mono text-[6.5px] text-stone-500 tracking-wider uppercase font-bold">AÉTHER</span>
                    </div>
                  </div>

                  {/* Inside application system frame */}
                  <div className="w-full h-full rounded-[44px] bg-[#3e2a2c] border border-stone-850 overflow-hidden relative flex flex-col justify-between pt-9 pb-5 select-none">
                    
                    <div className="px-4 py-3 flex justify-between items-center border-b border-stone-900/60">
                      <span className="font-sans text-[11px] font-light tracking-[0.45em] text-stone-200">AÉ_AW26</span>
                      <span className="font-mono text-[7px] text-emerald-400 bg-emerald-950/20 px-1.5 py-0.5 border border-emerald-900/50 rounded-sm">STUDIO ACTIVE</span>
                    </div>

                    <div className="flex-1 p-3 overflow-y-auto scrollbar-none space-y-4">
                      
                      {/* Interactive Mobile look item */}
                      <div className="aspect-[3/3.8] bg-[#150d0f] rounded-xl overflow-hidden border border-stone-850相对 p-2 flex flex-col justify-end">
                        <img src={PRODUCTS[0].image} alt="lookbook design" className="absolute inset-0 w-full h-full object-cover filter brightness-[75%] grayscale-[10%]" referrerPolicy="no-referrer" />
                        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent" />
                        
                        <div className="relative z-10 text-left">
                          <span className="font-mono text-[7.5px] text-[#9d8d75] tracking-widest uppercase block mb-0.5">AW26 ATELIER CODES</span>
                          <h4 className="font-sans text-[12.5px] font-extralight text-stone-100 uppercase tracking-widest">{PRODUCTS[0].name}</h4>
                        </div>
                      </div>

                      {/* Diagnostic status cards within mobile replica container */}
                      <div className="p-3 bg-stone-950/50 border border-stone-900/80 rounded-lg text-left font-mono text-[7.5px] text-stone-500 space-y-1">
                        <p>SYSTEM PROTOCOL: DIRECT SYNC</p>
                        <p>MICRO AUDIO CASINGS: VERIFIED EMIT</p>
                        <p className="text-teal-400 font-semibold">&bull; INTEGRATION SUCCESS WITH CLOUD INTERS</p>
                      </div>

                    </div>

                    {/* Apple indicator Home slider bar */}
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-28 h-1 rounded-full bg-stone-700" />
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>


        {/* MODULE 3: THE INTERACTIONS / ANIMATIONS SPECIFICATION GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-24 items-center text-left">
          
          {/* Active Preset triggers options */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9d8d75]" />
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#9d8d75] uppercase font-bold">INTERACTIVES SPECIFICATION</span>
            </div>

            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extralight text-stone-100 uppercase tracking-tight leading-none">
              Awwwards <span className="font-serif italic font-light text-[#9d8d75]">Spring Physics</span>
            </h2>

            <p className="text-stone-450 font-sans text-sm sm:text-base font-light leading-relaxed">
              We replaced static frames with custom harmonic-motion physics curves. Play with the presets block to trigger simulation frames and test real dynamic coefficients mapped within the Lookbook.
            </p>

            {/* Elastic Preset Cards toggler */}
            <div className="space-y-3">
              <span className="font-mono text-[8.5px] text-stone-550 block uppercase tracking-widest">SELECT PHYSICAL COEFFICIENT PROTOCOL:</span>
              <div className="grid grid-cols-1 gap-2.5">
                {[
                  { id: 'spring', title: 'LUXURY ELASTIC SPRING', desc: 'Stiffness: 450, Damping: 32, Mass: 0.95', details: 'Used for cart sliders, active look modal expansions' },
                  { id: 'glide', title: 'CINEMATIC FLUID VELOCITY', desc: 'Stiffness: 150, Damping: 26', details: 'Applied across main site load fades and hero entries' },
                  { id: 'micro', title: 'MECHANICAL TACTILE CLICK', desc: 'Stiffness: 650, Damping: 15 (Ultra low delay)', details: 'Mapped directly to haptics haptic knobs & swatch selections' }
                ].map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => { playMechanicalTick(); setAnimationPreset(preset.id as any); }}
                    className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all flex justify-between items-center group ${
                      animationPreset === preset.id 
                        ? 'border-[#9d8d75] bg-[#9d8d75]/8 text-stone-100' 
                        : 'border-stone-900 bg-stone-950/40 text-stone-400 hover:border-stone-850 hover:bg-stone-950/80'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <span className="font-mono text-[10.5px] font-bold block uppercase tracking-wider">{preset.title}</span>
                      <span className="font-mono text-[8px] text-stone-550 block lowercase">{preset.desc}</span>
                      <span className="font-sans text-[9px] text-stone-500 block uppercase tracking-wide">{preset.details}</span>
                    </div>

                    <ChevronRight className={`w-4 h-4 text-stone-600 transition-transform ${animationPreset === preset.id ? 'translate-x-[2px] text-[#9d8d75]' : ''}`} />
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Core Interactive Sandbox Preview Frame */}
          <div className="lg:col-span-7">
            <div className="bg-[#090A0C]/50 backdrop-blur-xl border border-stone-850 rounded-xl p-8 sm:p-12 relative overflow-hidden flex flex-col items-center justify-center text-center shadow-[0_24px_55px_rgba(0,0,0,0.95)]">
              
              <div className="absolute top-4 left-4 font-mono text-[8.5px] text-stone-600 uppercase tracking-widest">
                HARMONIC CURVE OSCILLOSCOPE PREVIEW
              </div>

              {/* Glowing decorative indicator */}
              <div className="absolute top-4 right-4 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping" />
                <span className="font-mono text-[8px] text-stone-500 uppercase">ONLINE DIALS</span>
              </div>

              {/* DEMO TARGET OBJECT PANEL */}
              <div className="w-56 h-56 rounded-full border border-dashed border-stone-800 flex items-center justify-center relative mb-10 mt-6 pointer-events-none select-none">
                
                {/* Visual grid behind box */}
                <div className="absolute w-[80%] h-[1px] bg-stone-900/40" />
                <div className="absolute h-[80%] w-[1px] bg-stone-900/40" />

                <AnimatePresence mode="popLayout">
                  {!isPlayingDemo ? (
                    <motion.div
                      key="live-target-idle"
                      layoutId="simulation-box"
                      className="w-24 h-24 rounded-2xl bg-[#090A0C] border border-[#9d8d75]/50 flex items-center justify-center shadow-lg relative"
                    >
                      <Layers className="w-6 h-6 text-[#9d8d75] opacity-50" />
                      
                      {/* Sub alignment markers */}
                      <div className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t border-l border-[#9d8d75]/40" />
                      <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b border-r border-[#9d8d75]/40" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="live-target-active"
                      layoutId="simulation-box"
                      initial={{ 
                        scale: animationPreset === 'spring' ? 0.45 : 0.85, 
                        rotate: animationPreset === 'spring' ? -45 : 90,
                        opacity: 0.1
                      }}
                      animate={{ 
                        scale: 1, 
                        rotate: 0,
                        opacity: 1
                      }}
                      transition={{ 
                        type: "spring",
                        stiffness: animationPreset === 'spring' ? 450 : animationPreset === 'micro' ? 650 : 150,
                        damping: animationPreset === 'spring' ? 32 : animationPreset === 'micro' ? 15 : 26,
                        mass: 0.95
                      }}
                      className="w-24 h-24 rounded-2xl bg-stone-100 border border-white text-stone-950 flex items-center justify-center shadow-[0_22px_45px_rgba(255,255,255,0.12)] relative"
                    >
                      <Sparkles className="w-6 h-6 text-stone-950 animate-pulse" />
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

              {/* Interactive trigger buttons */}
              <div className="space-y-3.5 w-full max-w-sm">
                <button
                  onClick={triggerAnimationDemo}
                  className="w-full py-3.5 bg-stone-100 hover:bg-white text-stone-950 font-mono text-[9.5px] tracking-widest uppercase font-bold rounded-lg shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer select-none"
                  id="sandbox-test-trigger-btn"
                >
                  <Play className="w-4 h-4 text-stone-950 shrink-0" />
                  <span>TRIGGER PHYSICAL DIAL EXPANSION</span>
                </button>
                
                <p className="font-mono text-[8px] text-stone-600 leading-normal uppercase">
                  ACTIVE PRESET SPECIFICATION STATUS: CLUSTER SYNCS &bull; READY TO DISPATCH EMITS
                </p>
              </div>

            </div>
          </div>

        </div>


        {/* MODULE 4: THE COMPONENT SPECIFICATION SHEETS */}
        <div className="mb-24 text-left space-y-12">
          
          <div className="border-b border-stone-900 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div className="space-y-2">
              <span className="font-mono text-[9px] text-[#9d8d75] tracking-[0.2em] font-bold block uppercase">
                04 / ATELIER MICRO DIAGRAMS
              </span>
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extralight text-stone-100 uppercase tracking-tight">
                Component <span className="font-serif italic font-light text-[#9d8d75]">Blueprint Index</span>
              </h2>
            </div>

            <p className="text-stone-550 font-sans text-sm font-light max-w-sm lowercase leading-normal">
              Every interface asset, haptic audio controller, and secure alert card features optimized grid geometries, minimizing memory footprint and rendering latencies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-[10.5px] text-stone-500 uppercase">
            
            {/* Sheet 1: Interactive Audio Dial Blueprint */}
            <div className="p-6 bg-[#090a0c]/40 border border-stone-900/80 rounded-xl space-y-6 flex flex-col justify-between group hover:border-stone-850/80 transition-colors">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-stone-600 border-b border-stone-900 pb-2 mb-2 select-none">
                  <span>ATELIER FILE: DIAG_AUDIO_01</span>
                  <span>SIZE: 8.5KB</span>
                </div>

                <div className="space-y-2 text-left">
                  <span className="text-stone-200 block font-bold tracking-wider">Haptic Synthesizer Dials</span>
                  <p className="font-sans text-[11px] text-stone-500 leading-relaxed normal-case font-light">
                    An in-house sound synthesizer utility mapping micro acoustic frequencies (taps, heavy lock clicks, and slide transitions) to give buttons a physical weight.
                  </p>
                </div>
              </div>

              {/* Fine graphical representation */}
              <div className="p-3 bg-stone-950/60 border border-stone-900 rounded-[2px] font-mono text-[8px] text-stone-600 space-y-1 select-none pointer-events-none">
                <div className="flex justify-between text-stone-550">
                  <span>INPUT DIALS:</span>
                  <span className="text-teal-400">CONNECT</span>
                </div>
                <div className="flex justify-between">
                  <span>FREQ SHIFT REGISTER:</span>
                  <span>1400Hz - 2200Hz</span>
                </div>
                <div className="flex justify-between">
                  <span>LATENCY SPEED:</span>
                  <span>&lt;0.012MS OKAY</span>
                </div>
              </div>
            </div>

            {/* Sheet 2: Glassmorphic Modal Specifications */}
            <div className="p-6 bg-[#090a0c]/40 border border-stone-900/80 rounded-xl space-y-6 flex flex-col justify-between group hover:border-stone-850/80 transition-colors">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-stone-600 border-b border-stone-900 pb-2 mb-2 select-none">
                  <span>ATELIER FILE: V_CARD_GLASS</span>
                  <span>SIZE: 12.1KB</span>
                </div>

                <div className="space-y-2 text-left">
                  <span className="text-stone-200 block font-bold tracking-wider">Reflective Glass Layers</span>
                  <p className="font-sans text-[11px] text-stone-500 leading-relaxed normal-case font-light">
                    Utilizes a sophisticated mix of frosted glass backdrops coupled with multi-layered linear reflection lines to give menus the tactile feel of polished glass lenses.
                  </p>
                </div>
              </div>

              {/* Fine graphical representation */}
              <div className="p-3 bg-stone-950/60 border border-stone-900 rounded-[2px] font-mono text-[8px] text-stone-600 space-y-1 select-none pointer-events-none">
                <div className="flex justify-between text-stone-550">
                  <span>BLUR COEFF R:</span>
                  <span>24px BACKDROP</span>
                </div>
                <div className="flex justify-between">
                  <span>BORDER BIND:</span>
                  <span>1px ZINC_MICA MAPPED</span>
                </div>
                <div className="flex justify-between">
                  <span>SHADOW BLEND:</span>
                  <span>95% OPT_CHARCOAL SHADE</span>
                </div>
              </div>
            </div>

            {/* Sheet 3: Verification signature registry */}
            <div className="p-6 bg-[#090a0c]/40 border border-stone-900/80 rounded-xl space-y-6 flex flex-col justify-between group hover:border-stone-850/80 transition-colors">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-stone-600 border-b border-stone-900 pb-2 mb-2 select-none">
                  <span>ATELIER FILE: LEG_SEC_AUTH</span>
                  <span>SIZE: 5.4KB</span>
                </div>

                <div className="space-y-2 text-left">
                  <span className="text-stone-200 block font-bold tracking-wider">RSA-4096 Secure Ledger</span>
                  <p className="font-sans text-[11px] text-stone-500 leading-relaxed normal-case font-light">
                    Dispatches cryptographically verified signature allocations directly into user caches upon booking look commissions, ensuring secure exclusive collections ownership.
                  </p>
                </div>
              </div>

              {/* Fine graphical representation */}
              <div className="p-3 bg-stone-950/60 border border-stone-900 rounded-[2px] font-mono text-[8px] text-stone-600 space-y-1 select-none pointer-events-none">
                <div className="flex justify-between text-stone-550">
                  <span>PLAINTEXT BIND:</span>
                  <span>RSA-OAEP HASH</span>
                </div>
                <div className="flex justify-between">
                  <span>SYNC CO-REG:</span>
                  <span className="text-teal-400">SECURE OKAY</span>
                </div>
                <div className="flex justify-between">
                  <span>INTEGRITY BIND:</span>
                  <span>AES-GCM ARCH ALIGN</span>
                </div>
              </div>
            </div>

          </div>

        </div>


        {/* MODULE 5: THE TZENIX PREMIUM SIGNATURE CLOSING CARD */}
        <div className="relative border border-stone-900/80 rounded-2xl bg-gradient-to-r from-stone-950/90 to-[#040405] p-8 sm:p-14 text-center overflow-hidden z-10">
          
          {/* Aesthetic grid alignments and elements */}
          <div className="absolute inset-0 opacity-[0.012] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] z-0"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="font-mono text-[9px] text-[#9d8d75] tracking-[0.3em] font-bold block uppercase select-none">
              TZENIX PREMIUM PORTFOLIO WORK
            </span>

            <h3 className="font-sans text-3xl sm:text-5xl font-extralight text-stone-100 uppercase tracking-tight leading-none">
              Atelier Perfection <br />
              Within <span className="font-serif italic font-light text-[#9d8d75]">Global Caches</span>
            </h3>

            <p className="text-stone-400 font-sans text-xs sm:text-sm font-light leading-relaxed max-w-lg mx-auto uppercase tracking-wider">
              We continue to iterate, polish, and synthesize layout mathematics to bring physical craft aesthetics into high-end immersive digital spaces.
            </p>

            {/* Quick links footer details signature */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-6 border-t border-stone-900/60 font-mono text-[9px] text-stone-600 uppercase select-none">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#9d8d75]" />
                LEDGER COMPILATION: SUCCESS
              </span>
              <span>&bull;</span>
              <span>VERIFIED AGENT STATUS: ONLINE ALIGNED</span>
              <span>&bull;</span>
              <span>DESIGNED BY TZENIX DIGITAL ATELIER</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
