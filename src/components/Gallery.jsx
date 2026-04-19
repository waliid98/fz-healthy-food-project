import React from 'react';
import { motion } from 'framer-motion';
import { Store } from 'lucide-react';

export default function Gallery() {
  const images = [
    {
      src: "/assets/Les_boissons_15.jpg",
      alt: "F.Z healthy food Interior & Ambiance",
      className: "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto"
    },
    {
      src: "/assets/Les_boissons_16.jpg",
      alt: "F.Z healthy food Exterior & Storefront",
      className: "md:col-span-1 md:row-span-1 aspect-square"
    }
  ];

  return (
    <section id="gallery" className="py-32 bg-[#F5F5DC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <Store className="text-[#64731e] w-8 h-8" />
            <span className="text-[#64731e] font-bold tracking-[0.2em] uppercase">Notre Espace</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif italic text-[#64731e] tracking-tight mb-6"
          >
            Le Restaurant
          </motion.h2>
          
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="w-24 h-2 bg-[#64731e] mx-auto mb-10 origin-center"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className={`relative group overflow-hidden rounded-3xl shadow-2xl ${img.className}`}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#64731e]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
