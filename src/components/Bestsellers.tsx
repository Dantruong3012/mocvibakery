import React, { useRef } from 'react';
import { ProductCard } from './ProductCard';
import type { Product } from './ProductCard';

interface BestsellersProps {
  products: Product[];
  lang: 'vi' | 'en';
  onAddToCart?: (id: string) => void;
  onViewDetails?: (id: string) => void;
}

export const Bestsellers: React.FC<BestsellersProps> = ({ products, lang, onAddToCart, onViewDetails }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 380 + 24; // Card width + gap
      const newScrollLeft = scrollContainerRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  const content = {
    title: lang === 'vi' ? 'Hương Vị Yêu Thích' : 'Favorite Flavors',
    subtitle: lang === 'vi' ? 'Những tác phẩm được yêu thích nhất từ Mộc Vị.' : 'The most beloved creations from Mộc Vị.',
  };

  return (
    <section className="py-24 bg-cream overflow-hidden">
      <div className="px-6 md:px-8 max-w-[1440px] mx-auto mb-12 flex justify-between items-end">
        <div>
          <h2 className="font-h1 text-3xl sm:text-4xl md:text-5xl text-forest mb-4 font-semibold">
            {content.title}
          </h2>
          <p className="font-body-md text-sm md:text-base text-secondary">
            {content.subtitle}
          </p>
        </div>
        <div className="hidden md:flex gap-4">
          <button 
            onClick={() => scroll('left')}
            className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-forest hover:bg-gold-light hover:border-gold-light transition-artisan cursor-pointer bg-transparent"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <button 
            onClick={() => scroll('right')}
            className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-forest hover:bg-gold-light hover:border-gold-light transition-artisan cursor-pointer bg-transparent"
          >
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>
      
      {/* Carousel Track */}
      <div 
        ref={scrollContainerRef}
        className="flex gap-6 px-6 md:px-8 overflow-x-auto pb-12 snap-x snap-mandatory hide-scrollbar"
        style={{ scrollbarWidth: 'none' }}
      >
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            lang={lang}
            onAddToCart={onAddToCart}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </section>
  );
};
