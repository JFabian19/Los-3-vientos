import React from 'react';
import { MenuItem as MenuItemType } from '../types';

interface MenuItemProps {
  item: MenuItemType;
  isSpecial?: boolean;
}

const MenuItem: React.FC<MenuItemProps> = ({ item, isSpecial = false }) => {
  const formatPrice = (price: number | null) => {
    if (price === null) return "Consultar";
    return `S/ ${price.toFixed(2)}`;
  };

  return (
    <div className={`
      flex justify-between items-start py-3 border-b border-selva-dark/10 last:border-0 transition-colors duration-200
      ${isSpecial 
        ? 'bg-gradient-to-r from-orange-50 to-amber-50 -mx-2 px-3 rounded-xl my-1 border-l-2 border-l-orange-400 shadow-sm' 
        : 'hover:bg-selva-light/50 rounded-lg px-1'
      }
    `}>
      <div className="flex-1 pr-4">
        <h4 className={`
          font-body text-selva-dark leading-tight
          ${isSpecial ? 'font-bold text-lg' : 'font-medium text-base'}
        `}>
          {isSpecial && <span className="mr-1">🔥</span>}
          {item.nombre}
        </h4>
        {item.descripcion && (
          <p className="text-sm text-selva-dark/60 mt-1 italic font-body leading-snug">
            {item.descripcion}
          </p>
        )}
      </div>
      <div className="flex-shrink-0">
        <span className={`
          font-title tracking-wide rounded-lg px-2 py-0.5
          ${isSpecial 
            ? 'text-xl text-white bg-gradient-to-r from-orange-500 to-amber-500 shadow-md' 
            : item.precio === null 
              ? 'text-base text-selva-dark/50 italic'
              : 'text-lg text-selva-accent font-bold'
          }
        `}>
          {formatPrice(item.precio)}
        </span>
      </div>
    </div>
  );
};

export default MenuItem;