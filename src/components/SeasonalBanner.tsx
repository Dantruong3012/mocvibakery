import React from 'react';

interface SeasonalBannerProps {
  imageUrl: string;
  lang: 'vi' | 'en';
}

export const SeasonalBanner: React.FC<SeasonalBannerProps> = ({ imageUrl, lang }) => {
  const content = {
    badge: lang === 'vi' ? 'Bộ Sưu Tập Mùa Thu' : 'Autumn Collection',
    title: lang === 'vi' ? 'Hương Thu Gói Gọn' : 'Autumn Captured',
    desc: lang === 'vi' 
      ? 'Cảm nhận sự giao mùa qua vị chát nhẹ của trà đen, ngọt bùi của hạt dẻ và hương thơm nồng nàn của quế.' 
      : 'Experience the changing seasons through the subtle astringency of black tea, the sweet nuttiness of chestnuts, and the warm aroma of cinnamon.',
    cta: lang === 'vi' ? 'Đặt Hàng Trước' : 'Pre-order Now',
  };

  return (
    <section className="py-16 px-6 md:px-8 max-w-[1440px] mx-auto">
      <div className="bg-forest rounded-[40px] p-8 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Decorative blur */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary rounded-full mix-blend-screen filter blur-[80px] opacity-30 pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-tertiary-container rounded-full mix-blend-screen filter blur-[80px] opacity-20 pointer-events-none" />
        
        <div className="relative z-10 md:w-1/2 text-white text-center md:text-left space-y-6">
          <span className="inline-block px-4 py-2 border border-outline-variant/30 rounded-full font-label-caps text-xs uppercase text-gold-light tracking-widest font-bold">
            {content.badge}
          </span>
          <h2 className="font-h1 text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight">
            {content.title}
          </h2>
          <p className="font-body-md text-sm md:text-base text-white/80 max-w-md mx-auto md:mx-0 leading-relaxed">
            {content.desc}
          </p>
          <button className="bg-white text-forest px-8 py-4 rounded-full font-label-caps text-xs uppercase tracking-widest transition-artisan hover:bg-gold-light hover:shadow-float font-bold cursor-pointer">
            {content.cta}
          </button>
        </div>
        
        <div className="relative z-10 md:w-1/2 flex justify-center">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-[8px] border-forest/50 shadow-float">
            <img 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
              src={imageUrl} 
              alt="Autumn themed tart"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
