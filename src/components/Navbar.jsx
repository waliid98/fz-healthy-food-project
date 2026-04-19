import React, { useState, useEffect } from 'react';
import { Menu as MenuIcon, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      if (isHomePage) {
        // Active section spy only on home page
        const sections = ['home', 'about', 'gallery', 'collabs'];
        const current = sections.find(section => {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            return rect.top <= 100 && rect.bottom >= 100;
          }
          return false;
        });
        if (current) setActiveSection(current);
      }
    };
    
    // Initial check
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  // Set active state based on route for non-hash links
  useEffect(() => {
    if (location.pathname.startsWith('/menu')) {
      setActiveSection('menu');
    } else if (location.pathname === '/' && location.hash) {
      setActiveSection(location.hash.substring(1));
    } else if (location.pathname === '/' && !location.hash) {
      setActiveSection('home');
    }
  }, [location]);

  const navLinks = [
    { name: 'Accueil', href: '/#home', id: 'home' },
    { name: 'À propos', href: '/#about', id: 'about' },
    { name: 'Le Restaurant', href: '/#gallery', id: 'gallery' },
    { name: 'Menu', href: '/menu', id: 'menu' },
    { name: 'Blog', href: '/blog', id: 'blog' },
    { name: 'Partenariats', href: '/#collabs', id: 'collabs' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'py-4' : 'py-0'}`}>
      {/* Floating Glass Background */}
      <div 
        className={`absolute inset-y-0 mx-auto transition-all duration-500 pointer-events-none bg-[#F5F5DC]/95 backdrop-blur-xl shadow-[0_8px_32px_rgba(100,115,30,0.15)] ${
          !isScrolled 
            ? 'inset-x-0 w-full rounded-none border-b border-[#64731e]/20' 
            : 'inset-x-4 max-w-7xl rounded-full border border-[#64731e]/20'
        }`}
      ></div>

      <div className={`relative mx-auto transition-all duration-500 ${!isScrolled ? 'max-w-[100rem] px-4 sm:px-6 lg:px-8' : 'max-w-7xl px-8 sm:px-10 lg:px-12'}`}>
        <div className={`flex justify-between items-center transition-all duration-500 ${!isScrolled ? 'h-16' : 'h-12'}`}>
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#64731e]/20 group-hover:border-[#64731e]/50 transition-colors bg-white">
                <img 
                  src="/assets/logo.jpeg" 
                  alt="F.Z healthy food Logo" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <span className="text-xl font-black tracking-widest text-[#64731e] hidden sm:block leading-none mt-1">
                F.Z healthy<br/><span className="font-semibold text-[0.6rem] tracking-[0.3em]">food</span>
              </span>
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-2">
            {navLinks.map((link) => {
              const isHashLink = link.href.includes('#');
              const isExternalOrHashOnly = link.href.startsWith('/#');
              
              if (isExternalOrHashOnly && !isHomePage) {
                // Si on n'est pas sur la page d'accueil et qu'on clique sur un lien #, 
                // on utilise Link pour faire une vraie navigation SPA sans rechargement
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="relative px-4 py-2 text-[#64731e] font-semibold tracking-wider uppercase text-xs transition-colors"
                  >
                    {activeSection === link.id && (
                      <motion.div 
                        layoutId="navbar-indicator"
                        className="absolute inset-0 bg-[#64731e]/10 rounded-full"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                );
              }

              if (isExternalOrHashOnly && isHomePage) {
                 // Si on est sur la page d'accueil et qu'on clique sur un lien #, 
                 // un simple <a> est beaucoup plus rapide pour le scroll local
                 return (
                  <a
                    key={link.name}
                    href={link.href.replace('/', '')} // Retire le '/' pour un scroll instantané
                    className="relative px-4 py-2 text-[#64731e] font-semibold tracking-wider uppercase text-xs transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.getElementById(link.id);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                        window.history.pushState(null, '', `/#${link.id}`);
                        setActiveSection(link.id);
                      }
                    }}
                  >
                    {activeSection === link.id && (
                      <motion.div 
                        layoutId="navbar-indicator"
                        className="absolute inset-0 bg-[#64731e]/10 rounded-full"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </a>
                 )
              }
              
              // Pour les autres liens (ex: /menu)
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className="relative px-4 py-2 text-[#64731e] font-semibold tracking-wider uppercase text-xs transition-colors"
                >
                  {activeSection === link.id && (
                    <motion.div 
                      layoutId="navbar-indicator"
                      className="absolute inset-0 bg-[#64731e]/10 rounded-full"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#64731e] focus:outline-none p-2 rounded-full hover:bg-[#64731e]/10 transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-4 right-4 mt-2 bg-[#F5F5DC]/95 backdrop-blur-xl shadow-2xl rounded-3xl border border-[#64731e]/10 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-6">
              {navLinks.map((link) => {
                const isExternalOrHashOnly = link.href.startsWith('/#');
                
                if (isExternalOrHashOnly && isHomePage) {
                  return (
                    <a
                      key={link.name}
                      href={link.href.replace('/', '')}
                      onClick={(e) => {
                        e.preventDefault();
                        const element = document.getElementById(link.id);
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                          window.history.pushState(null, '', `/#${link.id}`);
                          setActiveSection(link.id);
                        }
                        setMobileMenuOpen(false);
                      }}
                      className={`text-2xl font-black uppercase tracking-widest transition-colors ${
                        activeSection === link.id ? 'text-[#64731e]' : 'text-[#64731e]/50 hover:text-[#64731e]'
                      }`}
                    >
                      {link.name}
                    </a>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-2xl font-black uppercase tracking-widest transition-colors ${
                      activeSection === link.id ? 'text-[#64731e]' : 'text-[#64731e]/50 hover:text-[#64731e]'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
