import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-blue text-brand-cream py-8 px-6 mt-12 text-center">
        <div className="mb-4">
            <h3 className="font-title text-2xl tracking-wide mb-2">¡Gracias por su visita!</h3>
            <p className="font-body text-sm opacity-80 max-w-xs mx-auto">
                Disfruta de la verdadera sazón amazónica y el mejor sabor a la parrilla.
            </p>
        </div>
        
        <div className="w-full h-px bg-brand-cream/20 my-6"></div>
        
        <div className="flex items-center justify-center gap-2 text-xs opacity-60 font-body">
            <span>Hecho con</span>
            <Heart size={12} fill="#F47920" stroke="none" />
            <span>para Los Tres Vientos</span>
        </div>
    </footer>
  );
};

export default Footer;