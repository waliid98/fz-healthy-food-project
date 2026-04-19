import React from 'react';
import { MapPin, Phone, Globe, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#F5F5DC] text-[#64731e] pt-12 pb-6 border-t border-[#64731e]/10 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#64731e 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px bg-gradient-to-r from-transparent via-[#64731e]/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-[#64731e]/30">
                <img 
                  src="/assets/logo.jpeg" 
                  alt="F.Z Healthy Food Logo" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-widest leading-none">
                  F.Z healthy food
                </span>
                <span className="text-[10px] font-semibold tracking-widest uppercase mt-1 opacity-80">
                  RESTAURANT
                </span>
              </div>
            </Link>
            <p className="font-serif italic text-lg opacity-90 leading-snug">
              "Eat like you mean it."
            </p>
            <p className="font-medium opacity-80 text-xs leading-relaxed">
              Fueling Your Hustle Since 2021. Nutrition experte pour sportifs et épicuriens.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-4 border-b border-[#64731e]/20 pb-1.5 inline-block">Navigation</h4>
            <ul className="space-y-2 font-medium opacity-90 text-sm">
              <li><a href="/#home" className="hover:text-[#64731e]/70 transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-[#64731e] rounded-full"></span> Accueil</a></li>
              <li><a href="/#about" className="hover:text-[#64731e]/70 transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-[#64731e] rounded-full"></span> Notre Histoire</a></li>
              <li><Link to="/menu" className="hover:text-[#64731e]/70 transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-[#64731e] rounded-full"></span> La Carte</Link></li>
              <li><Link to="/blog" className="hover:text-[#64731e]/70 transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-[#64731e] rounded-full"></span> Blog</Link></li>
              <li><a href="/#collabs" className="hover:text-[#64731e]/70 transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-[#64731e] rounded-full"></span> Partenaires</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-4 border-b border-[#64731e]/20 pb-1.5 inline-block">Contact</h4>
            <ul className="space-y-3 font-medium opacity-90 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>56 boulevard Agadir Bay</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:+212507032214" className="hover:text-[#64731e]/70 transition-colors">+212 507 032 214</a>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 flex-shrink-0" />
                <a href="http://www.fzhealthyfoodkhouribga.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#64731e]/70 transition-colors text-xs">www.fzhealthyfoodkhouribga.com</a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-4 border-b border-[#64731e]/20 pb-1.5 inline-block">Horaires</h4>
            <ul className="space-y-2 font-medium opacity-90 text-sm">
              <li className="flex flex-col gap-0.5">
                <span className="uppercase tracking-wider text-[10px] font-bold opacity-70">Ouvert du</span>
                <span>Lundi au Dimanche</span>
              </li>
              <li className="flex flex-col gap-0.5 mt-2">
                <span className="uppercase tracking-wider text-[10px] font-bold opacity-70">De</span>
                <span className="text-base font-bold">9H au 22H</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="pt-6 border-t border-[#64731e]/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex justify-center space-x-4">
            <a href="https://www.facebook.com/share/1Awe1C9nHT/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-[#64731e]/5 flex items-center justify-center hover:bg-[#64731e]/20 transition-colors" title="Notre page Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-[#64731e]/5 flex items-center justify-center hover:bg-[#64731e]/20 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
          </div>
          <div className="text-center md:text-right font-medium text-[10px] opacity-70">
            <p>&copy; {new Date().getFullYear()} F.Z healthy food restaurant. Tous droits réservés.</p>
            <p className="mt-0.5">Conçu avec passion pour la nutrition. | <Link to="/admin" className="hover:text-[#64731e] hover:underline opacity-50 transition-all">Espace Admin</Link></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
