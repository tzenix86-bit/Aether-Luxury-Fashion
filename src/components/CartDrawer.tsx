import { useState, useRef, useEffect, MouseEvent, TouchEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X, Trash2, Plus, Minus, CreditCard, ChevronRight, Check, Sparkles, Shield, Receipt, Pencil, RefreshCw } from 'lucide-react';
import { CartItem, ProductColor } from '../types';
import { playMechanicalTick, playHeavyClick, playGlideWhoosh } from '../utils/audio';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'billing' | 'signature' | 'complete'>('cart');
  const [couponCode, setCouponCode] = useState('');
  const [activeDiscount, setActiveDiscount] = useState<{ code: string; percent: number } | null>(null);
  const [couponError, setCouponError] = useState('');
  
  // Billing billingState
  const [fullName, setFullName] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  
  // Signature Drawing Canvas variables
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSigned, setHasSigned] = useState(false);
  const [isProcessingOrder, setIsProcessingOrder] = useState(false);
  const [orderId, setOrderId] = useState('');

  // Auto-play sliding sound when opening
  useEffect(() => {
    if (isOpen) {
      playGlideWhoosh();
      setCheckoutStep('cart');
    }
  }, [isOpen]);

  // Handle signature drawing mechanics
  useEffect(() => {
    if (checkoutStep === 'signature' && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
      }
    }
  }, [checkoutStep]);

  const startDrawing = (e: MouseEvent<HTMLCanvasElement> | TouchEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    setIsDrawing(true);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Get correct pointer coordinates relative to canvas
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    ctx.beginPath();
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
  };

  const draw = (e: MouseEvent<HTMLCanvasElement> | TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    ctx.lineTo(clientX - rect.left, clientY - rect.top);
    ctx.stroke();
    setHasSigned(true);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    playMechanicalTick();
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSigned(false);
  };

  // Cart financial summaries
  const itemsSubtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingThreshold = 1500;
  const isShippingComplimentary = itemsSubtotal >= shippingThreshold;
  const shippingCost = itemsSubtotal === 0 ? 0 : (isShippingComplimentary ? 0 : 45);
  
  const discountAmount = activeDiscount ? Math.round(itemsSubtotal * (activeDiscount.percent / 100)) : 0;
  const grandTotal = itemsSubtotal - discountAmount + shippingCost;

  const handleApplyCoupon = () => {
    playMechanicalTick();
    const sanitized = couponCode.trim().toUpperCase();
    if (sanitized === 'ATELIER20') {
      setActiveDiscount({ code: 'ATELIER20', percent: 20 });
      setCouponError('');
    } else if (sanitized === 'STUDIO10') {
      setActiveDiscount({ code: 'STUDIO10', percent: 10 });
      setCouponError('');
    } else {
      setCouponError('INVALID CODE');
    }
  };

  const triggerQuantitySound = (idx: number, currentQty: number, offset: number) => {
    playMechanicalTick();
    onUpdateQuantity(idx, currentQty + offset);
  };

  const triggerRemoveSound = (idx: number) => {
    playHeavyClick();
    onRemoveItem(idx);
  };

  const triggerStepChange = (step: 'cart' | 'billing' | 'signature' | 'complete') => {
    playHeavyClick();
    setCheckoutStep(step);
  };

  const handleProcessOrder = () => {
    playHeavyClick();
    setIsProcessingOrder(true);
    
    // Simulate secure double-pass luxury transaction processing
    setTimeout(() => {
      const randomId = 'AE-' + Math.floor(Math.random() * 89999 + 10000);
      setOrderId(randomId);
      setIsProcessingOrder(false);
      setCheckoutStep('complete');
      onClearCart();
      // Reset variables
      setCouponCode('');
      setActiveDiscount(null);
      setFullName('');
      setShippingAddress('');
      setCardNumber('');
    }, 2800);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Blurred obsidian backdrop */}
      <div 
        className="absolute inset-0 bg-[#060607]/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      ></div>

      {/* Cart Slider Drawer (Right aligned) */}
      <div 
        className="relative w-full max-w-lg bg-[#0A0A0C] border-l border-stone-900 h-full flex flex-col shadow-2xl z-25 overflow-hidden"
        id="luxury-checkout-basket"
      >
        
        {/* Header container */}
        <div className="px-6 py-5 border-b border-stone-900 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-stone-300" />
            <h2 className="font-mono text-xs tracking-widest text-stone-200 uppercase font-medium">
              {checkoutStep === 'cart' && 'YOUR BASKET'}
              {checkoutStep === 'billing' && 'SECURE CHECKOUT'}
              {checkoutStep === 'signature' && 'ORDER DEED AUTHORIZATION'}
              {checkoutStep === 'complete' && 'COMMISSION DISPATCHED'}
            </h2>
          </div>
          
          <button 
            onClick={() => { playHeavyClick(); onClose(); }}
            className="text-stone-500 hover:text-stone-200 transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEPPER METRIC PROGRESS BAR (Only if checkout started, not on completed segment) */}
        {checkoutStep !== 'complete' && checkoutStep !== 'cart' && (
          <div className="bg-[#0B0D0F] border-b border-stone-900/80 px-6 py-3 flex justify-between select-none">
            <div className={`flex items-center gap-1.5 font-mono text-[9px] ${checkoutStep === 'billing' ? 'text-stone-200' : 'text-stone-600'}`}>
              <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${checkoutStep === 'billing' ? 'border-stone-200 text-stone-200' : 'border-stone-800 text-stone-700'}`}>1</span>
              BILLING DEED
            </div>
            <div className="w-8 border-t border-stone-850/80 self-center"></div>
            <div className={`flex items-center gap-1.5 font-mono text-[9px] ${checkoutStep === 'signature' ? 'text-stone-200' : 'text-stone-600'}`}>
              <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${checkoutStep === 'signature' ? 'border-stone-200 text-stone-200' : 'border-stone-800 text-stone-700'}`}>2</span>
              ATELIER HAND-SIGN
            </div>
            <div className="w-8 border-t border-stone-850/80 self-center"></div>
            <div className="flex items-center gap-1.5 font-mono text-[9px] text-stone-600">
              <span className="w-3.5 h-3.5 rounded-full border border-stone-800 text-stone-700 flex items-center justify-center">3</span>
              DISPATCH
            </div>
          </div>
        )}

        {/* MAIN BODY CONTEXTS WITH SLIDING VISUAL TRANSITIONS */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
          <AnimatePresence mode="wait">
            
            {/* SCREEN 1: THE SHOPPING CART LISTING */}
            {checkoutStep === 'cart' && (
              <motion.div
                key="cart-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  {cartItems.length === 0 ? (
                    <div className="py-24 text-center">
                      <ShoppingBag className="w-12 h-12 text-stone-800 mx-auto mb-4" />
                      <p className="text-sm font-mono text-stone-400 uppercase tracking-widest">
                        Your Atelier bag is empty
                      </p>
                      <button
                        onClick={() => { playHeavyClick(); onClose(); }}
                        className="mt-4 px-6 py-2 border border-stone-800 hover:border-stone-400 font-mono text-[10px] text-stone-300 transition-colors uppercase rounded-[2px]"
                      >
                        Explore Inventory
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-4">
                      {/* Complimentary threshold banner */}
                      <div className="p-4 bg-stone-900/30 border border-stone-900 rounded-sm">
                        <div className="flex justify-between text-[10px] font-mono mb-2 uppercase select-none">
                          <span className="text-stone-400">PRIORITY SHIPPING ACCORD</span>
                          <span className={`${isShippingComplimentary ? 'text-teal-400' : 'text-stone-400'}`}>
                            {isShippingComplimentary ? 'FULLY UNLOCKED' : `$${(shippingThreshold - itemsSubtotal).toLocaleString()} REMAINING`}
                          </span>
                        </div>
                        
                        {/* Interactive dynamic threshold progress bar */}
                        <div className="w-full bg-stone-950 h-1.5 rounded-full overflow-hidden border border-stone-900 mt-1">
                          <motion.div 
                            className="bg-gradient-to-r from-stone-400 via-stone-200 to-teal-400 h-full rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min((itemsSubtotal / shippingThreshold) * 100, 100)}%` }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                          />
                        </div>
                        <p className="text-[9px] font-mono text-stone-500 mt-2 uppercase leading-relaxed">
                          All orders above $1,500 unlock custom-made complimentary priority tracking from our Paris depot.
                        </p>
                      </div>

                      {/* Items loop */}
                      <div className="flex flex-col gap-3">
                        {cartItems.map((item, index) => (
                          <div 
                            key={`${item.product.id}-${index}`} 
                            className="p-3 bg-stone-900/10 rounded-sm border border-stone-900 flex gap-4 items-start"
                          >
                            {/* Product thumbnail */}
                            <div className="w-16 h-20 rounded-[2px] overflow-hidden bg-stone-950 border border-stone-850 shrink-0">
                              <img 
                                src={item.product.image} 
                                alt={item.product.name} 
                                className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                                referrerPolicy="no-referrer"
                              />
                            </div>

                            {/* Item parameters */}
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-mono font-medium text-stone-200 truncate uppercase">
                                {item.product.name}
                              </p>
                              <div className="flex flex-wrap gap-2 text-[9px] font-mono text-stone-500 uppercase mt-1">
                                <span>SIZE: <span className="text-stone-300">{item.selectedSize}</span></span>
                                <span>&bull;</span>
                                <span className="flex items-center gap-1">
                                  COLOR: 
                                  <span 
                                    className="w-1.5 h-1.5 rounded-full inline-block" 
                                    style={{ backgroundColor: item.selectedColor.hex }}
                                  ></span>
                                  <span className="text-stone-300">{item.selectedColor.name}</span>
                                </span>
                              </div>

                              {/* Atelier bespoke details block */}
                              {item.customization && (
                                <div className="mt-2 text-[9px] font-mono bg-stone-950 border border-stone-900/60 p-2 rounded-[1px] space-y-0.5">
                                  <p className="text-teal-400 font-semibold uppercase">Bespoke COMMISSION DETAILS</p>
                                  <p className="text-stone-400 uppercase">MAT: <span className="text-stone-200">{item.customization.material}</span></p>
                                  <p className="text-stone-400 uppercase">HARDWARE: <span className="text-stone-200">{item.customization.hardware}</span></p>
                                  <p className="text-stone-400 uppercase">LASER MONOGRAM: <span className="text-stone-100 bg-stone-900 px-1 font-bold">{item.customization.monogram}</span></p>
                                </div>
                              )}

                              <div className="flex items-center justify-between mt-3">
                                {/* Increment / Decrement details */}
                                <div className="flex items-center border border-stone-800 rounded-[2px] bg-stone-950">
                                  <button
                                    onClick={() => triggerQuantitySound(index, item.quantity, -1)}
                                    disabled={item.quantity <= 1}
                                    className="px-2 py-1 text-stone-500 hover:text-stone-300 disabled:opacity-35 transition-colors"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="px-3 font-mono text-[10px] text-stone-300">{item.quantity}</span>
                                  <button
                                    onClick={() => triggerQuantitySound(index, item.quantity, 1)}
                                    className="px-2 py-1 text-stone-500 hover:text-stone-300 transition-colors"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>

                                {/* Dynamic Price summation */}
                                <span className="text-xs font-mono text-stone-300 font-medium">
                                  ${(item.product.price * item.quantity).toLocaleString()} USD
                                </span>
                              </div>
                            </div>

                            {/* Trash button */}
                            <button
                              onClick={() => triggerRemoveSound(index)}
                              className="text-stone-600 hover:text-rose-400 transition-colors p-1"
                              id={`remove-item-${item.product.id}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>

                    </div>
                  )}
                </div>

                {/* Subtotals & Apply Coupon section (Cart step bottom) */}
                {cartItems.length > 0 && (
                  <div className="mt-8 border-t border-stone-900 pt-6">
                    {/* Coupon area */}
                    <div className="mb-6">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          placeholder="APPLY ATELIER CODE"
                          className="flex-1 bg-stone-950 border border-stone-850 px-3 py-2 text-[10px] font-mono text-stone-300 rounded-sm uppercase tracking-widest placeholder-stone-700 focus:outline-none focus:border-stone-400"
                        />
                        <button
                          onClick={handleApplyCoupon}
                          className="px-4 bg-stone-900 border border-stone-800 text-[9px] font-mono text-stone-300 tracking-widest uppercase hover:bg-stone-850 transition-colors rounded-sm"
                        >
                          APPLY
                        </button>
                      </div>
                      
                      {activeDiscount && (
                        <p className="text-[9px] font-mono text-teal-400 mt-2 uppercase flex items-center gap-1 font-semibold">
                          <Check className="w-3 h-3" />
                          PROMO APPLIED: {activeDiscount.code} ({activeDiscount.percent}% SAVINGS DECLARED)
                        </p>
                      )}
                      
                      {couponError && (
                        <p className="text-[9px] font-mono text-rose-400 mt-2 uppercase">
                          &bull; {couponError}
                        </p>
                      )}
                    </div>

                    {/* Financial Summary card */}
                    <div className="space-y-2 border-b border-stone-900 pb-4 mb-4 select-none">
                      <div className="flex justify-between font-mono text-[10px] text-stone-500 uppercase">
                        <span>Atelier Subtotal</span>
                        <span>${itemsSubtotal.toLocaleString()} USD</span>
                      </div>
                      {activeDiscount && (
                        <div className="flex justify-between font-mono text-[10px] text-teal-400/80 uppercase">
                          <span>Luxury Discount</span>
                          <span>-${discountAmount.toLocaleString()} USD</span>
                        </div>
                      )}
                      <div className="flex justify-between font-mono text-[10px] text-stone-500 uppercase">
                        <span>Courier Shipping Accord</span>
                        <span>{shippingCost === 0 ? 'COMPLIMENTARY' : `$${shippingCost} USD`}</span>
                      </div>
                      <div className="flex justify-between font-mono text-xs text-stone-200 mt-1 border-t border-dashed border-stone-900 pt-2 font-medium">
                        <span>EST. COMMISSION TOTAL</span>
                        <span>${grandTotal.toLocaleString()} USD</span>
                      </div>
                    </div>

                    {/* Checkout CTA */}
                    <button
                      onClick={() => triggerStepChange('billing')}
                      className="w-full relative py-4 bg-stone-200 hover:bg-white text-stone-950 font-mono text-xs tracking-widest font-bold uppercase transition-all duration-300 rounded-sm shadow-xl flex items-center justify-center gap-1"
                    >
                      <span>PROCEED TO SIGNATURE DEED</span>
                      <ChevronRight className="w-3.5 h-3.5 ml-1" />
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {/* SCREEN 2: THE SECURE BILLING DETAILS */}
            {checkoutStep === 'billing' && (
              <motion.div
                key="billing-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col h-full justify-between"
              >
                <div className="space-y-6">
                  <div>
                    <h3 className="font-mono text-[10px] tracking-widest text-[#9d8d75] uppercase mb-4 flex items-center gap-1.5 font-bold">
                      <Shield className="w-3.5 h-3.5 text-[#9d8d75]" />
                      01 / 02 RECIPIENT REGISTRY
                    </h3>
                    <p className="text-[11px] font-mono text-stone-500 uppercase leading-relaxed mb-6">
                      For delivery coordination. Custom commissions require a registered name for permanent engraving on the metal registry deed.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Input 1 */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-stone-400 uppercase">PATRON FULL NAME</label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="ALEXANDRE DE MAURE"
                        className="bg-stone-950 border border-stone-850 px-3 py-2.5 text-[11px] font-mono text-stone-200 rounded-sm focus:outline-none focus:border-stone-400 uppercase tracking-widest"
                        id="billing-name-input"
                      />
                    </div>

                    {/* Input 2 */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-stone-400 uppercase">SHIPPING RESIDENCE</label>
                      <input
                        type="text"
                        required
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        placeholder="75 RUE DE L'ACADÉMIE, 75006 PARIS, FRANCE"
                        className="bg-stone-950 border border-stone-850 px-3 py-2.5 text-[11px] font-mono text-stone-200 rounded-sm focus:outline-none focus:border-stone-400 uppercase tracking-widest"
                        id="billing-address-input"
                      />
                    </div>

                    {/* Input 3 */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-stone-400 uppercase">SECURED PLATINUM CARD</label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          maxLength={19}
                          value={cardNumber}
                          onChange={(e) => {
                            // Simple auto-spacing of card input
                            const raw = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/g, '');
                            const groups = [];
                            for (let i = 0; i < raw.length; i += 4) {
                              groups.push(raw.slice(i, i + 4));
                            }
                            setCardNumber(groups.join(' '));
                          }}
                          placeholder="••••  ••••  ••••  4820"
                          className="w-full bg-stone-950 border border-stone-850 pl-10 pr-3 py-2.5 text-[11px] font-mono text-stone-300 rounded-sm focus:outline-none focus:border-stone-400"
                          id="billing-card-input"
                        />
                        <CreditCard className="w-3.5 h-3.5 text-stone-600 absolute left-3.5 top-3.5" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-stone-900 pt-6 space-y-3">
                  <button
                    onClick={() => triggerStepChange('signature')}
                    disabled={!fullName || !shippingAddress || !cardNumber}
                    className="w-full py-4 bg-stone-200 hover:bg-white text-stone-950 font-mono text-xs tracking-widest font-bold uppercase transition-all duration-300 rounded-sm disabled:opacity-35 disabled:hover:bg-stone-200 flex items-center justify-center gap-1"
                  >
                    <span>NEXT: DEED SIGNATURE PAD</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-1" />
                  </button>

                  <button
                    onClick={() => triggerStepChange('cart')}
                    className="w-full py-2 bg-transparent text-stone-500 hover:text-stone-300 font-mono text-[9px] tracking-widest uppercase transition-colors"
                  >
                    RETURN TO BASKET
                  </button>
                </div>
              </motion.div>
            )}

            {/* SCREEN 3: INTERACTIVE SIGNATURE DRAWING PAD */}
            {checkoutStep === 'signature' && (
              <motion.div
                key="signature-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col h-full justify-between"
              >
                <div className="space-y-6">
                  <div>
                    <h3 className="font-mono text-[10px] tracking-widest text-[#9d8d75] uppercase mb-4 flex items-center gap-1.5 font-bold">
                      <Pencil className="w-3.5 h-3.5 text-[#9d8d75]" />
                      02 / 02 SIGNATURE DEED
                    </h3>
                    <p className="text-[11px] font-mono text-stone-500 uppercase leading-relaxed mb-4">
                      Please execute your hand signature in the digital deed workspace below. This will authorize the custom-commission manufacturing loop of your bespoke products.
                    </p>
                  </div>

                  {/* Glassmorphic digital contract signature board */}
                  <div className="relative bg-stone-950 border border-stone-900 rounded-sm p-4 overflow-hidden">
                    <div className="absolute top-2 left-2 flex items-center gap-1 font-mono text-[8px] text-stone-600 select-none pointer-events-none">
                      <span className="w-1 h-1 rounded-full bg-emerald-500 animate-ping"></span>
                      SECURED DEED DIGITIZER
                    </div>

                    <button 
                      onClick={clearSignature}
                      className="absolute top-2 right-2 flex items-center gap-1 font-mono text-[8px] border border-stone-850 px-1.5 py-0.5 rounded-[1px] text-stone-500 hover:text-stone-300 hover:bg-stone-900 transition-all uppercase"
                    >
                      <RefreshCw className="w-2.5 h-2.5" />
                      Clear Pad
                    </button>

                    {/* Signature Drawing workspace */}
                    <div className="bg-stone-900/40 border border-stone-900 h-36 rounded-sm mt-6 flex items-center justify-center relative touch-none">
                      {!hasSigned && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center font-mono text-[9px] text-stone-600 select-none pointer-events-none uppercase">
                          <Pencil className="w-4 h-4 mb-1 text-stone-700" />
                          <span>DRAW HAND AUTHORIZATION</span>
                        </div>
                      )}
                      <canvas
                        ref={canvasRef}
                        width={440}
                        height={144}
                        onMouseDown={startDrawing}
                        onMouseMove={draw}
                        onMouseUp={stopDrawing}
                        onMouseLeave={stopDrawing}
                        onTouchStart={startDrawing}
                        onTouchMove={draw}
                        onTouchEnd={stopDrawing}
                        className="w-full h-full cursor-pencil relative z-10"
                        id="hand-signature-canvas"
                      />
                    </div>

                    {/* Print verification terms */}
                    <div className="mt-4 font-mono text-[9px] text-stone-500 space-y-1 select-none leading-normal">
                      <p className="font-semibold text-stone-400">PATRON VERIFIED CODES:</p>
                      <p>NAME: {fullName.toUpperCase()}</p>
                      <p>DEST: {shippingAddress.toUpperCase()}</p>
                      <p className="mt-2 text-[8px] text-stone-600 uppercase border-t border-stone-900 pt-2">
                        By signing, I accept that custom bespoke commissions are individual fabrications and cannot be cancelled once debossing begins.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-stone-900 pt-6 space-y-3">
                  <button
                    onClick={handleProcessOrder}
                    disabled={!hasSigned || isProcessingOrder}
                    className="w-full py-4 bg-stone-200 hover:bg-white text-stone-950 font-mono text-xs tracking-widest font-bold uppercase transition-all duration-300 rounded-sm disabled:opacity-35 disabled:hover:bg-stone-200 flex items-center justify-center gap-2"
                    id="order-deed-submit-btn"
                  >
                    {isProcessingOrder ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>SECURING TRANSACTION...</span>
                      </>
                    ) : (
                      <>
                        <Shield className="w-3.5 h-3.5 text-stone-950" />
                        <span>AUTHORIZE & DISPATCH BUILD</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => triggerStepChange('billing')}
                    disabled={isProcessingOrder}
                    className="w-full py-2 bg-transparent text-stone-500 hover:text-stone-300 font-mono text-[9px] tracking-widest uppercase transition-colors"
                  >
                    BACK TO REGISTRY
                  </button>
                </div>
              </motion.div>
            )}

            {/* SCREEN 4: DISPATCH SUCCESS CONFIRMATION RECEIPT */}
            {checkoutStep === 'complete' && (
              <motion.div
                key="complete-step"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col h-full justify-between py-6"
              >
                <div className="text-center space-y-6">
                  {/* Glowing success circle */}
                  <div className="w-16 h-16 rounded-full bg-gradient-to-b from-[#1c2a22] to-emerald-900/10 border border-emerald-500/30 flex items-center justify-center mx-auto shadow-lg shadow-emerald-900/25">
                    <Check className="w-8 h-8 text-emerald-400" />
                  </div>

                  <div>
                    <span className="font-mono text-[10px] tracking-[0.3em] text-emerald-400 uppercase">COMMISSION LOCK SUCCESSFUL</span>
                    <h3 className="font-sans text-xl sm:text-2xl font-light text-stone-100 tracking-tight mt-2 select-all">
                      Order Locked: {orderId}
                    </h3>
                    <p className="text-[11px] font-mono text-stone-500 uppercase mt-2 max-w-sm mx-auto leading-relaxed">
                      We have secured your contract deed authorization. Your bespoke commission ledger is initiated with the Master Craftsmen in our Paris Atelier.
                    </p>
                  </div>

                  {/* Printable stylized design layout receipt card */}
                  <div className="bg-[#0A0B0E] border border-stone-850 p-4 rounded-sm text-left font-mono text-[10px] text-stone-400 space-y-2 relative select-all select-none">
                    <div className="absolute top-2 right-2">
                      <Receipt className="w-3.5 h-3.5 text-stone-600" />
                    </div>
                    <p className="font-semibold text-stone-300 border-b border-stone-900 pb-2 flex justify-between uppercase">
                      <span>OFFICIAL LEDGER RECORD</span>
                      <span className="text-[9px] text-stone-500">2026-05-23</span>
                    </p>
                    <div className="space-y-1 text-stone-400 uppercase">
                      <p>PATRON: <span className="text-stone-200">{fullName || 'ANONYMOUS EXPERT'}</span></p>
                      <p>ADDRESS: <span className="text-stone-200 truncate inline-block max-w-[280px] align-bottom">{shippingAddress}</span></p>
                      <p>SHIP ACCORD: <span className="text-stone-200">PRIORITY COURIER INSURED</span></p>
                      <p>CHARGE: <span className="text-stone-200">${grandTotal.toLocaleString()} USD</span></p>
                    </div>
                    <div className="border-t border-stone-900 pt-2 flex items-center justify-between mt-2 font-mono text-[9px] text-stone-500 uppercase">
                      <span>LEDGER STATUS: ACTIVE CONTRACT</span>
                      <span className="text-teal-400">ENGRAVING STARTED</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => { playHeavyClick(); onClose(); }}
                  className="w-full py-4 bg-stone-200 hover:bg-white text-stone-950 font-mono text-xs tracking-widest font-bold uppercase transition-all duration-300 rounded-sm shadow-xl flex items-center justify-center gap-1 mt-6"
                >
                  <span>RETURN TO ATELIER</span>
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
