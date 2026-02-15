import React, { useState, useEffect, useRef } from 'react';
import { MenuCategory } from '../types';

interface NavigationProps {
  categories: MenuCategory[];
}

const Navigation: React.FC<NavigationProps> = ({ categories }) => {
  const [activeCategory, setActiveCategory] = useState<number>(0);
  const navRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.id.replace('category-', ''));
            setActiveCategory(index);
          }
        });
      },
      {
        root: null, // observation target is the viewport (which is the scroll container now)
        rootMargin: '-20% 0px -60% 0px', // Trigger when section is near the top
        threshold: 0
      }
    );

    categories.forEach((_, index) => {
      const element = document.getElementById(`category-${index}`);
      if (element) observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, [categories]);

  useEffect(() => {
    if (navRef.current && buttonRefs.current[activeCategory]) {
      const button = buttonRefs.current[activeCategory];
      if (button) {
        button.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      }
    }
  }, [activeCategory]);

  return (
    <div className="sticky top-0 z-50 bg-brand-brown shadow-lg border-b border-brand-orange/30">
      <div
        ref={navRef}
        className="flex overflow-x-auto no-scrollbar py-3 px-4 gap-4"
      >
        {categories.map((cat, index) => (
          <a
            key={index}
            href={`#category-${index}`}
            ref={el => buttonRefs.current[index] = el}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full font-title tracking-wider text-sm uppercase whitespace-nowrap transition-all duration-300
                ${activeCategory === index
                ? 'bg-brand-orange text-brand-brown font-bold shadow-md transform scale-105'
                : 'bg-brand-brown border border-brand-orange/50 text-brand-cream hover:border-brand-orange'
              }
            `}
            onClick={(e) => {
              e.preventDefault();
              setActiveCategory(index); // Immediate feedback
              const element = document.getElementById(`category-${index}`);
              if (element) {
                // Adjust scroll position due to sticky header
                const headerOffset = 140; // Approx height of sticky header + buffer
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;
                // Wait, we are in a scroll container (App div) not window.
                // We should use scrollIntoView or manual logic.
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          >
            {cat.categoria}
          </a>
        ))}
      </div>
      {/* Decorative bottom line with gradient */}
      <div className="h-1 w-full bg-gradient-to-r from-brand-orange via-yellow-500 to-brand-orange"></div>
    </div>
  );
};

export default Navigation;