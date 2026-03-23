import React, { useState } from 'react';
import { MENU_DATA } from './constants';
import Header from './components/Header';
import Navigation from './components/Navigation';
import MenuSection from './components/MenuSection';
import Footer from './components/Footer';
import PrintableView from './components/PrintableView';

const App: React.FC = () => {
  const [showPrint, setShowPrint] = useState(false);

  if (showPrint) {
    return <PrintableView onBack={() => setShowPrint(false)} />;
  }

  return (
    <div className="h-[100dvh] flex flex-col w-full max-w-lg mx-auto bg-transparent shadow-2xl overflow-y-auto overflow-x-hidden relative scroll-smooth">
      {/* Texture Overlay handled in global CSS, but here is the content container */}

      <Header info={MENU_DATA.informacion_negocio} />

      <Navigation categories={MENU_DATA.menu} />

      <main className="flex-1 px-4 py-8 space-y-2">
        {MENU_DATA.menu.map((category, index) => (
          <MenuSection
            key={index}
            category={category}
            index={index}
          />
        ))}
      </main>

      <Footer />

      {/* Sticky Call to Action (Optional simulation of 'Call Waiter' or 'Cart') */}
      {/* In a real app, this might be a floating button */}
    </div>
  );
};

export default App;