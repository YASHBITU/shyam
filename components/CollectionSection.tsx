
import React from 'react';
import { motion } from 'framer-motion';
import { COLLECTIONS } from '../constants';
import { AppView } from '../types';

interface CollectionSectionProps {
  setView: (view: AppView) => void;
}

const CollectionSection: React.FC<CollectionSectionProps> = ({ setView }) => {
  return (
    <section id="collections" className="py-24 md:py-40 bg-[#050505]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          >
            <h3 className="text-[10px] uppercase tracking-[0.6em] text-[#D4AF37] mb-6 font-medium">Archives</h3>
            <h2 className="text-5xl md:text-7xl serif text-[#F5E6CA]">Signature Curation</h2>
          </motion.div>
          <motion.p 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="text-sm md:text-lg text-white/30 max-w-lg leading-relaxed tracking-wide font-light italic"
          >
            A legacy carved in gold, refined by history, and dedicated to the woman who carries her heritage with effortless majesty.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {COLLECTIONS.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 1 }}
              onClick={() => setView('collections')}
              className="relative group h-[500px] md:h-[750px] overflow-hidden cursor-pointer bg-neutral-900 shadow-2xl"
            >
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-700" />
              <motion.img
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 2, ease: [0.19, 1, 0.22, 1] }}
                src={collection.image}
                alt={collection.title}
                className="absolute inset-0 w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 z-20 p-10 flex flex-col justify-end">
                <span className="text-[9px] uppercase tracking-[0.5em] text-[#D4AF37] mb-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-700">
                  Explore Curations
                </span>
                <h4 className="text-4xl serif text-white mb-6 group-hover:text-[#F5E6CA] transition-colors duration-500">{collection.title}</h4>
                <p className="text-[10px] text-white/50 tracking-[0.2em] uppercase max-w-[220px] leading-loose">
                  {collection.description}
                </p>
                <div className="mt-10 w-16 h-[1px] bg-[#D4AF37] group-hover:w-full transition-all duration-1000 ease-in-out" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionSection;
