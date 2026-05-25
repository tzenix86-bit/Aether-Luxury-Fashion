import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Grid, Eye, ShoppingBag, Plus, Sparkles, Check, ChevronRight, X, Heart, Star, Compass } from 'lucide-react';
import { Product, CartItem, ProductColor } from '../types';
import { playMechanicalTick, playHeavyClick } from '../utils/audio';

interface LookbookProps {
  products: Product[];
  onAddToCart: (item: CartItem) => void;
  onOpenSearch: () => void;
}

export default function Lookbook({ products, onAddToCart, onOpenSearch }: LookbookProps) {
  const [filter, setFilter] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeColor, setActiveColor] = useState<ProductColor | null>(null);
  const [activeSize, setActiveSize] = useState<string>('');
  const [likedProducts, setLikedProducts] = useState<Record<string, boolean>>({});
  const [isAddedLocal, setIsAddedLocal] = useState<boolean>(false);

  const categories = ['All', 'Leather Goods', 'Outerwear', 'Eyewear', 'Fine Fragrance'];

  const filteredProducts = filter === 'All'
    ? products
    : products.filter((p) => p.category.toLowerCase() === filter.toLowerCase());

  const handleProductCardClick = (product: Product) => {
    playHeavyClick();
    setSelectedProduct(product);
    setActiveColor(product.colors[0]);
    setActiveSize(product.sizes[0] || 'Standard');
  };

  const handleFilterSelect = (cat: string) => {
    playMechanicalTick();
    setFilter(cat);
  };

  const handleLikeToggle = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    playMechanicalTick();
    setLikedProducts(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddToCartLocal = () => {
    if (!selectedProduct || !activeColor) return;
    playHeavyClick();
    setIsAddedLocal(true);

    const cartItem: CartItem = {
      product: selectedProduct,
      selectedColor: activeColor,
      selectedSize: activeSize,
      quantity: 1
    };

    onAddToCart(cartItem);

    setTimeout(() => {
      setIsAddedLocal(false);
      setSelectedProduct(null); // auto close on buy
    }, 1200);
  };

  return (
    <section id="collection-lookbook" className="relative py-24 sm:py-32 px-4 sm:px-8 bg-[#2a1b1d] border-t border-stone-900 overflow-hidden">
      
      {/* Decorative vector curves elements */}
      <div className="absolute top-1/3 -right-64 w-[400px] h-[400px] rounded-full bg-stone-950 border border-stone-850/10 pointer-events-none select-none"></div>
      <div className="absolute bottom-1/3 -left-64 w-[300px] h-[300px] rounded-full bg-stone-950 border border-stone-850/10 pointer-events-none select-none"></div>

      <div className="max-w-7xl mx-auto">
        
        {/* Lookbook section subtitle/title */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between border-b border-stone-900 pb-10 gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-stone-300"></span>
              <p className="font-mono text-xs tracking-[0.3em] text-stone-400 uppercase">AÉTHER CATALOG</p>
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-light text-stone-200 tracking-tight leading-none uppercase">
              The Current Manifesto
            </h2>
            <p className="mt-4 text-stone-500 text-sm sm:text-base font-light">
              Meticulously designed patterns fabricated with raw materials sifting through traditional luxury criteria. Experience the physical permanence.
            </p>
          </div>

          {/* Luxury Categories Filter list */}
          <div className="flex flex-wrap gap-1 bg-[#0D0E10] border border-stone-900 p-1 rounded-sm backdrop-blur-md self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleFilterSelect(cat)}
                className={`px-4 py-2 text-[10px] font-mono tracking-widest uppercase transition-all rounded-[1px] ${
                  filter === cat
                    ? 'bg-stone-200 text-stone-950 font-medium'
                    : 'text-stone-500 hover:text-stone-300'
                }`}
                id={`cat-filter-${cat.toLowerCase().replace(' ', '-')}`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const isLiked = likedProducts[product.id] || false;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  whileHover={{ 
                    y: -10,
                    boxShadow: "0 25px 45px -12px rgba(157, 141, 117, 0.12)",
                    borderColor: "rgba(157, 141, 117, 0.35)",
                    backgroundColor: "rgba(15, 15, 18, 0.75)"
                  }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  key={product.id}
                  onClick={() => handleProductCardClick(product)}
                  className="group relative flex flex-col justify-between bg-stone-950/40 border border-stone-900/60 transition-colors duration-500 rounded-sm overflow-hidden p-3 cursor-pointer"
                  id={`product-card-${product.id}`}
                >
                  
                  {/* Pure Cinematic Hover Glare/Sweep across the card */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-[#9d8d75]/12 to-transparent w-[200%] -skew-x-12"
                      initial={{ left: '-100%', opacity: 0 }}
                      whileHover={{ left: '100%', opacity: 1 }}
                      transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                  
                  {/* Image container frame */}
                  <div className="relative aspect-[3/4] w-full rounded-[2px] bg-stone-950 overflow-hidden border border-stone-900 mb-4 flex items-center justify-center">
                    
                    {/* Hover asset filter overlay shadow */}
                    <div className="absolute inset-0 bg-stone-950/10 group-hover:bg-stone-950/40 transition-all duration-500 z-10"></div>

                    {/* Like heart */}
                    <button
                      onClick={(e) => handleLikeToggle(product.id, e)}
                      className="absolute top-3 right-3 z-15 bg-stone-950/80 hover:bg-stone-900 text-stone-500 hover:text-rose-400 p-2 border border-stone-900 rounded-full backdrop-blur-sm transition-all focus:outline-none"
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </button>

                    {/* Hover visual details reveal tag */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-15 select-none pointer-events-none">
                      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-stone-900/90 backdrop-blur-md rounded-full border border-stone-800 shadow-xl scale-95 group-hover:scale-100 transition-transform duration-300">
                        <Eye className="w-3.5 h-3.5 text-stone-300" />
                        <span className="font-mono text-[9px] tracking-widest text-stone-200 uppercase">View Atelier Specs</span>
                      </div>
                    </div>

                    {/* Physical Image */}
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700 ease-[0.16, 1, 0.3, 1]"
                      referrerPolicy="no-referrer"
                    />

                    {/* Fabrication label corner badge */}
                    <div className="absolute bottom-3 left-3 font-mono text-[8px] text-stone-400 tracking-wider bg-stone-950/80 border border-stone-900/60 px-2 py-1 backdrop-blur-sm z-10 max-w-[85%] truncate rounded-[1px] uppercase">
                      {product.fabrication}
                    </div>
                  </div>

                  {/* Informational properties block */}
                  <div className="space-y-1.5 select-all">
                    <div className="flex items-center justify-between font-mono text-[9px] text-stone-500 uppercase tracking-widest leading-none">
                      <span>{product.category}</span>
                      <span>{product.sku}</span>
                    </div>

                    <h3 className="font-sans text-stone-200 text-sm sm:text-base font-light tracking-tight truncate leading-none uppercase pt-0.5">
                      {product.name}
                    </h3>

                    <div className="flex items-end justify-between pt-1">
                      <span className="font-mono text-stone-100 text-xs font-semibold">
                        ${product.price.toLocaleString()} <span className="text-[10px] font-mono text-stone-500 font-light uppercase">USD</span>
                      </span>
                      
                      {product.hasCustomization && (
                        <div className="flex items-center gap-1 font-mono text-[8px] text-teal-400 border border-teal-900/30 bg-teal-950/20 px-1.5 py-0.5 rounded-[1px] uppercase tracking-wide select-none">
                          <Compass className="w-2.5 h-2.5 animate-spin" style={{ animationDuration: '24s' }} />
                          <span>Customizable</span>
                        </div>
                      )}
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* AN ESTIMABLE INTERACTIVE SHOWCASE MODAL / DRAWER */}
        <AnimatePresence>
          {selectedProduct && (
            <div className="fixed inset-0 z-45 flex items-center justify-center p-4">
              
              {/* Overlay background */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProduct(null)}
                className="absolute inset-0 bg-stone-950/90 backdrop-blur-xl cursor-crosshair z-10"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                className="relative bg-[#0A0A0C] border border-stone-850 w-full max-w-4xl h-[92vh] sm:h-auto max-h-[850px] overflow-y-auto sm:overflow-hidden grid grid-cols-1 md:grid-cols-12 rounded-sm shadow-2xl z-20 custom-scrollbar"
                id="atelier-product-modal"
              >
                
                {/* Close trigger top-right */}
                <button
                  onClick={() => { playHeavyClick(); setSelectedProduct(null); }}
                  className="absolute top-4 right-4 z-25 bg-stone-900/80 hover:bg-stone-800 text-stone-400 hover:text-stone-200 border border-stone-850 p-2 rounded-full transition-colors backdrop-blur-md cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Left Side: Editorial visual canvas (5 cols) */}
                <div className="md:col-span-5 bg-stone-950 flex flex-col justify-between border-r border-stone-900 p-4 sm:p-6 overflow-hidden relative">
                  
                  {/* Floating tech metrics */}
                  <div className="absolute top-4 left-4 font-mono text-[9px] text-stone-600 space-y-0.5 select-none pointer-events-none uppercase">
                    <p>Atelier Spec Sheet</p>
                    <p>ID: {selectedProduct.id}</p>
                  </div>

                  <div className="relative aspect-[3/4] w-full flex items-center justify-center mt-6">
                    <img 
                      src={selectedProduct.image} 
                      alt={selectedProduct.name} 
                      className="w-full h-full object-cover border border-stone-900 rounded-[1px] grayscale opacity-90 select-none pointer-events-none"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  {/* Rating parameters */}
                  <div className="flex items-center justify-between font-mono text-[9px] text-stone-600 mt-4 pt-4 border-t border-stone-900/80 select-none uppercase">
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-[#9d8d75] fill-[#9d8d75]" />
                      4.9 / 5.0 RATING
                    </span>
                    <span>ORIGIN: ATELIER DIRECT</span>
                  </div>
                </div>

                {/* Right Side: Specifications controls (7 cols) */}
                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between h-full overflow-y-auto custom-scrollbar">
                  <div>
                    {/* Header product descriptions */}
                    <div className="flex justify-between items-start mb-2 font-mono text-[10px] text-[#9d8d75] tracking-widest uppercase pb-1 border-b border-stone-900">
                      <span>{selectedProduct.category}</span>
                      <span>SKU: {selectedProduct.sku}</span>
                    </div>

                    <h2 className="font-sans text-2xl sm:text-3xl font-light text-stone-200 tracking-tight leading-none uppercase mb-4">
                      {selectedProduct.name}
                    </h2>

                    <p className="text-stone-400 text-xs leading-relaxed font-light mb-6">
                      {selectedProduct.description}
                    </p>

                    {/* Spec table */}
                    <div className="bg-stone-900/20 rounded-sm border border-stone-900 p-4 mb-6">
                      <h4 className="text-[10px] font-mono tracking-widest text-stone-300 uppercase mb-3 flex items-center gap-1">
                        <span className="w-1 h-1 bg-stone-300 rounded-full"></span>
                        Composition & Craft specs
                      </h4>
                      <ul className="grid grid-cols-1 gap-2 font-mono text-[9.5px] text-stone-500">
                        {selectedProduct.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-1.5 uppercase leading-normal">
                            <span className="text-stone-300">&bull;</span>
                            <span className="text-stone-400">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Fabrication label detail */}
                    <div className="mb-6 font-mono text-[10px] text-stone-500 uppercase leading-normal">
                      <p className="text-stone-400">Atelier Fabrication Base:</p>
                      <p className="text-stone-300 mt-1">{selectedProduct.fabrication}</p>
                    </div>

                    {/* Select Color Swatches */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <span className="block font-mono text-[10px] text-stone-400 uppercase mb-2">Registry Palette</span>
                        <div className="flex gap-2">
                          {selectedProduct.colors.map((color) => (
                            <button
                              key={color.id || color.name}
                              onClick={() => { playMechanicalTick(); setActiveColor(color); }}
                              className={`group p-1 border rounded-full transition-all focus:outline-none ${
                                activeColor?.name === color.name ? 'border-stone-300 scale-105' : 'border-stone-900 hover:border-stone-850'
                              }`}
                              title={color.name}
                              id={`modal-color-${color.name.toLowerCase().replace(' ', '-')}`}
                            >
                              <span 
                                className="w-5 h-5 rounded-full block border border-dark-900/60 transition-transform group-hover:scale-95" 
                                style={{ backgroundColor: color.hex }}
                              ></span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Selector Sizes */}
                      {selectedProduct.sizes.length > 0 && selectedProduct.sizes[0] !== 'OS' && selectedProduct.sizes[0] !== 'Standard' && (
                        <div>
                          <span className="block font-mono text-[10px] text-stone-400 uppercase mb-2">Sizing Grid</span>
                          <div className="flex gap-1.5 flex-wrap">
                            {selectedProduct.sizes.map((size) => (
                              <button
                                key={size}
                                onClick={() => { playMechanicalTick(); setActiveSize(size); }}
                                className={`px-2.5 py-1 text-[10px] font-mono rounded-[2px] border transition-all ${
                                  activeSize === size
                                    ? 'bg-stone-200 text-stone-950 font-medium border-stone-200'
                                    : 'bg-stone-950/20 text-stone-400 font-light border-stone-900 hover:border-stone-850 hover:text-stone-200'
                                }`}
                                id={`modal-size-${size.replace(/\s+/g, '-').toLowerCase()}`}
                              >
                                {size.split(' ')[0]}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Add to checkout actions panel container */}
                  <div className="border-t border-stone-900/80 pt-5 mt-4 flex items-center justify-between gap-6 bg-[#0A0A0C]">
                    <div>
                      <p className="text-[9px] font-mono text-stone-500 uppercase tracking-widest">Single unit price</p>
                      <p className="font-sans text-2xl font-light text-stone-250 leading-none mt-1 select-all font-semibold">
                        ${selectedProduct.price.toLocaleString()} <span className="text-xs font-mono text-stone-400 font-light uppercase">USD</span>
                      </p>
                    </div>

                    <div className="flex-1 max-w-[280px]">
                      <button
                        onClick={handleAddToCartLocal}
                        disabled={isAddedLocal}
                        className="w-full relative py-3.5 bg-stone-200 hover:bg-white text-stone-950 font-mono text-xs tracking-widest font-bold uppercase transition-all duration-300 rounded-sm shadow-xl active:scale-[0.99] flex items-center justify-center gap-1"
                        id="add-modal-item-to-cart-btn"
                      >
                        <AnimatePresence mode="wait">
                          {isAddedLocal ? (
                            <motion.div
                              key="added-state"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              className="flex items-center gap-2"
                            >
                              <Check className="w-3.5 h-3.5 text-emerald-800" />
                              <span>INCLUDED IN BUNDLE</span>
                            </motion.div>
                          ) : (
                            <motion.div
                              key="add-state"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="flex items-center gap-1.5"
                            >
                              <ShoppingBag className="w-3.5 h-3.5" />
                              <span>SECURE COMMISSIONS</span>
                            </motion.div>
                          )}
                        </AnimatePresence>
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
