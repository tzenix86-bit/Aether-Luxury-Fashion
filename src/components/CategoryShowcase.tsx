import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Sparkles, Sliders, Eye, Compass, Anchor, Shield } from 'lucide-react';
import { playHeavyClick, playMechanicalTick } from '../utils/audio';

interface CategoryItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  count: string;
  image: string;
  registryCode: string;
  lookbookCatFilter: string;
  gridSpan: string;
  accentColor?: string;
}

const CATEGORIES: CategoryItem[] = [
  {
    id: 'cat-fashion',
    number: '01',
    title: 'Fashion',
    subtitle: 'Structural outerwear, high-drape woolens, and tailored silhouettes.',
    count: '12 ARCHIVE SUITES',
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1200&q=80',
    registryCode: 'REG-AW/FA26',
    lookbookCatFilter: 'Outerwear',
    gridSpan: 'col-span-12 lg:col-span-8 h-[360px] md:h-[460px]'
  },
  {
    id: 'cat-accessories',
    number: '02',
    title: 'Accessories',
    subtitle: 'Raw-textured grain calfskin and aerospace titanium accessories.',
    count: '08 FINE COMMISSIONS',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
    registryCode: 'REG-AW/AC26',
    lookbookCatFilter: 'Leather Goods',
    gridSpan: 'col-span-12 md:col-span-6 lg:col-span-4 h-[360px] md:h-[460px]'
  },
  {
    id: 'cat-sneakers',
    number: '03',
    title: 'Sneakers',
    subtitle: 'Minimalist leather footwear cast with organic low-key structures.',
    count: '06 HAND-LASTED',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
    registryCode: 'REG-AW/SK26',
    lookbookCatFilter: 'All',
    gridSpan: 'col-span-12 md:col-span-6 lg:col-span-4 h-[340px] md:h-[400px]'
  },
  {
    id: 'cat-watches',
    number: '04',
    title: 'Watches',
    subtitle: 'Intricate analog complications and calibrated mechanical timepieces.',
    count: '04 CHRONO CALIBERS',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80',
    registryCode: 'REG-AW/WT26',
    lookbookCatFilter: 'Eyewear', // Match nearest category or fallback
    gridSpan: 'col-span-12 md:col-span-6 lg:col-span-4 h-[340px] md:h-[400px]'
  },
  {
    id: 'cat-tech',
    number: '05',
    title: 'Tech Accessories',
    subtitle: 'Sleek acoustic gear and anodized aluminum charging monoliths.',
    count: '03 SPEC CALIBRATIONS',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    registryCode: 'REG-AW/TC26',
    lookbookCatFilter: 'Eyewear', // Fallback
    gridSpan: 'col-span-12 md:col-span-6 lg:col-span-4 h-[340px] md:h-[400px]'
  },
  {
    id: 'cat-lifestyle',
    number: '06',
    title: 'Lifestyle',
    subtitle: 'Olfactory ambient scents, crystalline bottles, and spatial details.',
    count: '07 FLUID ESSENCES',
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1600&q=80',
    registryCode: 'REG-AW/LF26',
    lookbookCatFilter: 'Fine Fragrance',
    gridSpan: 'col-span-12 h-[340px] lg:h-[450px]'
  }
];

export default function CategoryShowcase() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleCategoryNav = (lookbookFilter: string) => {
    playHeavyClick();

    // Scroll to Lookbook
    const lookbookSection = document.getElementById('collection-lookbook');
    if (lookbookSection) {
      lookbookSection.scrollIntoView({ behavior: 'smooth' });
    }

    // Find and simulate click on lookbook category buttons
    setTimeout(() => {
      const buttonId = `cat-filter-${lookbookFilter.toLowerCase().replace(' ', '-')}`;
      const filterBtn = document.getElementById(buttonId);
      if (filterBtn) {
        filterBtn.click();
      }
    }, 600);
  };

  return (
    <section id="category-archives" className="relative py-28 sm:py-36 px-4 sm:px-8 bg-gradient-to-b from-[#09090A] via-[#0B0C0E] to-[#060607] border-t border-stone-900 overflow-hidden">
      
      {/* Structural background layers & elegant lighting glow */}
      <div className="absolute top-[30%] right-10 w-[700px] h-[700px] rounded-full bg-stone-900/10 blur-[140px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[10%] left-10 w-[600px] h-[600px] rounded-full bg-[#9d8d75]/3 blur-[165px] pointer-events-none z-0"></div>
      
      {/* Subtle coordinate markers */}
      <div className="max-w-7xl mx-auto w-full flex justify-between font-mono text-[9px] text-stone-600 select-none pointer-events-none mb-12 z-10">
        <span className="tracking-widest uppercase">REGISTRY SECTIONS // INDEX AW26</span>
        <span className="tracking-widest uppercase">AÉTHER SYSTEM SPECIFICATIONS</span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="mb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-stone-900">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
              <p className="font-mono text-xs tracking-[0.3em] text-[#9d8d75] uppercase">ATELIER CATALOG SYSTEM</p>
              <div className="w-6 h-[1px] bg-stone-800"></div>
              <span className="font-mono text-[9.5px] text-stone-500 font-semibold tracking-wider uppercase">06 CHANNELS</span>
            </div>
            
            <h2 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extralight text-stone-100 tracking-tight leading-none uppercase">
              ARCHIVE <span className="font-serif italic font-light text-[#9d8d75]">SPEC CATEGORIES</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[#a4a4ab] text-sm sm:text-base font-light leading-relaxed">
              Synthesizing material rigidity and modern contours. Explore each active archive class below. Click a section to navigate instantly into details.
            </p>
          </div>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {CATEGORIES.map((cat) => {
            const isHovered = hoveredId === cat.id;

            return (
              <motion.div
                key={cat.id}
                onMouseEnter={() => {
                  playMechanicalTick();
                  setHoveredId(cat.id);
                }}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleCategoryNav(cat.lookbookCatFilter)}
                className={`${cat.gridSpan} group relative rounded-lg border border-stone-850/80 hover:border-stone-600 transition-all duration-700 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85)] cursor-pointer`}
                id={`category-card-${cat.id}`}
              >
                
                {/* 1. Cinematic Ambient Lighting Backlayer */}
                <div className="absolute inset-0 bg-[#0C0D11]" />

                {/* 2. Panoramic background photograph with extreme high-res zoom filter */}
                <div className="absolute inset-0 overflow-hidden rounded-lg">
                  <motion.img
                    src={cat.image}
                    alt={cat.title}
                    animate={{
                      scale: isHovered ? 1.05 : 1.0,
                      filter: isHovered ? 'grayscale(0%) brightness(100%)' : 'grayscale(35%) brightness(65%)'
                    }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full object-cover origin-center opacity-85"
                    referrerPolicy="no-referrer"
                    id={`category-image-${cat.id}`}
                  />
                </div>

                {/* 3. Deep Editorial Gradients and Matte Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/45 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-stone-950/70 via-transparent to-stone-950/20 z-10" />
                
                {/* 4. Luxury Ambient Shimmer/Spotlights on hover */}
                <div className="absolute inset-0 bg-radial from-[#9d8d75]/12 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 z-15 pointer-events-none blur-md" />

                {/* 5. Delicate Reflections Layer (Simulating clean studio mirror reflection on glass card base) */}
                <div className="absolute left-0 bottom-0 right-0 h-[45%] bg-gradient-to-t from-stone-950 to-transparent opacity-[0.85] z-12 pointer-events-none" />

                {/* 6. Active Tiny Teal Highlight & Registry metadata corner badges */}
                <div className="absolute top-5 left-5 right-5 z-20 flex justify-between items-start select-none pointer-events-none">
                  
                  {/* Category numeric indexing in beige accent */}
                  <div className="flex items-baseline gap-1.5 font-mono">
                    <span className="text-[10px] text-[#9d8d75] font-semibold">{cat.number}</span>
                    <span className="w-1 h-1 rounded-full bg-stone-700"></span>
                    <span className="text-[9px] text-stone-500 uppercase tracking-widest">{cat.registryCode}</span>
                  </div>

                  {/* Tiny Teal Live highlight indicator */}
                  <div className="flex items-center gap-1.5 bg-stone-950/70 backdrop-blur-md px-2.5 py-1 rounded-sm border border-stone-850/60 font-mono text-[8.5px] text-teal-400 uppercase tracking-widest font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-450 animate-ping"></span>
                    ACTIVE ARCHIVE
                  </div>

                </div>

                {/* 7. Bottom typographic overlay (Glassmorphism inspired luxury description) */}
                <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col justify-end text-left pointer-events-none bg-stone-950/10 p-4 rounded-sm backdrop-blur-[1px] border border-transparent group-hover:border-stone-800/10 group-hover:bg-stone-950/40 group-hover:backdrop-blur-sm transition-all duration-700 select-none">
                  
                  {/* Category Count Pill */}
                  <div className="mb-2">
                    <span className="px-2.5 py-1 text-[8px] font-mono font-bold tracking-widest text-[#9d8d75] border border-[#9d8d75]/35 bg-[#9d8d75]/5 rounded-sm uppercase">
                      {cat.count}
                    </span>
                  </div>

                  {/* Large category typography */}
                  <div className="flex justify-between items-end gap-3 mt-1">
                    <div>
                      <h3 className="font-sans text-3xl sm:text-4xl font-extralight tracking-tight text-white uppercase leading-none group-hover:text-stone-100 transition-colors duration-500">
                        {cat.title}
                      </h3>
                      
                      {/* Minimal subheadline paragraph on hover */}
                      <p className="font-sans text-stone-400 text-xs font-light tracking-wide max-w-md leading-relaxed mt-2.5 opacity-85 group-hover:opacity-100 group-hover:text-stone-300 transition-all duration-700">
                        {cat.subtitle}
                      </p>
                    </div>

                    {/* Deluxe Hover lift indicator button */}
                    <motion.div 
                      animate={{ 
                        x: isHovered ? 4 : 0,
                        y: isHovered ? -4 : 0,
                        scale: isHovered ? 1.05 : 1.0,
                        backgroundColor: isHovered ? '#9d8d75' : 'rgba(255, 255, 255, 0.04)'
                      }}
                      className="w-10 h-10 rounded-sm border border-stone-800 flex items-center justify-center backdrop-blur-md self-end transition-all shrink-0 cursor-pointer"
                      id={`category-arrow-${cat.id}`}
                    >
                      <ArrowUpRight className={`w-4 h-4 transition-colors ${isHovered ? 'text-stone-950 font-bold' : 'text-stone-300'}`} />
                    </motion.div>
                  </div>

                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Small technical credentials strip at bottom of Category Grid */}
        <div className="mt-16 pt-8 border-t border-stone-900/60 flex flex-col sm:flex-row items-center justify-between font-mono text-[9px] text-stone-600 uppercase tracking-widest gap-4 select-none pointer-events-none">
          <span className="flex items-center gap-2">
            <Anchor className="w-3.5 h-3.5 text-[#9d8d75] animate-pulse" />
            STABILIZED ATELIER PATTERN ARCHIVE INTAKE
          </span>
          <span className="flex items-center gap-4">
            <span>METRICS SYSTEM: OKAY</span>
            <span>&copy; AÉTHER CO-REGISTRATION AW26-27</span>
          </span>
        </div>

      </div>
    </section>
  );
}
