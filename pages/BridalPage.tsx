
import React from 'react';
import { motion } from 'framer-motion';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { ShoppingBag } from 'lucide-react';

interface BridalPageProps {
  onAddToCart: (p: Product) => void;
}

const BridalPage: React.FC<BridalPageProps> = ({ onAddToCart }) => {
  const bridalProducts = PRODUCTS.filter(p => p.occasion === 'Bridal');

  return (
    <div className="bg-black">
      {/* Cinematic Hero */}
      <section className="relative h-[90vh] overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10 }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1603561596112-0a132b757442?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover brightness-50" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </motion.div>
        
        <div className="container relative z-10 h-full mx-auto px-6 flex flex-col justify-center items-center text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] uppercase tracking-[1em] text-[#D4AF37] mb-8"
          >
            The Ultimate Vow
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-9xl serif text-[#F5E6CA] mb-12"
          >
            The <span className="italic font-light">Bridal</span> Edit
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="w-[1px] h-32 bg-gradient-to-b from-[#D4AF37] to-transparent"
          />
        </div>
      </section>

      {/* Featured Pieces */}
      <section className="py-40 bg-[#050505]">
        <div className="container mx-auto px-6 md:px-12">
          {bridalProducts.map((p, i) => (
            <div key={p.id} className={`flex flex-col lg:flex-row items-center gap-20 mb-60 ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <motion.div 
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:w-1/2 aspect-[4/5] bg-neutral-900 overflow-hidden"
              >
                <img src={p.image} className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-1000 hover:scale-105" />
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:w-1/2 space-y-10"
              >
                <span className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">Signature Masterpiece</span>
                <h3 className="text-4xl md:text-6xl serif text-[#F5E6CA] leading-tight">{p.name}</h3>
                <p className="text-xl text-white/50 font-light leading-relaxed italic">
                  "{p.description}"
                </p>
                <div className="flex items-center gap-12 pt-10 border-t border-white/5">
                  <div className="text-3xl serif">₹{p.price.toLocaleString()}</div>
                  <button 
                    onClick={() => onAddToCart(p)}
                    className="px-16 py-6 bg-white text-black text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#D4AF37] transition-all"
                  >
                    Acquire for Your Day
                  </button>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default BridalPage;
