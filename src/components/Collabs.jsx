import React from 'react';
import { motion } from 'framer-motion';
import collabsData from '../data/collabs.json';
import { Dumbbell } from 'lucide-react';

export default function Collabs() {
  return (
    <section id="collabs" className="py-32 bg-[#64731e] text-[#F5F5DC] relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#F5F5DC]/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <Dumbbell className="text-[#F5F5DC] w-8 h-8" />
            <span className="text-[#F5F5DC] font-bold tracking-[0.2em] uppercase">Partenariats</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif italic tracking-tight mb-6"
          >
            Nos <span className="text-transparent font-sans font-black uppercase not-italic" style={{ WebkitTextStroke: '2px #F5F5DC' }}>Clubs</span> Partenaires
          </motion.h2>
          
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="w-24 h-2 bg-[#F5F5DC] mx-auto mb-10 origin-center"
          ></motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-xl max-w-2xl mx-auto font-light opacity-90"
          >
            Nous collaborons avec les meilleures salles de sport pour vous offrir une nutrition adaptée à vos efforts.
          </motion.p>
        </div>

        {/* Infinite horizontal scroll effect for collabs */}
        <div className="relative w-full overflow-hidden py-10 mask-image-linear-gradient">
          <div 
            className="absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-[#64731e] to-transparent z-10 pointer-events-none"
          ></div>
          <div 
            className="absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-[#64731e] to-transparent z-10 pointer-events-none"
          ></div>

          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              repeat: Infinity, 
              ease: "linear", 
              duration: 20 // Adjust speed
            }}
            className="flex w-max gap-12 px-6"
          >
            {/* Double the array for seamless infinite scroll */}
            {[...collabsData, ...collabsData].map((collab, index) => (
              <div
                key={`${collab.id}-${index}`}
                className="relative flex-shrink-0 w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-[#F5F5DC]/10 shadow-2xl bg-black/20 group hover:border-[#F5F5DC]/50 transition-colors duration-500 flex items-center justify-center"
              >
                <img 
                  src={collab.image} 
                  alt={collab.name || "Club Partenaire"} 
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-10 transition-all duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 rounded-full ring-inset ring-2 ring-transparent group-hover:ring-[#F5F5DC]/50 transition-all duration-500"></div>
                {/* Text overlay on hover */}
                <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-4 text-center">
                  <span className="text-[#F5F5DC] font-black text-lg md:text-xl uppercase tracking-wider drop-shadow-md">
                    {collab.name}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
