import { useState, useEffect, useRef } from 'react';
import { Search, X, ShoppingBag, Terminal, Sparkles, CornerDownLeft } from 'lucide-react';
import { Product } from '../types';
import { playMechanicalTick, playHeavyClick } from '../utils/audio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export default function CommandPalette({ isOpen, onClose, products, onSelectProduct }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Esc key closes the palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      // Auto-focus input when opening
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase()) ||
    product.category.toLowerCase().includes(query.toLowerCase()) ||
    product.fabrication.toLowerCase().includes(query.toLowerCase())
  );

  const quickSearches = ['Voyager', 'Trench', 'Ambre', 'Titanium'];

  const handleQuickSearchClick = (word: string) => {
    playMechanicalTick();
    setQuery(word);
    inputRef.current?.focus();
  };

  const handleProductSelect = (product: Product) => {
    playHeavyClick();
    onSelectProduct(product);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 sm:pt-32 px-4">
      {/* Dynamic blurred obsidian glass backdrop */}
      <div 
        className="absolute inset-0 bg-[#060607]/80 backdrop-blur-md transition-opacity duration-300 pointer-events-auto"
        onClick={onClose}
      ></div>

      {/* Main command palette container */}
      <div 
        className="relative w-full max-w-2xl bg-[#0C0D0F]/90 border border-stone-800/80 rounded-sm shadow-2xl overflow-hidden backdrop-blur-xl z-10"
        id="global-command-palette"
      >
        {/* Search Input bar */}
        <div className="flex items-center px-4 py-4 border-b border-stone-800/80 gap-3">
          <Search className="w-5 h-5 text-stone-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              playMechanicalTick();
              setQuery(e.target.value);
            }}
            placeholder="Search our catalog, fabrications, or custom commissions..."
            className="flex-1 bg-transparent text-stone-200 border-none font-mono text-xs tracking-wider uppercase focus:outline-none placeholder-stone-600 uppercase"
            id="search-palette-input"
          />
          <kbd className="hidden sm:inline-block font-mono text-[9px] text-stone-600 border border-stone-850 px-1.5 py-0.5 rounded-sm select-none">
            ESC
          </kbd>
          <button 
            onClick={() => { playHeavyClick(); onClose(); }}
            className="text-stone-500 hover:text-stone-300 p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-4 max-h-[380px] overflow-y-auto custom-scrollbar">
          
          {/* Quick recommendations */}
          {query.length === 0 && (
            <div className="mb-6">
              <p className="text-[10px] font-mono tracking-[0.2em] text-stone-500 uppercase mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-stone-600" />
                Trending Collections
              </p>
              <div className="flex flex-wrap gap-2">
                {quickSearches.map((word) => (
                  <button
                    key={word}
                    onClick={() => handleQuickSearchClick(word)}
                    className="px-3 py-1.5 bg-stone-900/40 hover:bg-stone-900 border border-stone-900 hover:border-stone-800 transition-colors rounded-[2px] font-mono text-[10px] text-stone-400 hover:text-stone-200 uppercase"
                  >
                    #{word.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results section */}
          <div>
            <p className="text-[10px] font-mono tracking-[0.2em] text-stone-500 uppercase mb-3 flex items-center gap-1.5">
              <Terminal className="w-3 h-3 text-stone-600" />
              {query.length > 0 ? `Inventory matches (${filteredProducts.length})` : 'AÉTHER Atelier Inventory'}
            </p>

            {filteredProducts.length > 0 ? (
              <div className="flex flex-col gap-1">
                {filteredProducts.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => handleProductSelect(product)}
                    className="group w-full flex items-center justify-between p-3 hover:bg-stone-900/60 transition-colors border-b border-stone-900/40 text-left rounded-[2px]"
                    id={`search-match-${product.id}`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Product asset thumbnail */}
                      <div className="w-10 h-10 rounded-sm overflow-hidden bg-stone-950 border border-stone-900 group-hover:border-stone-850 shrink-0">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      
                      <div>
                        <p className="text-xs font-mono font-medium text-stone-200 uppercase tracking-wide">
                          {product.name}
                        </p>
                        <p className="text-[9px] font-mono text-stone-500 uppercase mt-0.5">
                          {product.category} &bull; <span className="text-stone-400">{product.fabrication}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="text-xs font-mono text-stone-300">
                        ${product.price.toLocaleString()} USD
                      </span>
                      <CornerDownLeft className="w-3.5 h-3.5 text-stone-700 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center bg-stone-950/20 border border-stone-900/50 rounded-sm">
                <ShoppingBag className="w-6 h-6 text-stone-700 mx-auto mb-2" />
                <p className="text-xs font-mono text-stone-500 uppercase">
                  No products matched &ldquo;{query}&rdquo;
                </p>
                <button
                  onClick={() => handleQuickSearchClick('')}
                  className="mt-2 text-[10px] font-mono text-stone-400 hover:text-stone-200 underline uppercase"
                >
                  Reset parameters
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Footer diagnostic logs */}
        <div className="px-4 py-2.5 bg-[#08080A] border-t border-stone-900 flex justify-between font-mono text-[9px] text-stone-600 select-none pointer-events-none uppercase">
          <span>ATELIER STATUS: COMMUNICATING...</span>
          <span>CURRENCY: USD ($)</span>
        </div>
      </div>
    </div>
  );
}
