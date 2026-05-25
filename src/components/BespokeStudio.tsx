import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sliders, HelpCircle, Layers, Sparkles, Orbit, Anchor, PenTool, Check, ChevronRight } from 'lucide-react';
import { playMechanicalTick, playHeavyClick } from '../utils/audio';
import { Product, CartItem, ProductColor } from '../types';

interface BespokeStudioProps {
  onAddCustomToCart: (item: CartItem) => void;
  products: Product[];
}

export default function BespokeStudio({ onAddCustomToCart, products }: BespokeStudioProps) {
  const [activeTab, setActiveTab] = useState<'bag' | 'eyewear'>('bag');
  const [material, setMaterial] = useState<string>('obsidian-leather');
  const [hardware, setHardware] = useState<string>('dark-obsidian');
  const [monogram, setMonogram] = useState<string>('AE');
  const [rotation, setRotation] = useState<number>(45);
  const [isRotating, setIsRotating] = useState<boolean>(false);
  const [isAdded, setIsAdded] = useState<boolean>(false);

  // Sound triggering on selector interactions
  const handleOptionSelect = (setter: Function, val: string) => {
    playMechanicalTick();
    setter(val);
  };

  useEffect(() => {
    // Smooth auto-rotation effect when not active
    let interval: any;
    if (!isRotating) {
      interval = setInterval(() => {
        setRotation((prev) => (prev + 0.25) % 360);
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isRotating]);

  // Product configurations
  const productConfigs = {
    bag: {
      product: products.find((p) => p.id === 'aether-m01-bag') || products[0],
      materials: [
        { id: 'obsidian-leather', name: 'Grain Calfskin', color: '#0F0F10', type: 'French Sourced' },
        { id: 'carbon-armour', name: 'Carbon Fiber Weave', color: '#1F2023', type: 'Aerospace Grade' },
        { id: 'sahara-nubuck', name: 'Desert Suede Nubuck', color: '#B39E88', type: 'Italian Velvet' }
      ],
      hardwares: [
        { id: 'dark-obsidian', name: 'Matte Obsidian Steel', color: '#161617' },
        { id: 'brushed-brass', name: 'Satin Burnished Brass', color: '#C5A880' },
        { id: 'liquid-chrome', name: 'Liquid Polished Platinum', color: '#E3E4E6' }
      ]
    },
    eyewear: {
      product: products.find((p) => p.id === 'aether-g09-glasses') || products[2],
      materials: [
        { id: 'titanium-gray', name: 'Beta Japanese Titanium', color: '#3A3B3E', type: 'Raw Grade 5' },
        { id: 'bordeaux-gold', name: 'Bordeaux Infused Alloy', color: '#4E2D23', type: 'Anodized Craft' },
        { id: 'monolithic-black', name: 'Polished Carbon Obsidian', color: '#09090A', type: 'Diamond Coated' }
      ],
      hardwares: [
        { id: 'polarized-midnight', name: '9-Layer Midnight Lense', color: '#080809' },
        { id: 'polarized-teal', name: 'Amber Smoked Lense', color: '#634937' },
        { id: 'polarized-platinum', name: 'Silver Mirror Gradient Lense', color: '#8E9094' }
      ]
    }
  };

  const currentConfig = productConfigs[activeTab];
  const currentMaterial = currentConfig.materials.find(m => m.id === material) || currentConfig.materials[0];
  const currentHardware = currentConfig.hardwares.find(h => h.id === hardware) || currentConfig.hardwares[0];

  // Adjust material/hardware choice if active tab changes
  useEffect(() => {
    setMaterial(productConfigs[activeTab].materials[0].id);
    setHardware(productConfigs[activeTab].hardwares[0].id);
  }, [activeTab]);

  // Calculate customized final price based on selected assets
  const extraCost = (monogram.length > 0 ? 150 : 0) + (material.includes('carbon') || material.includes('titanium') ? 220 : 0);
  const finalPrice = currentConfig.product.price + extraCost;

  const handleBespokeToCart = () => {
    playHeavyClick();
    setIsAdded(true);

    const customizedProduct: Product = {
      ...currentConfig.product,
      price: finalPrice,
      name: `BESPOKE ${currentConfig.product.name} [COMMISSION]`,
    };

    const selectedColorObj: ProductColor = {
      name: `${currentMaterial.name} / ${currentHardware.name}`,
      hex: currentMaterial.color
    };

    const item: CartItem = {
      product: customizedProduct,
      selectedColor: selectedColorObj,
      selectedSize: activeTab === 'bag' ? 'OS' : 'Standard',
      quantity: 1,
      customization: {
        monogram: monogram.toUpperCase() || 'AE',
        hardware: currentHardware.name,
        material: currentMaterial.name,
      }
    };

    onAddCustomToCart(item);

    setTimeout(() => {
      setIsAdded(false);
    }, 2400);
  };

  return (
    <section id="atelier-custom-studio" className="relative py-24 sm:py-32 px-4 sm:px-8 border-t border-gray-900 bg-[#2a1b1d] overflow-hidden">
      {/* Dynamic ambient grid background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
      
      {/* Decorative luxury gradient flares */}
      <div className="absolute top-1/4 -left-96 w-[500px] h-[500px] rounded-full bg-stone-800 blur-[130px] opacity-30 pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-96 w-[500px] h-[500px] rounded-full bg-teal-900/10 blur-[150px] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Subheader */}
        <div className="mb-16 border-b border-gray-900 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
              <p className="font-mono text-xs tracking-[0.3em] text-teal-400 uppercase">Interactive Atelier</p>
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-light text-stone-200 tracking-tight leading-none">
              Bespoke Commission Studio
            </h2>
            <p className="mt-3 text-stone-500 max-w-lg text-sm sm:text-base font-light">
              Manipulate structure, materiality, and identity. Every custom commission is individually debossed and numbered at our Paris workshop.
            </p>
          </div>

          {/* Luxury Tab Switchers */}
          <div className="flex bg-stone-900/60 p-1 rounded-sm border border-stone-800/80 backdrop-blur-md self-start md:self-auto">
            <button
              onClick={() => { playHeavyClick(); setActiveTab('bag'); }}
              className={`px-5 py-2 text-xs font-mono tracking-widest transition-all uppercase rounded-[2px] ${
                activeTab === 'bag'
                  ? 'bg-stone-200 text-stone-950 font-medium'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              01/ VOYAGER BAG
            </button>
            <button
              onClick={() => { playHeavyClick(); setActiveTab('eyewear'); }}
              className={`px-5 py-2 text-xs font-mono tracking-widest transition-all uppercase rounded-[2px] ${
                activeTab === 'eyewear'
                  ? 'bg-stone-200 text-stone-950 font-medium'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              02/ TITANIUM EYEWEAR
            </button>
          </div>
        </div>

        {/* Studio Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Interactive Simulation / 3D Canvas Mock (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div 
              className="relative aspect-video lg:aspect-[4/3] rounded-sm bg-gradient-to-b from-[#0F0F11] to-[#0A0A0C] border border-stone-900/80 flex items-center justify-center p-6 sm:p-12 overflow-hidden group cursor-grab active:cursor-grabbing"
              onMouseEnter={() => setIsRotating(true)}
              onMouseLeave={() => setIsRotating(false)}
              onMouseDown={() => setIsRotating(true)}
              onMouseUp={() => setIsRotating(false)}
              onMouseMove={(e) => {
                if (e.buttons === 1) {
                  setRotation((prev) => (prev + e.movementX * 0.5) % 360);
                }
              }}
            >
              {/* Floating tech diagnostic overlays */}
              <div className="absolute top-4 left-4 flex flex-col font-mono text-[10px] text-stone-500 gap-1 select-none pointer-events-none">
                <span className="text-teal-400 flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-teal-400 animate-ping"></span>
                  COMMISSION STATE: EDITABLE
                </span>
                <span>RENDER_ENGINE: FLUID_DYNAMICS_V4</span>
                <span>MODEL_REF: {currentConfig.product.sku}</span>
              </div>

              <div className="absolute top-4 right-4 flex items-center font-mono text-[10px] text-stone-500 gap-2 select-none pointer-events-none">
                <span className="border border-stone-800 px-1.5 py-0.5 rounded-[2px]" id={`${activeTab}-spec-material`}>
                  MAT: {currentMaterial.name.toUpperCase()}
                </span>
                <span className="border border-stone-800 px-1.5 py-0.5 rounded-[2px]" id={`${activeTab}-spec-hardware`}>
                  FITTING: {currentHardware.name.toUpperCase()}
                </span>
              </div>

              {/* Angle diagnostics bottom overlays */}
              <div className="absolute bottom-4 left-4 font-mono text-[10px] text-stone-600 select-none pointer-events-none">
                <span>ORBIT_CAM: {rotation.toFixed(1)}°</span>
                <span className="ml-4">FOCAL_ZOOM: 1.62X</span>
              </div>

              <div className="absolute bottom-4 right-4 flex items-center gap-1 font-mono text-[10px] text-stone-500 select-none pointer-events-none">
                <Orbit className="w-3 h-3 text-stone-600" />
                <span>DRAG TO ROTATE DECK</span>
              </div>

              {/* Dynamic 3D Object Mesh Simulation (CSS 3D / Perspective Mockup) */}
              <div 
                className="relative w-full h-full flex items-center justify-center transition-transform duration-100"
                style={{
                  perspective: 1200,
                }}
              >
                {/* Simulated Glow Platform Base with Soft Ground Shadow */}
                <div className="absolute bottom-4 sm:bottom-8 w-4/5 h-6 bg-radial-gradient from-stone-900 via-transparent to-transparent opacity-60 blur-md pointer-events-none"></div>
                <div className="absolute bottom-3 sm:bottom-7 w-3/5 h-2 bg-stone-950/90 rounded-full opacity-70 blur-[4px] pointer-events-none"></div>

                <motion.div
                  className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center"
                  style={{
                    transformStyle: 'preserve-3d',
                    rotateY: rotation,
                  }}
                  animate={{ scale: isAdded ? 0.92 : 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                >
                  {/* Glass projection rings around the model */}
                  <div className="absolute inset-0 border border-stone-800/20 rounded-full scale-[1.15] border-dashed pointer-events-none" style={{ transform: 'rotateX(75deg)' }}></div>
                  <div className="absolute inset-0 border border-teal-500/10 rounded-full scale-[1.25] pointer-events-none animate-spin" style={{ transform: 'rotateX(75deg)', animationDuration: '40s' }}></div>

                  {/* Dynamic Silhouette Vector Projection */}
                  <AnimatePresence mode="wait">
                    {activeTab === 'bag' ? (
                      <motion.div
                        key="canvas-bag"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="relative w-48 h-48 sm:w-60 sm:h-60 flex items-center justify-center"
                      >
                        {/* Custom Bag Vector mesh drawing with color reflection */}
                        <div 
                          className="absolute inset-0 rounded-3xl blur-[40px] opacity-20 transition-all duration-700"
                          style={{ backgroundColor: currentMaterial.color }}
                        ></div>

                        {/* Real luxury SVG outline representing bag with premium colors */}
                        <svg viewBox="0 0 120 120" className="w-full h-full text-stone-200 relative z-10 filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.8)]">
                          {/* Main Body */}
                          <path
                            d="M 25 45 C 25 45, 15 85, 18 95 C 21 105, 30 105, 60 105 C 90 105, 99 105, 102 95 C 105 85, 95 45, 95 45 Z"
                            fill={currentMaterial.color}
                            stroke="rgba(255,255,255,0.15)"
                            strokeWidth="1.2"
                            className="transition-all duration-500"
                          />
                          {/* Flap details */}
                          <path
                            d="M 28 45 L 92 45 L 85 70 C 85 70, 60 82, 60 82 C 60 82, 35 70, 35 70 Z"
                            fill="rgba(0,0,0,0.25)"
                            stroke="rgba(255,255,255,0.1)"
                            strokeWidth="1"
                          />
                          {/* Luxe Metallic Clasp/Hardware */}
                          <rect
                            x="54" y="68" width="12" height="15" rx="1.5"
                            fill={currentHardware.color}
                            stroke="rgba(0,0,0,0.4)"
                            strokeWidth="0.8"
                            className="transition-all duration-500"
                          />
                          <circle cx="60" cy="79" r="2.5" fill="rgba(0,0,0,0.6)" />

                          {/* Monogram Badge (Laser Etched in Stainless Titanium) */}
                          {monogram && (
                            <g transform="translate(48, 88)">
                              <rect x="0" y="0" width="24" height="10" rx="1" fill="#1e1e21" stroke={currentHardware.color} strokeWidth="0.5" />
                              <text x="12" y="7" textAnchor="middle" fill="#FFFFFF" fontSize="5" fontFamily="monospace" letterSpacing="0.8" fontWeight="bold">
                                {monogram.toUpperCase().slice(0, 3)}
                              </text>
                            </g>
                          )}

                          {/* Strap attachments */}
                          <path
                            d="M 33 45 C 33 22, 87 22, 87 45"
                            fill="none"
                            stroke={currentHardware.color}
                            strokeWidth="4"
                            strokeLinecap="round"
                            className="transition-all duration-500"
                          />
                          <path
                            d="M 33 45 C 33 22, 87 22, 87 45"
                            fill="none"
                            stroke="rgba(0,0,0,0.4)"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="canvas-eyewear"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="relative w-48 h-48 sm:w-60 sm:h-60 flex items-center justify-center"
                      >
                        {/* Lens reflection color element */}
                        <div 
                          className="absolute inset-0 rounded-full blur-[40px] opacity-25 transition-all duration-700"
                          style={{ backgroundColor: currentHardware.color }}
                        ></div>

                        {/* Eyewear wireframe representation */}
                        <svg viewBox="0 0 120 120" className="w-full h-full text-stone-200 relative z-10 filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]">
                          {/* Glasses Back Frame shadow */}
                          <rect x="15" y="55" width="90" height="2" fill="rgba(255,255,255,0.05)" />

                          {/* Left Lens */}
                          <circle
                            cx="38" cy="58" r="18"
                            fill={currentHardware.color}
                            stroke={currentMaterial.color}
                            strokeWidth="1.8"
                            className="transition-all duration-500"
                          />
                          {/* Right Lens */}
                          <circle
                            cx="82" cy="58" r="18"
                            fill={currentHardware.color}
                            stroke={currentMaterial.color}
                            strokeWidth="1.8"
                            className="transition-all duration-500"
                          />

                          {/* Sleek Lens flare reflections */}
                          <path d="M 28 46 Q 34 46, 38 52" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" strokeLinecap="round" />
                          <path d="M 72 46 Q 78 46, 82 52" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" strokeLinecap="round" />

                          {/* Double Bridge connection */}
                          <path
                            d="M 56 46 L 64 46 M 56 52 A 8 8 0 0 1 64 52"
                            fill="none"
                            stroke={currentMaterial.color}
                            strokeWidth="1.5"
                            className="transition-all duration-500"
                          />

                          {/* Minimal Monogram on left temple corner */}
                          {monogram && (
                            <text x="38" y="60" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="4.5" fontFamily="monospace" fontWeight="semibold">
                              {monogram.toUpperCase().slice(0, 2)}
                            </text>
                          )}

                          {/* Outer temple attachments */}
                          <line x1="20" y1="58" x2="10" y2="58" stroke={currentMaterial.color} strokeWidth="1.2" />
                          <line x1="100" y1="58" x2="110" y2="58" stroke={currentMaterial.color} strokeWidth="1.2" />
                        </svg>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* Dynamic specs readout card */}
              <div className="absolute bottom-4 left-4 right-4 bg-stone-950/85 backdrop-blur-md rounded-[2px] border border-stone-800/80 p-3 flex justify-between text-[10px] font-mono text-stone-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none select-none">
                <div>STRUCTURE: LOAD_CHECK_PASS</div>
                <div>WEIGHT: {activeTab === 'bag' ? '1240g' : '12g'}</div>
                <div>GRAIN_RESIST: ISO_9001</div>
              </div>
            </div>

            {/* Behind the design footnote */}
            <div className="p-4 bg-stone-900/20 rounded-sm border border-stone-900/60 flex items-start gap-3">
              <HelpCircle className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
              <p className="text-[11px] font-mono text-stone-500 leading-relaxed uppercase">
                Each order receives a high-end metal certificate of origin etched with your tailored specifications: <span className="text-stone-300">#{currentConfig.product.sku}-{material.slice(0, 3).toUpperCase()}</span>. Allow 14 business days for meticulous workshop crafting.
              </p>
            </div>
          </div>

          {/* Configuration Controls (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6" id={`${activeTab}-configurator-panel`}>
            
            {/* Control Group 1: Material choices */}
            <div className="bg-stone-900/30 rounded-sm border border-stone-900/70 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Layers className="w-3.5 h-3.5 text-stone-400" />
                <h3 className="text-xs font-mono tracking-widest text-stone-300 uppercase">
                  Select Base Material
                </h3>
              </div>
              <div className="flex flex-col gap-2">
                {currentConfig.materials.map((mat) => (
                  <button
                    key={mat.id}
                    onClick={() => handleOptionSelect(setMaterial, mat.id)}
                    className={`group w-full flex items-center justify-between p-3 rounded-[2px] border transition-all text-left ${
                      material === mat.id
                        ? 'border-stone-200 bg-stone-900/90'
                        : 'border-stone-900 bg-stone-950/20 hover:border-stone-800 hover:bg-stone-950/40'
                    }`}
                    id={`material-${mat.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <span 
                        className="w-4 h-4 rounded-full border border-stone-700 block transition-transform group-hover:scale-105" 
                        style={{ backgroundColor: mat.color }}
                      ></span>
                      <div>
                        <p className="text-xs font-mono font-medium text-stone-200 uppercase">{mat.name}</p>
                        <p className="text-[10px] font-mono text-stone-500 uppercase">{mat.type}</p>
                      </div>
                    </div>
                    {material === mat.id ? (
                      <Check className="w-3.5 h-3.5 text-stone-200" />
                    ) : (
                      <span className="text-[10px] font-mono text-stone-600 transition-colors group-hover:text-stone-400">
                        SELECT
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Control Group 2: Hardware finishes */}
            <div className="bg-stone-900/30 rounded-sm border border-stone-900/70 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-3.5 h-3.5 text-stone-400" />
                <h3 className="text-xs font-mono tracking-widest text-stone-300 uppercase">
                  {activeTab === 'bag' ? 'Atelier Fitting / Hardware' : 'Optic Lens Tint'}
                </h3>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {currentConfig.hardwares.map((hw) => (
                  <button
                    key={hw.id}
                    onClick={() => handleOptionSelect(setHardware, hw.id)}
                    className={`relative p-3 flex flex-col items-center justify-center rounded-[2px] border transition-all ${
                      hardware === hw.id
                        ? 'border-stone-200 bg-stone-900/80'
                        : 'border-stone-900 bg-[#1e1315]/20 hover:border-stone-800 hover:bg-[#342225]'
                    }`}
                    id={`hardware-${hw.id}`}
                  >
                    <span 
                      className="w-5 h-5 rounded-sm border border-stone-700 mb-2 shadow-inner block"
                      style={{ backgroundColor: hw.color }}
                    ></span>
                    <span className="text-[9px] font-mono text-stone-300 text-center uppercase leading-tight line-clamp-2">
                      {hw.name.split(' ').slice(1).join(' ') || hw.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Control Group 3: Monogram debossing */}
            <div className="bg-stone-900/30 rounded-sm border border-stone-900/70 p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <PenTool className="w-3.5 h-3.5 text-stone-400" />
                  <h3 className="text-xs font-mono tracking-widest text-stone-300 uppercase">
                    Personalized Initials Monogram
                  </h3>
                </div>
                <span className="text-[9px] font-mono text-teal-400 tracking-wide uppercase">
                  +$150 USD
                </span>
              </div>
              
              <div className="flex gap-3">
                <input
                  type="text"
                  maxLength={3}
                  value={monogram}
                  onChange={(e) => {
                    playMechanicalTick();
                    setMonogram(e.target.value.toUpperCase().replace(/[^A-Z]/g, ''));
                  }}
                  placeholder="AE"
                  className="w-16 bg-stone-950 border border-stone-800 text-center font-mono text-base uppercase text-stone-100 rounded-sm focus:outline-none focus:border-stone-300 transition-colors py-2"
                  id={`${activeTab}-monogram-input`}
                />
                <div className="flex-1 flex flex-col justify-center">
                  <p className="text-[10px] font-mono text-stone-400 uppercase leading-normal">
                    Laser debossed signature
                  </p>
                  <p className="text-[9px] font-mono text-stone-600 uppercase mt-0.5 leading-normal">
                    Strict limit of 3 alphabetical letters. Leave empty to omit.
                  </p>
                </div>
              </div>
            </div>

            {/* Bespoke Summary & Purchase Drawer */}
            <div className="bg-stone-900/70 backdrop-blur-md rounded-sm border border-stone-800 p-5 mt-2 flex flex-col gap-4">
              
              {/* Dynamic Cost breakdown */}
              <div className="flex items-center justify-between font-mono text-xs text-stone-400 border-b border-stone-800/80 pb-3">
                <div>
                  <p className="uppercase text-stone-500">BASE PRICE</p>
                  <p className="text-sm font-light text-stone-300 mt-0.5">${currentConfig.product.price.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="uppercase text-stone-500">ATELIER UPGRADES</p>
                  <p className="text-sm font-light text-stone-300 mt-0.5">+${extraCost.toLocaleString()}</p>
                </div>
              </div>

              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[9px] font-mono text-stone-500 uppercase tracking-widest">Est. Custom Commission</p>
                  <p className="text-2xl font-light text-stone-200 select-all font-sans leading-none mt-1">
                    ${finalPrice.toLocaleString()} <span className="text-xs font-mono text-stone-400 uppercase">USD</span>
                  </p>
                </div>
                <span className="text-[10px] font-mono text-teal-400 uppercase tracking-widest mb-1 select-none">
                  COMPLIMENTARY SHIPPING
                </span>
              </div>

              {/* Purchase Button */}
              <button
                onClick={handleBespokeToCart}
                disabled={isAdded}
                className="w-full relative py-4 bg-stone-200 hover:bg-white text-stone-950 font-mono text-xs tracking-widest uppercase transition-all duration-300 font-semibold rounded-sm active:scale-[0.99] flex items-center justify-center gap-2"
                id="submit-bespoke-commission-btn"
              >
                <AnimatePresence mode="wait">
                  {isAdded ? (
                    <motion.div
                      key="added-state"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2"
                    >
                      <Check className="w-4 h-4 text-emerald-700" />
                      <span>COMMISSION SUBMITTED</span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="buy-state"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-1"
                    >
                      <span>ADD COMMISSIONS</span>
                      <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
