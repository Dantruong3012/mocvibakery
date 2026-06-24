import React from 'react';

interface BrandStoryProps {
  handsUrl: string;
  ingredientsUrl: string;
  interiorUrl: string;
  lang: 'vi' | 'en';
}

export const BrandStory: React.FC<BrandStoryProps> = ({
  handsUrl,
  ingredientsUrl,
  interiorUrl,
  lang,
}) => {
  const content = {
    badge: lang === 'vi' ? '5+ Năm Hành Trình' : '5+ Years Journey',
    title: lang === 'vi' ? 'Nơi Bắt Đầu Của Những Giấc Mơ Ngọt Ngào' : 'Where Sweet Dreams Begin',
    para1: lang === 'vi'
      ? 'Khởi nguồn từ một căn bếp nhỏ ngập tràn mùi bơ sữa, Mộc Vị ra đời với khao khát giữ trọn vẹn sự tinh tế của nghệ thuật làm bánh thủ công.'
      : 'Originating from a small kitchen filled with the aroma of butter and milk, Mộc Vị was born out of a desire to preserve the delicate art of handcrafted baking.',
    para2: lang === 'vi'
      ? 'Chúng tôi tin rằng, một chiếc bánh ngon không chỉ là sự kết hợp của nguyên liệu hảo hạng, mà còn chứa đựng tình yêu, sự kiên nhẫn và đôi bàn tay tỉ mỉ của người thợ.'
      : 'We believe that a delicious cake is not only a combination of premium ingredients, but also contains the love, patience, and meticulous hands of the artisan.',
    stat1Val: '200+',
    stat1Label: lang === 'vi' ? 'Công thức độc bản' : 'Unique recipes',
    stat2Val: '100%',
    stat2Label: lang === 'vi' ? 'Nguyên liệu hữu cơ' : 'Organic ingredients',
    cta: lang === 'vi' ? 'Đọc Thêm Về Chúng Tôi' : 'Read More About Us',
  };

  return (
    <section className="py-24 px-6 md:px-8 max-w-[1440px] mx-auto bg-surface">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Masonry Images */}
        <div className="grid grid-cols-2 gap-4 relative">
          <div className="space-y-4 mt-12">
            <img 
              className="w-full rounded-2xl shadow-card hover:scale-[1.02] transition-all duration-500" 
              src={handsUrl} 
              alt="Artisan hands"
            />
            <img 
              className="w-full rounded-2xl shadow-card hover:scale-[1.02] transition-all duration-500" 
              src={ingredientsUrl} 
              alt="Organic ingredients"
            />
          </div>
          <div className="space-y-4">
            <img 
              className="w-full rounded-2xl shadow-card hover:scale-[1.02] transition-all duration-500" 
              src={interiorUrl} 
              alt="Bakery cozy interior"
            />
            <div className="bg-gold-light rounded-2xl p-6 aspect-square flex flex-col justify-center items-center text-center shadow-float transform -rotate-3 hover:rotate-0 transition-artisan select-none">
              <span className="font-h1 text-4xl sm:text-5xl text-primary mb-2 font-bold leading-none">5+</span>
              <span className="font-label-caps text-[10px] uppercase text-on-primary-container font-bold tracking-wider leading-tight">
                {content.badge}
              </span>
            </div>
          </div>
          {/* Decorative element */}
          <div className="absolute -top-10 -right-10 text-primary/10 pointer-events-none select-none">
            <svg fill="currentColor" height="100" viewBox="0 0 100 100" width="100" xmlns="http://www.w3.org/2000/svg">
              <path d="M50 0C50 27.6142 27.6142 50 0 50C27.6142 50 50 72.3858 50 100C50 72.3858 72.3858 50 100 50C72.3858 50 50 27.6142 50 0Z"></path>
            </svg>
          </div>
        </div>

        {/* Text Content */}
        <div className="lg:pl-12 space-y-8">
          <h2 className="font-h1 text-3xl sm:text-4xl md:text-5xl text-forest font-semibold italic leading-tight">
            {content.title}
          </h2>
          <div className="space-y-4 font-body-md text-sm md:text-base text-secondary leading-relaxed">
            <p>{content.para1}</p>
            <p>{content.para2}</p>
          </div>
          <div className="flex gap-12 border-t border-outline-variant pt-8">
            <div>
              <div className="font-h2 text-3xl text-primary mb-1 font-semibold">{content.stat1Val}</div>
              <div className="font-label-caps text-xs text-secondary uppercase tracking-widest font-bold">
                {content.stat1Label}
              </div>
            </div>
            <div>
              <div className="font-h2 text-3xl text-primary mb-1 font-semibold">{content.stat2Val}</div>
              <div className="font-label-caps text-xs text-secondary uppercase tracking-widest font-bold">
                {content.stat2Label}
              </div>
            </div>
          </div>
          <button className="text-primary font-label-caps text-xs uppercase tracking-widest border-b-2 border-primary pb-1 hover:text-forest hover:border-forest transition-colors font-bold cursor-pointer bg-transparent">
            {content.cta}
          </button>
        </div>
      </div>
    </section>
  );
};
