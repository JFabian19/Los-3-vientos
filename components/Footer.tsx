import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-selva-deep text-selva-light py-8 px-6 mt-12 text-center">
        <div className="mb-6 flex flex-col items-center gap-4">
            <h3 className="font-title text-2xl tracking-wide mb-2">¡Gracias por su visita!</h3>
            <p className="font-body text-sm opacity-80 max-w-xs mx-auto mb-4">
                Disfruta de la verdadera sazón amazónica y el mejor sabor a la parrilla.
            </p>
        </div>
        
        <div className="w-full h-px bg-selva-light/20 my-6"></div>
        
        <div className="flex flex-col items-center justify-center gap-2 text-xs font-body">
            <a 
                href="https://tymasolutions.lat" 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-4 font-body text-xs tracking-tight"
            >
                <span className="text-white/80">Hecho por </span>
                <span className="text-sky-400 font-bold">Tyma</span>
                <span className="text-white font-bold">Solutions</span>
            </a>
        </div>
    </footer>
  );
};

export default Footer;