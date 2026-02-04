
import React from 'react';
import { motion } from 'framer-motion';

const HeritagePage: React.FC = () => {
  const years = [
    { year: '1994', title: 'The First Spark', desc: 'A small workshop in the heart of Jaipur opens its doors with a single vision.' },
    { year: '2005', title: 'Royal Recognition', desc: 'Selected as the primary ornament house for three regional royal households.' },
    { year: '2018', title: 'Golden Innovation', desc: 'Developing the "Aurelian Lustre" finish, revolutionizing premium imitation jewellery.' },
    { year: 'Present', title: 'Global Majesty', desc: 'Bringing timeless Indian craftsmanship to connoisseurs worldwide.' }
  ];

  return (
    <div className="pt-32 min-h-screen bg-[#050505]">
       <section className="container mx-auto px-6 md:px-12 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-40">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
               <span className="text-[10px] uppercase tracking-[0.8em] text-[#D4AF37] mb-8 block">Legacy of Gold</span>
               <h2 className="text-5xl md:text-8xl serif text-[#F5E6CA] mb-12 leading-none">Heritage in <br /> <span className="italic">Every Stroke</span></h2>
               <p className="text-xl text-white/40 font-light leading-loose max-w-xl">
                 Craftsmanship is our silent prayer. Every piece that leaves our boutique has been handled by at least twelve different pairs of master hands. 
               </p>
            </motion.div>
            <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="relative aspect-[4/3] overflow-hidden"
            >
               <img src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover brightness-50 grayscale-[0.2]" />
               <div className="absolute inset-0 border-[20px] border-[#050505]" />
            </motion.div>
          </div>

          <div className="space-y-40">
            {years.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row items-center gap-10 md:gap-40"
              >
                <div className="text-7xl md:text-9xl serif text-white/5 font-bold">{item.year}</div>
                <div className="max-w-md">
                   <h4 className="text-2xl serif text-[#F5E6CA] mb-4">{item.title}</h4>
                   <p className="text-sm text-white/40 leading-relaxed tracking-wider">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
       </section>

       <section className="py-40 bg-white/[0.01] border-y border-white/5 mt-40">
          <div className="container mx-auto px-6 text-center">
             <h3 className="text-3xl serif text-[#D4AF37] mb-12 italic">"Crafting modern artifacts of power and grace."</h3>
             <div className="flex justify-center space-x-12">
                <div className="w-16 h-16 border border-[#D4AF37]/20 rounded-full flex items-center justify-center text-[10px] tracking-widest text-[#D4AF37]">JAIPUR</div>
                <div className="w-16 h-16 border border-[#D4AF37]/20 rounded-full flex items-center justify-center text-[10px] tracking-widest text-[#D4AF37]">DUBAI</div>
                <div className="w-16 h-16 border border-[#D4AF37]/20 rounded-full flex items-center justify-center text-[10px] tracking-widest text-[#D4AF37]">LONDON</div>
             </div>
          </div>
       </section>
    </div>
  );
};

export default HeritagePage;
