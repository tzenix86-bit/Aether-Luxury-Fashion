import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Sparkles, ShoppingBag, Eye, Check, Star, Shield, Sliders, ArrowUpRight } from 'lucide-react';
import { Product, CartItem, ProductColor } from '../types';
import { playHeavyClick, playMechanicalTick } from '../utils/audio';

interface FeaturedProductsProps {
  products: Product[];
  onAddToCart: (item: CartItem) => void;
}

type TabType = 'best-sellers' | 'new-arrivals' | 'trending';

export default function FeaturedProducts({ products, onAddToCart }: FeaturedProductsProps) {
  const [activeTab, setActiveTab] = useState<TabType>('best-sellers');
  const [sliderIndex, setSliderIndex] = useState<number>(0);
  const [sliderHovered, setSliderHovered] = useState<boolean>(false);
  const [quickViewProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeColor, setActiveColor] = useState<ProductColor | null>(null);
  const [activeSize, setActiveSize] = useState<string>('');
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const [carouselProducts] = useState<Product[]>(products);

  // Auto-play luxury slider when not hovered
  useEffect(() => {
    if (sliderHovered) return;
    const interval = setInterval(() => {
      setSliderIndex((prev) => (prev + 1) % carouselProducts.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [sliderHovered, carouselProducts.length]);

  // Map tabs to specific product configurations
  const getTabProducts = (): Product[] => {
    switch (activeTab) {
      case 'best-sellers':
        // Show Voyager Bag and Glasses
        return products.filter(p => p.id === 'aether-m01-bag' || p.id === 'aether-g09-glasses');
      case 'new-arrivals':
        // Show Trench Coat and Fragrance
        return products.filter(p => p.id === 'aether-t03-trench' || p.id === 'aether-f07-noir');
      case 'trending':
        // Show Voyager Bag, Fragrance, and Glasses
        return products.filter(p => p.id !== 'aether-t03-trench');
      default:
        return products;
    }
  };

  const handleNextSlide = () => {
    playMechanicalTick();
    setSliderIndex((prev) => (prev + 1) % carouselProducts.length);
  };

  const handlePrevSlide = () => {
    playMechanicalTick();
    setSliderIndex((prev) => (prev - 1 + carouselProducts.length) % carouselProducts.length);
  };

  const triggerAddToCart = (product: Product, preferredColor?: ProductColor, preferredSize?: string) => {
    playHeavyClick();
    const color = preferredColor || product.colors[0];
    const size = preferredSize || product.sizes[0] || 'Standard';

    const cartItem: CartItem = {
      product,
      selectedColor: color,
      selectedSize: size,
      quantity: 1
    };

    onAddToCart(cartItem);
    setAddedProductId(product.id);
    setTimeout(() => {
      setAddedProductId(null);
    }, 1500);
  };

  const handleCardClick = (product: Product) => {
    playHeavyClick();
    setSelectedProduct(product);
    setActiveColor(product.colors[0]);
    setActiveSize(product.sizes[0] || 'Standard');
  };

  const executeModalAddToCart = () => {
    if (!quickViewProduct || !activeColor) return;
    triggerAddToCart(quickViewProduct, activeColor, activeSize);
    setTimeout(() => {
      setSelectedProduct(null);
    }, 200);
  };

  const currentSliderProduct = carouselProducts[sliderIndex];

  return (
    <section id="featured-suite" className="relative py-28 sm:py-36 px-4 sm:px-8 bg-gradient-to-b from-[#060607] via-[#0B0C0E] to-[#09090A] border-t border-stone-900 overflow-hidden">
      
      {/* Background cinematic grids and light beams */}
      <div className="absolute top-[10%] left-1/3 w-[800px] h-[800px] rounded-full bg-gradient-to-tr from-[#9d8d75]/3 to-transparent blur-[160px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[20%] right-10 w-[600px] h-[600px] rounded-full bg-stone-900/10 blur-[130px] pointer-events-none z-0"></div>

      {/* Decorative vertical architectural line on the left */}
      <div className="absolute left-10 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-stone-850/30 to-transparent hidden xl:block"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* SECTION HEADER & TAXONOMY */}
        <div className="mb-20 flex flex-col lg:flex-row lg:items-end justify-between border-b border-stone-900/60 pb-12 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9d8d75] animate-pulse"></span>
              <p className="font-mono text-xs tracking-[0.3em] text-[#9d8d75] uppercase">ATELIER ARCHIVE SYSTEM</p>
              <div className="w-6 h-[1px] bg-stone-800"></div>
              <span className="font-mono text-[9px] text-teal-400 font-semibold tracking-widest uppercase flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping"></span>
                ACTIVE COMMISSIONS SELECTION
              </span>
            </div>
            
            <h2 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extralight text-stone-100 tracking-tight leading-none uppercase">
              Curated <span className="font-serif italic font-light text-[#9d8d75]">Selected Suites</span>
            </h2>
            
            <p className="mt-5 text-[#a4a4ab] text-sm sm:text-base font-light leading-relaxed max-w-xl">
              An ecosystem of hand-crafted masterworks designed for physical presence. Filter through active registries or interact with the curated slider showcase below.
            </p>
          </div>

          {/* LUXURY TAB LIST */}
          <div className="flex flex-wrap gap-2 bg-[#090A0C]/80 border border-stone-850/60 p-1.5 rounded-sm backdrop-blur-md self-start lg:self-auto">
            {(['best-sellers', 'new-arrivals', 'trending'] as TabType[]).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  playMechanicalTick();
                  setActiveTab(tab);
                }}
                className={`relative px-5 py-2.5 text-[10px] sm:text-xs font-mono tracking-[0.2em] uppercase transition-all duration-300 rounded-[1px] select-none cursor-pointer ${
                  activeTab === tab
                    ? 'text-stone-950 font-bold bg-[#9d8d75] shadow-lg shadow-[#9d8d75]/10'
                    : 'text-stone-500 hover:text-stone-200'
                }`}
                id={`tab-btn-${tab}`}
              >
                {tab.replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* SECTION 1: THE INTERACTIVE LUXURY PRODUCT SHOWCASE SLIDER */}
        <div className="mb-28" id="luxury-slider">
          <div className="mb-6 flex items-center justify-between font-mono text-[9.5px] text-stone-600 tracking-wider">
            <span className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#9d8d75] animate-spin" style={{ animationDuration: '30s' }} />
              STUDIO ATELIER ROTATION SHOWCASE
            </span>
            <span>SYSTEM NO: AW26-SLIDE-{sliderIndex + 1}</span>
          </div>

          <div 
            onMouseEnter={() => setSliderHovered(true)}
            onMouseLeave={() => setSliderHovered(false)}
            className="group relative bg-[#3e2a2c]/35 rounded-sm border border-stone-850/80 backdrop-blur-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[480px] lg:min-h-[500px]"
          >
            {/* Ambient Background Radial Gradient and rotating particle cluster */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#3e2a2c]/20 via-transparent to-[#2a1b1d]/40 pointer-events-none -z-10"></div>
            
            {/* Sliding animation image container (Left 5 Cols on desktop) */}
            <div className="lg:col-span-6 relative flex items-center justify-center p-8 bg-[#1e1315] overflow-hidden border-b lg:border-b-0 lg:border-r border-stone-900/60 group">
              
              {/* Product floating glass spec card backdrop */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <motion.div 
                  animate={{ 
                    scale: [1, 1.12, 1],
                    opacity: [0.35, 0.5, 0.35]
                  }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                  className="w-72 h-72 rounded-full bg-gradient-to-tr from-[#9d8d75]/5 to-transparent blur-[65px]"
                />
              </div>

              {/* Slider image view with AnimatePresence */}
              <div className="relative aspect-square w-4/5 sm:w-2/3 lg:w-3/4 max-w-[340px] z-10">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={sliderIndex}
                    src={currentSliderProduct.image}
                    alt={currentSliderProduct.name}
                    initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.96, rotate: 1 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] group-hover:scale-[1.04] transition-transform duration-[2s]"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>
                
                {/* Floating soft reflection */}
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`refl-${sliderIndex}`}
                    src={currentSliderProduct.image}
                    alt={`${currentSliderProduct.name} Reflection`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.05 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85 }}
                    className="absolute left-1/2 -translate-x-1/2 bottom-[-75px] w-full scale-y-[-0.25] filter blur-[4px] pointer-events-none select-none"
                    referrerPolicy="referrer"
                  />
                </AnimatePresence>
              </div>

              {/* Slider Navigation arrows positioned absolutely inside visual container */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between z-20">
                <div className="flex gap-2">
                  <button 
                    onClick={handlePrevSlide}
                    className="w-10 h-10 rounded-full border border-stone-850 hover:bg-stone-900 text-stone-400 hover:text-stone-100 flex items-center justify-center transition-all focus:outline-none bg-stone-950/80 backdrop-blur-md cursor-pointer"
                    id="slider-prev-btn"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={handleNextSlide}
                    className="w-10 h-10 rounded-full border border-stone-850 hover:bg-stone-900 text-stone-400 hover:text-stone-100 flex items-center justify-center transition-all focus:outline-none bg-stone-950/80 backdrop-blur-md cursor-pointer"
                    id="slider-next-btn"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                
                {/* Sliders dynamic dots page indicators with tiny teal highlight */}
                <div className="flex gap-2">
                  {carouselProducts.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        playMechanicalTick();
                        setSliderIndex(idx);
                      }}
                      className="group flex items-center justify-center py-2 focus:outline-none cursor-pointer"
                    >
                      <span className={`h-1.5 transition-all rounded-full ${
                        sliderIndex === idx 
                          ? 'w-6 bg-[#9d8d75]' 
                          : 'w-1.5 bg-stone-800 hover:bg-stone-700'
                      }`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Floating Specification Badge Tag with glassmorphism */}
              <div className="absolute top-6 left-6 z-20 bg-stone-950/40 border border-stone-850/60 backdrop-blur-sm px-3 py-1.5 rounded-sm select-none">
                <span className="font-mono text-[8px] tracking-[0.2em] text-teal-400 uppercase flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-450 animate-ping"></span>
                  LIVE SIMULATION ONLINE
                </span>
              </div>
            </div>

            {/* Slider Details Sidebar (Right 6 Cols on desktop) */}
            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between h-full bg-gradient-to-r from-transparent to-stone-950/20">
              
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] text-stone-400 tracking-wider pb-2 border-b border-stone-900 uppercase">
                  <span>SPECIFICATION REGISTRY</span>
                  <span className="text-[#9d8d75] font-semibold">{currentSliderProduct.sku}</span>
                </div>

                <div className="mt-6 flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-0.5 font-mono text-[8.5px] text-[#9d8d75] border border-[#9d8d75]/30 bg-[#9d8d75]/5 rounded-sm uppercase tracking-wider">
                    {currentSliderProduct.category}
                  </span>
                  <div className="w-1 h-1 rounded-full bg-stone-800"></div>
                  <span className="font-mono text-[8.5px] text-stone-500 uppercase tracking-widest">
                    HAND-TAILORED IN ATELIER
                  </span>
                </div>

                <h3 className="font-sans text-3xl font-extralight text-stone-100 tracking-tight uppercase leading-none mb-4">
                  {currentSliderProduct.name}
                </h3>

                <p className="text-stone-400 text-xs sm:text-sm font-light leading-relaxed mb-6">
                  {currentSliderProduct.description}
                </p>

                {/* Micro tech indicators of composition */}
                <div className="space-y-3 bg-stone-950/90 border border-stone-900 rounded-[2px] p-4 mb-6">
                  <h4 className="font-mono text-[9px] text-[#9d8d75] uppercase tracking-widest font-semibold flex items-center gap-1.5">
                    <Shield className="w-3 h-3 text-[#9d8d75]" />
                    CERTIFIED ATELIER FABRICATION DETAILS
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-[9px] font-mono uppercase text-stone-500">
                    <div>
                      <span className="text-stone-600 block">BASE COMPOSITION</span>
                      <span className="text-stone-350 truncate block mt-0.5 font-medium">{currentSliderProduct.fabrication.split(',')[0]}</span>
                    </div>
                    <div>
                      <span className="text-stone-600 block">COUNTRY ORIGIN</span>
                      <span className="text-stone-355 block mt-0.5 font-medium text-stone-300">MILAN | PARIS | SABAE IND.</span>
                    </div>
                  </div>
                </div>

                {/* Specific bullets highlights */}
                <ul className="space-y-1.5 font-mono text-[9px] text-stone-500 uppercase tracking-wider mb-6">
                  {currentSliderProduct.details.slice(0, 3).map((detail, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9d8d75]"></span>
                      <span className="text-stone-400 leading-none truncate max-w-sm">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price and actions panel */}
              <div className="pt-6 border-t border-stone-900/60 flex items-center justify-between gap-6">
                <div>
                  <span className="font-mono text-[8px] text-stone-600 block uppercase tracking-widest">Atelier Valuation</span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="font-sans text-2xl font-light text-stone-50 select-all font-semibold">
                      ${currentSliderProduct.price.toLocaleString()}
                    </span>
                    <span className="font-mono text-[9px] text-[#9d8d75] uppercase font-light">USD</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleCardClick(currentSliderProduct)}
                    className="px-4.5 py-3.5 bg-stone-900/35 hover:bg-stone-900 text-stone-350 hover:text-stone-100 font-mono text-[10px] tracking-widest uppercase transition-all rounded-sm border border-stone-850 select-none flex items-center gap-1.5 hover:border-stone-700 cursor-pointer"
                    id="slider-quick-spec-btn"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>QUICK SPEC</span>
                  </button>

                  <button
                    onClick={() => triggerAddToCart(currentSliderProduct)}
                    disabled={addedProductId === currentSliderProduct.id}
                    className="px-6 py-3.5 bg-stone-100 hover:bg-white text-stone-950 font-mono text-[10px] tracking-widest uppercase transition-all duration-300 rounded-sm font-bold shadow-xl flex items-center gap-2 active:scale-95 select-none hover:shadow-[#9d8d75]/10 cursor-pointer"
                    id="slider-add-commission-btn"
                  >
                    {addedProductId === currentSliderProduct.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-stone-950" />
                        <span>ADDED</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5 text-stone-950" />
                        <span>COMMISSION</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

            </div>
          </div>
          
          {/* Progress Timing slider line bar */}
          <div className="w-full h-[2px] bg-stone-920 mt-1 relative overflow-hidden rounded-full">
            <motion.div 
              key={sliderIndex}
              initial={{ width: '0%' }}
              animate={sliderHovered ? { width: '100%' } : { width: '100%' }}
              transition={sliderHovered ? { duration: 0 } : { duration: 5.5, ease: 'linear' }}
              className="absolute left-0 top-0 bottom-0 bg-[#9d8d75]/35"
            />
          </div>
        </div>

        {/* SECTION 2: THE CURATED GRID TAB CARDS */}
        <div className="mb-8 flex items-center justify-between font-mono text-[10px] text-stone-600 tracking-wider">
          <span className="flex items-center gap-1.5 uppercase">
            <Sliders className="w-3.5 h-3.5 text-[#9d8d75] animate-pulse" />
            REGISTRY LISTINGS [{getTabProducts().length} RECORDEE]
          </span>
          <span className="uppercase text-[9px]">INTERACTIVE GLASS CARDS SYSTEM</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {getTabProducts().map((product) => {
              const isAdded = addedProductId === product.id;
              
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  whileHover={{ 
                    y: -10,
                    boxShadow: "0 25px 45px -12px rgba(157, 141, 117, 0.15)",
                    borderColor: "rgba(157, 141, 117, 0.4)",
                    backgroundColor: "rgba(18, 19, 23, 0.85)"
                  }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  key={product.id}
                  onClick={() => handleCardClick(product)}
                  className="group relative flex flex-col justify-between bg-[#342225]/55 backdrop-blur-md border border-stone-850/80 transition-all duration-500 rounded-lg p-4 cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
                  id={`featured-card-${product.id}`}
                >
                  
                  {/* Pure Cinematic Hover Glare/Sweep across the card */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 rounded-lg">
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-[#9d8d75]/12 to-transparent w-[200%] -skew-x-12"
                      initial={{ left: '-100%', opacity: 0 }}
                      whileHover={{ left: '100%', opacity: 1 }}
                      transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                  
                  {/* Floating Glowing Aura behind product frame */}
                  <div className="absolute inset-0 bg-radial from-[#9d8d75]/3 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10 rounded-lg" />

                  {/* Top card metadata strip */}
                  <div className="flex items-center justify-between font-mono text-[9px] text-stone-500 uppercase tracking-widest mb-4">
                    <span className="flex items-center gap-1.5 text-stone-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                      IN STOCK
                    </span>
                    <span>{product.sku.split('-').slice(0, 2).join('-')}</span>
                  </div>

                  {/* Dynamic Glassmorphic Showcase Pedestal Image with Hover Zoom */}
                  <div className="relative aspect-[3/4] w-full bg-gradient-to-b from-[#111215]/80 via-[#0B0C0E]/90 to-[#070708] rounded-md overflow-hidden border border-stone-900/40 flex items-center justify-center p-4 mb-5">
                    
                    {/* Shadow overlay filter */}
                    <div className="absolute inset-0 bg-stone-950/10 group-hover:bg-stone-950/30 transition-all duration-500 z-10"></div>
                    
                    {/* Visual details quick inspect label overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 z-15 select-none pointer-events-none">
                      <div className="flex items-center gap-1.5 px-3.5 py-2.5 bg-stone-950/90 backdrop-blur-md rounded-full border border-stone-850 shadow-2xl scale-95 group-hover:scale-100 transition-transform duration-300">
                        <Eye className="w-3.5 h-3.5 text-stone-300" />
                        <span className="font-mono text-[8.5px] tracking-widest text-[#9d8d75] font-semibold uppercase">SPEC DETAIL</span>
                      </div>
                    </div>

                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-4/5 h-4/5 object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)] group-hover:scale-[1.08] transition-transform duration-1000 grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100"
                      referrerPolicy="no-referrer"
                    />

                    {/* Left corner mini material badge */}
                    <div className="absolute bottom-3 left-3 font-mono text-[8px] text-stone-400 tracking-wider bg-stone-900/90 border border-stone-850/60 px-2 py-1 rounded-[1.5px] uppercase max-w-[85%] truncate z-10 shadow-sm">
                      {product.fabrication.split(',')[0]}
                    </div>
                  </div>

                  {/* Information structure and prices indicators */}
                  <div className="space-y-2 mt-1">
                    <div className="flex items-center justify-between font-mono text-[9px] text-[#9d8d75] uppercase tracking-widest">
                      <span>{product.category}</span>
                      <span>AW26 DIRECT</span>
                    </div>

                    <h3 className="font-sans text-stone-100 text-base sm:text-lg font-light tracking-tight truncate uppercase leading-tight pt-0.5">
                      {product.name}
                    </h3>

                    {/* Description excerpt */}
                    <p className="text-stone-500 text-[11px] font-light leading-snug line-clamp-2 uppercase">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between pt-3 border-t border-stone-900/60 mt-3">
                      <div>
                        <span className="font-mono text-[8px] text-stone-600 block uppercase tracking-wider">Atelier Valuation</span>
                        <span className="font-mono text-stone-100 text-sm font-semibold select-all">
                          ${product.price.toLocaleString()} <span className="text-[9px] font-normal text-[#9d8d75] uppercase">USD</span>
                        </span>
                      </div>

                      {/* Custom pricing / hover CTA with floating shadow & responsive click */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation(); // prevent opening spec modal
                          triggerAddToCart(product);
                        }}
                        disabled={isAdded}
                        className={`h-9 px-3 rounded-md font-mono text-[10px] tracking-wider uppercase transition-all duration-300 font-bold flex items-center justify-center gap-1.5 select-none ${
                          isAdded 
                            ? 'bg-[#1B8E87]/20 border border-[#1B8E87]/50 text-[#1B8E87]' 
                            : 'bg-stone-100 hover:bg-white text-stone-950 border border-stone-100 hover:shadow-lg'
                        }`}
                        id={`quick-buy-${product.id}`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#1B8E87]" />
                            <span>ADDED</span>
                          </>
                        ) : (
                          <>
                            <PlusIcon className="w-3.5 h-3.5" />
                            <span>BUY</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* SPECIFICATION QUICK VIEW MODAL (GLASSMORPHISM DETAIL DIALOGUE) */}
        <AnimatePresence>
          {quickViewProduct && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              
              {/* Backlight transparent close barrier overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProduct(null)}
                className="absolute inset-0 bg-[#1e1315]/95 backdrop-blur-xl cursor-crosshair z-10"
              />

              {/* Specification dialogue container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                className="relative bg-gradient-to-b from-[#3e2a2c] to-[#1e1315] border border-stone-800 w-full max-w-3xl rounded-lg shadow-2xl z-20 overflow-hidden"
                id="luxury-quick-spec-dialog"
              >
                
                {/* Close barrier trigger button */}
                <button
                  onClick={() => { playHeavyClick(); setSelectedProduct(null); }}
                  className="absolute top-4 right-4 z-30 bg-stone-950/80 hover:bg-stone-900 text-stone-400 hover:text-stone-200 border border-stone-850 p-2 rounded-full transition-colors backdrop-blur-sm cursor-pointer"
                >
                  <span className="sr-only">Close specs</span>
                  <CloseIcon className="w-4 h-4" />
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-12">
                  
                  {/* Left Specs visual block */}
                  <div className="sm:col-span-5 bg-[#150d0f] border-r border-stone-900 p-6 flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-4 left-4 font-mono text-[8px] text-stone-600 uppercase tracking-widest select-none pointer-events-none">
                      REGISTRY METRICS // SPEC-ID: {quickViewProduct.id.slice(7, 12).toUpperCase()}
                    </div>

                    <div className="aspect-square w-full flex items-center justify-center mt-6 p-4">
                      <img 
                        src={quickViewProduct.image} 
                        alt={quickViewProduct.name} 
                        className="w-full h-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)] max-h-[220px]"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="mt-4 font-mono text-[8.5px] text-stone-500 uppercase flex items-center justify-between border-t border-stone-900/60 pt-4 tracking-wider select-none">
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-[#9d8d75] fill-[#9d8d75]" />
                        4.9 OUT OF 5.0
                      </span>
                      <span>ORIGIN: ATELIER AW26</span>
                    </div>
                  </div>

                  {/* Right specs controls parameters */}
                  <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between font-mono text-[9px] text-[#9d8d75] tracking-widest uppercase pb-1 border-b border-stone-900">
                        <span>{quickViewProduct.category}</span>
                        <span>SKU: {quickViewProduct.sku}</span>
                      </div>

                      <h2 className="font-sans text-xl sm:text-2xl font-light text-stone-200 tracking-tight uppercase mt-4 mb-2 leading-none">
                        {quickViewProduct.name}
                      </h2>

                      <p className="text-stone-400 text-xs font-light leading-relaxed mb-5 uppercase text-[10.5px]">
                        {quickViewProduct.description}
                      </p>

                      {/* Technical specifications bullets container */}
                      <div className="bg-stone-950/80 border border-stone-900 rounded-sm p-4 mb-5">
                        <h4 className="font-mono text-[8.5px] text-[#9d8d75] tracking-widest uppercase mb-2 flex items-center gap-1 font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                          FABRICATION METRIC HIGHLIGHTS
                        </h4>
                        <ul className="space-y-1.5 font-mono text-[8px] text-stone-400 uppercase tracking-wide">
                          {quickViewProduct.details.slice(0, 4).map((detail, idx) => (
                            <li key={idx} className="flex items-start gap-1.5 leading-tight">
                              <span className="text-[#9d8d75]">&bull;</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Color palettes parameters selection */}
                      <div className="flex gap-4 mb-6">
                        <div>
                          <span className="block font-mono text-[9px] text-stone-500 uppercase tracking-widest mb-2">Palette swatches</span>
                          <div className="flex gap-1.5">
                            {quickViewProduct.colors.map((color) => (
                              <button
                                key={color.name}
                                onClick={() => { playMechanicalTick(); setActiveColor(color); }}
                                className={`p-1 border rounded-full transition-all focus:outline-none cursor-pointer ${
                                  activeColor?.name === color.name ? 'border-[#9d8d75] scale-105' : 'border-stone-900'
                                }`}
                                title={color.name}
                                id={`quick-color-${color.name.toLowerCase().replace(' ', '-')}`}
                              >
                                <span className="w-4 h-4 rounded-full block border border-stone-950" style={{ backgroundColor: color.hex }} />
                              </button>
                            ))}
                          </div>
                        </div>

                        {quickViewProduct.sizes.length > 0 && quickViewProduct.sizes[0] !== 'OS' && quickViewProduct.sizes[0] !== 'Standard' && (
                          <div>
                            <span className="block font-mono text-[9px] text-stone-500 uppercase tracking-widest mb-2">Sizing Grid</span>
                            <div className="flex gap-1">
                              {quickViewProduct.sizes.map((size) => (
                                <button
                                  key={size}
                                  onClick={() => { playMechanicalTick(); setActiveSize(size); }}
                                  className={`px-2 py-0.5 text-[9px] font-mono rounded-sm border transition-all cursor-pointer ${
                                    activeSize === size
                                      ? 'bg-[#9d8d75] text-stone-950 font-bold border-[#9d8d75]'
                                      : 'bg-stone-950/20 text-stone-400 border-stone-900 hover:border-stone-850'
                                  }`}
                                  id={`quick-size-${size.replace(/\s+/g, '-').toLowerCase()}`}
                                >
                                  {size.split(' ')[0]}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bottom CTA price checkout panel */}
                    <div className="pt-4 border-t border-stone-900/60 mt-3 flex items-center justify-between gap-6">
                      <div>
                        <span className="font-mono text-[8px] text-stone-600 block uppercase tracking-widest">Commission estimation</span>
                        <p className="font-sans text-xl font-light text-stone-150 leading-none mt-1 select-all font-semibold">
                          ${quickViewProduct.price.toLocaleString()} <span className="text-xs font-mono text-[#9d8d75] font-light uppercase">USD</span>
                        </p>
                      </div>

                      <button
                        onClick={executeModalAddToCart}
                        className="px-6 py-3 bg-[#9d8d75] hover:bg-[#b5a48d] text-stone-950 font-mono text-[10px] tracking-widest font-bold uppercase transition-all rounded-sm flex items-center gap-1.5 shadow-xl active:scale-95 cursor-pointer"
                        id="quick-dialog-add-to-cart-btn"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>SECURE NOW</span>
                      </button>
                    </div>

                  </div>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

// Inline fallback light icons to make standalone compile super clean
function PlusIcon(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

function CloseIcon(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
