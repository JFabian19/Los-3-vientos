import React from 'react';
import { MenuCategory } from '../types';
import MenuItem from './MenuItem';
import { getCategoryTheme } from '../themeUtils';

interface MenuSectionProps {
  category: MenuCategory;
  index: number;
}

const MenuSection: React.FC<MenuSectionProps> = ({ category, index }) => {
  const theme = getCategoryTheme(category.categoria);
  const Icon = theme.icon;
  const sectionId = `category-${index}`;

  return (
    <section id={sectionId} className="scroll-mt-24 mb-10 last:mb-0 relative">
      {/* Category Title with vibrant badge */}
      <div className="flex items-center gap-3 mb-4">
        <div className={`${theme.badgeBg} p-2.5 rounded-xl ${theme.badgeText} shadow-lg ${theme.glowColor}`}>
          <Icon size={24} strokeWidth={2} />
        </div>
        <h2 className="text-3xl font-title text-selva-dark uppercase tracking-wide">
          {category.categoria}
        </h2>
      </div>

      {/* Gradient accent line under title */}
      <div className={`h-1 w-2/3 mb-4 rounded-full bg-gradient-to-r ${theme.accentLine}`}></div>

      {/* Category Header Image */}
      {category.imagen ? (
        <div className={`w-full aspect-[16/9] mb-4 rounded-2xl overflow-hidden shadow-xl border-2 ${theme.borderColor} transform hover:scale-[1.01] transition-transform duration-500`}>
          <img 
            src={category.imagen} 
            alt={category.categoria} 
            className="w-full h-full object-cover"
          />
        </div>
      ) : null}

      {/* Menu items container with colored left border */}
      <div className={`bg-white/90 backdrop-blur-sm rounded-2xl shadow-md p-5 border-l-4 ${theme.borderColor} border border-gray-100`}>
        {category.nota && (
          <div className="mb-4 bg-selva-accent/10 p-3 rounded-lg border-l-4 border-selva-accent">
            <p className="text-sm text-selva-dark font-body italic">
              <span className="font-bold text-selva-accent not-italic">Nota: </span>
              {category.nota}
            </p>
          </div>
        )}

        {/* Flat List */}
        {category.items && (
          <div className="flex flex-col gap-1">
            {category.items.map((item, i) => (
              <MenuItem key={i} item={item} />
            ))}
          </div>
        )}

        {/* Subcategories */}
        {category.subcategorias && (
          <div className="space-y-6">
            {category.subcategorias.map((sub, i) => (
              <div key={i}>
                <h3 className={`font-script text-2xl text-selva-accent mb-3 border-b-2 border-dashed pb-1 ${theme.borderColor}`}>
                  {sub.nombre}
                </h3>
                <div className="flex flex-col gap-1">
                  {sub.items.map((item, j) => (
                    <MenuItem
                      key={j}
                      item={item}
                      isSpecial={item.nombre.includes('Orgía') || item.nombre.includes('Ronda')}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default MenuSection;