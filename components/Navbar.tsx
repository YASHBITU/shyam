
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { AppView } from '../types';

interface NavbarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, cartCount, onOpenCart }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; value: AppView }[] = [
    { label: 'Collections', value: 'collections' },
    { label: 'Bridal', value: 'bridal' },
    { label: 'Bespoke', value: 'bespoke' },
    { label: 'Heritage', value: 'heritage' },
    { label: 'Story', value: 'story' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ease-out ${scrolled ? 'py-3 bg-[#050505]/95 backdrop-blur-md border-b border-white/5 shadow-2xl' : 'py-6 md:py-8 bg-transparent'}`}>
      <div className="container mx-auto px-4 md:px-12 flex justify-between items-center relative">
        {/* Mobile Toggle - Left on mobile */}
        <button className="lg:hidden text-white p-2 -ml-2 hover:text-[#D4AF37] transition-colors" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle Menu">
          {isMobileMenuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>

        {/* Desktop Links (Left) */}
        <div className="hidden lg:flex items-center space-x-10">
          {navLinks.slice(0, 2).map((link) => (
            <button 
              key={link.value} 
              onClick={() => setView(link.value)}
              className={`text-[10px] uppercase tracking-[0.4em] transition-all relative group ${currentView === link.value ? 'text-[#D4AF37]' : 'text-white/60 hover:text-white'}`}
            >
              {link.label}
              <motion.span 
                initial={false}
                animate={{ width: currentView === link.value ? '100%' : '0%' }}
                className="absolute -bottom-1 left-0 h-[1px] bg-[#D4AF37]" 
              />
            </button>
          ))}
        </div>

        {/* Logo - Perfectly Centered */}
        <button 
          onClick={() => { setView('home'); setIsMobileMenuOpen(false); }} 
          className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center group cursor-pointer"
        >
          <h1 className="text-xl md:text-3xl tracking-[0.25em] font-light serif text-[#D4AF37] group-hover:scale-105 transition-transform duration-700">SHYAM</h1>
          <span className="text-[6px] md:text-[7px] uppercase tracking-[0.5em] text-[#F5E6CA]/40 mt-0.5">L'Opulence Royale</span>
        </button>

        {/* Right Actions */}
        <div className="flex items-center space-x-3 md:space-x-10">
          <div className="hidden lg:flex items-center space-x-10">
            {navLinks.slice(2).map((link) => (
              <button 
                key={link.value} 
                onClick={() => setView(link.value)}
                className={`text-[10px] uppercase tracking-[0.4em] transition-all relative group ${currentView === link.value ? 'text-[#D4AF37]' : 'text-white/60 hover:text-white'}`}
              >
                {link.label}
                <motion.span 
                  initial={false}
                  animate={{ width: currentView === link.value ? '100%' : '0%' }}
                  className="absolute -bottom-1 left-0 h-[1px] bg-[#D4AF37]" 
                />
              </button>
            ))}
          </div>
          
          <div className="flex items-center space-x-1 md:space-x-6">
            <button className="text-white/60 hover:text-[#D4AF37] transition-colors p-2" aria-label="Search">
              <Search size={16} strokeWidth={1.5} />
            </button>
            <button 
              onClick={onOpenCart}
              className="text-white hover:text-[#D4AF37] transition-colors relative group p-2"
              aria-label="Cart"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-0 right-0 text-[8px] bg-[#D4AF37] text-black rounded-full w-3.5 h-3.5 flex items-center justify-center font-bold shadow-lg shadow-[#D4AF37]/40"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className="lg:hidden fixed inset-0 bg-[#050505] z-[-1] flex items-center justify-center pt-20"
          >
            <div className="flex flex-col items-center space-y-10 px-6 w-full">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.value}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 + 0.2 }}
                  onClick={() => {
                    setView(link.value);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-xl tracking-[0.3em] uppercase serif ${currentView === link.value ? 'text-[#D4AF37]' : 'text-white'}`}
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="pt-10 flex space-x-8 opacity-40"
              >
                <div className="text-[10px] tracking-widest">INSTAGRAM</div>
                <div className="text-[10px] tracking-widest">WHATSAPP</div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
