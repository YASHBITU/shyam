
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { Star, Eye, ShoppingBag } from 'lucide-react';

interface CollectionsPageProps {
  onAddToCart: (p: Product) => void;
  onQuickView: (p: Product) => void;
}

const CollectionsPage: React.FC<CollectionsPageProps> = ({ onAddToCart, onQuickView }) => {
  const categories = ['All', 'Necklace', 'Earrings', 'Bracelets', 'Mangalsutra', 'Bridal'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = PRODUCTS.filter(p => 
    activeCategory === 'All' || p.category === activeCategory
  );

  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-[#050505]">
      <div className="container mx-auto px-4 md:px-12">
        {/* Header */}
        <div className="mb-12 md:mb-20 text-center lg:text-left">
          <h2 className="text-4xl md:text-7xl serif text-[#F5E6CA] mb-8">The Archives</h2>
          <div className="flex flex-nowrap overflow-x-auto pb-4 scrollbar-hide items-center gap-6 md:gap-12 border-b border-white/5 -mx-4 px-4 lg:mx-0">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[9px] md:text-[10px] uppercase tracking-[0.4em] transition-all relative whitespace-nowrap pb-2 ${activeCategory === cat ? 'text-[#D4AF37]' : 'text-white/40 hover:text-white'}`}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.div layoutId="catUnderline" className="absolute -bottom-0 left-0 w-full h-[1px] bg-[#D4AF37]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Grid: 2 columns mobile, 3 desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-16 mb-24 md:mb-40">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="group cursor-pointer"
              >
                <div 
                  className="relative aspect-[4/5] overflow-hidden bg-neutral-900 transition-all duration-700 lg:group-hover:shadow-[0_20px_60px_-15px_rgba(212,175,55,0.1)] lg:group-hover:-translate-y-2"
                >
                  <img 
                    src={product.image} 
                    className="w-full h-full object-cover grayscale-[0.2] lg:group-hover:grayscale-0 transition-all duration-1000 lg:group-hover:scale-105 will-change-transform" 
                    alt={product.name}
                  />
                  
                  {/* Actions Layer */}
                  <div className="absolute inset-0 bg-black/40 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 md:gap-4">
                    <button 
                      onClick={(e) => { e.stopPropagation(); onQuickView(product); }}
                      className="w-10 h-10 md:w-12 md:h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all active:scale-90"
                    >
                      <Eye size={16} />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
                      className="hidden md:flex px-6 h-12 bg-white text-black text-[10px] uppercase tracking-widest font-bold hover:bg-[#D4AF37] transition-all"
                    >
                      Acquire
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
                      className="flex md:hidden w-10 h-10 bg-white text-black rounded-full items-center justify-center hover:bg-[#D4AF37] transition-all"
                    >
                      <ShoppingBag size={16} />
                    </button>
                  </div>
                </div>

                <div className="mt-6 md:mt-8">
                  <div className="flex flex-col md:flex-row justify-between items-start gap-2 mb-2">
                    <h3 className="text-lg md:text-2xl serif text-[#F5E6CA] group-hover:text-white transition-colors">{product.name}</h3>
                    <span className="text-xs md:text-base tracking-widest font-light">₹{product.price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center opacity-40">
                    <p className="text-[8px] md:text-[10px] uppercase tracking-widest">{product.category}</p>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={8} fill={i < Math.floor(product.rating) ? '#D4AF37' : 'transparent'} stroke="#D4AF37" />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default CollectionsPage;
