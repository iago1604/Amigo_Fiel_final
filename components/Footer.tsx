import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black text-white py-12 mt-auto border-t-4 border-brand-orange">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-black text-brand-orange mb-4">PetConnect</h3>
            <p className="text-gray-400">Fazendo do mundo um lugar melhor, uma patinha de cada vez. Adote, não compre.</p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Contato</h4>
            <p className="text-gray-400">contato@petconnect.com</p>
            <p className="text-gray-400">+55 11 99999-9999</p>
            <p className="text-gray-400">São Paulo, SP</p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Siga-nos</h4>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-brand-orange transition"><Facebook size={20} /></a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-brand-orange transition"><Instagram size={20} /></a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-brand-orange transition"><Twitter size={20} /></a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} PetConnect. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};