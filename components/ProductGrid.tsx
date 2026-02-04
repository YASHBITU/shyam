
import React from 'react';
import { motion } from 'framer-motion';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { Star, Eye, ShoppingBag } from 'lucide-react';

interface ProductGridProps {
  onAddToCart: (p: Product) => void;
  onQuickView: (p: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ onAddToCart, onQuickView }) => {
  return (
    <section className="py-20 md:py-32 bg-[#080808]">
      <div className="container mx-auto px-4 md:px-12">
        <div className="text-center mb-16 md:mb-32">
          <span className="text-[10px] uppercase tracking-[0.8em] text-[#D4AF37] mb-6 md:mb-8 block">Selected Pieces</span>
          <h2 className="text-3xl md:text-5xl lg:text-7xl serif text-[#F5E6CA] mb-8">Masterpieces of the Season</h2>
          <div className="w-16 md:w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto" />
        </div>

        {/* Improved Responsive Grid: 2 columns on mobile, 4 on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 lg:gap-12">
          {PRODUCTS.slice(0, 4).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group relative"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-900 mb-6 md:mb-10 transition-all duration-700 lg:group-hover:shadow-[0_0_60px_rgba(212,175,55,0.08)]">
                {product.isNew && (
                  <span className="absolute top-3 left-3 md:top-6 md:left-6 z-20 bg-[#D4AF37] text-black text-[7px] md:text-[9px] font-bold px-2 md:px-4 py-1 uppercase tracking-[0.1em] md:tracking-[0.2em] shadow-xl">
                    New
                  </span>
                )}
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8 }}
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover grayscale-[0.2] lg:group-hover:grayscale-0 transition-all duration-700 will-change-transform"
                />
                
                {/* Actions Layer - Full opacity on mobile click, hover on desktop */}
                <div className="absolute inset-0 bg-black/40 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-2 md:gap-4">
                   <button 
                    onClick={() => onQuickView(product)}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-[#D4AF37] hover:text-black transition-all active:scale-95"
                    aria-label="View Details"
                   >
                     <Eye size={16} />
                   </button>
                   <button 
                    onClick={() => onAddToCart(product)}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-[#D4AF37] hover:text-black transition-all active:scale-95"
                    aria-label="Add to Cart"
                   >
                     <ShoppingBag size={16} />
                   </button>
                </div>
              </div>

              <div className="text-center px-1 md:px-4">
                <p className="text-[8px] md:text-[9px] uppercase tracking-[0.2em] md:tracking-[0.3em] text-[#D4AF37] mb-2 md:mb-4 font-medium">{product.category}</p>
                <h4 className="text-sm md:text-xl lg:text-2xl serif text-[#F5E6CA] mb-2 md:mb-4 group-hover:text-white transition-colors duration-500 line-clamp-1">{product.name}</h4>
                <div className="flex items-center justify-center space-x-1 mb-2 md:mb-4 opacity-40 lg:group-hover:opacity-100 transition-opacity">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={8} className="md:size-[10px]" fill={i < Math.floor(product.rating) ? '#D4AF37' : 'transparent'} stroke="#D4AF37" />
                  ))}
                </div>
                <p className="text-sm md:text-xl tracking-widest text-white/90 font-light">₹{product.price.toLocaleString()}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 md:mt-32 text-center">
          <motion.button
            whileHover={{ gap: '2.5rem' }}
            className="inline-flex items-center space-x-6 md:space-x-8 text-[10px] md:text-[11px] uppercase tracking-[0.4em] md:tracking-[0.6em] text-[#F5E6CA] hover:text-[#D4AF37] transition-all group px-4 py-2"
          >
            <span>View Complete Collection</span>
            <div className="w-10 md:w-12 h-[1px] bg-[#D4AF37] transition-all group-hover:w-16" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
