import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, Sparkles, Shield, Cpu, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
import { playHeavyClick, playMechanicalTick } from '../utils/audio';

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
  avatar: string;
  commissionType: string;
  commissionSku: string;
  completionDate: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'review-1',
    name: 'Alexander Vane',
    role: 'Principal Architectural Director',
    location: 'Basel, Switzerland',
    quote: 'The structural balance of the M-01 Voyager build is absolute. Having carried it through seasonal architectural site inspects across three continents, the grain calfskin has developed a flawless, custom-formed micro-patina that accentuates its geometry.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    commissionType: 'M-01 Voyager Bag Custom Commission',
    commissionSku: 'AW26-VOY-01',
    completionDate: 'OCT 2025'
  },
  {
    id: 'review-2',
    name: 'Seraphina Sterling',
    role: 'Fine Arts Catalog Curator',
    location: 'London, United Kingdom',
    quote: 'Olfactory geometry in crystalline glass form. F-07 Ambre Obsidien is not a fragrance—it is a spatial sensory capsule. The amber scent interacts with environmental temperature variations in a way that feels organic and non-evaporative.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    commissionType: 'F-07 Fine Fragrance Capsule',
    commissionSku: 'AW26-NOI-07',
    completionDate: 'JAN 2026'
  },
  {
    id: 'review-3',
    name: 'Marcus Kaito',
    role: 'Industrial Product Lead',
    location: 'Tokyo, Japan',
    quote: 'The G-09 Titanium sunglasses set a brand new weight limit benchmark. At exactly 12 grams, they rest with absolute weightless symmetry. The hand-polished beta-titanium finishes resist tensile strain far beyond typical commercial specifications.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&w=300&q=80',
    commissionType: 'G-09 Titanium Shield Sunglasses',
    commissionSku: 'AW26-GLA-09',
    completionDate: 'MAR 2026'
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const handleNext = () => {
    playMechanicalTick();
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    playMechanicalTick();
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const currentTestimonial = TESTIMONIALS[activeIndex];

  return (
    <section id="atelier-testimonials" className="relative py-28 sm:py-36 px-4 sm:px-8 bg-gradient-to-b from-[#040405] via-[#090A0C] to-[#0B0C0E] border-t border-stone-900 overflow-hidden">
      
      {/* Background cinematic gold/beige glowing orbs mimicking luxury environment lighting */}
      <div className="absolute top-[35%] left-1/4 w-[750px] h-[750px] rounded-full bg-gradient-to-tr from-[#9d8d75]/3 to-transparent blur-[160px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-10 w-[600px] h-[600px] rounded-full bg-stone-900/10 blur-[130px] pointer-events-none z-0" />

      {/* Decorative vertical lines representing luxury layout alignment */}
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-stone-850/20 to-transparent hidden xl:block" />

      {/* Grid line header HUD */}
      <div className="max-w-7xl mx-auto w-full flex justify-between font-mono text-[9px] text-stone-600 select-none pointer-events-none mb-16 z-10">
        <span className="tracking-widest uppercase">REGISTRY ENFORCEMENT // SATISFACTION SUITE</span>
        <span className="tracking-widest uppercase">CO-REG ARCHIVAL COMMISSIONS</span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER BLOCK */}
        <div className="mb-20 flex flex-col lg:flex-row lg:items-end justify-between border-b border-stone-900 pb-12 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9d8d75] animate-pulse"></span>
              <p className="font-mono text-xs tracking-[0.3em] text-[#9d8d75] uppercase">ATELIER STABILITY INDEX</p>
              <div className="w-6 h-[1px] bg-stone-850"></div>
              <span className="font-mono text-[9px] text-teal-400 tracking-wider uppercase font-semibold flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-teal-450 animate-ping"></span>
                ATELIER VERIFIED REVIEWS
              </span>
            </div>
            
            <h2 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extralight text-stone-100 tracking-tight leading-none uppercase">
              REPORTS OF <span className="font-serif italic font-light text-[#9d8d75]">QUIET INTEGRITY</span>
            </h2>
            
            <p className="mt-5 text-[#a4a4ab] text-sm sm:text-base font-light leading-relaxed max-w-xl">
              Authentic reviews curated from verified commission holders. Relaying structural feedback back into active product development registers.
            </p>
          </div>

          {/* Minimal slider paging indicator in HUD feel */}
          <div className="flex items-center gap-4 font-mono text-[10px] text-stone-500 uppercase tracking-widest self-start lg:self-auto">
            <span>REGISTRY CHANNELS</span>
            <div className="flex gap-1.5">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { playMechanicalTick(); setActiveIndex(i); }}
                  className={`h-1 rounded-full transition-all cursor-pointer ${activeIndex === i ? 'w-6 bg-[#9d8d75]' : 'w-1.5 bg-stone-800'}`}
                  id={`review-indicator-${i}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* COMPOSITE STRUCTURE MAIN GRID DISPLAY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* COLUMN 1: THE ACTIVE SINGLE FEATURED CUSTOMER QUOTE PANEL (LARGE GLOW CARD) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="bg-[#090A0C]/55 backdrop-blur-lg border border-stone-850/80 rounded-lg p-6 sm:p-10 relative overflow-hidden flex flex-col justify-between min-h-[420px] shadow-[0_20px_60px_rgba(0,0,0,0.95)]">
              
              {/* Backlight gold glow projection */}
              <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-gradient-to-bl from-[#9d8d75]/5 to-transparent blur-[75px] pointer-events-none" />

              {/* Verified badge top row */}
              <div className="flex items-center justify-between font-mono text-[9px] text-stone-500 uppercase tracking-widest mb-8 select-none border-b border-stone-900/60 pb-4">
                <span className="flex items-center gap-1.5 text-stone-400">
                  <Shield className="w-3.5 h-3.5 text-teal-400" />
                  VERIFIED PATTERN VALUATION CODES
                </span>
                <span className="text-[#9d8d75] font-semibold">{currentTestimonial.commissionSku}</span>
              </div>

              {/* Large quote mark styling paired on background */}
              <div className="relative">
                <Quote className="absolute -left-3 -top-6 w-14 h-14 text-stone-900/40 -z-10 pointer-events-none font-extralight" />
                
                {/* 5 gold stars rating bar with elegant typography */}
                <div className="flex gap-1 mb-5 items-center select-none">
                  {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-[#9d8d75] fill-[#9d8d75]" />
                  ))}
                  <span className="font-mono text-[8.5px] text-stone-500 uppercase tracking-widest ml-2">AW26-GRADE/A*</span>
                </div>

                <p className="font-sans text-xl sm:text-2xl font-extralight text-stone-100 italic tracking-wide leading-relaxed uppercase pr-4">
                  “{currentTestimonial.quote}”
                </p>
              </div>

              {/* User Portrait credentials box */}
              <div className="mt-10 pt-6 border-t border-stone-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-stone-800 bg-stone-950">
                    <img 
                      src={currentTestimonial.avatar} 
                      alt={currentTestimonial.name} 
                      className="w-full h-full object-cover filter grayscale"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-stone-200 uppercase tracking-widest leading-none">
                      {currentTestimonial.name}
                    </h3>
                    <p className="font-mono text-[8.5px] text-[#9d8d75] uppercase tracking-widest mt-1">
                      {currentTestimonial.role} &bull; <span className="text-stone-500">{currentTestimonial.location}</span>
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handlePrev}
                    className="w-10 h-10 rounded-full border border-stone-850 hover:bg-stone-900/40 hover:text-stone-100 text-stone-400 flex items-center justify-center transition-all bg-stone-950/60 backdrop-blur-sm cursor-pointer"
                    id="prev-review-btn"
                  >
                    <ChevronLeft className="w-4.5 h-4.5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="w-10 h-10 rounded-full border border-stone-850 hover:bg-stone-900/40 hover:text-stone-100 text-stone-400 flex items-center justify-center transition-all bg-stone-950/60 backdrop-blur-sm cursor-pointer"
                    id="next-review-btn"
                  >
                    <ChevronRight className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* COLUMN 2: TWO COMPACT REVIEWS FEEDS (INTERACTIVE GLASS COLUMN LAYOUT WITH HOVER GLOW) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {TESTIMONIALS.map((t, idx) => {
              const matchesActive = activeIndex === idx;
              const isHovered = hoveredCardId === t.id;

              return (
                <motion.div
                  key={t.id}
                  onClick={() => { playHeavyClick(); setActiveIndex(idx); }}
                  onMouseEnter={() => { playMechanicalTick(); setHoveredCardId(t.id); }}
                  onMouseLeave={() => setHoveredCardId(null)}
                  whileHover={{ y: -4 }}
                  className={`relative p-5 rounded-lg border backdrop-blur-md cursor-pointer transition-all duration-500 flex flex-col justify-between ${
                    matchesActive 
                      ? 'bg-[#111215]/35 border-[#9d8d75]/60 shadow-[0_15px_30px_rgba(157,141,117,0.05)]' 
                      : 'bg-[#090A0C]/50 border-stone-850 hover:border-stone-700/80 hover:bg-[#0B0C0E]/70 shadow-[0_15px_30px_rgba(0,0,0,0.8)]'
                  }`}
                  id={`review-card-sidebar-${t.id}`}
                >
                  
                  {/* Hover ambient beige sparkle glow */}
                  <div className={`absolute inset-0 bg-radial from-[#9d8d75]/3 via-transparent to-transparent opacity-0 transition-opacity duration-750 rounded-lg pointer-events-none ${isHovered ? 'opacity-100' : ''}`} />

                  {/* Micro header info bar */}
                  <div className="flex items-center justify-between font-mono text-[8px] text-stone-500 uppercase tracking-widest mb-3 select-none">
                    <span className="flex items-center gap-1.2 font-semibold">
                      <span className={`w-1 h-1 rounded-full ${matchesActive ? 'bg-teal-400 animate-pulse' : 'bg-stone-700'}`} />
                      COMMISSIONED ITEM
                    </span>
                    <span className="text-[7.5px] text-stone-600">AW26-REC-0{idx + 1}</span>
                  </div>

                  <div>
                    <h4 className="font-sans text-[11px] font-bold text-stone-300 uppercase tracking-wider mb-1">
                      {t.commissionType}
                    </h4>
                    
                    <p className="text-stone-400 font-sans text-xs font-light line-clamp-2 uppercase leading-snug">
                      “{t.quote}”
                    </p>
                  </div>

                  {/* Bottom credential mini row */}
                  <div className="flex items-center justify-between pt-3 border-t border-stone-900/50 mt-3 select-none">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full overflow-hidden border border-stone-900">
                        <img 
                          src={t.avatar} 
                          alt={t.name}
                          className="w-full h-full object-cover filter grayscale"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <span className="font-sans text-[9px] font-semibold text-stone-200 uppercase tracking-widest">{t.name}</span>
                    </div>

                    <span className="font-mono text-[7px] text-stone-600 uppercase">{t.completionDate}</span>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Small technical credentials strip */}
        <div className="mt-16 pt-8 border-t border-stone-900/60 flex flex-col sm:flex-row items-center justify-between font-mono text-[9px] text-stone-600 uppercase tracking-widest gap-4 select-none pointer-events-none">
          <span className="flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5 text-[#9d8d75]" />
            LEDGER COMMISSIONS TRUST METRICS OKAY
          </span>
          <span className="flex items-center gap-4">
            <span className="font-semibold text-teal-400 font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping" />
              COMMISSION ENGINE ONLINE
            </span>
            <span>&copy; AW26-27 GENERAL VERIFICATIONS</span>
          </span>
        </div>

      </div>
    </section>
  );
}
