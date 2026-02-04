
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { AppView } from '../types';

interface HeroProps {
  setView: (view: AppView) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 1000], [1, 1.1]);

  return (
    <section className="relative h-screen min-h-[600px] w-full flex items-center justify-center overflow-hidden bg-black">
      <motion.div 
        style={{ scale }}
        className="absolute inset-0 z-0 overflow-hidden will-change-transform"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black z-10" />
        <img 
          src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=1920" 
          alt="Luxury Jewellery"
          className="w-full h-full object-cover grayscale-[0.3] contrast-[1.1] brightness-[0.4]"
        />
        <motion.div
          animate={{ left: ['-50%', '150%'] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 w-[40vw] h-full bg-gradient-to-r from-transparent via-[#D4AF37]/5 to-transparent skew-x-12 blur-[100px] opacity-50"
        />
      </motion.div>

      <div className="container relative z-20 px-6 text-center pt-20 md:pt-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
          style={{ opacity, y: y1 }}
        >
          <span className="text-[10px] md:text-xs uppercase tracking-[0.8em] text-[#D4AF37] mb-6 md:mb-8 block font-medium">
            Imperial Heritage Since 1994
          </span>
          <h2 className="text-4xl md:text-7xl lg:text-9xl serif leading-[1.1] text-[#F5E6CA] mb-10 md:mb-12 max-w-7xl mx-auto px-4">
            Luxury Beyond <br className="hidden md:block" /> <span className="italic font-light">The Ordinary</span>
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 mt-6 md:mt-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setView('collections')}
              className="w-full md:w-auto px-12 md:px-16 py-5 md:py-6 bg-[#D4AF37] text-black text-[10px] uppercase tracking-[0.4em] font-bold relative overflow-hidden group shadow-2xl shadow-[#D4AF37]/10"
            >
              <span className="relative z-10">Explore Collections</span>
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
            </motion.button>
            <button 
              onClick={() => setView('bespoke')}
              className="w-full md:w-auto text-[10px] uppercase tracking-[0.5em] text-white/60 hover:text-white transition-all border-b border-white/10 pb-2 md:border-0"
            >
              Consult an Artisan
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 8, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center space-y-4"
      >
        <span className="text-[8px] uppercase tracking-[0.5em] text-[#D4AF37]">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-[#D4AF37] to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
