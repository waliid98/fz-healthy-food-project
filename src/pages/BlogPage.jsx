import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Newspaper } from 'lucide-react';
import { useBlog } from '../hooks/useBlog';

export default function BlogPage() {
  const { blogs } = useBlog();
  
  // Mettre les blogs dans l'ordre du plus récent au plus ancien
  const reversedBlogs = [...blogs].reverse();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
            <Newspaper className="text-[#64731e] w-8 h-8" />
            <span className="text-[#64731e] font-bold tracking-[0.2em] uppercase">Nos Articles</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif italic text-[#64731e] tracking-tight mb-6"
          >
            Le Journal
          </motion.h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="w-24 h-2 bg-[#64731e] mx-auto mb-12 origin-left"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {reversedBlogs.map((blog, index) => (
            <motion.article 
              key={blog.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#64731e]/10 flex flex-col group"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img 
                  src={blog.image} 
                  alt={blog.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#64731e]/10 group-hover:bg-transparent transition-colors duration-500"></div>
                <div className="absolute top-6 left-6 bg-[#F5F5DC] text-[#64731e] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-md">
                  {blog.category}
                </div>
              </div>
              
              <div className="p-8 md:p-10 flex flex-col flex-grow">
                <div className="text-[#64731e]/60 text-sm font-semibold tracking-widest uppercase mb-4">
                  {blog.date}
                </div>
                <h2 className="text-3xl font-serif font-bold text-[#64731e] leading-tight mb-6 group-hover:text-[#4a5616] transition-colors">
                  {blog.title}
                </h2>
                <p className="text-[#64731e]/80 font-light leading-relaxed mb-8 flex-grow">
                  {blog.content}
                </p>
                <div className="pt-6 border-t border-[#64731e]/10 mt-auto">
                  <span className="inline-flex items-center text-[#64731e] font-bold text-sm uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                    Lire la suite 
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}