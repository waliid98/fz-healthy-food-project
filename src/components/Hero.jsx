import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/assets/Les_boissons_15.jpg")' }}
      ></div>
      
      {/* Dark/Color Overlay for text readability */}
      <div className="absolute inset-0 bg-[#64731e]/60 mix-blend-multiply"></div>
      <div className="absolute inset-0 bg-black/40"></div>
      
      {/* Subtle grain texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#F5F5DC 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Animated Badge */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-8 px-6 py-2 rounded-full border border-[#F5F5DC]/30 bg-[#F5F5DC]/10 backdrop-blur-md"
        >
          <span className="text-[#F5F5DC] font-bold tracking-[0.2em] text-xs uppercase">
            Nutrition & Performance
          </span>
        </motion.div>

        {/* Logo Reveal */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          className="relative mb-12 group"
        >
          <div className="absolute inset-0 bg-[#F5F5DC] rounded-full blur-2xl opacity-20 transform scale-110 group-hover:scale-125 transition-transform duration-500"></div>
          <img 
            src="/assets/logo.jpeg" 
            alt="F.Z healthy food Logo" 
            className="relative mx-auto w-40 h-40 md:w-56 md:h-56 object-cover rounded-full shadow-[0_0_50px_rgba(0,0,0,0.5)] border-4 border-[#F5F5DC] ring-4 ring-[#F5F5DC]/20"
          />
        </motion.div>
        
        {/* Main Headline */}
        <motion.h1 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-[7rem] font-black text-[#F5F5DC] uppercase tracking-tighter mb-6 leading-[0.9] drop-shadow-2xl"
        >
          Eat like you <br className="hidden md:block" />
          <span className="relative inline-block mt-2">
            <span className="relative z-10 text-transparent px-4" style={{ WebkitTextStroke: '2px #F5F5DC' }}>
              mean it.
            </span>
            <span className="absolute bottom-2 left-0 w-full h-1/2 bg-[#64731e]/60 -z-10 -rotate-2 backdrop-blur-sm rounded-lg"></span>
          </span>
        </motion.h1>
        
        {/* Subtitle */}
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-lg md:text-2xl text-[#F5F5DC]/90 max-w-2xl mx-auto font-medium mb-12 tracking-wide drop-shadow-lg"
        >
          Fueling Your Hustle Since 2021. Bridge the gap between rigorous training and real-world nutrition.
        </motion.p>
        
        {/* CTA Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <Link 
            to="/menu"
            className="group relative inline-flex items-center justify-center bg-[#F5F5DC] text-[#64731e] px-10 py-5 rounded-full font-black text-lg uppercase tracking-widest overflow-hidden transition-transform hover:scale-105 active:scale-95 shadow-[0_10px_40px_rgba(0,0,0,0.4)]"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
            <span className="relative flex items-center gap-3">
              Découvrir le Menu
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-[#F5F5DC]/70 text-xs font-bold uppercase tracking-widest mb-2 drop-shadow-md">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-[2px] h-12 bg-gradient-to-b from-[#F5F5DC] to-transparent"
        />
      </motion.div>
    </section>
  );
}
