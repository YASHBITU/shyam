
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Sparkles, Diamond, ShieldCheck } from 'lucide-react';

const BespokePage: React.FC = () => {
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const steps = [
    { title: 'Selection', options: ['Necklace', 'Earrings', 'Full Bridal Set', 'Bangles'] },
    { title: 'Finish', options: ['Antique Gold', 'Classic Champagne', 'Rose Gold', 'Obsidian Polish'] },
    { title: 'Stone Detail', options: ['Royal Emerald', 'Deep Ruby', 'Celestial Zirconia', 'Pearl Essence'] },
    { title: 'Occasion', options: ['Grand Wedding', 'Reception', 'Cocktail Gala', 'Anniversary'] }
  ];

  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-[#050505]">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Visual Layer */}
        <div className="relative order-2 lg:order-1">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 border border-[#D4AF37]/5 rounded-full scale-110 md:scale-150 pointer-events-none"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10 aspect-square overflow-hidden border border-white/5 shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=1200" 
              className="w-full h-full object-cover brightness-[0.3]" 
              alt="Artisan Craftsmanship"
            />
            <div className="absolute inset-0 flex items-center justify-center p-8 md:p-12 text-center">
              <div className="space-y-4 md:space-y-6">
                <Sparkles size={32} className="mx-auto text-[#D4AF37] animate-pulse" />
                <h3 className="text-2xl md:text-3xl serif text-[#F5E6CA]">Your Vision, <br /> Our Craftsmanship</h3>
                <p className="text-[10px] md:text-xs tracking-widest text-white/40 uppercase leading-relaxed max-w-xs mx-auto">Each bespoke piece is assigned to a master artisan for a 120-hour meticulous creation process.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Form Layer */}
        <div className="max-w-xl order-1 lg:order-2">
          <div className="mb-8 md:mb-12">
            <span className="text-[10px] uppercase tracking-[0.8em] text-[#D4AF37] mb-4 md:mb-6 block">The Bespoke Journey</span>
            <h2 className="text-3xl md:text-6xl serif text-[#F5E6CA] mb-6 md:mb-8 leading-tight">Define Your <br className="hidden md:block" /><span className="italic">Heritage</span></h2>
            
            <div className="flex gap-1.5 mb-8 md:mb-10">
              {[...Array(totalSteps)].map((_, i) => (
                <div key={i} className={`flex-1 h-[1.5px] transition-all duration-700 ${step > i ? 'bg-[#D4AF37]' : 'bg-white/10'}`} />
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.4 }}
              className="space-y-6 md:space-y-8"
            >
              <h4 className="text-[9px] md:text-[10px] uppercase tracking-[0.4em] text-white/40 mb-4 md:mb-8">Step {step}: {steps[step-1].title}</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                {steps[step-1].options.map((option) => (
                  <button 
                    key={option}
                    className="group flex items-center justify-between p-4 md:p-6 border border-white/5 hover:border-[#D4AF37]/30 active:bg-[#D4AF37]/5 transition-all text-left bg-white/[0.01]"
                  >
                    <span className="text-[10px] md:text-xs uppercase tracking-widest group-hover:text-[#D4AF37] transition-colors">{option}</span>
                    <Diamond size={10} className="lg:opacity-0 group-hover:opacity-100 text-[#D4AF37] transition-all" />
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 md:mt-16 flex items-center justify-between">
            <button 
              disabled={step === 1}
              onClick={() => setStep(s => s - 1)}
              className="text-[10px] uppercase tracking-widest text-white/40 hover:text-white disabled:opacity-0 transition-all py-2 pr-4"
            >
              Previous
            </button>
            <button 
              onClick={() => step < totalSteps ? setStep(s => s + 1) : null}
              className="flex items-center space-x-6 px-10 md:px-12 py-4 md:py-5 bg-[#D4AF37] text-black text-[10px] uppercase tracking-[0.3em] font-bold shadow-xl shadow-[#D4AF37]/5 active:scale-95 transition-transform"
            >
              <span>{step === totalSteps ? 'Finalize Vision' : 'Continue'}</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <section className="py-20 md:py-40 bg-black/40 mt-12 md:mt-20 border-t border-white/5">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 text-center">
          {[
            { icon: <Diamond size={20} />, title: 'Unique Design', desc: 'No two bespoke pieces are ever the same.' },
            { icon: <ShieldCheck size={20} />, title: 'Authenticity', desc: 'Certified heritage craftsmanship.' },
            { icon: <Sparkles size={20} />, title: 'Infinite Glow', desc: 'Proprietary non-tarnish gold finish.' }
          ].map((item, i) => (
            <div key={i} className="space-y-4 md:space-y-6 flex flex-col items-center">
              <div className="text-[#D4AF37] opacity-80">{item.icon}</div>
              <h4 className="text-[11px] uppercase tracking-widest text-[#F5E6CA]">{item.title}</h4>
              <p className="text-[11px] text-white/30 font-light leading-relaxed px-8 max-w-xs">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default BespokePage;
