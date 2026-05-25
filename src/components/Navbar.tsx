import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, Volume2, VolumeX, Terminal, Anchor } from 'lucide-react';
import { playMechanicalTick, playHeavyClick, toggleAestheticAudio } from '../utils/audio';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

export default function Navbar({ cartCount, onOpenCart, onOpenSearch }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSoundOn, setIsSoundOn] = useState(false);

  // Scroll effect to add background blur on scroll down
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSoundToggleLocal = () => {
    // Toggle state and activate central synthed framework
    const newVal = !isSoundOn;
    setIsSoundOn(newVal);
    toggleAestheticAudio(newVal);
    
    if (newVal) {
      setTimeout(() => {
        playHeavyClick();
      }, 50);
    }
  };

  const menuItems = [
    { name: 'INVENTORY', href: '#collection-lookbook' },
    { name: 'BESPOKE COMPASS', href: '#atelier-custom-studio' },
    { name: 'CASE STUDY', href: '#ux-ui-case-study-behance' },
    { name: 'HERITAGE', href: '#brand-artistry-concept' }
  ];

  const handleLogoClick = () => {
    playHeavyClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMenuClick = () => {
    playMechanicalTick();
  };

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 border-b ${
        isScrolled 
          ? 'bg-[#2a1b1d]/80 backdrop-blur-xl border-stone-900/60 py-4 shadow-lg' 	
          : 'bg-transparent border-transparent py-6'
      }`}
      id="luxury-brand-nav-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
        
        {/* Left Side: Brand Wordmark in modern luxury display tracker */}
        <div className="flex items-center gap-2 select-none">
          <button 
            onClick={handleLogoClick}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-stone-300 group-hover:bg-teal-400 group-hover:scale-110 transition-transform"></span>
            <span className="font-sans text-base sm:text-lg font-light tracking-[0.45em] text-stone-100 group-hover:text-white transition-colors uppercase">
              AÉTHER
            </span>
          </button>
        </div>

        {/* Center: Scroll Jump Anchor links */}
        <nav className="hidden md:flex items-center gap-12 text-[10px] font-mono tracking-[0.25em] text-stone-400">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={handleMenuClick}
              className="hover:text-stone-100 transition-colors relative group py-1 border-b border-transparent uppercase"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-stone-100 group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </nav>

        {/* Right Dynamic Controller Hub */}
        <div className="flex items-center gap-4 sm:gap-6">
          
          {/* HAPTIC DIAL WEB-AUDIO DECK */}
          <button
            onClick={handleSoundToggleLocal}
            className={`flex items-center gap-2 cursor-pointer transition-colors p-2 rounded-full border ${
              isSoundOn 
                ? 'border-tear-400/20 bg-stone-900/40 text-teal-400' 
                : 'border-stone-900/30 text-stone-600 hover:text-stone-400'
            }`}
            title={isSoundOn ? 'Mute mechanical synthesizer feedback' : 'Activate tactile audio clicks'}
            id="audio-synthesizer-toggle-btn"
          >
            {isSoundOn ? (
              <div className="flex items-center gap-1.5">
                {/* Simulated equalizer visual pulse waves */}
                <div className="flex items-end gap-0.5 h-3">
                  <span className="w-[1.5px] bg-teal-400 animate-pulse h-2.5"></span>
                  <span className="w-[1.5px] bg-teal-400 animate-pulse h-1.5" style={{ animationDelay: '0.1s' }}></span>
                  <span className="w-[1.5px] bg-teal-400 animate-pulse h-3" style={{ animationDelay: '0.2s' }}></span>
                </div>
                <Volume2 className="w-3.5 h-3.5" />
              </div>
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
          </button>

          {/* GLOBAL SEARCH DIALOGUE TRIGGER */}
          <button
            onClick={() => { playHeavyClick(); onOpenSearch(); }}
            className="text-stone-400 hover:text-stone-100 transition-colors p-2 cursor-pointer"
            id="navbar-search-trigger"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* LUXURY BASKET AGGREGATOR BADGE */}
          <button
            onClick={() => { playHeavyClick(); onOpenCart(); }}
            className="relative text-stone-400 hover:text-stone-100 transition-colors p-2 cursor-pointer flex items-center gap-1.5"
            id="navbar-cart-trigger"
          >
            <ShoppingBag className="w-4 h-4" />
            <AnimatePresence mode="wait">
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="absolute -top-1 -right-1 bg-teal-400 text-stone-950 font-mono text-[8px] font-bold h-4 w-4 rounded-full flex items-center justify-center select-none shadow-md"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

        </div>

      </div>
    </motion.header>
  );
}
