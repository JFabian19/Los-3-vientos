import React from 'react';
import { RestaurantInfo } from '../types';
import { MapPin } from 'lucide-react';

interface HeaderProps {
  info: RestaurantInfo;
}

// Brand Icons
const WhatsAppLogo = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382C17.175 14.233 15.714 13.515 15.442 13.415C15.169 13.316 14.971 13.267 14.772 13.565C14.575 13.862 14.005 14.531 13.832 14.729C13.659 14.928 13.485 14.952 13.188 14.804C12.891 14.654 11.933 14.341 10.798 13.329C9.915 12.541 9.318 11.568 9.145 11.27C8.972 10.973 9.127 10.812 9.275 10.665C9.409 10.532 9.573 10.318 9.721 10.145C9.87 9.971 9.919 9.848 10.018 9.649C10.117 9.451 10.068 9.278 9.993 9.129C9.918 8.98 9.324 7.518 9.077 6.923C8.835 6.344 8.591 6.423 8.409 6.415C8.236 6.407 8.038 6.407 7.839 6.407C7.641 6.407 7.319 6.481 7.047 6.779C6.775 7.076 6.007 7.795 6.007 9.257C6.007 10.719 7.072 12.132 7.22 12.331C7.369 12.529 9.316 15.531 12.297 16.818C13.006 17.124 13.559 17.307 13.991 17.443C14.703 17.67 15.351 17.638 15.862 17.561C16.433 17.476 17.62 16.842 17.868 16.148C18.116 15.454 18.116 14.859 18.041 14.735C17.967 14.611 17.769 14.537 17.472 14.382Z" />
    <path fillRule="evenodd" clipRule="evenodd" d="M12.001 0C5.372 0 0 5.373 0 12.004C0 14.12 0.549 16.176 1.591 17.981L0.057 23.586L5.795 22.081C7.545 23.036 9.51 23.538 11.996 23.538H12.001C18.625 23.538 24 18.167 24 11.999C24.003 5.378 18.627 0 12.001 0ZM12.002 21.554H11.998C9.878 21.554 8.204 21.127 6.697 20.232L6.34 20.021L2.94 20.913L3.847 17.597L3.616 17.229C2.613 15.635 2.083 13.854 2.083 12.004C2.083 6.529 6.531 2.083 11.998 2.083C17.472 2.083 21.916 6.533 21.916 12C21.916 17.467 17.471 21.554 12.002 21.554Z" />
  </svg>
);

const FacebookLogo = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036c-2.648 0-2.928 1.27-2.928 3.49V12.044h3.875l-.502 3.667h-3.373v7.98c5.093-1.428 8.006-5.438 8.006-10.946C22.005 5.378 16.927 0 10.663 0S-.68 5.378-.68 12.745c0 5.508 2.914 9.518 8.006 10.946h1.775z" />
  </svg>
);

const InstagramLogo = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const TikTokLogo = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const Header: React.FC<HeaderProps> = ({ info }) => {
  return (
    <header className="relative pt-8 pb-6 px-4 text-center">
      {/* Top Right Delivery Button */}
      <a
        href={`https://wa.me/${info.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-4 right-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-2 px-3 sm:px-4 rounded-full shadow-lg flex items-center gap-2 transform transition-transform active:scale-95 z-20"
        aria-label="Delivery"
      >
        <div className="w-5 h-5 sm:w-6 sm:h-6">
          <WhatsAppLogo />
        </div>
        <span className="text-sm sm:text-base">Delivery</span>
      </a>

      {/* Main Logo Image */}
      <div className="mb-6 flex justify-center">
        <img
          src="/selva_dorada_logo.png"
          alt="Selva Dorada"
          className="w-48 sm:w-60 h-auto object-contain drop-shadow-xl"
        />
      </div>

      {/* Social Media Buttons */}
      <div className="flex justify-center gap-4 mb-6">
        <a 
          href={info.facebook} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="bg-[#1877F2] text-white p-3 rounded-full shadow-md hover:scale-110 transition-transform flex items-center justify-center"
        >
          <FacebookLogo />
        </a>
        <a 
          href={info.instagram} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="bg-gradient-to-tr from-[#FFDC80] via-[#FD1D1D] to-[#833AB4] text-white p-3 rounded-full shadow-md hover:scale-110 transition-transform flex items-center justify-center"
        >
          <InstagramLogo />
        </a>
        <a 
          href={info.tiktok} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="bg-black text-white p-3 rounded-full shadow-md hover:scale-110 transition-transform flex items-center justify-center"
        >
          <TikTokLogo />
        </a>
      </div>

      {/* Address / Location Section */}
      <div className="mt-8 px-6">
        <div className="bg-selva-light/50 border-2 border-selva-dark/10 rounded-2xl p-5 shadow-sm max-w-sm mx-auto backdrop-blur-sm">
          <div className="flex items-center justify-center gap-2 mb-2 text-selva-accent">
            <MapPin size={20} strokeWidth={2.5} />
            <span className="font-title tracking-widest text-lg">UBICACIÓN</span>
          </div>
          <p className="text-selva-dark font-body font-medium text-sm leading-relaxed text-center">
            {info.direccion}
          </p>
        </div>
      </div>

    </header>
  );
};

export default Header;