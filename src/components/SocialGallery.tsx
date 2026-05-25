import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Heart, MessageSquare, Sparkles, Eye, X, ArrowUpRight, Copy, Check, ShieldCheck, Compass } from 'lucide-react';
import { playHeavyClick, playMechanicalTick } from '../utils/audio';

interface GalleryPost {
  id: string;
  image: string;
  caption: string;
  likes: number;
  comments: number;
  date: string;
  productTag?: string;
  productLink?: string;
  sizeRatio: string; // Tailwind grid span for custom editorial grid composition
  author: string;
}

const INSTAGRAM_POSTS: GalleryPost[] = [
  {
    id: 'post-1',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=80',
    caption: 'Atmospheric alignment at the Milan design residency. Sculpting silhouettes with brutalist spatial principles.',
    likes: 1240,
    comments: 48,
    date: '3H AGO',
    productTag: 'M-01 Voyager Bag',
    productLink: '#collection-lookbook',
    sizeRatio: 'col-span-12 md:col-span-6 lg:col-span-4 aspect-[4/5]',
    author: '@aether.atelier'
  },
  {
    id: 'post-2',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
    caption: 'Tactile investigations of double-face cashmere blend. Woven to flow and absorb light under active architectural illumination.',
    likes: 893,
    comments: 29,
    date: '1D AGO',
    productTag: 'Classic Woolen Trench',
    productLink: '#collection-lookbook',
    sizeRatio: 'col-span-12 md:col-span-6 lg:col-span-8 aspect-[16/10] md:aspect-auto md:h-full lg:h-[480px]',
    author: '@aether.atelier'
  },
  {
    id: 'post-3',
    image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80',
    caption: 'Complicated analogs. Aligning Japanese automatic calibers under micro-magnification thresholds.',
    likes: 2154,
    comments: 73,
    date: '2D AGO',
    productTag: 'Chrono Series Spec',
    productLink: '#collection-lookbook',
    sizeRatio: 'col-span-12 md:col-span-6 lg:col-span-4 aspect-square',
    author: '@aether.studies'
  },
  {
    id: 'post-4',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    caption: 'Our architectural backdrop in Tokyo. Cast in premium concrete elements, framing absolute darkness.',
    likes: 1422,
    comments: 31,
    date: '4D AGO',
    productTag: 'Atelier Interior Spec',
    sizeRatio: 'col-span-12 md:col-span-6 lg:col-span-4 aspect-square',
    author: '@aether.arch'
  },
  {
    id: 'post-5',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
    caption: 'Calfskin grain macro. Hand-embossed with numerical co-registration tags before final construction seal.',
    likes: 1845,
    comments: 64,
    date: '5D AGO',
    productTag: 'M-01 Voyager Bag',
    productLink: '#collection-lookbook',
    sizeRatio: 'col-span-12 md:col-span-6 lg:col-span-4 aspect-square',
    author: '@aether.atelier'
  },
  {
    id: 'post-6',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    caption: 'Calibrating sensory acoustics. Anodized black aluminum structures paired with pure bio-cellulose transducers.',
    likes: 902,
    comments: 22,
    date: '1W AGO',
    productTag: 'Acoustic Model Alpha',
    sizeRatio: 'col-span-12 md:col-span-6 lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:h-[380px]',
    author: '@aether.atelier'
  },
  {
    id: 'post-7',
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=800&q=80',
    caption: 'Spatial design synthesis. Liquid amber crystals isolated at atmospheric standards.',
    likes: 1673,
    comments: 55,
    date: '2W AGO',
    productTag: 'F-07 Noir Essence',
    productLink: '#collection-lookbook',
    sizeRatio: 'col-span-12 md:col-span-6 lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:h-[380px]',
    author: '@aether.studies'
  }
];

export default function SocialGallery() {
  const [posts, setPosts] = useState<GalleryPost[]>(INSTAGRAM_POSTS);
  const [selectedPost, setSelectedPost] = useState<GalleryPost | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [likedPosts, setLikedPosts] = useState<string[]>([]);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const handleLike = (e: React.MouseEvent, postId: string) => {
    e.stopPropagation();
    playMechanicalTick();

    const alreadyLiked = likedPosts.includes(postId);
    if (alreadyLiked) {
      setLikedPosts(prev => prev.filter(id => id !== postId));
      setPosts(prev => prev.map(p => p.id === postId ? { ...p, likes: p.likes - 1 } : p));
    } else {
      setLikedPosts(prev => [...prev, postId]);
      setPosts(prev => prev.map(p => p.id === postId ? { ...p, likes: p.likes + 1 } : p));
    }
  };

  const handleOpenLightbox = (post: GalleryPost) => {
    playHeavyClick();
    setSelectedPost(post);
  };

  const handleCloseLightbox = () => {
    playHeavyClick();
    setSelectedPost(null);
  };

  const handleCopyPostLink = (post: GalleryPost) => {
    playHeavyClick();
    const fakeLink = `https://instagram.com/p/${post.id}/`;
    navigator.clipboard.writeText(fakeLink).then(() => {
      setCopiedId(post.id);
      setTimeout(() => {
        setCopiedId(null);
      }, 2000);
    });
  };

  const handleDirectTagNavigation = (tag: string) => {
    playHeavyClick();
    setSelectedPost(null);
    const lookbookSection = document.getElementById('collection-lookbook');
    if (lookbookSection) {
      lookbookSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="social-atelier-feed" className="relative py-28 sm:py-36 px-4 sm:px-8 bg-gradient-to-b from-[#0B0C0E] via-[#09090A] to-[#040405] border-t border-stone-900 overflow-hidden">
      
      {/* Background radial soft ambient gold glows */}
      <div className="absolute top-[40%] right-10 w-[700px] h-[700px] rounded-full bg-gradient-to-br from-[#9d8d75]/3 to-transparent blur-[160px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] left-10 w-[500px] h-[500px] rounded-full bg-stone-900/10 blur-[130px] pointer-events-none z-0" />

      {/* Grid structure lines */}
      <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-stone-850/20 to-transparent hidden xl:block" />

      {/* Decorative vertical lines on right */}
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-stone-850/15 to-transparent hidden xl:block" />

      {/* Section metadata indicators */}
      <div className="max-w-7xl mx-auto w-full flex justify-between font-mono text-[9px] text-stone-600 select-none pointer-events-none mb-16 z-10">
        <span className="tracking-widest uppercase">CATALOG 04 // AMBIENT WORKSPACE JOURNAL</span>
        <span className="tracking-widest uppercase">CO-REG JOURNAL SOCIAL PORTAL</span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER BLOCK */}
        <div className="mb-20 flex flex-col lg:flex-row lg:items-end justify-between border-b border-stone-900 pb-12 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
              <p className="font-mono text-xs tracking-[0.3em] text-[#9d8d75] uppercase">ATELIERS VISUAL CORRESPONDENCE</p>
              <div className="w-6 h-[1px] bg-stone-850"></div>
              <span className="font-mono text-[9px] text-stone-500 tracking-wider uppercase flex items-center gap-1">
                INSTAGE SYSTEM DIRECT
              </span>
            </div>
            
            <h2 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extralight text-stone-100 tracking-tight leading-none uppercase">
              PHYSICAL <span className="font-serif italic font-light text-[#9d8d75]">OBSERVATIONS</span>
            </h2>
            
            <p className="mt-5 text-[#a4a4ab] text-sm sm:text-base font-light leading-relaxed max-w-xl">
              A sensory digest of physical materials, design prototypes, and active spatial backdrops. Frame with elegance and trace on digital ledger databases.
            </p>
          </div>

          {/* Social handle tag */}
          <div className="flex flex-col sm:items-end gap-2.5">
            <span className="font-mono text-[9px] text-stone-600 uppercase tracking-widest block">ACTIVE SOCIAL HANDLE</span>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer"
              onClick={() => playHeavyClick()}
              className="group px-6 py-3 bg-[#090A0C]/80 border border-stone-850 hover:border-stone-700 transition-all rounded-sm flex items-center gap-2.5 backdrop-blur-md cursor-pointer"
            >
              <Instagram className="w-4 h-4 text-[#9d8d75] group-hover:scale-110 transition-transform" />
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase font-bold text-stone-200">@AETHER.ATELIER</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-stone-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* ASYMMETRICAL LUXURY MASONRY GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch" id="editorial-social-mesh">
          {posts.map((post) => {
            const hasLiked = likedPosts.includes(post.id);
            const isHovered = hoveredCardId === post.id;

            return (
              <motion.div
                key={post.id}
                onClick={() => handleOpenLightbox(post)}
                onMouseEnter={() => { playMechanicalTick(); setHoveredCardId(post.id); }}
                onMouseLeave={() => setHoveredCardId(null)}
                className={`${post.sizeRatio} group relative rounded-lg border border-stone-850/80 hover:border-stone-700 transition-all duration-700 overflow-hidden shadow-[0_20px_45px_rgba(0,0,0,0.85)] cursor-pointer flex flex-col`}
                id={`social-card-${post.id}`}
              >
                {/* Image Wrap */}
                <div className="relative w-full h-full overflow-hidden flex-1 select-none">
                  <motion.img 
                    src={post.image}
                    alt={post.caption}
                    animate={{
                      scale: isHovered ? 1.04 : 1.0,
                      filter: isHovered ? 'brightness(90%) contrast(105%) grayscale(10%)' : 'brightness(70%) contrast(95%) grayscale(40%)'
                    }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full object-cover origin-center"
                    referrerPolicy="no-referrer"
                  />

                  {/* Gradient atmospheric overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/25 to-transparent opacity-85 z-10 transition-opacity duration-700" />
                  
                  {/* Subtle glass reflection effect overlay */}
                  <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/3 to-transparent z-15 pointer-events-none" />

                  {/* Top card parameters details */}
                  <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none select-none">
                    <span className="font-mono text-[8px] tracking-widest text-[#9d8d75] font-semibold bg-stone-950/80 backdrop-blur-md px-2.5 py-1 border border-stone-850/60 rounded-sm">
                      {post.author.toUpperCase()}
                    </span>
                    <span className="font-mono text-[7.5px] text-stone-400 bg-stone-950/80 backdrop-blur-md px-2.5 py-1 border border-stone-850/30 rounded-sm">
                      {post.date}
                    </span>
                  </div>

                  {/* Central inspect label icon projection */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 z-20 pointer-events-none">
                    <div className="flex items-center gap-1.5 px-3.5 py-2.5 bg-stone-950/95 border border-stone-800 rounded-full shadow-2xl scale-95 group-hover:scale-100 transition-transform duration-300">
                      <Eye className="w-3.5 h-3.5 text-[#9d8d75]" />
                      <span className="font-mono text-[8px] tracking-[0.25em] text-stone-200 uppercase font-semibold">INSPECT OBSERVATION</span>
                    </div>
                  </div>

                  {/* Bottom details hovering overlay */}
                  <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col justify-end translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    
                    {/* Caption excerpt on single row with line clamp */}
                    <p className="text-stone-300 text-[10.5px] font-sans font-light leading-relaxed line-clamp-2 uppercase tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-300 select-none">
                      {post.caption}
                    </p>

                    {/* Likes & comments stats row */}
                    <div className="flex items-center justify-between border-t border-stone-900/60 pt-3.5 mt-3 select-none">
                      
                      <div className="flex gap-4">
                        <button
                          onClick={(e) => handleLike(e, post.id)}
                          className="flex items-center gap-1.5 font-mono text-[9px] text-stone-400 hover:text-stone-100 transition-colors uppercase cursor-pointer"
                          id={`like-btn-${post.id}`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${hasLiked ? 'text-rose-500 fill-rose-500 animate-pulse' : 'text-stone-400'}`} />
                          <span>{post.likes.toLocaleString()}</span>
                        </button>

                        <span className="flex items-center gap-1.5 font-mono text-[9px] text-stone-400 uppercase">
                          <MessageSquare className="w-3.5 h-3.5 text-stone-400" />
                          <span>{post.comments.toLocaleString()}</span>
                        </span>
                      </div>

                      {post.productTag && (
                        <span className="font-mono text-[8px] text-[#9d8d75] border border-[#9d8d75]/35 bg-[#9d8d75]/5 px-2 py-0.5 rounded-[1px] uppercase tracking-wider">
                          TAG: {post.productTag.split(' ')[0]}
                        </span>
                      )}

                    </div>

                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

        {/* BOTTOM METRIC INSIGHT STRIP */}
        <div className="mt-16 pt-8 border-t border-stone-900/60 flex flex-col sm:flex-row items-center justify-between font-mono text-[9px] text-stone-600 uppercase tracking-widest gap-4 select-none pointer-events-none">
          <span className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#9d8d75]" />
            SPATIAL CORRESPONDENT CAPTURE REGISTER
          </span>
          <span className="flex items-center gap-2">
            <span>METADATA CACHING STATUS: ALIGNED</span>
            <span>&bull;</span>
            <span>JOURNAL LEDGER CO-LINKED OK</span>
          </span>
        </div>

      </div>

      {/* FULL CASSINI-GRADE LIGHTBOX DIAGNOSTIC INSPECT MODAL */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Dark background close curtain barrier */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseLightbox}
              className="absolute inset-0 bg-[#040405]/95 backdrop-blur-xl cursor-crosshair z-10 animate-fade-in"
            />

            {/* Immersive glass containment body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              className="relative bg-gradient-to-b from-[#090A0C] to-[#040405] border border-stone-850 w-full max-w-4xl rounded-lg shadow-2xl z-20 overflow-hidden"
              id="social-lightbox-dialog"
            >
              {/* Abs close button overlay */}
              <button
                onClick={handleCloseLightbox}
                className="absolute top-4 right-4 z-40 bg-stone-950/80 hover:bg-stone-900 text-stone-400 hover:text-stone-250 border border-stone-850 p-2 rounded-full transition-colors backdrop-blur-sm cursor-pointer"
                id="close-lightbox-btn"
              >
                <span className="sr-only">Close Inspect</span>
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                
                {/* LEFT PORTION: LARGE SCREEN HIGH-END IMAGE EMBEDDING FRAME */}
                <div className="lg:col-span-7 bg-[#030304] border-b lg:border-b-0 lg:border-r border-stone-900 flex items-center justify-center p-4 sm:p-8 min-h-[300px] sm:min-h-[460px] relative">
                  
                  {/* Subtle camera frame elements corners */}
                  <div className="absolute top-4 left-4 w-3 h-3 border-t border-l border-stone-800" />
                  <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-stone-800" />
                  <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-stone-800" />
                  <div className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-stone-800" />

                  <img 
                    src={selectedPost.image} 
                    alt="Inspect observation macro image"
                    className="max-h-[260px] sm:max-h-[420px] lg:max-h-[500px] w-auto h-auto object-contain filter drop-shadow-[0_20px_50px_rgba(0,0,0,0.95)]"
                    referrerPolicy="no-referrer"
                  />

                  {/* Abs metric specifications tag inside frame */}
                  <div className="absolute bottom-4 left-4 font-mono text-[7px] text-stone-650 uppercase select-none pointer-events-none">
                    SENSOR RESOLUTION CODE // F-STOP: 2.8 IND
                  </div>
                </div>

                {/* RIGHT PORTION: JOURNAL INSIGHTS INFORMATION BAR */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between h-auto lg:h-full">
                  
                  <div>
                    {/* Header profile row */}
                    <div className="flex items-center justify-between border-b border-stone-900 pb-4 select-none">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full overflow-hidden bg-stone-900 border border-stone-800 dark:bg-stone-950">
                          <img 
                            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" 
                            alt="Atelier Avatar" 
                            className="w-full h-full object-cover filter grayscale"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div>
                          <h4 className="font-sans text-xs font-semibold text-stone-200 uppercase tracking-widest flex items-center gap-1.5">
                            {selectedPost.author}
                            <ShieldCheck className="w-3.5 h-3.5 text-[#9d8d75]" />
                          </h4>
                          <p className="font-mono text-[7.5px] text-stone-500 uppercase tracking-widest">VERIFIED JOURNAL SPEC</p>
                        </div>
                      </div>

                      <span className="font-mono text-[8px] text-stone-500 uppercase tracking-wider">{selectedPost.date}</span>
                    </div>

                    {/* Caption details box representation */}
                    <div className="mt-6">
                      <span className="font-mono text-[8px] text-stone-600 block uppercase tracking-widest mb-1 select-none">SPECIFICATION OBSERVATION</span>
                      <p className="text-stone-300 font-sans text-xs sm:text-sm font-light leading-relaxed uppercase tracking-wide">
                        {selectedPost.caption}
                      </p>
                    </div>

                    {/* Integrated product tagging indicators */}
                    {selectedPost.productTag && (
                      <div className="mt-6 bg-[#030304] border border-stone-900 rounded-sm p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#9d8d75]" />
                            <span className="font-mono text-[9px] text-[#9d8d75] uppercase tracking-widest font-semibold block">CO-REGISTERED ITEM</span>
                          </div>
                          <span className="font-mono text-[7px] text-stone-600 uppercase">ACTIVE STUDY</span>
                        </div>

                        <div className="flex items-center justify-between mt-3 pt-3 border-t border-stone-900/60">
                          <span className="font-sans text-xs font-semibold text-stone-250 uppercase tracking-wider">{selectedPost.productTag}</span>
                          <button
                            onClick={() => handleDirectTagNavigation(selectedPost.productTag!)}
                            className="text-[#9d8d75] hover:text-stone-100 font-mono text-[9px] tracking-widest uppercase flex items-center gap-1 select-none cursor-pointer"
                          >
                            <span>LOCATE</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Custom comments mock log displaying studio feedbacks */}
                    <div className="mt-6 space-y-3 block">
                      <span className="font-mono text-[8px] text-stone-600 uppercase tracking-widest select-none block pb-1 border-b border-stone-900/40">FEEDBACK CHANNEL AUDIT</span>
                      <div className="space-y-2 text-[9px] font-mono uppercase text-stone-450 tracking-wider">
                        <p><span className="text-[#9d8d75] font-semibold">@brutalist.shapes</span>: structural weight balance looks perfect.</p>
                        <p><span className="text-[#9d8d75] font-semibold">@tokyo_leads</span>: sabae precision never fails to impress.</p>
                      </div>
                    </div>

                  </div>

                  {/* Actions footer box */}
                  <div className="mt-10 pt-4 border-t border-stone-900/60 flex items-center justify-between gap-6">
                    <div className="flex gap-4">
                      <button
                        onClick={(e) => handleLike(e, selectedPost.id)}
                        className="flex items-center gap-1.5 font-mono text-[9px] text-stone-400 hover:text-stone-100 transition-colors uppercase cursor-pointer"
                      >
                        <Heart className={`w-4 h-4 ${likedPosts.includes(selectedPost.id) ? 'text-rose-500 fill-rose-500 animate-pulse' : 'text-stone-400'}`} />
                        <span>{selectedPost.likes.toLocaleString()} RECEPTIONS</span>
                      </button>
                    </div>

                    <button
                      onClick={() => handleCopyPostLink(selectedPost)}
                      className="px-4 py-2.5 bg-stone-900/40 hover:bg-stone-900 text-stone-350 hover:text-stone-100 font-mono text-[9px] tracking-widest uppercase rounded-sm border border-stone-850 transition-all select-none flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedId === selectedPost.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-teal-400" />
                          <span>COPIED SECURE</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>SHARE OBSERVATION</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>

              </div>
            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
