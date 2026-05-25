import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, Mail, ArrowRight, Check, Sparkles, Terminal, Shield, Anchor, CirclePercent, Sliders, ShoppingBag, Globe, Cpu } from 'lucide-react';

import { PRODUCTS, STORIES } from './data/products';
import { Product, CartItem } from './types';
import { playMechanicalTick, playHeavyClick } from './utils/audio';

import Navbar from './components/Navbar';
import FeaturedProducts from './components/FeaturedProducts';
import CategoryShowcase from './components/CategoryShowcase';
import BrandStory from './components/BrandStory';
import Lookbook from './components/Lookbook';
import Testimonials from './components/Testimonials';
import SocialGallery from './components/SocialGallery';
import NewsletterCTA from './components/NewsletterCTA';
import Footer from './components/Footer';
import BespokeStudio from './components/BespokeStudio';
import CommandPalette from './components/CommandPalette';
import CartDrawer from './components/CartDrawer';
import Loader from './components/Loader';
import CaseStudyPresentation from './components/CaseStudyPresentation';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Newsletter subscription simulation variables
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Dynamic Terrestrial time loop
  const [utcTime, setUtcTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setUtcTime(now.toUTCString());
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handlers for Cart
  const handleAddToCart = (newItem: CartItem) => {
    setCartItems((prev) => {
      // Check if item of same spec (product, color, size, monogram) already exists
      const existingIdx = prev.findIndex((item) => {
        const productMatch = item.product.id === newItem.product.id;
        const colorMatch = item.selectedColor.name === newItem.selectedColor.name;
        const sizeMatch = item.selectedSize === newItem.selectedSize;
        const monogramMatch = item.customization?.monogram === newItem.customization?.monogram;
        return productMatch && colorMatch && sizeMatch && monogramMatch;
      });

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += newItem.quantity;
        return updated;
      }
      return [...prev, newItem];
    });

    // Auto open side cart drawer to verify addition
    setTimeout(() => {
      setIsCartOpen(true);
    }, 400);
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    setCartItems((prev) => {
      const updated = [...prev];
      if (newQty < 1) return prev;
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleSubscribeNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    playHeavyClick();
    setIsSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
    }, 1500);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="min-h-screen bg-[#2a1b1d] text-stone-300 font-sans antialiased overflow-x-hidden selection:bg-[#9d8d75] selection:text-[#0b0b0c] relative"
      >
      
      {/* Decorative vertical rules indicating grid accuracy (luxury brand style) */}
      <div className="absolute inset-y-0 left-4 sm:left-8 w-[1px] bg-stone-950/40 pointer-events-none select-none z-30"></div>
      <div className="absolute inset-y-0 right-4 sm:right-8 w-[1px] bg-stone-950/40 pointer-events-none select-none z-30"></div>

      {/* Floating Header */}
      <Navbar 
        cartCount={totalCartCount} 
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Hero Section Container */}
      <section className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 px-4 sm:px-8 overflow-hidden bg-gradient-to-b from-[#342225] to-[#2a1b1d]">
        
        {/* Cinematic ambient background glow and studio spotlights */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-stone-900/10 blur-[130px] pointer-events-none z-0"></div>
        <div className="absolute bottom-1/3 right-1/4 w-[700px] h-[700px] rounded-full bg-[#9d8d75]/5 blur-[160px] pointer-events-none z-0"></div>
        
        {/* Subtle geometric digital grid line behind hero */}
        <div className="absolute inset-x-0 top-0 h-full opacity-[0.015] pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px] z-0"></div>

        {/* Structural technical measurements HUD */}
        <div className="max-w-7xl mx-auto w-full flex justify-between font-mono text-[9px] text-stone-600 select-none pointer-events-none z-10">
          <div className="space-y-0.5 uppercase tracking-widest">
            <p>LATITUDE: 48.8566° N &bull; PARIS</p>
            <p>ELEVATION: ATELIER ARCHIVE STAGES</p>
          </div>
          <div className="text-right space-y-0.5 uppercase tracking-widest">
            <p>EST. ATELIER CODES: AW26/27</p>
            <p className="text-[#9d8d75] font-semibold">STATUS: PREMIUM LUXURY INTERFACE</p>
          </div>
        </div>

        {/* Multi-Column Cinematic Grid */}
        <div className="max-w-7xl mx-auto w-full my-auto z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center pt-8 pb-12">
          
          {/* Left Column: Premium Typography and Intentional layout spacing */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left order-2 lg:order-1 relative">
            
            {/* Fine secondary tag */}
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 mb-6 self-start border border-stone-850 px-3.5 py-1.5 rounded-full bg-stone-950/50 backdrop-blur-md select-none"
            >
              <Sparkles className="w-3 h-3 text-[#9d8d75] animate-pulse" />
              <span className="font-mono text-[9px] tracking-[0.3em] text-stone-300 uppercase">
                THE AW26/27 COUTURE SPECIFICATIONS
              </span>
            </motion.div>

            {/* Huge Display Heading with High Contrast Serif Accents */}
            <h1 className="font-sans text-4xl sm:text-6xl xl:text-7xl font-extralight tracking-tight text-stone-100 uppercase leading-[1.05] mb-6 max-w-xl">
              Redefining <br className="hidden sm:inline" />
              <span className="font-serif italic font-light text-[#9d8d75] tracking-normal hover:text-[#b4a389] transition-colors duration-500">Modern Luxury</span>
            </h1>

            {/* Subheadline matching exactly user's requested specification */}
            <p className="text-[#a4a4ab] font-sans text-sm sm:text-base font-light max-w-lg leading-relaxed mb-10 tracking-wide">
              Premium products designed with elegance, innovation, and timeless style. Hand-formed with raw, high-stabilized textures and architectural details.
            </p>

            {/* Call to actions side-by-side with beautiful interactive micro-glow */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 z-20">
              <a
                href="#collection-lookbook"
                onClick={() => playHeavyClick()}
                className="px-8 py-4 bg-stone-100 hover:bg-white text-stone-950 font-mono text-xs tracking-[0.2em] uppercase transition-all duration-300 font-bold rounded-sm flex items-center justify-center gap-2 select-none shadow-[0_0_30px_rgba(255,255,255,0.05)] hover:shadow-[0_0_35px_rgba(255,255,255,0.15)] border border-stone-200 active:scale-[0.98]"
              >
                <span>SHOP NOW</span>
                <ArrowRight className="w-3.5 h-3.5 text-stone-950" />
              </a>

              <a
                href="#collection-lookbook"
                onClick={() => playHeavyClick()}
                className="px-8 py-4 bg-transparent hover:bg-stone-900/30 text-stone-300 hover:text-stone-100 border border-stone-850 hover:border-stone-700 font-mono text-xs tracking-[0.2em] uppercase transition-all duration-300 rounded-sm flex items-center justify-center gap-2 select-none backdrop-blur-sm active:scale-[0.98]"
              >
                <span>EXPLORE COLLECTION</span>
                <Sliders className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Small luxurious mechanical micro-hud on the bottom left corner */}
            <div className="mt-14 pt-6 border-t border-stone-900/40 hidden sm:flex items-center gap-8 text-stone-600 font-mono text-[9px] uppercase tracking-wider">
              <div>
                <span className="text-[#9d8d75] block font-semibold">01 / STABILITY SYSTEM</span>
                <span>JAPANESE BETA-TITANIUM BASE</span>
              </div>
              <div className="w-[1px] h-6 bg-stone-900"></div>
              <div>
                <span className="text-[#9d8d75] block font-semibold">02 / TRACEABILITY</span>
                <span>LEDGER LOCK COMMISSIONED</span>
              </div>
            </div>

          </div>

          {/* Right Column: Premium Floating Mockups and Studio Atmosphere */}
          <div className="lg:col-span-6 relative aspect-square w-full flex items-center justify-center min-h-[440px] sm:min-h-[540px] lg:min-h-[580px] order-1 lg:order-2">
            
            {/* Ambient luxury lighting circle projection behind floating objects */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div 
                animate={{ 
                  scale: [1, 1.15, 1],
                  opacity: [0.15, 0.25, 0.15]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-80 h-80 rounded-full bg-gradient-to-tr from-[#9d8d75]/15 to-transparent blur-[85px]"
              />
            </div>

            {/* Custom Ambient Particle Generator representing luxury dust particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-10 opacity-70">
              {Array.from({ length: 18 }).map((_, i) => {
                const size = Math.random() * 3 + 2;
                const left = Math.random() * 100;
                const bottom = Math.random() * 80;
                const duration = Math.random() * 12 + 10;
                const delay = Math.random() * -20;
                return (
                  <motion.div
                    key={i}
                    className="absolute rounded-full bg-stone-300/20"
                    style={{
                      width: size,
                      height: size,
                      left: `${left}%`,
                      bottom: `${bottom}%`,
                    }}
                    animate={{
                      y: ['0px', '-180px'],
                      x: ['0px', i % 2 === 0 ? '20px' : '-20px'],
                      opacity: [0, 0.4, 0],
                    }}
                    transition={{
                      duration: duration,
                      repeat: Infinity,
                      delay: delay,
                      ease: 'linear',
                    }}
                  />
                );
              })}
            </div>

            {/* =========================================================================
                FLOATING LUXURY COMPOSITION COLLAGE
                ========================================================================= */}

            {/* PRODUCT 1: THE CENTRAL M-01 VOYAGER BAG (HIGHEST WEIGHT) */}
            <motion.div
              animate={{ 
                y: [0, -18, 0], 
                rotate: [0, 1.5, 0] 
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute z-20 w-3/5 sm:w-1/2 aspect-square group cursor-pointer group active:scale-95 transition-transform"
              onClick={() => {
                playHeavyClick();
                // Select Bag Product or scroll to lookbook
                const lookbookElement = document.getElementById('collection-lookbook');
                if (lookbookElement) lookbookElement.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {/* Soft reflection of the central product */}
              <img 
                src={PRODUCTS[0].image} 
                alt="Voyager Reflection"
                className="absolute left-1/2 -translate-x-1/2 bottom-[-65px] w-full scale-y-[-0.35] opacity-[0.06] filter blur-[4px] pointer-events-none select-none select-none"
                referrerPolicy="referrer"
              />

              {/* Main bag mockup */}
              <img 
                src={PRODUCTS[0].image} 
                alt={PRODUCTS[0].name} 
                className="w-full h-full object-contain filter drop-shadow-[0_25px_50px_rgba(0,0,0,0.9)] group-hover:scale-105 transition-transform duration-[1.5s]"
                referrerPolicy="no-referrer"
              />

              {/* Glowing background light beam focused directly on product */}
              <div className="absolute inset-0 bg-radial from-[#9d8d75]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10 blur-xl"></div>
            </motion.div>

            {/* PRODUCT 2: G-09 TITANIUM SHIELD SUNGLASSES (OFFSET TOP-RIGHT) */}
            <motion.div
              animate={{ 
                y: [-8, 8, -8], 
                rotate: [3, -2, 3] 
              }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
              className="absolute right-[5%] sm:right-[10%] top-[12%] z-21 w-[38%] aspect-square group cursor-pointer"
              onClick={() => {
                playHeavyClick();
                const lookbookElement = document.getElementById('collection-lookbook');
                if (lookbookElement) lookbookElement.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {/* Sunglasses Soft reflection */}
              <img 
                src={PRODUCTS[2].image} 
                alt="Glasses Reflection"
                className="absolute left-1/2 -translate-x-1/2 bottom-[-45px] w-full scale-y-[-0.2] opacity-[0.05] filter blur-[4px] pointer-events-none select-none select-none"
                referrerPolicy="referrer"
              />

              {/* Sunglasses Image */}
              <img 
                src={PRODUCTS[2].image} 
                alt={PRODUCTS[2].name} 
                className="w-full h-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)] group-hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* PRODUCT 3: F-07 FINE FRAGRANCE AMBRE OBSIDIEN (OFFSET BOTTOM-LEFT) */}
            <motion.div
              animate={{ 
                y: [12, -12, 12], 
                rotate: [-2, 1.5, -2] 
              }}
              transition={{
                duration: 7.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.2
              }}
              className="absolute left-[3%] sm:left-[8%] bottom-[12%] z-18 w-[32%] aspect-[3/4] group cursor-pointer"
              onClick={() => {
                playHeavyClick();
                const lookbookElement = document.getElementById('collection-lookbook');
                if (lookbookElement) lookbookElement.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {/* Bottle Soft reflection */}
              <img 
                src={PRODUCTS[3].image} 
                alt="Fragrance Reflection"
                className="absolute left-1/2 -translate-x-1/2 bottom-[-55px] w-full scale-y-[-0.25] opacity-[0.06] filter blur-[4px] pointer-events-none select-none select-none"
                referrerPolicy="referrer"
              />

              {/* Bottle Image */}
              <img 
                src={PRODUCTS[3].image} 
                alt={PRODUCTS[3].name} 
                className="w-full h-full object-contain filter drop-shadow-[0_20px_45px_rgba(0,0,0,0.85)] group-hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* =========================================================================
                GLASSMORPHISM FLOATING SPEC CARDS
                ========================================================================= */}

            {/* GLASS CARD 1 - CENTRAL BAG DESCRIPTOR (TOP-LEFT GLASS CARD) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.6 }}
              whileHover={{ scale: 1.05, y: -2 }}
              onClick={() => playMechanicalTick()}
              className="absolute left-[2%] sm:left-[5%] top-[18%] z-25 bg-[#342225]/60 border border-stone-850/80 backdrop-blur-md px-3.5 py-2.5 rounded-sm p-4 text-[9px] text-stone-300 font-mono tracking-wider shadow-[0_15px_30px_rgba(0,0,0,0.7)] cursor-default select-none pointer-events-auto"
            >
              <div className="flex items-center gap-1.5 mb-1.5 pb-1 border-b border-stone-900/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9d8d75] animate-pulse"></span>
                <span className="text-stone-400 font-bold uppercase tracking-widest text-[8px]">CORE SELECTION</span>
              </div>
              <p className="font-semibold text-[10px] text-stone-100 uppercase tracking-widest">M-01 VOYAGER BAG</p>
              <p className="text-stone-500 font-light mt-0.5 max-w-[130px] leading-normal uppercase">Grain Calfskin & Suede</p>
            </motion.div>

            {/* GLASS CARD 2 - GLASSES TECHNICAL DESCRIPTOR (BOTTOM-RIGHT GLASS CARD) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.9 }}
              whileHover={{ scale: 1.05, y: -2 }}
              onClick={() => playMechanicalTick()}
              className="absolute right-[2%] sm:right-[6%] bottom-[16%] z-25 bg-[#342225]/60 border border-stone-850/80 backdrop-blur-md px-3.5 py-2.5 rounded-sm p-4 text-[9px] text-stone-300 font-mono tracking-wider shadow-[0_15px_30px_rgba(0,0,0,0.7)] cursor-default select-none pointer-events-auto"
            >
              <div className="flex items-center gap-1.5 mb-1.5 pb-1 border-b border-stone-900/30">
                <span className="w-1.5 h-1.5 rounded-full bg-stone-550"></span>
                <span className="text-stone-400 font-bold uppercase tracking-widest text-[8px]">AEROSPACE GRADE</span>
              </div>
              <p className="font-semibold text-[10px] text-stone-100 uppercase tracking-widest">G-09 TITANIUM</p>
              <p className="text-stone-500 font-light mt-0.5 max-w-[130px] leading-normal uppercase">12g Sabae Handcrafted</p>
            </motion.div>

            {/* GLASS CARD 3 - FRAGRANCE COMPONENT DESCRIPTOR (CENTER RIGHT GLASS CARD) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 1.1 }}
              whileHover={{ scale: 1.05, y: -2 }}
              onClick={() => playMechanicalTick()}
              className="absolute right-[8%] top-[45%] z-24 hidden sm:block bg-[#342225]/60 border border-stone-850/80 backdrop-blur-md px-3.5 py-2.5 rounded-sm p-4 text-[9px] text-stone-300 font-mono tracking-wider shadow-[0_15px_30px_rgba(0,0,0,0.7)] cursor-default select-none pointer-events-auto"
            >
              <div className="flex items-center gap-1.5 mb-1.5 pb-1 border-b border-stone-900/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9d8d75]"></span>
                <span className="text-stone-400 font-bold uppercase tracking-widest text-[8px]">FINE FRAGRANCE</span>
              </div>
              <p className="font-semibold text-[10px] text-stone-100 uppercase tracking-widest">F-07 AMBRE OBSIDIEN</p>
              <p className="text-stone-400 font-light mt-0.5 max-w-[130px] leading-normal uppercase">32% PARFUM CAPSULE</p>
            </motion.div>

          </div>

        </div>

        {/* Scroll details indicators */}
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between font-mono text-[9px] text-stone-600 select-none pointer-events-none z-10 uppercase">
          <span className="flex items-center gap-2 tracking-widest text-[#9d8d75] font-semibold">
            <ArrowDown className="w-3 h-3 animate-bounce text-[#9d8d75]" />
            SCROLL TO EXPLORE ARCHIVE ATELIER
          </span>
          <span className="tracking-widest">&copy; AÉTHER ATELIER SYSTEM CODES</span>
        </div>

      </section>

      {/* CONTINUOUS DECORATIVE TEXT MARQUEE SLIDER */}
      <div className="w-full py-4 bg-[#150d0f] border-y border-stone-900/80 overflow-hidden relative select-none pointer-events-none flex">
        <div className="animate-marquee whitespace-nowrap flex gap-12 text-[10px] font-mono tracking-[0.35em] text-[#9d8d75] uppercase shrink-0 font-semibold">
          <span>HIGH-STABILIZED JAPANESE TITANIUM</span>
          <span>&bull;</span>
          <span>GERMAN DEBOSSED BRASS</span>
          <span>&bull;</span>
          <span>GRADE-A SHIELDS FRENCH SKIN CHIPPINGS</span>
          <span>&bull;</span>
          <span>AUTHENTIC OLFACTORY EXTRACTS OF GRASSE</span>
          <span>&bull;</span>
          <span>NUMERICAL LEDGER SYSTEM TRACKING SECURITY</span>
          <span>&bull;</span>
        </div>
        <div className="animate-marquee2 whitespace-nowrap flex gap-12 text-[10px] font-mono tracking-[0.35em] text-[#9d8d75] uppercase shrink-0 font-semibold absolute top-4 left-0">
          <span>HIGH-STABILIZED JAPANESE TITANIUM</span>
          <span>&bull;</span>
          <span>GERMAN DEBOSSED BRASS</span>
          <span>&bull;</span>
          <span>GRADE-A SHIELDS FRENCH SKIN CHIPPINGS</span>
          <span>&bull;</span>
          <span>AUTHENTIC OLFACTORY EXTRACTS OF GRASSE</span>
          <span>&bull;</span>
          <span>NUMERICAL LEDGER SYSTEM TRACKING SECURITY</span>
          <span>&bull;</span>
        </div>
      </div>

      {/* Curated Luxury Category Showcase */}
      <CategoryShowcase />

      {/* Cinematic Brand Story */}
      <BrandStory />

      {/* Curated Luxury Featured Suite */}
      <FeaturedProducts 
        products={PRODUCTS}
        onAddToCart={handleAddToCart}
      />

      {/* Lookup Card Catalogs Section */}
      <Lookbook 
        products={PRODUCTS} 
        onAddToCart={handleAddToCart}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Verified Commissions Testimonials Suite */}
      <Testimonials />

      {/* Atelier Bespoke Customizer Section */}
      <BespokeStudio 
        products={PRODUCTS}
        onAddCustomToCart={handleAddToCart}
      />

      {/* Aesthetic Brand concept Heritage layout Section */}
      <section id="brand-artistry-concept" className="relative py-24 sm:py-32 px-4 sm:px-8 border-t border-stone-900 bg-[#2a1b1d] overflow-hidden select-none">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-16 pb-10 border-b border-stone-900 max-w-xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
              <p className="font-mono text-xs tracking-[0.3em] text-[#9d8d75] uppercase">ATELIER HERITAGE</p>
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-light text-stone-200 tracking-tight leading-none uppercase">
              Perfected In Silence
            </h2>
            <p className="mt-3 text-stone-500 text-sm font-light">
              We focus on absolute integrity of craftsmanship, crafting fewer than 80 commissions weekly to preserve structural authenticity.
            </p>
          </div>

          {/* Premium layout bento grid explaining our stories */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
            
            {/* Story Card 1 */}
            <div className="md:col-span-4 bg-stone-950/40 p-6 sm:p-8 rounded-sm border border-stone-900/60 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] text-stone-600 block mb-6">01 / STABILITY ACCORD</span>
                <h3 className="font-serif italic font-light text-2xl text-stone-200 mb-4">Precision Engineering</h3>
                <p className="text-stone-500 text-xs sm:text-sm font-light leading-relaxed">
                  "Every piece of titanium frame or custom brass clasp is forged under high atmospheric pressure to remove carbon residue, ensuring structural density."
                </p>
              </div>
              <p className="font-mono text-[9px] text-[#9d8d75] uppercase mt-12">Sabae Prefecture &bull; metallurgical team</p>
            </div>

            {/* Story Card 2 */}
            <div className="md:col-span-4 bg-stone-950/40 p-6 sm:p-8 rounded-sm border border-stone-900/60 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] text-stone-600 block mb-6">02 / EXTRACT HARVEST</span>
                <h3 className="font-serif italic font-light text-2xl text-stone-200 mb-4">Olfactory Chemistry</h3>
                <p className="text-stone-500 text-xs sm:text-sm font-light leading-relaxed">
                  "Our fragrances rely entirely on high-concentration extracts harvested during late summer. No synthetic thickeners. Pure crystalline botanical formulas."
                </p>
              </div>
              <p className="font-mono text-[9px] text-[#9d8d75] uppercase mt-12">Grasse, France &bull; Botanical Distillers</p>
            </div>

            {/* Story Card 3 (High lifestyle branding visual) */}
            <div className="md:col-span-4 bg-stone-950/60 rounded-sm border border-stone-900 flex flex-col justify-between relative overflow-hidden p-6 sm:p-8">
              
              {/* Dynamic glow overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 to-transparent z-10"></div>
              
              <img 
                src={PRODUCTS[2].image} // Titanium sunglasses 
                alt="Branding lifestyle eyewear" 
                className="absolute inset-0 w-full h-full object-cover opacity-20 hover:scale-105 transition-transform duration-1000 grayscale pointer-events-none"
                referrerPolicy="no-referrer"
              />

              <div className="relative z-15">
                <span className="font-mono text-[10px] text-stone-600 block mb-6">03 / ATELIER SYSTEM</span>
                <h3 className="font-serif italic font-light text-2xl text-stone-200 mb-4">The Numerical Ledger</h3>
              </div>

              <div className="relative z-15 mt-16 pt-6 border-t border-stone-900">
                <p className="text-stone-400 text-xs leading-relaxed font-light mb-4">
                  Every M-01 Bag or G-09 Shield is registered inside our offline physical ledger books, preventing counterfeit proliferation.
                </p>
                <span className="font-mono text-[9px] text-[#9d8d75] uppercase">Individually Ledger Locked</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Social Media Atelier Instagram Workspace Gallery */}
      <SocialGallery />

      {/* Behance-Style Luxury UI/UX Case Study Case study */}
      <CaseStudyPresentation />

      {/* Luxury Newsletter & CTA Section */}
      <NewsletterCTA />

      {/* Footer Interface */}
      <Footer utcTime={utcTime} />

      {/* GLOBAL MOUNTED OVERLAYS */}
      
      {/* Search Command Palette Overlay */}
      <CommandPalette 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
        products={PRODUCTS}
        onSelectProduct={(p) => {
          setSelectedProduct(p);
          // Scroll smoothly to lookbook
          document.getElementById('collection-lookbook')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Cart Drawer overlay */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

    </motion.div>
    </>
  );
}
