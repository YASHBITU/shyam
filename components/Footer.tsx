
import React from 'react';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import { AppView } from '../types';

interface FooterProps {
  setView: (view: AppView) => void;
}

const Footer: React.FC<FooterProps> = ({ setView }) => {
  return (
    <footer className="bg-[#050505] pt-32 pb-16 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-32">
          {/* Brand Info */}
          <div className="space-y-10">
            <button onClick={() => setView('home')} className="flex flex-col items-start group">
              <h3 className="text-2xl serif tracking-[0.2em] text-[#D4AF37]">SHYAM JEWELS</h3>
              <span className="text-[7px] uppercase tracking-[0.5em] text-[#F5E6CA]/40">L'Opulence Royale</span>
            </button>
            <p className="text-sm text-white/40 leading-relaxed font-light">
              Elevating premium imitation jewellery to the realm of high luxury. Crafting masterpieces for the modern royalty.
            </p>
            <div className="flex space-x-8">
              <Instagram className="text-white/30 hover:text-[#D4AF37] cursor-pointer transition-all" size={18} />
              <Facebook className="text-white/30 hover:text-[#D4AF37] cursor-pointer transition-all" size={18} />
              <Twitter className="text-white/30 hover:text-[#D4AF37] cursor-pointer transition-all" size={18} />
            </div>
          </div>

          {/* Boutique */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37] mb-10">The Boutique</h4>
            <ul className="space-y-6 text-xs tracking-[0.1em] text-white/50 font-light">
              <li className="flex items-start space-x-4">
                <MapPin size={14} className="text-[#D4AF37] mt-1 shrink-0" />
                <span className="leading-relaxed">The Royal Arcade, Hawa Mahal Road,<br />Jaipur, Rajasthan 302002</span>
              </li>
              <li className="flex items-center space-x-4">
                <Phone size={14} className="text-[#D4AF37] shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-4">
                <Mail size={14} className="text-[#D4AF37] shrink-0" />
                <span className="hover:text-white transition-colors cursor-pointer underline underline-offset-4 decoration-white/10">majestique@shyamjewels.com</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37] mb-10">Collections</h4>
            <ul className="space-y-6 text-[10px] tracking-[0.3em] text-white/50 font-light uppercase">
              <li onClick={() => setView('bridal')} className="hover:text-white transition-colors cursor-pointer">Bridal Series</li>
              <li onClick={() => setView('collections')} className="hover:text-white transition-colors cursor-pointer">Heritage Archives</li>
              <li onClick={() => setView('bespoke')} className="hover:text-white transition-colors cursor-pointer">Bespoke Pieces</li>
              <li onClick={() => setView('collections')} className="hover:text-white transition-colors cursor-pointer">Seasonal Glow</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37] mb-10">Inner Circle</h4>
            <p className="text-xs text-white/40 mb-8 leading-relaxed font-light italic">
              Receive exclusive access to new launches and royal styling sessions.
            </p>
            <form className="relative group">
              <input 
                type="email" 
                placeholder="YOUR EMAIL"
                className="w-full bg-transparent border-b border-white/10 py-4 text-[9px] uppercase tracking-[0.4em] focus:outline-none focus:border-[#D4AF37] transition-all group-hover:border-white/30"
              />
              <button className="absolute right-0 bottom-4 text-[#D4AF37] text-[10px] uppercase tracking-[0.3em] font-bold">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
          <p className="text-[9px] uppercase tracking-[0.4em] text-white/20">
            © 2024 Shyam Jewels. Masterfully Crafted in Jaipur.
          </p>
          <div className="flex space-x-12 text-[9px] uppercase tracking-[0.4em] text-white/20">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-white transition-colors cursor-pointer">Cookie Settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
