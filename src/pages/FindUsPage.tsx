import React, { useState } from 'react';
import type { BakeryImages } from '../services/imageService';
import { ScrollReveal } from '../components/ScrollReveal';

interface Store {
  nameVi: string;
  nameEn: string;
  taglineVi: string;
  taglineEn: string;
  addressVi: string;
  addressEn: string;
  hours: string;
  phone: string;
  mapUrl: string;
}

interface FindUsPageProps {
  lang: 'vi' | 'en';
  images: BakeryImages;
  onShowToast: (message: string) => void;
}

export const FindUsPage: React.FC<FindUsPageProps> = ({ lang, images, onShowToast }) => {
  const [activeStoreIndex, setActiveStoreIndex] = useState(0);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiry, setInquiry] = useState<'general' | 'order' | 'feedback'>('general');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const stores: Store[] = [
    {
      nameVi: 'Mộc Vị - Hoàn Kiếm',
      nameEn: 'Mộc Vị - Hoàn Kiếm',
      taglineVi: 'Cửa Hàng Flagship',
      taglineEn: 'Flagship Store',
      addressVi: '15 Tràng Tiền, Hoàn Kiếm, Hà Nội',
      addressEn: '15 Trang Tien, Hoan Kiem, Hanoi',
      hours: '07:00 AM - 10:00 PM',
      phone: '+84 24 3825 0000',
      mapUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaU0gRYyB0QZfplQxzKibD__3Uga9H0S2C1qqqDZ0K5cQXtP7eHWLWzv1i-lJiWxiZRM0b9NjwqnUpyOVEIXhxuIH4oG6EdOgN9jMtA1ejaPSEtL2UAyZqBwESH7NXsRPkAqn12N5qbOKtXJewJd40NbtgnW04gS_sqFdbuOiwasnXmTNyGZe4pW0PbqWxkfK__zMWIM4LHiLeXJn35XVSj-qpCFyVVimymtd95O4cHUZ_hPeEeEHKnuSShv5jZiUlCwhKC6g11fW_',
    },
    {
      nameVi: 'Mộc Vị - Thảo Điền',
      nameEn: 'Mộc Vị - Thao Dien',
      taglineVi: 'Tiệm Bánh Sân Vườn',
      taglineEn: 'Garden Bakery',
      addressVi: '38 Xuân Thủy, Thảo Điền, Quận 2, TP.HCM',
      addressEn: '38 Xuan Thuy, Thao Dien, District 2, HCMC',
      hours: '07:30 AM - 09:30 PM',
      phone: '+84 28 3519 1111',
      mapUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRzOrtR5wfnNsMIJaZiNQkHkMzJxGmwEwCv_5CIv0oWbuTLyp-QZwBW5yHsAVfE9HL13TvaHaE7DPsdbIIKQqWDUbWmMSDqFytyATQZorOL3kZn0s52sy2AFxs9HC-PBRZwRJxn8_S5_J1Gq3bTB_W5kFCIzqubqrUQcLoVkgBnokvQx5CCDApBMpw37x1sJfzTAthCwmBX6Vy2PTiAGuD8yVvwzRxaqF-NzEcuyzPTRaWEjOOkMmXy0sOFJMzamdlP0pU5OKe-1hY',
    },
    {
      nameVi: 'Mộc Vị - Tây Hồ',
      nameEn: 'Mộc Vị - Tay Ho',
      taglineVi: 'Cà Phê View Hồ',
      taglineEn: 'Lakeview Cafe',
      addressVi: '12 Tô Ngọc Vân, Quảng An, Tây Hồ, Hà Nội',
      addressEn: '12 To Ngoc Van, Quang An, Tay Ho, Hanoi',
      hours: '08:00 AM - 10:00 PM',
      phone: '+84 24 3718 2222',
      mapUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfxpUKyny5lBSb81l7kbh99cAFNydAiDbd_q22bP6K1XSL4LnImxRUKfW55B6eWKROkoSz4kKChZ8j0wA7aAIkOzViLK0j5dfZZ52C5XKs2v78iQx4ZIez6OhcOh2m5yzXHpFUzeL_Z_yhELmWj07CFwiezaP-B9I6ul6G2eCabSYaC1G_oIcjuoQ0LBGGyIzfUBXjcbOjo_vtsPejBkNSjwJQZJCehh9EtZoOOZbSMSLv80M3D5pEHyUctYl36-1KJZJJFJj3sixt',
    },
  ];

  const t = {
    // Hero
    visitUs: lang === 'vi' ? 'Ghé Thăm Cửa Hàng' : 'Visit Us',
    heroTitle: lang === 'vi' ? 'Tìm Đến Mộc Vị' : 'Find Us',
    heroSubtitle: lang === 'vi'
      ? 'Khám phá các không gian tiệm bánh thủ công của chúng tôi. Những góc nhỏ ấm cúng ngập tràn hương thơm của những giấc mơ ngọt ngào vừa ra lò.'
      : 'Discover our artisanal bakeries. Spaces designed to feel like home, filled with the aroma of freshly baked dreams.',
    
    // Store Locator
    ourBoutiques: lang === 'vi' ? 'Cửa Hàng Của Chúng Tôi' : 'Our Boutiques',
    locatorSubtitle: lang === 'vi' 
      ? 'Ghé thăm cửa hàng Mộc Vị gần nhất để trải nghiệm trực tiếp các mẻ bánh ra lò mỗi ngày.' 
      : 'Find a Mộc Vị near you to experience our daily crafted pastries.',
    openBadge: lang === 'vi' ? 'Mở Cửa' : 'Open',
    daily: lang === 'vi' ? 'Mỗi ngày' : 'Daily',
    directions: lang === 'vi' ? 'CHỈ ĐƯỜNG' : 'DIRECTIONS',
    viewAllLocations: lang === 'vi' ? 'XEM TOÀN BỘ ĐỊA ĐIỂM' : 'VIEW ALL LOCATIONS',

    // Gallery
    atmosphere: lang === 'vi' ? 'Không Gian' : 'Atmosphere',
    galleryTitle: lang === 'vi' ? 'Bước Vào Không Gian Thơ Mộng' : 'Step Into Our Sanctuary',
    gallerySubtitle: lang === 'vi'
      ? 'Từng chi tiết nhỏ, từ ánh sáng hổ phách ấm áp đến những quầy đá cẩm thạch mịn màng, đều được tạo nên để nâng niu khoảnh khắc thường nhật của bạn.'
      : 'Every detail, from the warm amber lighting to the smooth marble counters, is crafted to elevate your daily ritual.',

    // Contact Form
    getInTouch: lang === 'vi' ? 'Liên Hệ' : 'Get in touch',
    formTitle: lang === 'vi' ? 'Gửi Lời Nhắn Ngọt Ngào' : 'Send A Sweet Note',
    formSubtitle: lang === 'vi'
      ? 'Dù là yêu cầu đặt bánh thiết kế riêng biệt hay chỉ là một lời chào, chúng tôi luôn rất vui lòng được lắng nghe bạn.'
      : 'Whether it\'s a bespoke cake inquiry or just a hello, we\'d love to hear from you.',
    labelName: lang === 'vi' ? 'HỌ TÊN CỦA BẠN' : 'YOUR NAME',
    labelEmail: lang === 'vi' ? 'ĐỊA CHỈ EMAIL' : 'EMAIL ADDRESS',
    labelInquiry: lang === 'vi' ? 'MỤC ĐÍCH LIÊN HỆ' : 'NATURE OF INQUIRY',
    labelMessage: lang === 'vi' ? 'LỜI NHẮN' : 'YOUR MESSAGE',
    
    inquiryGeneral: lang === 'vi' ? 'Câu Hỏi Chung' : 'General Question',
    inquiryOrder: lang === 'vi' ? 'Đặt Bánh Thiết Kế' : 'Bespoke Order',
    inquiryFeedback: lang === 'vi' ? 'Đóng Góp Ý Kiến' : 'Feedback',
    
    placeholderName: 'Jane Doe',
    placeholderEmail: 'jane@example.com',
    placeholderMessage: lang === 'vi' ? 'Hãy kể cho chúng tôi nghe về chiếc bánh mơ ước của bạn...' : 'Tell us what you\'re dreaming of...',
    btnSend: lang === 'vi' ? 'GỬI LỜI NHẮN' : 'SEND MESSAGE',

    // Validation
    requiredField: lang === 'vi' ? 'Trường này là bắt buộc.' : 'This field is required.',
    invalidEmail: lang === 'vi' ? 'Vui lòng nhập email hợp lệ.' : 'Please enter a valid email address.',
    submitSuccess: lang === 'vi' ? 'Lời nhắn của bạn đã được gửi thành công!' : 'Your message has been sent successfully!',
  };

  const handleStoreClick = (index: number) => {
    setActiveStoreIndex(index);
    onShowToast(
      lang === 'vi'
        ? `Đang chuyển sang chi nhánh ${stores[index].nameVi}`
        : `Switched view to ${stores[index].nameEn}`
    );
  };

  const handleDirections = (e: React.MouseEvent, storeName: string) => {
    e.stopPropagation();
    onShowToast(
      lang === 'vi'
        ? `Đang mở bản đồ chỉ đường đến ${storeName}...`
        : `Opening map directions to ${storeName}...`
    );
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!name.trim()) newErrors.name = t.requiredField;
    
    if (!email.trim()) {
      newErrors.email = t.requiredField;
    } else if (!email.includes('@') || !email.includes('.')) {
      newErrors.email = t.invalidEmail;
    }
    
    if (!message.trim()) newErrors.message = t.requiredField;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Reset form
    setName('');
    setEmail('');
    setInquiry('general');
    setMessage('');
    setErrors({});
    onShowToast(t.submitSuccess);
  };

  return (
    <div className="pt-16 min-h-screen bg-surface">
      {/* 1. Hero Section */}
      <section className="relative w-full py-16 md:py-24 overflow-hidden flex flex-col items-center justify-center text-center px-6 min-h-[350px] bg-cream border-b border-stone-200/40">
        <div className="absolute inset-0 bg-gradient-to-b from-surface via-transparent to-cream z-0" />
        
        {/* Botanical dot pattern */}
        <div 
          className="absolute inset-0 bg-[radial-gradient(var(--color-primary-container)_1px,transparent_1px)] [background-size:24px_24px] opacity-10 z-0" 
        />
        
        <ScrollReveal>
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center space-y-4">
            <span className="font-label-caps text-xs text-secondary tracking-widest uppercase font-bold">
              {t.visitUs}
            </span>
            <h1 
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-4xl sm:text-5xl md:text-7xl text-primary italic font-semibold leading-tight"
            >
              {t.heroTitle}
            </h1>
            <p className="font-body-lg text-sm md:text-base text-on-surface-variant max-w-lg leading-relaxed">
              {t.heroSubtitle}
            </p>
            <div className="w-16 h-0.5 bg-primary-container/50 mt-4" />
          </div>
        </ScrollReveal>
      </section>

      {/* 2. Store Locator split section */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24 bg-surface">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          
          {/* Left Side: Boutique List */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <ScrollReveal className="flex flex-col gap-2">
              <h2 className="font-h2 text-3xl md:text-4xl text-forest italic font-medium leading-tight">
                {t.ourBoutiques}
              </h2>
              <p className="font-body-md text-sm text-stone-500">
                {t.locatorSubtitle}
              </p>
            </ScrollReveal>

            {/* Store List Container */}
            <div className="flex flex-col gap-6 lg:max-h-[600px] lg:overflow-y-auto pr-2 store-list">
              {stores.map((store, index) => {
                const isActive = index === activeStoreIndex;
                return (
                  <ScrollReveal key={index} delay={index * 100}>
                    <div 
                      onClick={() => handleStoreClick(index)}
                      className={`rounded-2xl p-6 shadow-card border transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                        isActive 
                          ? 'bg-cream border-primary-container/40' 
                          : 'bg-surface hover:shadow-card-hover border-transparent hover:border-stone-200/50'
                      }`}
                    >
                      {isActive && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-container" />
                      )}
                      
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className={`font-h3 text-lg md:text-xl font-semibold mb-1 transition-colors ${
                            isActive ? 'text-primary' : 'text-ink group-hover:text-primary'
                          }`}>
                            {lang === 'vi' ? store.nameVi : store.nameEn}
                          </h3>
                          <div className="flex items-center gap-1 text-secondary text-xs font-semibold">
                            <span className="material-symbols-outlined text-[14px]">location_on</span>
                            <span>{lang === 'vi' ? store.taglineVi : store.taglineEn}</span>
                          </div>
                        </div>
                        
                        <span className="bg-gold-light text-on-primary-fixed-variant font-label-caps text-[10px] px-2.5 py-1 rounded-full font-bold">
                          {t.openBadge}
                        </span>
                      </div>

                      <div className="flex flex-col gap-2 text-stone-600 font-body-md text-xs md:text-sm">
                        <div className="flex gap-2 items-start">
                          <span className="material-symbols-outlined mt-0.5 text-[16px] opacity-60">map</span>
                          <p>{lang === 'vi' ? store.addressVi : store.addressEn}</p>
                        </div>
                        <div className="flex gap-2 items-center">
                          <span className="material-symbols-outlined text-[16px] opacity-60">schedule</span>
                          <p>{store.hours} ({t.daily})</p>
                        </div>
                        <div className="flex gap-2 items-center">
                          <span className="material-symbols-outlined text-[16px] opacity-60">call</span>
                          <p>{store.phone}</p>
                        </div>
                      </div>

                      {isActive && (
                        <div className="mt-6 pt-4 border-t border-stone-200/40 flex gap-2">
                          <button 
                            onClick={(e) => handleDirections(e, lang === 'vi' ? store.nameVi : store.nameEn)}
                            className="font-label-caps text-xs text-primary hover:text-stone-700 transition-colors flex items-center gap-1 font-bold bg-transparent border-0 cursor-pointer"
                          >
                            {t.directions} 
                            <span className="material-symbols-outlined text-[12px] font-bold">arrow_forward</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          {/* Right Side: Map Area */}
          <div className="lg:col-span-7 h-[350px] sm:h-[450px] lg:h-[620px] rounded-3xl overflow-hidden shadow-float relative group border border-stone-200/40 bg-cream">
            <ScrollReveal className="w-full h-full">
              <img 
                className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-102" 
                src={stores[activeStoreIndex].mapUrl}
                alt={lang === 'vi' ? stores[activeStoreIndex].nameVi : stores[activeStoreIndex].nameEn}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/10 to-transparent pointer-events-none" />
              
              {/* Floating Action Badge */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md px-5 py-3 rounded-2xl shadow-float flex items-center gap-3 border border-white/50">
                <button 
                  onClick={(e) => handleDirections(e, lang === 'vi' ? stores[activeStoreIndex].nameVi : stores[activeStoreIndex].nameEn)}
                  className="p-2 rounded-full bg-cream hover:bg-gold-light text-primary transition-colors cursor-pointer border-0 outline-none flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-[18px]">my_location</span>
                </button>
                <div className="h-6 w-[1px] bg-stone-200" />
                <button 
                  onClick={() => onShowToast(lang === 'vi' ? 'Đang mở toàn bộ chi nhánh...' : 'Showing all locations...')}
                  className="font-label-caps text-[10px] text-ink font-bold tracking-wider bg-transparent border-0 cursor-pointer"
                >
                  {t.viewAllLocations}
                </button>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </section>

      {/* 3. Boutique Gallery (Masonry Grid style layout) */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24 border-t border-stone-200/40 bg-cream relative">
        <div className="absolute inset-0 bg-[radial-gradient(#e8e0ba_0.8px,transparent_0.8px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
        
        <div className="text-center mb-16 flex flex-col items-center space-y-2 relative z-10">
          <ScrollReveal>
            <span className="font-label-caps text-xs text-secondary mb-1 uppercase tracking-widest font-bold">
              {t.atmosphere}
            </span>
            <h2 className="font-h2 text-3xl md:text-4xl text-forest italic font-medium">
              {t.galleryTitle}
            </h2>
            <p className="font-body-md text-sm text-stone-500 max-w-xl leading-relaxed">
              {t.gallerySubtitle}
            </p>
          </ScrollReveal>
        </div>

        {/* Gallery grid matching the editorial style in layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 auto-rows-[240px] relative z-10">
          {/* Item 1: Wide representation of interior */}
          <ScrollReveal className="col-span-1 md:col-span-2 lg:col-span-2 row-span-2 rounded-3xl overflow-hidden relative group border border-stone-200/30">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src={images.interior}
              alt="Boutique interior"
            />
            <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-stone-900/0 transition-colors duration-500" />
          </ScrollReveal>
          
          {/* Item 2: Small detail croissant */}
          <ScrollReveal delay={150} className="col-span-1 rounded-3xl overflow-hidden relative group border border-stone-200/30">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src={images.classicCroissant}
              alt="Artisanal croissant"
            />
          </ScrollReveal>

          {/* Item 3: Tall customer atmosphere view */}
          <ScrollReveal delay={250} className="col-span-1 row-span-2 rounded-3xl overflow-hidden relative group border border-stone-200/30">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src={images.customer}
              alt="Boutique atmosphere entrance"
            />
          </ScrollReveal>

          {/* Item 4: Sugar dust detail */}
          <ScrollReveal delay={350} className="col-span-1 md:col-span-2 lg:col-span-1 rounded-3xl overflow-hidden relative group border border-stone-200/30">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src={images.bakerHands}
              alt="Baker hands details"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Contact Form Section */}
      <section className="bg-cream py-16 md:py-24 relative overflow-hidden border-t border-stone-200/40">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-light/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-tertiary-container/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />
        
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <ScrollReveal>
            <div className="bg-white rounded-[32px] p-8 md:p-12 shadow-float border border-white">
              <div className="text-center mb-8">
                <span className="font-label-caps text-xs text-secondary mb-1 block font-bold">
                  {t.getInTouch}
                </span>
                <h2 className="font-h2 text-2xl md:text-3xl text-primary italic font-semibold">
                  {t.formTitle}
                </h2>
                <p className="font-body-md text-xs md:text-sm text-stone-500 max-w-md mx-auto leading-relaxed mt-1">
                  {t.formSubtitle}
                </p>
              </div>

              <form onSubmit={handleFormSubmit} className="flex flex-col gap-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="relative group">
                    <label className="block font-label-caps text-[10px] text-tertiary font-bold mb-1" htmlFor="name">
                      {t.labelName}
                    </label>
                    <input 
                      type="text" 
                      id="name"
                      value={name}
                      onChange={(e) => { setName(e.target.value); if (errors.name) setErrors(prev => ({ ...prev, name: '' })); }}
                      className="w-full bg-transparent border-0 border-b-[1.5px] border-stone-300 px-0 py-2.5 font-body-md text-sm text-ink focus:outline-none focus:ring-0 focus:border-primary transition-colors placeholder:text-stone-400"
                      placeholder={t.placeholderName}
                    />
                    {errors.name && <p className="text-xs text-error mt-1">{errors.name}</p>}
                  </div>

                  {/* Email Input */}
                  <div className="relative group">
                    <label className="block font-label-caps text-[10px] text-tertiary font-bold mb-1" htmlFor="email">
                      {t.labelEmail}
                    </label>
                    <input 
                      type="email" 
                      id="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors(prev => ({ ...prev, email: '' })); }}
                      className="w-full bg-transparent border-0 border-b-[1.5px] border-stone-300 px-0 py-2.5 font-body-md text-sm text-ink focus:outline-none focus:ring-0 focus:border-primary transition-colors placeholder:text-stone-400"
                      placeholder={t.placeholderEmail}
                    />
                    {errors.email && <p className="text-xs text-error mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Inquiry Type Radio selection */}
                <div>
                  <label className="block font-label-caps text-[10px] text-tertiary font-bold mb-3 uppercase tracking-wider">
                    {t.labelInquiry}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <label className="cursor-pointer select-none">
                      <input 
                        type="radio" 
                        name="inquiry" 
                        checked={inquiry === 'general'} 
                        onChange={() => setInquiry('general')} 
                        className="sr-only"
                      />
                      <span className={`inline-block px-4 py-2 rounded-full border text-xs font-bold transition-all duration-300 ${
                        inquiry === 'general'
                          ? 'bg-gold-light text-on-primary-fixed-variant border-gold-light shadow-xs'
                          : 'bg-transparent border-stone-300 text-stone-500 hover:border-stone-400'
                      }`}>
                        {t.inquiryGeneral}
                      </span>
                    </label>
                    <label className="cursor-pointer select-none">
                      <input 
                        type="radio" 
                        name="inquiry" 
                        checked={inquiry === 'order'} 
                        onChange={() => setInquiry('order')} 
                        className="sr-only"
                      />
                      <span className={`inline-block px-4 py-2 rounded-full border text-xs font-bold transition-all duration-300 ${
                        inquiry === 'order'
                          ? 'bg-gold-light text-on-primary-fixed-variant border-gold-light shadow-xs'
                          : 'bg-transparent border-stone-300 text-stone-500 hover:border-stone-400'
                      }`}>
                        {t.inquiryOrder}
                      </span>
                    </label>
                    <label className="cursor-pointer select-none">
                      <input 
                        type="radio" 
                        name="inquiry" 
                        checked={inquiry === 'feedback'} 
                        onChange={() => setInquiry('feedback')} 
                        className="sr-only"
                      />
                      <span className={`inline-block px-4 py-2 rounded-full border text-xs font-bold transition-all duration-300 ${
                        inquiry === 'feedback'
                          ? 'bg-gold-light text-on-primary-fixed-variant border-gold-light shadow-xs'
                          : 'bg-transparent border-stone-300 text-stone-500 hover:border-stone-400'
                      }`}>
                        {t.inquiryFeedback}
                      </span>
                    </label>
                  </div>
                </div>

                {/* Message Textarea */}
                <div className="relative group">
                  <label className="block font-label-caps text-[10px] text-tertiary font-bold mb-1" htmlFor="message">
                    {t.labelMessage}
                  </label>
                  <textarea 
                    id="message"
                    value={message}
                    onChange={(e) => { setMessage(e.target.value); if (errors.message) setErrors(prev => ({ ...prev, message: '' })); }}
                    className="w-full bg-transparent border-0 border-b-[1.5px] border-stone-300 px-0 py-2.5 font-body-md text-sm text-ink focus:outline-none focus:ring-0 focus:border-primary transition-colors resize-none placeholder:text-stone-400"
                    placeholder={t.placeholderMessage}
                    rows={4}
                  />
                  {errors.message && <p className="text-xs text-error mt-1">{errors.message}</p>}
                </div>

                {/* Submit Button */}
                <div className="mt-4 flex justify-center">
                  <button 
                    type="submit"
                    className="px-10 py-3.5 bg-primary text-white hover:bg-forest font-label-caps text-xs uppercase rounded-full shadow-float flex items-center gap-2 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer font-bold tracking-widest"
                  >
                    {t.btnSend}
                    <span className="material-symbols-outlined text-[14px]">send</span>
                  </button>
                </div>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
export default FindUsPage;
