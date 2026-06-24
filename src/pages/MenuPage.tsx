import React, { useState, useEffect } from 'react';
import type { BakeryImages } from '../services/imageService';

interface MenuPageProps {
  lang: 'vi' | 'en';
  images: BakeryImages;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  onAddToCart?: (id: string) => void;
  onViewDetails?: (id: string) => void;
}

interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: string;
  descVi: string;
  descEn: string;
  imageUrl: string;
  badge?: 'Bestseller' | 'New' | 'Seasonal';
  emoji?: string; // fallback emoji for custom products
}

export const MenuPage: React.FC<MenuPageProps> = ({
  lang,
  images,
  selectedCategory,
  setSelectedCategory,
  onAddToCart,
  onViewDetails,
}) => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [customItems, setCustomItems] = useState<MenuItem[]>([]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };
  const content = {
    title: lang === 'vi' ? 'Thực Đơn Mộng Mơ' : 'Dreamy Menu',
    subtitle: lang === 'vi' 
      ? 'Khám phá các sáng tạo thủ công của chúng tôi, nơi mỗi chiếc bánh là sự cân bằng hoàn hảo giữa hương vị và nghệ thuật.' 
      : 'Explore our artisanal creations, where each pastry is a delicate balance of flavor and whimsy.',
    all: lang === 'vi' ? 'Tất cả' : 'All',
    mousse: 'Mousse',
    macaron: 'Macaron',
    cakes: lang === 'vi' ? 'Bánh Kem' : 'Cakes',
    cheesecake: 'Cheesecake',
    seasonal: lang === 'vi' ? 'Theo Mùa' : 'Seasonal',
    cartMessage: lang === 'vi' ? 'Thêm vào giỏ hàng' : 'Add to cart',
  };

  const categories = [
    { key: 'all', label: content.all },
    { key: 'mousse', label: content.mousse },
    { key: 'macaron', label: content.macaron },
    { key: 'cake', label: content.cakes },
    { key: 'cheesecake', label: content.cheesecake },
    { key: 'seasonal', label: content.seasonal },
  ];

  const menuItems: MenuItem[] = [
    {
      id: 'm1',
      name: 'Earl Grey Mousse',
      category: 'mousse',
      price: '120.000₫',
      descVi: 'Mousse trà bá tước thơm lừng, sốt cam bergamot, đế bánh quy bơ hạnh nhân giòn rụm.',
      descEn: 'Earl grey infused mousse, bergamot curd, almond sable.',
      imageUrl: images.earlGreyMousseMenu,
      badge: 'Bestseller',
    },
    {
      id: 'm2',
      name: 'Ispahan Macaron',
      category: 'macaron',
      price: '45.000₫',
      descVi: 'Ganache béo ngậy vị hoa hồng và vải thiều thanh mát, nhân quả mâm xôi tươi ngọt ngào.',
      descEn: 'Rose, lychee ganache, fresh raspberry center.',
      imageUrl: images.ispahanMacaron,
      badge: 'New',
    },
    {
      id: 'm3',
      name: 'Matcha Yuzu',
      category: 'cheesecake',
      price: '110.000₫',
      descVi: 'Kem cheese trà xanh thượng hạng, gel yuzu chua thanh, đế mè đen thơm bùi.',
      descEn: 'Ceremonial matcha cream cheese, yuzu gel, black sesame base.',
      imageUrl: images.matchaYuzu,
    },
    {
      id: 'm4',
      name: 'Spring Tartlet',
      category: 'seasonal',
      price: '135.000₫',
      descVi: 'Kem trứng custard vani Madagascar hảo hạng, trái cây mọng tươi theo mùa và lá vàng trang trí.',
      descEn: 'Vanilla bean pastry cream, fresh seasonal berries, gold leaf.',
      imageUrl: images.springTartlet,
      badge: 'Seasonal',
    },
    {
      id: 'm5',
      name: 'Fresh Strawberry Mousse',
      category: 'mousse',
      price: '540.000₫',
      descVi: 'Một vũ điệu nhẹ nhàng của mùa xuân. Mousse dâu tây mượt mà ôm trọn cốt chiffon mỏng nhẹ, điểm xuyết thạch dâu chua thanh.',
      descEn: 'A gentle spring dance. Smooth strawberry mousse embraces a light, delicate chiffon cake with text-sweet strawberry jelly.',
      imageUrl: images.strawberryMousse,
      badge: 'Seasonal',
    },
  ];

  useEffect(() => {
    const loadCustomItems = () => {
      const stored = localStorage.getItem('mocvi_custom_products');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          const mapCategory = (cat: string): string => {
            const c = cat.toLowerCase();
            if (c === 'mousse') return 'mousse';
            if (c === 'macaron') return 'macaron';
            if (c === 'chiffon' || c === 'cake' || c === 'bespoke' || c === 'entremet') return 'cake';
            if (c === 'cheesecake') return 'cheesecake';
            return 'seasonal';
          };
          const mapped: MenuItem[] = parsed.map((p: any) => ({
            id: p.id,
            name: lang === 'en' && p.nameEn ? p.nameEn : p.name,
            category: mapCategory(p.category),
            price: (Number(p.price) || 0).toLocaleString('vi-VN') + '₫',
            descVi: p.desc || '',
            descEn: p.descEn || p.desc || '',
            imageUrl: p.imageUrl || '',
            badge: 'New',
            emoji: p.emoji || '🍰'
          }));
          setCustomItems(mapped);
        } catch (e) {
          console.error('Failed to parse custom products', e);
        }
      } else {
        setCustomItems([]);
      }
    };

    loadCustomItems();

    // Event listener for external tab changes
    window.addEventListener('storage', loadCustomItems);
    // Poll every 1s to capture instant changes in the same window (overlay)
    const interval = setInterval(loadCustomItems, 1000);

    return () => {
      window.removeEventListener('storage', loadCustomItems);
      clearInterval(interval);
    };
  }, [lang]);

  const allMenuItems = [...menuItems, ...customItems];

  const filteredItems = selectedCategory === 'all' 
    ? allMenuItems 
    : allMenuItems.filter(item => item.category === selectedCategory);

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
    <div className="pt-16 min-h-screen bg-[#FAFAFA]">
      {/* Hero Header */}
      <header className="relative bg-cream py-16 md:py-24 flex items-center justify-center overflow-hidden border-b border-stone-200/50">
        {/* Parallax Floral Element (Decorative) */}
        <div className="absolute -right-24 top-0 opacity-20 pointer-events-none transform -rotate-12 translate-y-10 w-[400px] h-[400px] select-none">
          <img 
            className="w-full h-full object-contain" 
            src={images.floralDeco} 
            alt="Floral decoration"
          />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-2xl mx-auto space-y-4">
          <h1 className="font-h1 text-4xl md:text-5xl italic text-forest font-semibold">
            {content.title}
          </h1>
          <p className="font-body-md text-sm md:text-base text-on-surface-variant leading-relaxed">
            {content.subtitle}
          </p>
        </div>
      </header>

      {/* Sticky Filter Bar */}
      <div className="sticky top-[72px] md:top-[88px] z-40 bg-[#FAFAFA]/95 backdrop-blur-md py-4 border-b border-stone-200/60 shadow-sm transition-all duration-300">
        <div className="max-w-[1440px] mx-auto px-6 md:px-8 overflow-x-auto hide-scrollbar">
          <div className="flex gap-3 min-w-max py-1">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-6 py-2 rounded-full font-label-caps text-xs uppercase transition-all duration-300 cursor-pointer border ${isActive ? 'bg-primary border-primary text-white shadow-float font-bold' : 'border-[#8BA79D]/40 text-forest hover:bg-[#8BA79D]/15 bg-transparent'}`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <main className="max-w-[1440px] mx-auto px-6 md:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <div 
                key={item.id}
                onClick={() => onViewDetails && onViewDetails(item.id)}
                className="bg-cream rounded-3xl p-5 shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-all duration-500 group relative flex flex-col h-full border border-stone-200/50 cursor-pointer"
              >
                {item.badge && (
                  <div className="absolute top-6 left-6 z-10">
                    <span className={`px-3 py-1 rounded-full font-label-caps text-[10px] uppercase font-bold tracking-wider ${getBadgeStyle(item.badge)}`}>
                      {getTranslatedBadge(item.badge)}
                    </span>
                  </div>
                )}
                
                {/* Favorite Heart Button */}
                <button 
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(item.id); }}
                  className="absolute top-6 right-6 z-10 w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow hover:scale-105 active:scale-95 transition-all cursor-pointer text-stone-400 hover:text-red-500"
                  aria-label="Favorite button"
                >
                  <span 
                    className={`material-symbols-outlined text-[18px] transition-colors duration-350 ${favorites.includes(item.id) ? 'text-red-500' : 'text-stone-400'}`}
                    style={{ fontVariationSettings: favorites.includes(item.id) ? "'FILL' 1" : "'FILL' 0" }}
                  >
                    favorite
                  </span>
                </button>
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-5 bg-white/60 flex items-center justify-center shadow-inner border border-stone-100">
                  {item.imageUrl ? (
                    <img 
                      className="object-cover w-[85%] h-[85%] group-hover:scale-105 transition-all duration-500 drop-shadow-lg" 
                      src={item.imageUrl} 
                      alt={item.name}
                    />
                  ) : (
                    <span className="text-6xl select-none transform group-hover:scale-110 transition-transform duration-500">
                      {item.emoji || '🍰'}
                    </span>
                  )}
                </div>
                <div className="flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-h3 text-xl text-forest font-semibold">
                      {item.name}
                    </h3>
                    <p className="font-small text-xs text-on-surface-variant leading-relaxed line-clamp-3">
                      {lang === 'vi' ? item.descVi : item.descEn}
                    </p>
                  </div>
                  <div className="flex justify-between items-center mt-6 pt-4 border-t border-[#E8E0BA]/60">
                    <span className="font-body-md text-base text-primary font-bold">
                      {item.price}
                    </span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); onAddToCart && onAddToCart(item.id); }}
                      className="w-9 h-9 rounded-full bg-forest text-white flex items-center justify-center hover:bg-primary transition-all duration-300 shadow-md cursor-pointer hover:rotate-90"
                      title={content.cartMessage}
                    >
                      <span className="material-symbols-outlined text-[20px]">add</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="font-serif italic text-stone-500 text-lg">
                {lang === 'vi' ? 'Không có sản phẩm nào thuộc danh mục này.' : 'No products found in this category.'}
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Touch of Sweetness (Newsletter Block) */}
      <section className="bg-white py-16 border-t border-stone-200/50">
        <div className="max-w-2xl mx-auto px-6 text-center space-y-6">
          <h2 className="font-h2 text-2xl sm:text-3xl text-forest font-semibold">
            {lang === 'vi' ? 'Chút Ngọt Ngào Cuối Ngày' : 'A Touch of Sweetness'}
          </h2>
          <p className="font-body-md text-sm md:text-base text-on-surface-variant leading-relaxed">
            {lang === 'vi' 
              ? 'Đăng ký nhận tin để được thì thầm về các bộ sưu tập mùa mới và sự kiện đặc biệt.' 
              : 'Subscribe to receive whispers of new seasonal creations and exclusive boutique events.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto pt-2">
            <input 
              className="w-full bg-transparent border-0 border-b-2 border-[#8BA79D] py-2 px-1 font-body-md text-sm text-ink focus:ring-0 focus:border-primary focus:outline-none transition-all placeholder:text-stone-400" 
              placeholder={lang === 'vi' ? 'Nhập email của bạn' : 'Your email address'} 
              type="email"
            />
            <button className="px-8 py-2.5 bg-primary text-white font-label-caps text-xs uppercase rounded-full hover:bg-gold-light hover:text-forest transition-artisan shadow-float w-full sm:w-auto font-bold tracking-wider cursor-pointer">
              {lang === 'vi' ? 'Đăng Ký' : 'Subscribe'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
