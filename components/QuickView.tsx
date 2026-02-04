
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import { Product } from '../types';

interface QuickViewProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
}

const QuickView: React.FC<QuickViewProps> = ({ product, onClose, onAddToCart }) => {
  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-0 md:p-6 lg:p-12 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/95 backdrop-blur-xl will-change-opacity"
          />
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="relative w-full h-full md:h-auto md:max-w-6xl bg-[#080808] border-0 md:border md:border-white/5 shadow-2xl flex flex-col lg:flex-row overflow-y-auto md:overflow-hidden scrollbar-hide"
          >
            <button 
              onClick={onClose} 
              className="absolute top-4 right-4 md:top-6 md:right-6 z-50 text-white/30 hover:text-[#D4AF37] transition-all bg-black/50 md:bg-transparent rounded-full p-2"
              aria-label="Close Modal"
            >
              <X size={24} />
            </button>

            {/* Left: Responsive Image Section */}
            <div className="w-full lg:w-1/2 relative bg-neutral-900 aspect-[4/5] md:aspect-auto h-[50vh] md:h-[400px] lg:h-auto shrink-0">
              <img 
                src={product.image} 
                className="w-full h-full object-cover grayscale-[0.1] contrast-[1.05]"
                alt={product.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:hidden" />
            </div>

            {/* Right: Info Section */}
            <div className="flex-1 p-6 md:p-12 lg:p-16 flex flex-col justify-center">
              <div className="space-y-2 mb-6">
                <span className="text-[9px] uppercase tracking-[0.5em] text-[#D4AF37] block">The Signature Edit</span>
                <h2 className="text-3xl md:text-5xl serif text-[#F5E6CA] leading-tight">{product.name}</h2>
              </div>
              
              <div className="flex items-center space-x-4 mb-8 pb-6 border-b border-white/5">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill={i < Math.floor(product.rating) ? '#D4AF37' : 'transparent'} stroke="#D4AF37" />
                  ))}
                </div>
                <span className="text-[9px] tracking-[0.2em] text-white/30 uppercase font-light">Verified Quality</span>
              </div>

              <p className="text-sm md:text-lg text-white/50 font-light leading-relaxed mb-8 md:mb-10 max-w-lg">
                {product.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-10 md:mb-12">
                <div className="flex items-center space-x-3 text-white/30">
                  <ShieldCheck size={16} className="text-[#D4AF37]/60" />
                  <span className="text-[9px] uppercase tracking-[0.2em] font-medium">Heritage Authenticity</span>
                </div>
                <div className="flex items-center space-x-3 text-white/30">
                  <Truck size={16} className="text-[#D4AF37]/60" />
                  <span className="text-[9px] uppercase tracking-[0.2em] font-medium">Global Concierge</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-6 mt-auto">
                <div className="text-2xl md:text-3xl serif text-white font-light">₹{product.price.toLocaleString()}</div>
                <button 
                  onClick={() => onAddToCart(product)}
                  className="w-full sm:flex-1 py-4 md:py-5 bg-[#D4AF37] text-black text-[10px] uppercase tracking-[0.4em] font-bold shadow-xl shadow-[#D4AF37]/10 active:scale-95 transition-all"
                >
                  <span className="flex items-center justify-center space-x-4">
                    <ShoppingBag size={14} />
                    <span>Acquire Creation</span>
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default QuickView;
