import React, { useState } from 'react';

export interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  imageUrl: string;
  badge?: 'Bestseller' | 'New' | 'Seasonal';
}

interface ProductCardProps {
  product: Product;
  lang: 'vi' | 'en';
  onAddToCart?: (id: string) => void;
  onViewDetails?: (id: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, lang, onAddToCart, onViewDetails }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const getBadgeStyle = (badge?: string) => {
    switch (badge) {
      case 'Bestseller':
        return 'bg-gold-light text-[#735c00]';
      case 'New':
        return 'bg-blush text-error';
      case 'Seasonal':
        return 'bg-[#d5e7de] text-forest';
      default:
        return 'hidden';
    }
  };

  const getTranslatedBadge = (badge?: string) => {
    if (!badge) return '';
    if (lang === 'vi') {
      if (badge === 'Bestseller') return 'Bán Chạy';
      if (badge === 'New') return 'Mới';
      if (badge === 'Seasonal') return 'Theo Mùa';
    }
    return badge;
  };

  return (
    <div 
      onClick={() => onViewDetails && onViewDetails(product.id)}
      className="min-w-[300px] md:min-w-[380px] bg-white rounded-2xl p-4 shadow-card hover:shadow-card-hover transition-artisan group snap-start relative border border-stone-100 cursor-pointer"
    >
      {product.badge && (
        <div className={`absolute top-6 left-6 z-10 px-3 py-1 rounded-full font-label-caps text-[10px] uppercase shadow-sm font-bold tracking-wider ${getBadgeStyle(product.badge)}`}>
          {getTranslatedBadge(product.badge)}
        </div>
      )}
      
      {/* Favorite Heart Button */}
      <button 
        onClick={(e) => { e.stopPropagation(); setIsFavorite(!isFavorite); }}
        className="absolute top-6 right-6 z-10 w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow hover:scale-105 active:scale-95 transition-all cursor-pointer text-stone-400 hover:text-red-500"
        aria-label="Favorite button"
      >
        <span 
          className={`material-symbols-outlined text-[18px] transition-colors duration-350 ${isFavorite ? 'text-red-500' : 'text-stone-400'}`}
          style={{ fontVariationSettings: isFavorite ? "'FILL' 1" : "'FILL' 0" }}
        >
          favorite
        </span>
      </button>
      <div className="h-64 rounded-xl overflow-hidden mb-6 relative bg-surface-container-low">
        <img 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          src={product.imageUrl} 
          alt={product.name}
        />
      </div>
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-h3 text-forest text-xl font-semibold">
          {product.name}
        </h3>
        <span className="font-body-lg text-lg font-medium text-primary">
          {product.price}
        </span>
      </div>
      <p className="font-body-md text-secondary text-sm mb-6 line-clamp-2 leading-relaxed">
        {product.description}
      </p>
      <button 
        onClick={(e) => { e.stopPropagation(); onAddToCart && onAddToCart(product.id); }}
        className="w-full py-2 rounded-full border border-tertiary text-tertiary hover:bg-tertiary hover:text-white transition-artisan flex items-center justify-center gap-1 font-label-caps text-xs uppercase font-bold tracking-wider cursor-pointer bg-transparent"
      >
        {lang === 'vi' ? 'Thêm vào giỏ' : 'Add to cart'} <span className="material-symbols-outlined text-sm">add</span>
      </button>
    </div>
  );
};
