import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Sparkles, Compass, Shield, Anchor, Heart, Cpu, ArrowDown } from 'lucide-react';
import { playHeavyClick, playMechanicalTick } from '../utils/audio';

export default function BrandStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePhilosophyTab, setActivePhilosophyTab] = useState<'provenance' | 'sustainability' | 'permanence'>('provenance');

  // Parallax scrolling effects for true cinematic depth representation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const textY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.1, 0.25, 0.1]);

  const PHILOSOPHIES = [
    {
      id: 'provenance',
      title: '01 / Origin & Provenance',
      phrase: 'Traceable raw materiality.',
      body: 'Every Aéther artifact originates inside historical European and Asian family-owned guilds. Our full-grain calfskin leather is sourced from a Gold-Rated Italian tannery that operates exclusively on zero-waste upcycling. Our frames are hand-sculpted in Sabae, Japan, under strict traditional watchmaker precision standards blocks.',
      metricLabel: 'METRIC REPORT',
      metricVal: '100% RECOVERABLE WATER SYSTEMS'
    },
    {
      id: 'sustainability',
      title: '02 / Circular Synthesis',
      phrase: 'Elegance without footprint.',
      body: 'Design must outlive trends. We reject planned obsolescence in favor of lifetime structural repairability. Our active materials rely heavily on plant-derived bio-acetates, Japanese beta-titanium alloy, and zero-carbon certified wool fibers. Every purchase secures a lifelong archival registration in our digital tracking ledger.',
      metricLabel: 'CIRCULAR GRADE',
      metricVal: 'AAT-98 ARCHIVAL DURABILITY RATING'
    },
    {
      id: 'permanence',
      title: '03 / Quiet Permanence',
      phrase: 'Silencing the consumer cycle.',
      body: 'Aéther stands for quiet anti-hyper-commercialism. We believe in possession optimization—having very few, incredibly high-caliber structures that coordinate seamlessly across lifetimes. We launch select numbered commissions rather than seasonal fast fashion drops. In silence, the true character of form emerges.',
      metricLabel: 'LIFESPAN PROMISE',
      metricVal: 'GUARANTEED REPAIR & INTAKE SERVICE'
    }
  ];

  return (
    <section 
      ref={containerRef}
      id="brand-philosophy-story" 
      className="relative py-28 sm:py-36 px-4 sm:px-8 bg-gradient-to-b from-[#060607] via-[#090A0C] to-[#040405] border-t border-stone-900 overflow-hidden"
    >
      
      {/* Dynamic cinematic spotlights and glass glowing flares */}
      <motion.div 
        style={{ opacity: glowOpacity }}
        className="absolute top-1/3 left-10 w-[700px] h-[700px] rounded-full bg-[#9d8d75]/3 blur-[160px] pointer-events-none z-0"
      />
      <div className="absolute bottom-1/4 right-10 w-[550px] h-[550px] rounded-full bg-stone-900/15 blur-[130px] pointer-events-none z-0"></div>

      {/* Ambient micro-grid mesh layout line */}
      <div className="absolute inset-x-0 top-0 h-full opacity-[0.01] pointer-events-none bg-[radial-gradient(#808080_1px,transparent_1px)] [background-size:24px_24px] z-0"></div>

      {/* Section HUD headers */}
      <div className="max-w-7xl mx-auto w-full flex justify-between font-mono text-[9px] text-stone-600 select-none pointer-events-none mb-16 z-10">
        <span className="tracking-widest uppercase">SECTION 03 // STORY MODULE AW26</span>
        <span className="tracking-widest uppercase">THE CHRONICLES OF FORM</span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* PART 1: CINEMATIC HERO STORYTELLING BLOCK */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-32">
          
          {/* Left Column: Intimate Text (Apple-style emotional editorial typography) */}
          <div className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
            
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9d8d75] animate-pulse"></span>
              <p className="font-mono text-xs tracking-[0.3em] text-[#9d8d75] uppercase">MANIFESTO OF SILENCE</p>
              <div className="w-6 h-[1px] bg-stone-850"></div>
              <span className="font-mono text-[8.5px] text-stone-500 uppercase tracking-widest">ESTABLISHED MILAN-SABAE</span>
            </div>

            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extralight tracking-tight text-stone-100 uppercase leading-[1.1] mb-6 max-w-xl">
              We seek the <span className="font-serif italic font-light text-[#9d8d75] tracking-wide">uncompromised</span> space where utility merges into abstract art form.
            </h2>

            <p className="text-stone-400 font-sans text-sm sm:text-base font-light max-w-lg leading-relaxed mb-6">
              Aéther Atelier was born from a mutual disgust with disposable product lifecycles. We asked ourselves a singular question: Could we sculpt structural bags, eyewear, and fine sensory atmospheres with the absolute precision of a master mechanical architect, yet keep the soul entirely organic?
            </p>

            <p className="text-stone-500 font-sans text-xs sm:text-sm font-light max-w-lg leading-relaxed mb-8 uppercase tracking-wide">
              “Our pieces do not beg for attention. They command presence purely through quiet, non-negotiable fabrication standards and heavy structural material boundaries.”
            </p>

            {/* Founder Signature card detailing */}
            <div className="flex items-center gap-4 pt-6 border-t border-stone-900/60 max-w-md">
              <div className="w-11 h-11 rounded-full overflow-hidden bg-stone-900 border border-stone-800">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" 
                  alt="Founder Portrait" 
                  className="w-full h-full object-cover filter grayscale"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="font-sans text-xs font-semibold text-stone-200 uppercase tracking-widest">DR. ELLENA STARK</h4>
                <p className="font-mono text-[8.5px] text-stone-500 uppercase tracking-widest">LIFETIME ATELIER DESIGN DIRECTOR & ARCHITECT</p>
              </div>
            </div>

          </div>

          {/* Right Column: Floating Luxury Parallax Image Collage */}
          <div className="lg:col-span-6 relative aspect-[5/6] w-full flex items-center justify-center min-h-[440px] order-1 lg:order-2">
            
            {/* Visual Backlayer base image frame */}
            <motion.div 
              style={{ y: imgY }}
              className="absolute w-4/5 aspect-[4/5] bg-stone-900 rounded-lg overflow-hidden border border-stone-850/80 shadow-[0_25px_60px_rgba(0,0,0,0.95)]"
            >
              <div className="absolute inset-0 bg-[#0C0D11]/15 z-10 pointer-events-none" />
              <img 
                src="https://images.unsplash.com/photo-1513829096999-497860229414?auto=format&fit=crop&w=900&q=80" 
                alt="Aéther Abstract Space Atelier" 
                className="w-full h-full object-cover grayscale brightness-50contrast-125 hover:scale-105 transition-all duration-[2s]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent z-11 pointer-events-none" />
              
              {/* Bottom tag metrics overlay inside visual */}
              <div className="absolute bottom-5 left-5 right-5 z-12 font-mono text-[8px] text-stone-400 flex justify-between uppercase select-none pointer-events-none">
                <span>STAGE LOCATION // NO 04 MILAN ARCHIVE</span>
                <span>45.4642° N</span>
              </div>
            </motion.div>

            {/* PRODUCT FLOATING INSET-CELL: Detail of leather or metal sculpting */}
            <motion.div
              style={{ y: textY }}
              className="absolute bottom-[-10%] left-[-5%] z-20 w-[45%] aspect-[3/4] rounded-sm overflow-hidden border border-stone-800 bg-[#090A0C] p-2 hover:border-stone-600 transition-colors shadow-2xl group cursor-point"
              onClick={() => playMechanicalTick()}
            >
              <div className="relative w-full h-full rounded-sm overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80" 
                  alt="Sculpting details material" 
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 to-transparent z-10 pointer-events-none" />
                <span className="absolute bottom-2.5 left-2.5 font-mono text-[7px] text-stone-300 uppercase tracking-widest z-12">
                  AW26 RAW SILUETTE DETAILS
                </span>
              </div>
            </motion.div>

            {/* Spec Glassmorphic card floating on top of parallax visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
              className="absolute right-0 top-[10%] z-25 bg-[#0B0C0E]/60 border border-stone-850/80 backdrop-blur-md p-4 rounded-sm font-mono text-[9px] text-stone-300 tracking-wider shadow-[0_15px_30px_rgba(0,0,0,0.85)] max-w-[180px] select-none pointer-events-none"
            >
              <div className="flex items-center gap-1.5 mb-2 pb-1 border-b border-stone-900/30">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                <span className="text-stone-400 font-bold uppercase tracking-widest text-[8px]">MATERIALS STANDARD</span>
              </div>
              <p className="font-semibold text-[9.5px] text-stone-150 uppercase tracking-widest mb-1">CERTIFIED ANODIZED AL</p>
              <p className="text-stone-500 font-light leading-snug uppercase">100% RECLAIMED SPACE GRADE STRUCTS</p>
            </motion.div>

          </div>

        </div>

        {/* PART 2: ATELIER INTERACTIVE PHILOSOPHY MODULE */}
        <div className="pt-16 border-t border-stone-900/60">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Selector column sidebar */}
            <div className="lg:col-span-5">
              <h3 className="font-sans text-2xl font-extralight text-stone-100 uppercase tracking-wider mb-8">
                The pillars of <span className="font-serif italic font-light text-[#9d8d75]">quiet craft</span>
              </h3>

              <div className="space-y-3">
                {PHILOSOPHIES.map((p) => {
                  const isActive = activePhilosophyTab === p.id;
                  
                  return (
                    <motion.button
                      key={p.id}
                      onClick={() => {
                        playHeavyClick();
                        setActivePhilosophyTab(p.id as any);
                      }}
                      whileHover={{ x: 6, backgroundColor: "rgba(157, 141, 117, 0.05)" }}
                      whileTap={{ scale: 0.985 }}
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                      className={`w-full text-left p-4 rounded-sm border transition-colors flex items-center justify-between select-none cursor-pointer ${
                        isActive
                          ? 'bg-[#9d8d75]/12 border-[#9d8d75]/60'
                          : 'bg-transparent border-stone-900/40 hover:border-stone-800'
                      }`}
                      id={`philosophy-tab-btn-${p.id}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[#9d8d75] animate-pulse' : 'bg-stone-700'}`} />
                        <span className={`font-mono text-[10px] tracking-[0.2em] uppercase font-semibold ${isActive ? 'text-[#9d8d75]' : 'text-stone-500'}`}>
                          {p.title}
                        </span>
                      </div>
                      <span className="font-mono text-[8px] text-stone-500 tracking-wider">
                        {isActive ? 'ACTIVE' : 'SELECT'}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Minimal dynamic system status readout */}
              <div className="mt-8 p-4 bg-[#090A0C]/50 border border-stone-900/50 rounded-sm font-mono text-[8px] text-stone-500 uppercase tracking-widest hidden lg:block">
                <div className="flex items-center justify-between border-b border-stone-900/40 pb-2 mb-2">
                  <span className="text-stone-400 font-bold block">SPEC CALIBRATIONS</span>
                  <span className="text-teal-400 select-none flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-teal-400 animate-ping"></span>
                    MONITOR ONLINE
                  </span>
                </div>
                <div className="space-y-1 text-stone-600">
                  <p>LIFETIME MATERIAL INDEX: AAT-100 APPROVED</p>
                  <p>ORIGIN CONTROL PATHWAY: DIGI-LEDGER CERTIFIED</p>
                </div>
              </div>

            </div>

            {/* Right details content workspace representation */}
            <div className="lg:col-span-7 h-full">
              <AnimatePresence mode="wait">
                {PHILOSOPHIES.map((p) => {
                  if (activePhilosophyTab !== p.id) return null;

                  return (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -15 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="bg-[#090A0C]/40 border border-stone-850/80 backdrop-blur-md rounded-lg p-6 sm:p-8 flex flex-col justify-between min-h-[300px] shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
                      id={`philosophy-display-${p.id}`}
                    >
                      <div>
                        <span className="px-2.5 py-1 text-[8px] font-mono tracking-widest text-[#9d8d75] border border-[#9d8d75]/30 bg-[#9d8d75]/5 rounded-sm uppercase">
                          STUDIO DIRECTIVE
                        </span>

                        <h3 className="font-sans text-2xl font-light text-stone-100 uppercase tracking-tight mt-5 mb-2 leading-none">
                          {p.phrase}
                        </h3>

                        <p className="text-stone-400 font-sans text-xs sm:text-sm font-light leading-relaxed uppercase mt-3 py-1 text-[11.5px]">
                          {p.body}
                        </p>
                      </div>

                      {/* Technical specifications details tag metrics */}
                      <div className="mt-8 pt-6 border-t border-stone-900/50 flex flex-col sm:flex-row items-stretch sm:items-center justify-between font-mono text-[9px] text-stone-500 uppercase tracking-widest gap-2">
                        <div>
                          <span className="text-stone-600 block">{p.metricLabel}</span>
                          <span className="text-stone-300 block font-semibold mt-0.5">{p.metricVal}</span>
                        </div>

                        {/* Interactive decorative micro certification stamp */}
                        <div className="flex items-center gap-1.5 self-start sm:self-auto text-[8px] text-[#9d8d75] border border-[#9d8d75]/25 px-2 py-1 rounded-[1.5px]">
                          <Cpu className="w-3.5 h-3.5" />
                          <span>REG AW26 ATELIER LEDGER SECURED</span>
                        </div>
                      </div>

                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
