import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useMenu } from '../hooks/useMenu';
import { UtensilsCrossed, ArrowRight } from 'lucide-react';

export default function MenuPage() {
  const { menu: menuData } = useMenu();
  const filterOptions = ['Tout', 'Entrées', 'Plats Principaux', 'Desserts', 'Boissons'];
  const actualCategories = ['Entrées', 'Plats Principaux', 'Desserts', 'Boissons'];
  const [activeCategory, setActiveCategory] = useState('Tout');
  const [expandedCategories, setExpandedCategories] = useState({});

  const displayCategories = activeCategory === 'Tout' 
    ? actualCategories 
    : [activeCategory];

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleCategory = (cat) => {
    setExpandedCategories(prev => ({
      ...prev,
      [cat]: !prev[cat]
    }));
  };

  return (
    <div className="pt-32 pb-32 bg-[#F5F5DC] min-h-screen relative">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#64731e]/5 rounded-bl-full -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <UtensilsCrossed className="text-[#64731e] w-8 h-8" />
            <span className="text-[#64731e] font-bold tracking-[0.2em] uppercase">La Carte Complète</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif italic text-[#64731e] tracking-tight mb-6"
          >
            Notre Menu
          </motion.h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="w-24 h-2 bg-[#64731e] mx-auto mb-12 origin-left"
          ></motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-3 md:gap-6"
          >
            {filterOptions.map((cat) => (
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

        <div className="space-y-24">
          <AnimatePresence mode="popLayout">
            {displayCategories.map((cat) => {
              const categoryItems = menuData.filter(item => item.category === cat);
              if (categoryItems.length === 0) return null;
              
              const isExpanded = expandedCategories[cat];
              // Si la catégorie est active (filtrée), on affiche tout. Sinon on limite à 4.
              const shouldLimit = activeCategory === 'Tout' && !isExpanded;
              const displayedItems = shouldLimit ? categoryItems.slice(0, 4) : categoryItems;
              const hasMore = categoryItems.length > 4;
              
              return (
                <motion.div 
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5 }}
                  key={cat} 
                  className="w-full"
                >
                  <div className="flex items-center gap-6 mb-10">
                    <h3 className="text-3xl md:text-5xl font-black uppercase text-[#64731e] tracking-tighter whitespace-nowrap">
                      {cat}
                    </h3>
                    <div className="flex-grow h-px bg-[#64731e]/20"></div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {displayedItems.map((item, index) => (
                      <Link to={`/menu/${item.id}`} key={item.id} className="block group">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4, delay: index * 0.05 }}
                          className="flex flex-col h-full"
                        >
                          <div className="relative overflow-hidden rounded-3xl shadow-lg bg-[#64731e]/5 mb-4">
                            <div className="aspect-[4/5] overflow-hidden">
                              <img 
                                src={item.image} 
                                alt={item.name || item.category} 
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                loading="lazy"
                              />
                            </div>
                            
                            {/* Hover overlay with simple 'Voir détails' */}
                            <div className="absolute inset-0 bg-[#64731e]/20 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-6">
                              <span className="mt-2 text-[#F5F5DC] text-sm uppercase tracking-widest font-bold border-b border-[#F5F5DC]/50 pb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                Voir les détails
                              </span>
                            </div>
                          </div>

                          {/* Text under image */}
                          <div className="flex flex-col flex-grow text-center px-2">
                            <h4 className="text-xl font-bold text-[#64731e] leading-tight mb-2 group-hover:text-[#4a5616] transition-colors">
                              {item.name || item.category}
                            </h4>
                            {item.price && (
                              <span className="text-[#64731e]/80 font-semibold tracking-widest text-sm mt-auto pt-2">
                                {item.price}
                              </span>
                            )}
                          </div>
                        </motion.div>
                      </Link>
                    ))}
                  </div>

                  {activeCategory === 'Tout' && hasMore && (
                    <motion.div 
                      layout
                      className="mt-12 flex justify-center"
                    >
                      <button
                        onClick={() => toggleCategory(cat)}
                        className="group flex items-center gap-3 bg-transparent border-2 border-[#64731e] text-[#64731e] px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-[#64731e] hover:text-[#F5F5DC] transition-all duration-300"
                      >
                        {isExpanded ? 'Voir moins' : `Voir tout (${categoryItems.length})`}
                        <ArrowRight className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-90' : 'group-hover:translate-x-1'}`} />
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}