import React from 'react';
import type { BakeryImages } from '../services/imageService';
import { ScrollReveal } from '../components/ScrollReveal';

interface OurStoryPageProps {
  lang: 'vi' | 'en';
  images: BakeryImages;
  onNavigate: (page: 'home' | 'menu' | 'detail' | 'bespoke' | 'cart' | 'checkout' | 'workshop', category?: string) => void;
}

export const OurStoryPage: React.FC<OurStoryPageProps> = ({ lang, images, onNavigate }) => {
  const t = {
    // Hero
    heroBadge: lang === 'vi' ? 'KHỞI NGUỒN CẢM HỨNG' : 'THE START OF AN INSPIRATION',
    heroTitle: lang === 'vi' 
      ? 'Mỗi Chiếc Bánh, Một Bản Tình Ca Hương Vị' 
      : 'Every Pastry, A Sweet Love Letter',
    heroSubtitle: lang === 'vi'
      ? 'Khởi nguồn từ sự tôn kính dành cho những giá trị thủ công mộc mạc và khao khát khơi gợi những rung cảm vị giác tinh tế nhất.'
      : 'Born from a reverence for rustic craft and a passion for awakening the most delicate sensory experiences.',
    heroCta: lang === 'vi' ? 'Khám Phá Thực Đơn' : 'Explore Our Menu',

    // Section 1: Origins
    originTitle: lang === 'vi' ? 'Hành Trình Mộc Vị' : 'The Mộc Vị Journey',
    originSubtitle: lang === 'vi' ? 'Khơi nguồn từ sự nguyên bản của thiên nhiên' : 'Rooted in nature\'s authenticity',
    originPara1: lang === 'vi'
      ? 'Tên gọi "Mộc Vị" mang trong mình hai giá trị cốt lõi mà chúng tôi trân quý nhất. "Mộc" là sự giản dị, mộc mạc và chân thật của những nguyên liệu thô sơ từ đất mẹ. "Vị" là linh hồn của hương vị tinh tế, là sự đánh thức mọi giác quan khi thưởng thức một tác phẩm nghệ thuật ngọt ngào.'
      : 'The name "Mộc Vị" embodies the two core values we cherish most. "Mộc" represents simplicity, rusticity, and the pure essence of raw ingredients from mother earth. "Vị" is the soul of delicate flavor, awakening every sense when you savor a sweet work of art.',
    originPara2: lang === 'vi'
      ? 'Chúng tôi bắt đầu hành trình của mình từ một gian bếp nhỏ ngập tràn ánh nắng và hương bột thơm. Tại đó, những người thợ làm bánh đã dành hàng ngàn giờ để thử nghiệm, kết hợp các kỹ thuật cổ điển Pháp cùng nguồn nguyên liệu bản địa độc đáo của Việt Nam. Chúng tôi tin rằng làm bánh không chỉ là sự phối trộn định lượng, mà là một cuộc đối thoại giữa tâm hồn người thợ và vị giác của người thưởng thức.'
      : 'We began our journey in a small kitchen filled with sunlight and the sweet aroma of flour. There, artisan bakers spent thousands of hours experimenting, blending classic French pastry techniques with unique Vietnamese local ingredients. We believe baking is not just a formula, but an intimate conversation between the baker\'s soul and the guest\'s palate.',
    originQuote: lang === 'vi'
      ? '“Bánh ngọt không đơn thuần để ăn, nó được làm ra để lưu giữ những khoảnh khắc hạnh phúc của bạn.”'
      : '“Pastries are not merely to be eaten; they are crafted to preserve your moments of pure joy.”',

    // Section 2: Pillars
    pillarsTitle: lang === 'vi' ? 'Triết Lý Sáng Tạo' : 'Our Craft Philosophy',
    pillarsSubtitle: lang === 'vi' ? 'Những nguyên tắc bất biến định hình nên từng sản phẩm.' : 'The unwavering principles that guide every creation.',
    
    pillar1Title: lang === 'vi' ? 'Nghệ Thuật Thủ Công' : 'Artisanal Craft',
    pillar1Desc: lang === 'vi'
      ? 'Mọi chi tiết trang trí, mọi bông hoa hay lớp kem phủ đều được hoàn thiện tỉ mỉ bằng tay bởi những nghệ nhân giàu lòng say mê.'
      : 'Every decorative petal, delicate frosting, and golden layer is meticulously hand-sculpted by our passionate artisans.',
    
    pillar2Title: lang === 'vi' ? 'Hương Vị Thuần Khiết' : 'Pure Ingredients',
    pillar2Desc: lang === 'vi'
      ? 'Chúng tôi từ chối sử dụng chất bảo quản hay phụ gia nhân tạo. Từng hương vị là sự kết tinh của trái cây tươi, bơ thượng hạng và thảo mộc tự nhiên.'
      : 'We refuse artificial additives and preservatives. Each flavor is a pure expression of fresh fruits, premium butter, and natural botanicals.',
    
    pillar3Title: lang === 'vi' ? 'Cảm Hứng Bay Bổng' : 'Whimsical Details',
    pillar3Desc: lang === 'vi'
      ? 'Bánh của Mộc Vị được truyền cảm hứng từ những câu chuyện cổ tích và vẻ đẹp thơ mộng của thiên nhiên, mang lại sự ngạc nhiên dễ chịu cho bạn.'
      : 'Our pastries are inspired by fairy tales and the poetic beauty of nature, bringing a delightful touch of wonder to your day.',

    // Section 3: Interior
    atelierTitle: lang === 'vi' ? 'Bên Trong Góc Bếp Của Chúng Tôi' : 'Inside Our Atelier',
    atelierDesc: lang === 'vi'
      ? 'Nằm nép mình trong một góc phố yên bình, xưởng bánh Mộc Vị là nơi ngập tràn tiếng nhạc êm dịu và tiếng cười ấm áp. Nơi đây, nhiệt độ phòng được kiểm soát nghiêm ngặt và mọi khâu sản xuất đều tuân thủ tiêu chuẩn khắt khe để bảo đảm hương vị trọn vẹn nhất cho từng mẻ bánh mới mỗi ngày.'
      : 'Tucked away in a peaceful corner, the Mộc Vị atelier is a space filled with soft melodies and warm laughter. Here, room temperatures are strictly monitored, and every step of our process follows rigorous standards to ensure the perfect quality of each fresh batch baked daily.',
    stat1Label: lang === 'vi' ? 'Tự Nhiên' : 'Natural',
    stat2Label: lang === 'vi' ? 'Nghệ Nhân' : 'Artisans',
    stat3Label: lang === 'vi' ? 'Khách Hàng' : 'Happy Guests',

    // Section 4: CTA
    ctaTitle: lang === 'vi' ? 'Trải Nghiệm Hương Vị Thật Sự' : 'Experience True Flavor',
    ctaDesc: lang === 'vi'
      ? 'Hãy để chúng tôi đồng hành cùng những bữa tiệc trà, lễ kỷ niệm hay những khoảnh khắc bình yên thường nhật của bạn.'
      : 'Let us accompany your afternoon teas, celebrations, or simple peaceful everyday moments.',
    ctaButton1: lang === 'vi' ? 'Xem Thực Đơn' : 'Explore Menu',
    ctaButton2: lang === 'vi' ? 'Học Làm Bánh' : 'Join a Workshop',
  };

  return (
    <div className="pt-16 min-h-screen bg-surface">
      {/* 1. Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center py-24 overflow-hidden bg-cream border-b border-stone-200/40">
        <div className="absolute inset-0 w-full h-full z-0">
          <div 
            className="w-full h-full bg-cover bg-center opacity-40 mix-blend-multiply scale-105" 
            style={{ 
              backgroundImage: `url('${images.bakerHands}')`,
              backgroundAttachment: 'scroll'
            }}
          />
          {/* Dreamy Gradient Overlay (Blush -> Lavender -> Mint) */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blush/40 via-lavender/30 to-cream/80 z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-surface z-10" />
        </div>
        
        <ScrollReveal>
          <div className="relative z-20 text-center px-6 max-w-4xl mx-auto flex flex-col items-center space-y-6">
            <span className="font-label-caps text-xs text-primary font-bold tracking-[0.2em] uppercase bg-white/60 backdrop-blur-xs px-4 py-1.5 rounded-full border border-stone-200/40 shadow-xs">
              {t.heroBadge}
            </span>
            <h1 
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-4xl sm:text-5xl md:text-7xl text-ink italic font-semibold leading-tight tracking-tight"
            >
              {t.heroTitle}
            </h1>
            <p className="font-body-md text-sm md:text-base text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
              {t.heroSubtitle}
            </p>
            <div className="pt-4">
              <button 
                onClick={() => onNavigate('menu')}
                className="px-8 py-3.5 bg-primary text-white hover:bg-gold-light hover:text-on-primary-container font-label-caps text-xs uppercase rounded-full shadow-float flex items-center gap-2 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer font-bold tracking-wider"
              >
                {t.heroCta}
                <span className="material-symbols-outlined text-sm">arrow_right_alt</span>
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 2. Brand Origins Section */}
      <section className="py-20 md:py-32 max-w-[1440px] mx-auto px-6 md:px-12 bg-surface overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Asymmetrical Left Side: Text Details */}
          <div className="lg:col-span-6 space-y-8 order-2 lg:order-1">
            <ScrollReveal className="space-y-4">
              <span className="font-label-caps text-xs text-tertiary tracking-[0.15em] uppercase font-bold">
                {lang === 'vi' ? 'KHỞI NGUỒN CỦA MỘC VỊ' : 'HOW WE CAME TO BE'}
              </span>
              <h2 className="font-h2 text-3xl sm:text-4xl md:text-5xl text-forest italic font-medium leading-tight">
                {t.originTitle}
              </h2>
              <div className="w-16 h-0.5 bg-primary-container mt-2"></div>
            </ScrollReveal>

            <ScrollReveal delay={150} className="space-y-6 text-on-surface-variant leading-relaxed">
              <p className="font-body-md text-sm md:text-base font-medium text-ink">
                {t.originSubtitle}
              </p>
              <p className="font-body-md text-sm md:text-base text-stone-600">
                {t.originPara1}
              </p>
              <p className="font-body-md text-sm md:text-base text-stone-600">
                {t.originPara2}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="border-l-4 border-primary/50 pl-6 py-2 italic text-forest my-8 bg-cream/50 pr-4 rounded-r-xl">
                <p 
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-lg md:text-xl font-medium text-stone-700 leading-relaxed"
                >
                  {t.originQuote}
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Asymmetrical Right Side: Image with Decorative Floating Floral Ornament */}
          <div className="lg:col-span-6 order-1 lg:order-2 relative">
            <ScrollReveal className="relative z-10">
              {/* Rounded XL frame for photography matching the shape system */}
              <div className="rounded-[40px] overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-500 border border-stone-200/50 bg-cream">
                <img 
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 hover:scale-105" 
                  src={images.ingredients}
                  alt={t.originTitle}
                />
              </div>
            </ScrollReveal>

            {/* Decorative floral element floating off-center for editorial asymmetry */}
            <div className="absolute -bottom-8 -left-8 w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border border-stone-100/60 shadow-lg hidden sm:block z-20 floating-cake">
              <img 
                src={images.floralDeco} 
                alt="floral decoration"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gold-light/10 rounded-full blur-xl z-0" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-tertiary-container/10 rounded-full blur-2xl z-0" />
          </div>

        </div>
      </section>

      {/* 3. Core Pillars (Craft Philosophy) */}
      <section className="py-20 md:py-28 bg-cream border-y border-stone-200/40 relative">
        <div className="absolute inset-0 bg-[radial-gradient(#e8e0ba_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
        
        <div className="max-w-[1440px] mx-auto px-6 md:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <ScrollReveal>
              <h2 className="font-h2 text-3xl sm:text-4xl text-forest italic font-medium">
                {t.pillarsTitle}
              </h2>
              <p className="font-body-md text-sm text-secondary">
                {t.pillarsSubtitle}
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            
            {/* Pillar 1 */}
            <ScrollReveal delay={100}>
              <div className="bg-white rounded-2xl p-8 border border-stone-200/40 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 flex flex-col items-center text-center h-full group">
                <div className="w-16 h-16 rounded-full bg-blush flex items-center justify-center text-primary mb-6 transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <span className="material-symbols-outlined text-2xl">spa</span>
                </div>
                <h3 className="font-h3 text-xl text-ink font-semibold mb-4">
                  {t.pillar1Title}
                </h3>
                <p className="font-body-md text-sm text-stone-500 leading-relaxed">
                  {t.pillar1Desc}
                </p>
              </div>
            </ScrollReveal>

            {/* Pillar 2 */}
            <ScrollReveal delay={200}>
              <div className="bg-white rounded-2xl p-8 border border-stone-200/40 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 flex flex-col items-center text-center h-full group">
                <div className="w-16 h-16 rounded-full bg-secondary-container/60 flex items-center justify-center text-primary mb-6 transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <span className="material-symbols-outlined text-2xl">eco</span>
                </div>
                <h3 className="font-h3 text-xl text-ink font-semibold mb-4">
                  {t.pillar2Title}
                </h3>
                <p className="font-body-md text-sm text-stone-500 leading-relaxed">
                  {t.pillar2Desc}
                </p>
              </div>
            </ScrollReveal>

            {/* Pillar 3 */}
            <ScrollReveal delay={300}>
              <div className="bg-white rounded-2xl p-8 border border-stone-200/40 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 flex flex-col items-center text-center h-full group">
                <div className="w-16 h-16 rounded-full bg-lavender flex items-center justify-center text-primary mb-6 transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <span className="material-symbols-outlined text-2xl">favorite_border</span>
                </div>
                <h3 className="font-h3 text-xl text-ink font-semibold mb-4">
                  {t.pillar3Title}
                </h3>
                <p className="font-body-md text-sm text-stone-500 leading-relaxed">
                  {t.pillar3Desc}
                </p>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* 4. Atelier / Interior Section */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        {/* Full bleed image background */}
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center" 
            style={{ backgroundImage: `url('${images.interior}')` }}
          />
          <div className="absolute inset-0 bg-stone-950/40 backdrop-blur-xs" />
        </div>

        <div className="max-w-[1440px] mx-auto px-6 md:px-8 relative z-10 flex justify-center lg:justify-end">
          <ScrollReveal className="w-full max-w-xl">
            {/* Glassmorphic editorial card */}
            <div className="glassmorphism p-8 md:p-12 rounded-3xl border border-white/20 shadow-2xl space-y-6 text-ink">
              <span className="font-label-caps text-xs text-primary font-bold tracking-wider uppercase">
                {lang === 'vi' ? 'XƯỞNG BÁNH MỘC VỊ' : 'THE MỘC VỊ ATELIER'}
              </span>
              <h2 className="font-h2 text-3xl md:text-4xl text-forest italic font-semibold leading-tight">
                {t.atelierTitle}
              </h2>
              <p className="font-body-md text-sm md:text-base text-stone-700 leading-relaxed">
                {t.atelierDesc}
              </p>

              {/* Stats inside the card */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-stone-200/30">
                <div className="text-center">
                  <div className="font-h3 text-2xl md:text-3xl text-primary font-bold">100%</div>
                  <div className="font-label-caps text-[10px] text-stone-500 uppercase tracking-wider font-bold mt-1">
                    {t.stat1Label}
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-h3 text-2xl md:text-3xl text-primary font-bold">12+</div>
                  <div className="font-label-caps text-[10px] text-stone-500 uppercase tracking-wider font-bold mt-1">
                    {t.stat2Label}
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-h3 text-2xl md:text-3xl text-primary font-bold">10k+</div>
                  <div className="font-label-caps text-[10px] text-stone-500 uppercase tracking-wider font-bold mt-1">
                    {t.stat3Label}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Delicate Call-To-Action (CTA) */}
      <section className="py-24 bg-cream text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-gold-light/20 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-tertiary-container/30 blur-3xl" />
        </div>

        <ScrollReveal>
          <div className="relative z-10 max-w-3xl mx-auto px-6 space-y-8">
            <h2 
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-3xl sm:text-4xl md:text-5xl text-forest italic font-semibold leading-tight"
            >
              {t.ctaTitle}
            </h2>
            <p className="font-body-md text-sm md:text-base text-stone-600 max-w-xl mx-auto leading-relaxed">
              {t.ctaDesc}
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
              <button 
                onClick={() => onNavigate('menu')}
                className="w-full sm:w-auto px-8 py-3.5 bg-primary text-white hover:bg-forest font-label-caps text-xs uppercase rounded-full shadow-float transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer font-bold tracking-wider"
              >
                {t.ctaButton1}
              </button>
              <button 
                onClick={() => onNavigate('workshop')}
                className="w-full sm:w-auto px-8 py-3.5 bg-transparent border-1.5 border-stone-400 text-stone-700 hover:bg-stone-50 font-label-caps text-xs uppercase rounded-full transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer font-bold tracking-wider"
              >
                {t.ctaButton2}
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
export default OurStoryPage;
