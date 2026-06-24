import React from 'react';

interface HeroProps {
  imageUrl: string;
  lang: 'vi' | 'en';
}

export const Hero: React.FC<HeroProps> = ({ imageUrl, lang }) => {
  const content = {
    title: lang === 'vi' ? 'Hương Vị Của Những Giấc Mơ' : 'The Taste of Whimsical Dreams',
    subtitle: lang === 'vi' ? 'Bánh thủ công nghệ nhân · Nguyên liệu hữu cơ' : 'Artisanal Handcrafted Baking · Organic Ingredients',
    cta: lang === 'vi' ? 'Khám Phá Thực Đơn' : 'Explore Menu',
  };

  return (
    <section className="relative w-full flex items-center justify-center pt-24 overflow-hidden h-[85vh]">
      <div className="absolute inset-0 z-0">
        <div 
          className="bg-cover bg-center w-full h-full opacity-60 transition-all duration-700" 
          style={{ backgroundImage: `url('${imageUrl}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/40 via-transparent to-surface" />
      </div>
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
        <h1 className="font-display-hero italic text-primary mb-6 drop-shadow-sm text-4xl sm:text-6xl md:text-8xl leading-tight font-semibold">
          {content.title}
        </h1>
        <p className="font-body-lg text-lg text-secondary mb-8 tracking-wide">
          {content.subtitle}
        </p>
        <button className="bg-primary text-white px-8 py-4 rounded-full font-label-caps text-xs uppercase tracking-widest transition-artisan hover:bg-gold-light hover:text-ink hover:shadow-float cursor-pointer border border-primary/20">
          {content.cta}
        </button>
      </div>
    </section>
  );
};
