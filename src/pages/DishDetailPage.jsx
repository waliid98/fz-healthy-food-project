import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ChefHat, Leaf, Info } from 'lucide-react';
import { useMenu } from '../hooks/useMenu';

export default function DishDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { menu } = useMenu();
  
  const dish = menu.find(item => item.id === id);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!dish) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F5F5DC] text-[#64731e]">
        <h1 className="text-4xl font-black uppercase mb-4">Plat non trouvé</h1>
        <Link to="/menu" className="px-6 py-2 border-2 border-[#64731e] rounded-full hover:bg-[#64731e] hover:text-[#F5F5DC] transition-colors">
          Retour au Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5DC] pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <button 
          onClick={() => navigate(-1)}
          className="group flex items-center gap-2 text-[#64731e] font-semibold uppercase tracking-widest text-sm mb-12 hover:opacity-70 transition-opacity"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" />
          Retour
        </button>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Section */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-[#64731e] rounded-3xl rotate-3 opacity-10"></div>
            <div className="absolute inset-0 bg-[#64731e] rounded-3xl -rotate-3 opacity-10"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] bg-white">
              <img 
                src={dish.image} 
                alt={dish.name || dish.category} 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Details Section */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col"
          >
            <div className="inline-block bg-[#64731e]/10 text-[#64731e] px-4 py-1 rounded-full font-bold uppercase tracking-widest text-xs mb-6 self-start border border-[#64731e]/20">
              {dish.category}
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#64731e] uppercase tracking-tighter mb-6 leading-tight">
              {dish.name || dish.category}
            </h1>
            
            {dish.price && (
              <div className="text-3xl md:text-4xl font-light text-[#64731e] mb-10 flex items-center gap-4">
                <span className="w-12 h-px bg-[#64731e]/30"></span>
                {dish.price}
              </div>
            )}

            <div className="space-y-6 text-lg font-light text-[#64731e]/80 leading-relaxed mb-12">
              <p>
                Découvrez notre <strong className="font-semibold text-[#64731e]">{dish.name || dish.category}</strong>, préparé avec soin à partir d'ingrédients frais et sélectionnés pour vous offrir la meilleure expérience nutritionnelle possible.
              </p>
              <p>
                Chez F.Z healthy food, nous croyons que chaque plat doit être aussi bon pour votre santé que pour vos papilles. "Eat like you mean it."
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-12">
              <div className="bg-[#64731e]/5 p-4 rounded-2xl flex items-center gap-4 border border-[#64731e]/10">
                <div className="bg-[#64731e]/10 p-3 rounded-full">
                  <ChefHat className="w-6 h-6 text-[#64731e]" />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-widest text-[#64731e]/60 font-bold mb-1">Préparation</span>
                  <span className="block text-[#64731e] font-semibold">Chef-driven</span>
                </div>
              </div>
              <div className="bg-[#64731e]/5 p-4 rounded-2xl flex items-center gap-4 border border-[#64731e]/10">
                <div className="bg-[#64731e]/10 p-3 rounded-full">
                  <Leaf className="w-6 h-6 text-[#64731e]" />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-widest text-[#64731e]/60 font-bold mb-1">Qualité</span>
                  <span className="block text-[#64731e] font-semibold">100% Frais</span>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-[#64731e] text-[#F5F5DC] rounded-2xl shadow-xl">
              <Info className="w-6 h-6 flex-shrink-0 mt-1 opacity-80" />
              <p className="text-sm font-medium opacity-90">
                Idéal pour accompagner vos séances d'entraînement ou pour un repas équilibré au quotidien. Demandez conseil à notre équipe pour les macros détaillés.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
