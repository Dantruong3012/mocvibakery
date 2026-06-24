import React from 'react';

interface BentoCollectionsProps {
  matchaMousseUrl: string;
  macaronsUrl: string;
  weddingCakeUrl: string;
  lang: 'vi' | 'en';
  onNavigate: (page: 'home' | 'menu' | 'detail' | 'bespoke' | 'cart', category?: string) => void;
}

export const BentoCollections: React.FC<BentoCollectionsProps> = ({
  matchaMousseUrl,
  macaronsUrl,
  weddingCakeUrl,
  lang,
  onNavigate,
}) => {
  const content = {
    sectionTitle: lang === 'vi' ? 'Bộ Sưu Tập Nghệ Thuật' : 'The Artistic Collections',
    sectionDesc: lang === 'vi' 
      ? 'Mỗi chiếc bánh là một tác phẩm điêu khắc vi tế, kết hợp giữa hương vị cổ điển và nghệ thuật đương đại.' 
      : 'Each cake is a subtle sculpture, blending classic heritage flavors with contemporary art.',
    bestSellerBadge: lang === 'vi' ? 'Bán Chạy Nhất' : 'Best Seller',
    card1Title: 'Signature Mousse',
    card1Desc: lang === 'vi' ? 'Mềm mịn như mây, tan ngay đầu lưỡi.' : 'Silky smooth like clouds, melting instantly on the tongue.',
    card2Title: 'French Macarons',
    card2Link: lang === 'vi' ? 'Khám phá' : 'Explore',
    card3Title: lang === 'vi' ? 'Bánh Thiết Kế' : 'Bespoke Cakes',
    birthdayCakes: lang === 'vi' ? 'Bánh Sinh Nhật' : 'Birthday Cakes',
    eventCakes: lang === 'vi' ? 'Bánh Sự Kiện' : 'Event Cakes',
    weddingCakes: lang === 'vi' ? 'Bánh Cưới' : 'Wedding Cakes',
  };

  return (
    <section className="py-24 px-6 md:px-8 max-w-[1440px] mx-auto bg-surface">
      <div className="text-center mb-16">
        <h2 className="font-h1 text-3xl sm:text-4xl md:text-5xl text-forest mb-10 font-semibold relative top-6 pt-2">
          {content.sectionTitle}
        </h2>
        <p className="font-body-md text-sm md:text-base text-secondary max-w-2xl mx-auto leading-relaxed">
          {content.sectionDesc}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Mousse (Large) */}
        <div 
          onClick={() => onNavigate('menu', 'mousse')}
          className="md:col-span-7 bg-[#d5e7de] rounded-[40px] overflow-hidden relative group transition-artisan hover:shadow-card-hover h-96 md:h-[500px] cursor-pointer"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center mix-blend-multiply opacity-80 group-hover:scale-105 transition-transform duration-700" 
            style={{ backgroundImage: `url('${matchaMousseUrl}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
          <div className="absolute bottom-0 left-0 p-8 w-full">
            <span className="inline-block px-4 py-2 bg-surface/80 backdrop-blur-sm rounded-full font-label-caps text-xs text-forest uppercase mb-4 font-bold tracking-wider">
              {content.bestSellerBadge}
            </span>
            <h3 className="font-h2 text-2xl md:text-3xl text-white mb-2 font-semibold">
              {content.card1Title}
            </h3>
            <p className="font-body-md text-sm md:text-base text-white/90">
              {content.card1Desc}
            </p>
          </div>
        </div>

        {/* Macaron & Wedding (Stacked) */}
        <div className="md:col-span-5 flex flex-col gap-8 h-[800px] md:h-[500px]">
          {/* Macaron */}
          <div 
            onClick={() => onNavigate('menu', 'macaron')}
            className="flex-1 bg-[#FCEEEF] rounded-[40px] overflow-hidden relative group transition-artisan hover:shadow-card-hover cursor-pointer"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center mix-blend-multiply opacity-80 group-hover:scale-105 transition-transform duration-700" 
              style={{ backgroundImage: `url('${macaronsUrl}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 w-full">
              <h3 className="font-h3 text-xl md:text-2xl text-white mb-2 font-semibold">
                {content.card2Title}
              </h3>
              <span className="font-label-caps text-xs text-white uppercase flex items-center gap-1 hover:text-gold-light transition-colors font-bold tracking-wider">
                {content.card2Link} <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </span>
            </div>
          </div>
          
          {/* Bespoke Cakes with hover options */}
          <div className="flex-1 bg-[#EDE7F6] rounded-[40px] overflow-hidden relative group transition-artisan hover:shadow-card-hover h-full flex flex-col justify-end">
            <div 
              className="absolute inset-0 bg-cover bg-center mix-blend-multiply opacity-85 group-hover:scale-105 transition-transform duration-700" 
              style={{ backgroundImage: `url('${weddingCakeUrl}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent group-hover:opacity-0 transition-opacity duration-300" />
            
            {/* Default label */}
            <div className="absolute bottom-0 left-0 p-6 w-full group-hover:translate-y-full group-hover:opacity-0 transition-all duration-300">
              <h3 className="font-h3 text-xl md:text-2xl text-white mb-2 font-semibold">
                {content.card3Title}
              </h3>
              <span className="font-label-caps text-xs text-white uppercase flex items-center gap-1 hover:text-gold-light transition-colors font-bold tracking-wider cursor-pointer">
                {lang === 'vi' ? 'Khám phá thiết kế' : 'Explore Designs'} <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </span>
            </div>

            {/* Hover overlay with birthday, event, wedding options */}
            <div className="absolute inset-0 bg-cream/90 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-center items-center p-6 text-center gap-4 translate-y-4 group-hover:translate-y-0">
              <h3 className="font-h3 text-xl md:text-2xl text-forest font-semibold italic border-b border-stone-200 pb-2 mb-2 w-full max-w-[200px]">
                {content.card3Title}
              </h3>
              <div className="flex flex-col gap-2.5 w-full max-w-[220px]">
                <button 
                  onClick={() => onNavigate('bespoke', 'birthday')}
                  className="w-full py-2 bg-white hover:bg-gold-light border border-stone-200 hover:border-primary-container text-forest font-label-caps text-xs tracking-wider rounded-xl font-bold shadow-sm transition-all hover:-translate-y-0.5 cursor-pointer uppercase"
                >
                  {content.birthdayCakes}
                </button>
                <button 
                  onClick={() => onNavigate('bespoke', 'event')}
                  className="w-full py-2 bg-white hover:bg-gold-light border border-stone-200 hover:border-primary-container text-forest font-label-caps text-xs tracking-wider rounded-xl font-bold shadow-sm transition-all hover:-translate-y-0.5 cursor-pointer uppercase"
                >
                  {content.eventCakes}
                </button>
                <button 
                  onClick={() => onNavigate('bespoke', 'wedding')}
                  className="w-full py-2 bg-white hover:bg-gold-light border border-stone-200 hover:border-primary-container text-forest font-label-caps text-xs tracking-wider rounded-xl font-bold shadow-sm transition-all hover:-translate-y-0.5 cursor-pointer uppercase"
                >
                  {content.weddingCakes}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
