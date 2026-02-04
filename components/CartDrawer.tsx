
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  total: number;
  onRemove: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, total, onRemove, onUpdateQty }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[1000] will-change-opacity"
          />
          
          {/* Drawer: Responsive width */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-[90%] md:w-full max-w-md bg-[#080808] z-[1001] shadow-[0_0_60px_rgba(0,0,0,0.5)] flex flex-col will-change-transform"
          >
            {/* Header */}
            <div className="p-6 md:p-8 border-b border-white/5 flex justify-between items-center">
              <div>
                <h3 className="text-xl serif text-[#F5E6CA]">Your Collection</h3>
                <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-white/40 mt-1">{items.length} Masterpieces</p>
              </div>
              <button onClick={onClose} className="p-2 hover:text-[#D4AF37] transition-colors" aria-label="Close Cart">
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 md:space-y-8 scrollbar-hide">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-30">
                  <div className="w-16 h-16 border border-white/5 rounded-full flex items-center justify-center">
                    <ShoppingBag size={24} strokeWidth={1} />
                  </div>
                  <p className="text-[10px] tracking-widest uppercase">The treasury is empty</p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div 
                    layout
                    key={item.id} 
                    className="flex gap-4 md:gap-6 group"
                  >
                    <div className="w-20 md:w-24 aspect-[3/4] bg-neutral-900 overflow-hidden shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale-[0.2] transition-all duration-500" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div className="space-y-1">
                        <div className="flex justify-between items-start">
                          <h4 className="text-xs md:text-sm tracking-wide text-white font-light line-clamp-2 pr-2">{item.name}</h4>
                          <button onClick={() => onRemove(item.id)} className="text-white/20 hover:text-red-500 transition-colors p-1" aria-label="Remove item">
                            <Trash2 size={12} />
                          </button>
                        </div>
                        <p className="text-[8px] md:text-[9px] text-[#D4AF37] uppercase tracking-widest font-medium">{item.category}</p>
                      </div>
                      <div className="flex justify-between items-end mt-2">
                        <div className="flex items-center border border-white/10 bg-white/[0.02]">
                          <button onClick={() => onUpdateQty(item.id, -1)} className="p-1 md:p-1.5 hover:text-[#D4AF37] transition-colors">
                            <Minus size={10} />
                          </button>
                          <span className="px-2 md:px-3 text-[10px] md:text-xs font-medium">{item.quantity}</span>
                          <button onClick={() => onUpdateQty(item.id, 1)} className="p-1 md:p-1.5 hover:text-[#D4AF37] transition-colors">
                            <Plus size={10} />
                          </button>
                        </div>
                        <p className="text-xs md:text-sm tracking-widest text-[#F5E6CA] font-light">₹{(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-6 md:p-8 border-t border-white/5 space-y-6 bg-black/40">
              <div className="flex justify-between items-center px-1">
                <span className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-white/50">Total Value</span>
                <span className="text-xl md:text-2xl serif text-[#D4AF37]">₹{total.toLocaleString()}</span>
              </div>
              <button className="w-full py-4 md:py-5 bg-[#D4AF37] text-black text-[10px] uppercase tracking-[0.4em] font-bold relative overflow-hidden group active:scale-95 transition-transform">
                <span className="relative z-10">Secure Checkout</span>
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
              </button>
              <button 
                onClick={onClose}
                className="w-full text-center text-[9px] uppercase tracking-[0.3em] text-white/30 hover:text-white transition-colors py-2"
              >
                Return to Boutique
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
