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
      flex justify-between items-start py-3 border-b border-selva-dark/10 last:border-0
      ${isSpecial ? 'bg-orange-50/50 -mx-2 px-2 rounded-lg my-1' : ''}
    `}>
      <div className="flex-1 pr-4">
        <h4 className={`
          font-body text-selva-dark leading-tight
          ${isSpecial ? 'font-bold text-lg' : 'font-medium text-base'}
        `}>
          {item.nombre}
        </h4>
        {item.descripcion && (
          <p className="text-sm text-selva-dark/70 mt-1 italic font-body leading-snug">
            {item.descripcion}
          </p>
        )}
      </div>
      <div className="flex-shrink-0">
        <span className={`
          font-title text-selva-accent tracking-wide
          ${isSpecial ? 'text-xl' : 'text-lg'}
        `}>
          {formatPrice(item.precio)}
        </span>
      </div>
    </div>
  );
};

export default MenuItem;