
import React from 'react';
import { motion } from 'framer-motion';

const StorySection: React.FC = () => {
  return (
    <section id="story" className="py-40 relative overflow-hidden bg-black">
      {/* Decorative Heritage Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #D4AF37 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="absolute -top-12 -left-12 w-64 h-64 border border-[#D4AF37]/20 z-0 animate-pulse" />
          <img 
            src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=1200" 
            alt="Craftsmanship"
            className="relative z-10 w-full aspect-square object-cover shadow-2xl brightness-75 hover:brightness-100 transition-all duration-1000"
          />
          <div className="absolute -bottom-10 -right-10 bg-[#D4AF37] p-8 hidden md:block z-20">
            <p className="text-black text-xs uppercase tracking-[0.3em] font-bold">Est. 1994</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-xl"
        >
          <span className="text-[10px] uppercase tracking-[0.8em] text-[#D4AF37] mb-6 block">Our Legacy</span>
          <h2 className="text-4xl md:text-6xl serif text-[#F5E6CA] mb-8 leading-tight">
            A Journey of <br /><span className="italic">Eternal Radiance</span>
          </h2>
          <p className="text-white/60 text-lg leading-relaxed mb-8 font-light">
            Shyam Jewels began as a dream to bring the royal grandeur of Indian heritage to the modern world. Every piece is more than just imitation; it is a labor of love, crafted by artisans who have spent decades perfecting the art of the 'Golden Glow'.
          </p>
          <p className="text-white/60 text-lg leading-relaxed mb-12 font-light italic">
            "Because royalty is not a birthright, it's an aura you wear."
          </p>
          
          <button className="flex items-center space-x-4 group">
            <span className="w-12 h-[1px] bg-[#D4AF37] group-hover:w-20 transition-all duration-500" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37]">Discover Our Heritage</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default StorySection;
