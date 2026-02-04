
import React from 'react';
import { motion } from 'framer-motion';

const StoryPage: React.FC = () => {
  return (
    <div className="pt-32 min-h-screen bg-[#050505] overflow-hidden">
       <section className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col items-center text-center mb-32">
             <motion.div 
               initial={{ width: 0 }}
               animate={{ width: 120 }}
               className="h-[1px] bg-[#D4AF37] mb-12"
             />
             <h2 className="text-6xl md:text-9xl serif text-[#F5E6CA] leading-none mb-10">The <span className="italic">Soul</span> <br /> of Shyam</h2>
             <p className="text-sm md:text-base text-white/40 max-w-2xl tracking-[0.2em] leading-relaxed uppercase">
                A story not of imitation, but of inspiration. A journey to democratize the aura of royalty without compromising on the depth of artistry.
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start mb-60">
             <div className="md:col-span-5 space-y-20">
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="space-y-8"
                >
                   <h3 className="text-3xl serif text-[#F5E6CA]">The Founder's Vision</h3>
                   <p className="text-lg text-white/50 leading-relaxed font-light">
                     "We didn't want to just sell jewellery. We wanted to sell the feeling of walking into a room and being the center of history."
                   </p>
                </motion.div>
                <div className="aspect-[3/4] bg-neutral-900 overflow-hidden shadow-2xl">
                   <img src="https://images.unsplash.com/photo-1515562141207-7a18b5ce7142?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale brightness-75" />
                </div>
             </div>
             
             <div className="md:col-span-2 hidden md:block">
                {/* Vertical Text */}
                <div className="h-[600px] flex items-center justify-center">
                   <p className="text-[10px] uppercase tracking-[1em] text-[#D4AF37] origin-center -rotate-90 whitespace-nowrap opacity-30">ESTABLISHED IN JAIPUR RAJASTHAN</p>
                </div>
             </div>

             <div className="md:col-span-5 space-y-20 pt-40">
                <div className="aspect-[4/5] bg-neutral-900 overflow-hidden shadow-2xl">
                   <img src="https://images.unsplash.com/photo-1590548784585-643d2b9f291a?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale-[0.5]" />
                </div>
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="space-y-8 text-right"
                >
                   <h3 className="text-3xl serif text-[#F5E6CA]">Modern Royalty</h3>
                   <p className="text-lg text-white/50 leading-relaxed font-light ml-auto max-w-sm">
                     Today, Shyam Jewels serves a global audience of women who lead, create, and inspire. Every set is a tribute to their power.
                   </p>
                </motion.div>
             </div>
          </div>
       </section>

       <section className="py-60 bg-black relative">
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.02]">
             <h4 className="text-[20vw] serif text-[#D4AF37] whitespace-nowrap select-none">SHYAM JEWELS</h4>
          </div>
          <div className="container relative z-10 mx-auto px-6 text-center">
             <h3 className="text-5xl md:text-8xl serif text-[#F5E6CA] mb-12 leading-tight">Crafting Your <br /><span className="italic font-light">Eternal Radiance</span></h3>
             <button className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37] border-b border-[#D4AF37]/40 pb-4 hover:border-[#D4AF37] transition-all">Experience The Collection</button>
          </div>
       </section>
    </div>
  );
};

export default StoryPage;
