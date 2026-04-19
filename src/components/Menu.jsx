import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import menuData from '../data/menu.json';
import { UtensilsCrossed } from 'lucide-react';

export default function Menu() {
  const categories = ['Tout', 'Entrées', 'Plats Principaux', 'Desserts', 'Boissons'];
  const [activeCategory, setActiveCategory] = useState('Tout');

  const filteredMenu = activeCategory === 'Tout' 
    ? menuData 
    : menuData.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-32 bg-[#F5F5DC] relative">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#64731e]/5 rounded-bl-full -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <UtensilsCrossed className="text-[#64731e] w-8 h-8" />
            <span className="text-[#64731e] font-bold tracking-[0.2em] uppercase">La Carte</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black uppercase text-[#64731e] tracking-tighter mb-6"
          >
            Notre Menu
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="w-24 h-2 bg-[#64731e] mx-auto mb-12 origin-left"
          ></motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-3 md:gap-6"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-6 py-3 rounded-full font-bold uppercase tracking-wider text-sm transition-all duration-300 overflow-hidden ${
                  activeCategory === cat 
                    ? 'text-[#F5F5DC]' 
                    : 'text-[#64731e] hover:bg-[#64731e]/5'
                }`}
              >
                {activeCategory === cat && (
                  <motion.div 
                    layoutId="activeCategory"
                    className="absolute inset-0 bg-[#64731e] rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8">
          <AnimatePresence>
            {filteredMenu.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                key={item.id}
                className="group relative overflow-hidden rounded-3xl shadow-xl bg-[#64731e]/5 break-inside-avoid"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.category} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                
                {/* Hover overlay with modern blur */}
                <div className="absolute inset-0 bg-[#64731e]/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-6">
                  <div className="absolute inset-x-4 bottom-4 border border-[#F5F5DC]/30 rounded-2xl p-4 bg-[#64731e]/90 backdrop-blur-md transform translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 flex flex-col items-center gap-2">
                    <span className="block text-[#F5F5DC] font-black text-lg uppercase tracking-wider text-center">
                      {item.name || item.category}
                    </span>
                    {item.price && (
                      <span className="inline-block bg-[#F5F5DC] text-[#64731e] px-4 py-1 rounded-full font-bold text-sm tracking-widest shadow-inner">
                        {item.price}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
