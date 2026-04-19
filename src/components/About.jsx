import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-32 bg-[#64731e] text-[#F5F5DC] relative overflow-hidden">
      {/* Decorative large text background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full overflow-hidden opacity-5 pointer-events-none select-none flex flex-col items-center justify-center">
        <h2 className="text-[15rem] md:text-[25rem] font-black leading-none whitespace-nowrap">F.Z HEALTHY FOOD</h2>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <Quote className="absolute -top-12 -left-8 w-24 h-24 text-[#F5F5DC]/10 rotate-180" />
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium italic tracking-tight mb-8 leading-[1.1]">
                Fueling Your <br/> Hustle <br/>
                <span className="text-transparent not-italic font-black sans-serif uppercase" style={{ WebkitTextStroke: '2px #F5F5DC' }}>Since 2021</span>
              </h2>
              <motion.div 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="w-32 h-2 bg-[#F5F5DC] mb-8 origin-left"
              ></motion.div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 relative"
          >
            <div className="bg-[#F5F5DC]/5 backdrop-blur-md border-t border-l border-[#F5F5DC]/20 border-r border-b border-black/20 p-8 md:p-12 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] text-lg md:text-xl font-light leading-relaxed space-y-6 relative overflow-hidden">
              {/* Subtle inner glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#F5F5DC]/10 to-transparent pointer-events-none"></div>
              
              <p className="text-2xl md:text-3xl font-serif italic text-[#F5F5DC] leading-snug mb-8 relative z-10">
                "Chez <strong className="font-bold tracking-wide not-italic font-sans">F.Z healthy food restaurant</strong>, nous croyons que la performance optimale commence dans la cuisine, pas seulement dans la salle de sport."
              </p>
              <div className="space-y-6 text-[#F5F5DC]/80 relative z-10 font-sans">
                <p>
                  Fondé en 2021 avec la mission de combler le fossé entre l'entraînement rigoureux et la nutrition du monde réel, nous avons passé des années à perfectionner l'art du "clean crave". Nous ne sommes pas juste un restaurant ; nous sommes un partenaire dédié à votre parcours de fitness.
                </p>
                <p>
                  Grâce à nos collaborations exclusives avec des salles de sport locales et des entraîneurs d'élite, nous concevons des menus élaborés par des chefs adaptés pour soutenir votre récupération, vos niveaux d'énergie et vos objectifs à long terme. Que vous preniez un bol de récupération après l'entraînement ou que vous vous prépariez pour un record personnel, nous fournissons le carburant de haute qualité et à base d'aliments complets dont vous avez besoin pour continuer à avancer.
                </p>
                <p className="font-serif italic text-[#F5F5DC] text-xl">
                  Eat like you mean it.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
