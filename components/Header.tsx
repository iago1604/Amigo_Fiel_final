import React from 'react';
import { Heart, Menu } from 'lucide-react';

interface HeaderProps {
  onOpenMatch: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMatch, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleNavClick = (sectionId: string) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-brand-orange text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          <div className="flex items-center cursor-pointer group" onClick={() => handleNavClick('hero')}>
            <div className="bg-white p-2 rounded-full mr-3 shadow-sm group-hover:scale-110 transition duration-300">
              <Heart className="h-6 w-6 text-brand-orange fill-current" />
            </div>
            <span className="font-sans font-black text-2xl tracking-tight">Pet<span className="text-white opacity-90">Connect</span></span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => handleNavClick('pets')} className="text-white/80 hover:text-white font-semibold transition">Pets</button>
            <button onClick={() => handleNavClick('stories')} className="text-white/80 hover:text-white font-semibold transition">Histórias</button>
            <button onClick={() => handleNavClick('donate')} className="text-white/80 hover:text-white font-semibold transition">Doar</button>
            <button 
              onClick={onOpenMatch}
              className="bg-white text-brand-orange hover:bg-orange-50 px-6 py-2 rounded-full font-bold transition transform hover:scale-105 shadow-md"
            >
              Encontrar meu Match
            </button>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white hover:text-white/80">
              <Menu className="h-8 w-8" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-brand-orange pb-4 px-4 pt-2 space-y-3 border-t border-white/20 shadow-xl">
          <button onClick={() => handleNavClick('pets')} className="block text-white w-full text-left py-2 font-medium hover:bg-white/10 px-2 rounded">Pets</button>
          <button onClick={() => handleNavClick('stories')} className="block text-white w-full text-left py-2 font-medium hover:bg-white/10 px-2 rounded">Histórias</button>
          <button onClick={() => handleNavClick('donate')} className="block text-white w-full text-left py-2 font-medium hover:bg-white/10 px-2 rounded">Doar</button>
          <button 
            onClick={() => { onOpenMatch(); setMobileMenuOpen(false); }}
            className="block w-full bg-white text-brand-orange py-3 rounded font-bold text-center mt-4 shadow-sm"
          >
            Encontrar meu Match
          </button>
        </div>
      )}
    </nav>
  );
};