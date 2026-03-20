import React from 'react';
import { MenuCategory } from '../types';
import MenuItem from './MenuItem';
import { Leaf, Flame, Fish, Soup, ChefHat, PlusCircle, LucideIcon } from 'lucide-react';

interface MenuSectionProps {
  category: MenuCategory;
  index: number;
}

const getIconForCategory = (categoryName: string): LucideIcon => {
  const lower = categoryName.toLowerCase();
  if (lower.includes('marino') || lower.includes('pescado')) return Fish;
  if (lower.includes('parrilla') || lower.includes('criollo')) return Flame;
  if (lower.includes('concentrado')) return Soup;
  if (lower.includes('fusión') || lower.includes('chaufa')) return ChefHat;
  if (lower.includes('extra')) return PlusCircle;
  return Leaf; // Default Amazonian
};

const MenuSection: React.FC<MenuSectionProps> = ({ category, index }) => {
  const Icon = getIconForCategory(category.categoria);
  const sectionId = `category-${index}`;

  return (
    <section id={sectionId} className="scroll-mt-24 mb-10 last:mb-0 relative">
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-brand-brown p-2 rounded-lg text-brand-cream">
          <Icon size={24} strokeWidth={2} />
        </div>
        <h2 className="text-3xl font-title text-brand-brown uppercase tracking-wide">
          {category.categoria}
        </h2>
      </div>

      {/* Category Header Image */}
      {category.imagen ? (
        <div className="w-full aspect-[16/9] mb-4 rounded-2xl overflow-hidden shadow-xl border-2 border-brand-orange/20 transform hover:scale-[1.01] transition-transform duration-500">
          <img 
            src={category.imagen} 
            alt={category.categoria} 
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="w-full aspect-[3/2] bg-gray-200 mb-4 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-400">
          <span className="text-gray-500 font-bold uppercase text-sm">aca va {category.categoria}</span>
        </div>
      )}

      <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm p-5 border border-brand-brown/5">
        {category.nota && (
          <div className="mb-4 bg-brand-orange/10 p-3 rounded-lg border-l-4 border-brand-orange">
            <p className="text-sm text-brand-brown font-body italic">
              <span className="font-bold text-brand-orange not-italic">Nota: </span>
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
                <h3 className="font-script text-2xl text-brand-orange mb-3 border-b border-dashed border-brand-orange/30 pb-1">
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