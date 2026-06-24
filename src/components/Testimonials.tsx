import React, { useState, useEffect, useCallback } from 'react';

interface TestimonialsProps {
  avatarUrl: string;
  lang: 'vi' | 'en';
}

interface TestimonialItem {
  name: string;
  role: string;
  avatar: string;
  quoteVi: string;
  quoteEn: string;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ avatarUrl, lang }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const testimonials: TestimonialItem[] = [
    {
      name: 'Lê Hà An',
      role: lang === 'vi' ? 'Food Blogger' : 'Food Blogger & Critic',
      avatar: avatarUrl,
      quoteVi: 'Mỗi chiếc bánh tại Mộc Vị như một tác phẩm nghệ thuật thu nhỏ. Hương vị tinh tế, không quá ngọt, vừa vặn đánh thức mọi giác quan.',
      quoteEn: 'Each cake at Mộc Vị is like a miniature work of art. The flavor is delicate, not too sweet, perfectly awakening all senses.',
    },
    {
      name: 'Michael Green',
      role: lang === 'vi' ? 'Nhà phê bình ẩm thực' : 'Culinary Critic',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      quoteVi: 'Tôi thực sự bị chinh phục bởi chiếc bánh sừng bò ở đây. Độ giòn xốp của từng lớp vỏ mỏng và vị bơ Pháp ngậy béo rất tuyệt vời.',
      quoteEn: 'I was truly conquered by the classic croissant here. The flakiness of the paper-thin layers and the rich French butter taste are outstanding.',
    },
    {
      name: 'Nguyễn Minh Thư',
      role: lang === 'vi' ? 'Khách hàng thân thiết' : 'Home Baker & Loyal Customer',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      quoteVi: 'Dịch vụ thiết kế bánh cưới riêng của tiệm vô cùng chuyên nghiệp. Chiếc bánh cưới vị dẻ cười của tụi mình được khách khứa khen ngợi hết lời.',
      quoteEn: 'The bespoke wedding cake service is incredibly professional. Our pistachio-flavored wedding cake received endless compliments from guests.',
    }
  ];

  const changeSlide = useCallback((index: number) => {
    setIsFading(true);
    setTimeout(() => {
      setActiveIndex(index);
      setIsFading(false);
    }, 250);
  }, []);

  const handleNext = useCallback(() => {
    const nextIndex = (activeIndex + 1) % testimonials.length;
    changeSlide(nextIndex);
  }, [activeIndex, testimonials.length, changeSlide]);

  const handlePrev = useCallback(() => {
    const prevIndex = (activeIndex - 1 + testimonials.length) % testimonials.length;
    changeSlide(prevIndex);
  }, [activeIndex, testimonials.length, changeSlide]);

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [handleNext]);

  const current = testimonials[activeIndex];

  return (
    <section className="py-24 bg-cream text-center px-6 relative overflow-hidden">
      {/* Decorative quotes background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gold-light/10 text-[20rem] font-serif pointer-events-none select-none z-0">
        “
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <span 
          className="material-symbols-outlined text-6xl text-gold-light mb-6 opacity-60 select-none block animate-pulse" 
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          format_quote
        </span>

        {/* Quote Block with fade transition */}
        <div className={`transition-all duration-300 transform min-h-[140px] flex items-center justify-center ${isFading ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
          <h2 className="font-h2 text-xl sm:text-2xl md:text-3xl text-forest mb-8 max-w-3xl mx-auto italic leading-relaxed font-semibold">
            "{lang === 'vi' ? current.quoteVi : current.quoteEn}"
          </h2>
        </div>

        {/* Customer Card */}
        <div className={`flex items-center justify-center gap-4 transition-all duration-300 ${isFading ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}>
          <div className="w-14 h-14 rounded-full overflow-hidden bg-surface-container shadow-md border-2 border-white">
            <img 
              className="w-full h-full object-cover" 
              src={current.avatar} 
              alt={current.name}
            />
          </div>
          <div className="text-left">
            <p className="font-label-caps text-sm text-forest uppercase font-bold tracking-wider">
              {current.name}
            </p>
            <p className="font-small text-xs text-secondary tracking-wide">
              {current.role}
            </p>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="flex items-center justify-center gap-3 mt-8 z-20">
          <button 
            onClick={handlePrev}
            className="w-8 h-8 rounded-full border border-outline-variant/60 flex items-center justify-center text-forest hover:bg-gold-light transition-artisan cursor-pointer bg-transparent"
            aria-label="Previous slide"
          >
            <span className="material-symbols-outlined text-sm">chevron_left</span>
          </button>
          
          {/* Indicators */}
          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => changeSlide(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${activeIndex === index ? 'bg-primary w-6' : 'bg-stone-300 hover:bg-stone-400'}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button 
            onClick={handleNext}
            className="w-8 h-8 rounded-full border border-outline-variant/60 flex items-center justify-center text-forest hover:bg-gold-light transition-artisan cursor-pointer bg-transparent"
            aria-label="Next slide"
          >
            <span className="material-symbols-outlined text-sm">chevron_right</span>
          </button>
        </div>
      </div>
    </section>
  );
};
