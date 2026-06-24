import React, { useState, useEffect } from 'react';
import type { BakeryImages } from '../services/imageService';

interface BespokePageProps {
  lang: 'vi' | 'en';
  images: BakeryImages;
  initialType: string;
  onNavigate: (page: 'home' | 'menu' | 'detail' | 'bespoke', param?: string) => void;
}

interface CustomizationState {
  occasion: 'birthday' | 'event' | 'wedding';
  flavor: 'matcha' | 'earlgrey' | 'vanilla';
  tiers: 1 | 2 | 3;
  colorTheme: string;
  message: string;
  deliveryDate: string;
  customerName: string;
  customerPhone: string;
  sticker: 'none' | 'birthday' | 'love' | 'anniversary' | 'crest';
}

export const BespokePage: React.FC<BespokePageProps> = ({
  lang,
  images,
  initialType,
}) => {
  const [step, setStep] = useState<number>(1);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [customCake, setCustomCake] = useState<CustomizationState>({
    occasion: 'birthday',
    flavor: 'matcha',
    tiers: 1,
    colorTheme: '#FCEEEF', // Blush
    message: '',
    deliveryDate: '',
    customerName: '',
    customerPhone: '',
    sticker: 'none',
  });

  const [touched, setTouched] = useState({ phone: false, date: false });
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' | 'warning' }>({
    show: false,
    message: '',
    type: 'warning',
  });

  const showToast = (msg: string, type: 'success' | 'error' | 'warning' = 'warning') => {
    setToast({ show: true, message: msg, type });
  };

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast(prev => ({ ...prev, show: false }));
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  // Sync initial type when navigated from dropdown
  useEffect(() => {
    if (initialType === 'wedding' || initialType === 'event' || initialType === 'birthday') {
      setCustomCake(prev => ({
        ...prev,
        occasion: initialType as 'birthday' | 'event' | 'wedding',
        // Auto-change default color theme based on occasion
        colorTheme: initialType === 'wedding' ? '#FDFBF7' : initialType === 'event' ? '#EDE7F6' : '#FCEEEF',
        sticker: 'none'
      }));
    }
    setStep(1);
  }, [initialType]);

  const occasions = [
    { key: 'birthday', labelVi: 'Bánh Sinh Nhật', labelEn: 'Birthday Cakes', icon: 'cake', descVi: 'Vui nhộn, màu sắc, cắm nến ngọt ngào', descEn: 'Vibrant, colorful, and candle-lit celebrations' },
    { key: 'event', labelVi: 'Bánh Sự Kiện', labelEn: 'Event Cakes', icon: 'celebration', descVi: 'Trang trọng, thiết kế thương hiệu hoặc chủ đề', descEn: 'Corporate events, parties and thematic designs' },
    { key: 'wedding', labelVi: 'Bánh Cưới', labelEn: 'Wedding Cakes', icon: 'local_florist', descVi: 'Lộng lẫy, nhiều tầng hoa tươi, viền vàng kim', descEn: 'Magnificent multi-tier floral and gold leaf classics' },
  ] as const;

  const flavors = [
    { key: 'matcha', labelVi: 'Matcha Dream', labelEn: 'Matcha Dream', color: '#D5E7DE', descVi: 'Trà xanh Uji, kem phô mai béo ngậy', descEn: 'Uji matcha, rich velvet cream cheese' },
    { key: 'earlgrey', labelVi: 'Earl Grey & Fig', labelEn: 'Earl Grey & Fig', color: '#E2D8C9', descVi: 'Trà đen bá tước thơm dịu, nhân sung ngọt', descEn: 'Bergamot black tea infused base, fig compote' },
    { key: 'vanilla', labelVi: 'Vanilla Pearl', labelEn: 'Vanilla Pearl', color: '#FDFBF7', descVi: 'Vani Madagascar thượng hạng, kem sữa ngọt', descEn: 'Madagascar vanilla bean, organic sweet milk cream' },
  ] as const;

  const colorThemes = [
    { nameVi: 'Hồng Phấn', nameEn: 'Blush Pink', hex: '#FCEEEF' },
    { nameVi: 'Kem Ngọc Trai', nameEn: 'Pearl Cream', hex: '#FDFBF7' },
    { nameVi: 'Tím Oải Hương', nameEn: 'Lavender Frost', hex: '#EDE7F6' },
    { nameVi: 'Xanh Sage', nameEn: 'Sage Green', hex: '#E6EFEA' },
    { nameVi: 'Vàng Hoàng Kim', nameEn: 'Soft Gold', hex: '#F9F1D6' },
  ];

  const stickers = [
    { key: 'none', labelVi: 'Không topper', labelEn: 'No Topper', emoji: '✖' },
    { key: 'birthday', labelVi: 'Mừng Sinh Nhật', labelEn: 'Happy Birthday', emoji: '🎂' },
    { key: 'love', labelVi: 'Trái Tim Gỗ', labelEn: 'I Love You', emoji: '❤️' },
    { key: 'anniversary', labelVi: 'Ngôi Sao Kỷ Niệm', labelEn: 'Happy Anniversary', emoji: '⭐' },
    { key: 'crest', labelVi: 'Crest Mộc Vị', labelEn: 'Mộc Vị Crest', emoji: '⚜️' },
  ] as const;

  const handleOccasionChange = (key: 'birthday' | 'event' | 'wedding') => {
    setCustomCake(prev => ({
      ...prev,
      occasion: key,
      colorTheme: key === 'wedding' ? '#FDFBF7' : key === 'event' ? '#E6EFEA' : '#FCEEEF'
    }));
  };

  const handleFlavorChange = (key: 'matcha' | 'earlgrey' | 'vanilla') => {
    setCustomCake(prev => ({ ...prev, flavor: key }));
  };

  const handleTiersChange = (tiersCount: 1 | 2 | 3) => {
    setCustomCake(prev => ({ ...prev, tiers: tiersCount }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ phone: true, date: true });

    if (!customCake.customerPhone.trim()) {
      showToast(
        lang === 'vi' 
          ? 'Số điện thoại là bắt buộc. Vui lòng nhập số điện thoại liên hệ!' 
          : 'Phone number is required. Please enter your contact phone number!',
        'error'
      );
      return;
    }

    if (!customCake.deliveryDate) {
      showToast(
        lang === 'vi' 
          ? 'Vui lòng chọn ngày nhận bánh mong muốn!' 
          : 'Please select a desired delivery date!',
        'error'
      );
      return;
    }

    setShowSuccessModal(true);
    showToast(
      lang === 'vi' 
        ? 'Đặt bánh thiết kế thành công!' 
        : 'Bespoke cake order submitted successfully!',
      'success'
    );
  };

  const handleCloseSuccess = () => {
    setShowSuccessModal(false);
    setStep(1);
    setTouched({ phone: false, date: false });
    setCustomCake({
      occasion: 'birthday',
      flavor: 'matcha',
      tiers: 1,
      colorTheme: '#FCEEEF',
      message: '',
      deliveryDate: '',
      customerName: '',
      customerPhone: '',
      sticker: 'none',
    });
  };

  // Translations
  const t = {
    heroTitle: lang === 'vi' ? 'Dệt Nên Giấc Mơ Ngọt Ngào' : 'Weave Your Sweetest Dream',
    heroDesc: lang === 'vi' 
      ? 'Mỗi bữa tiệc xứng đáng có một kiệt tác riêng. Hãy cùng các nghệ nhân Mộc Vị phác thảo nên chiếc bánh thiết kế độc bản, kết hợp hương vị tinh tế cùng đường nét bay bổng đầy nghệ thuật.'
      : 'Every celebration deserves a masterpiece. Work with our artisans to craft a bespoke creation that translates your sweetest visions into an unforgettable reality, blending delicate flavors with whimsical design.',
    btnStart: lang === 'vi' ? 'Bắt Đầu Sáng Tạo' : 'Begin Your Creation',
    step: lang === 'vi' ? 'Bước' : 'Step',
    next: lang === 'vi' ? 'Bước Tiếp Theo' : 'Next Step',
    back: lang === 'vi' ? 'Quay Lại' : 'Back',
    submit: lang === 'vi' ? 'Gửi Yêu Cầu Thiết Kế' : 'Submit Bespoke Request',
    galleryTitle: lang === 'vi' ? 'Bộ Sưu Tập Ước Mơ' : 'Gallery of Dreams',
    galleryDesc: lang === 'vi'
      ? 'Tuyển tập những tác phẩm bánh thủ công bay bổng nhất, được thiết kế riêng cho những khoảnh khắc hạnh phúc trọn vẹn.'
      : 'A curated selection of our most whimsical bespoke creations, handcrafted for moments of pure joy.',
    previewTitle: lang === 'vi' ? 'Mô Phỏng Thiết Kế Bánh' : 'Interactive Cake Preview',
    stepTitles: {
      1: lang === 'vi' ? 'Dịp Đặc Biệt & Phong Cách' : 'Special Occasion & Style',
      2: lang === 'vi' ? 'Hương Vị Chủ Đạo' : 'Base Flavor Profile',
      3: lang === 'vi' ? 'Số Tầng & Kích Thước' : 'Sizing & Cake Tiers',
      4: lang === 'vi' ? 'Thông Tin Khách Hàng & Chi Tiết' : 'Customer Info & Details',
    },
    messageLabel: lang === 'vi' ? 'Lời nhắn trên bánh (tối đa 40 ký tự)' : 'Personalized message on cake (max 40 chars)',
    messagePlaceholder: lang === 'vi' ? 'Ví dụ: Chúc Mừng Sinh Nhật Lan!' : 'e.g., Happy Wedding Anniversary!',
    colorLabel: lang === 'vi' ? 'Tông màu chủ đạo' : 'Color Theme',
    dateLabel: lang === 'vi' ? 'Ngày nhận bánh mong muốn' : 'Desired Delivery Date',
    floralElegance: lang === 'vi' ? 'Bánh Hoa Sen Đá - Trắng Hồng' : 'Floral Elegance',
    rusticSage: lang === 'vi' ? 'Bánh Lá Xanh Thảo Mộc' : 'Rustic Sage Green',
    goldenMinimalism: lang === 'vi' ? 'Bánh Dát Vàng Tối Giản' : 'Golden Minimalism',
    nameLabel: lang === 'vi' ? 'Họ và tên của bạn' : 'Your Full Name',
    namePlaceholder: lang === 'vi' ? 'Nhập tên của bạn' : 'Enter your name',
    phoneLabel: lang === 'vi' ? 'Số điện thoại * (Bắt buộc)' : 'Phone Number * (Required)',
    phonePlaceholder: lang === 'vi' ? 'Nhập số điện thoại liên hệ' : 'Enter phone number',
    stickerLabel: lang === 'vi' ? 'Thêm Topper trang trí / Sticker ghi chú' : 'Add Decorative Topper / Sticker note',
  };

  // SVG rendering helper for the dynamic cake preview
  const getCakeColor = () => customCake.colorTheme;
  const getCreamColor = () => {
    if (customCake.flavor === 'matcha') return '#8EAA90'; // green cream
    if (customCake.flavor === 'earlgrey') return '#C8B2A6'; // brown/lavender cream
    return '#EFEBE4'; // vanilla cream
  };

  // Height coordinate helper based on cake tier count
  const getTopperCoordinates = () => {
    if (customCake.tiers === 3) return { bottomY: 75, topY: 48, centerCircleY: 37, textY: 40 };
    if (customCake.tiers === 2) return { bottomY: 110, topY: 82, centerCircleY: 71, textY: 74 };
    return { bottomY: 150, topY: 122, centerCircleY: 111, textY: 114 };
  };

  return (
    <div className="bg-cream/45 min-h-screen relative">
      {/* Hero Section */}
      <section className="relative min-h-[450px] md:min-h-[600px] flex items-center justify-center px-6 overflow-hidden bg-cream border-b border-stone-200/40">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center opacity-25 mix-blend-multiply select-none pointer-events-none" 
            style={{ backgroundImage: `url(${images.bespokeHeroBg})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-cream/80" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6 pt-16">
          <h1 className="font-h1 text-4xl md:text-6xl text-forest italic leading-tight">
            {t.heroTitle}
          </h1>
          <p className="font-body-lg text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            {t.heroDesc}
          </p>
          <button 
            onClick={() => document.getElementById('customizer-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary px-8 py-3.5 rounded-full font-label-caps text-xs uppercase tracking-widest inline-flex items-center gap-2 font-bold cursor-pointer border-0 shadow-md"
          >
            <span>{t.btnStart}</span>
            <span className="material-symbols-outlined text-sm">arrow_downward</span>
          </button>
        </div>

        {/* Decorative whimsical floating blurs */}
        <div className="absolute top-1/4 left-12 floating-element hidden md:block">
          <div className="w-16 h-16 rounded-full bg-blush/30 blur-2xl" />
        </div>
        <div className="absolute bottom-1/4 right-20 floating-element hidden md:block" style={{ animationDelay: '2s' }}>
          <div className="w-24 h-24 rounded-full bg-gold-light/25 blur-3xl" />
        </div>
      </section>

      {/* Main Form + Customizer Preview section */}
      <section className="py-10 md:py-24 px-4 md:px-6 max-w-[1440px] mx-auto scroll-mt-24" id="customizer-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left: Customization Steps Wizard Form */}
          <div className="order-2 lg:order-1 lg:col-span-7 bg-white rounded-3xl p-5 md:p-12 shadow-card border border-stone-100 flex flex-col justify-between min-h-[480px] lg:min-h-[520px]">
            <div>
              {/* Step indicator progress bar */}
              <div className="flex justify-between items-center mb-10 relative">
                <div className="absolute left-0 top-1/2 w-full h-[2px] bg-stone-100 -z-10" />
                <div 
                  className="absolute left-0 top-1/2 h-[2px] bg-primary -z-10 transition-all duration-500" 
                  style={{ width: `${((step - 1) / 3) * 100}%` }}
                />
                {[1, 2, 3, 4].map((num) => {
                  const isActive = step >= num;
                  const isCurrent = step === num;
                  return (
                    <button
                      key={num}
                      onClick={() => num < step && setStep(num)}
                      disabled={num > step}
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-label-caps text-xs font-bold transition-all duration-300 ${
                        isCurrent 
                          ? 'bg-primary text-white scale-110 ring-4 ring-gold-light/50' 
                          : isActive 
                            ? 'bg-[#735c00]/80 text-white cursor-pointer' 
                            : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>

              {/* Form step title */}
              <h2 className="font-h3 text-2xl text-primary italic mb-6">
                {t.step} {step}: {t.stepTitles[step as 1 | 2 | 3 | 4]}
              </h2>

              {/* Step 1: Special Occasion */}
              {step === 1 && (
                <div className="space-y-4 fade-in">
                  <div className="grid grid-cols-3 gap-3 md:gap-4">
                    {occasions.map((occ) => {
                      const isSelected = customCake.occasion === occ.key;
                      const label = lang === 'vi' ? occ.labelVi : occ.labelEn;
                      const desc = lang === 'vi' ? occ.descVi : occ.descEn;
                      return (
                        <div
                          key={occ.key}
                          onClick={() => handleOccasionChange(occ.key)}
                          className={`p-3 md:p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 h-full flex flex-col items-center justify-center text-center gap-1.5 md:gap-2 ${
                            isSelected 
                              ? 'border-primary bg-[#735c00]/5 shadow-sm' 
                              : 'border-stone-200/80 hover:border-primary-container bg-transparent'
                          }`}
                        >
                          <span className="material-symbols-outlined text-2xl md:text-3xl text-primary mb-0.5 md:mb-1">
                            {occ.icon}
                          </span>
                          <span className="font-label-caps text-[10px] md:text-xs uppercase font-bold text-forest leading-tight">
                            {label}
                          </span>
                          <span className="font-small text-[8px] md:text-[10px] text-stone-400 leading-normal hidden md:block">
                            {desc}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 2: Flavor Selection */}
              {step === 2 && (
                <div className="space-y-4 fade-in">
                  <div className="grid grid-cols-3 gap-3 md:gap-4">
                    {flavors.map((flv) => {
                      const isSelected = customCake.flavor === flv.key;
                      const label = lang === 'vi' ? flv.labelVi : flv.labelEn;
                      const desc = lang === 'vi' ? flv.descVi : flv.descEn;
                      return (
                        <div
                          key={flv.key}
                          onClick={() => handleFlavorChange(flv.key)}
                          className={`p-3 md:p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 h-full flex flex-col items-center justify-center text-center gap-1.5 md:gap-2 ${
                            isSelected 
                              ? 'border-primary bg-[#735c00]/5 shadow-sm' 
                              : 'border-stone-200/80 hover:border-primary-container bg-transparent'
                          }`}
                        >
                          {/* Colored sample circle representing flavor */}
                          <div 
                            className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-stone-200 shadow-inner mb-0.5 md:mb-1" 
                            style={{ backgroundColor: flv.color }}
                          />
                          <span className="font-label-caps text-[10px] md:text-xs uppercase font-bold text-forest leading-tight">
                            {label}
                          </span>
                          <span className="font-small text-[8px] md:text-[10px] text-stone-400 leading-normal hidden md:block">
                            {desc}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 3: Tiers & Sizing */}
              {step === 3 && (
                <div className="space-y-5 fade-in">
                  <div className="grid grid-cols-3 gap-3 md:gap-4">
                    {([1, 2, 3] as const).map((tierNum) => {
                      const isSelected = customCake.tiers === tierNum;
                      const name = lang === 'vi' ? `${tierNum} Tầng` : `${tierNum} Tier${tierNum > 1 ? 's' : ''}`;
                      const sizeDesc = tierNum === 1 ? '6" (16cm)' : tierNum === 2 ? '4"+6" (12+16cm)' : '4"+6"+8" (12+16+20cm)';
                      return (
                        <div
                          key={tierNum}
                          onClick={() => handleTiersChange(tierNum)}
                          className={`p-3 md:p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 h-full flex flex-col items-center justify-center text-center gap-1.5 md:gap-2 ${
                            isSelected 
                              ? 'border-primary bg-[#735c00]/5 shadow-sm' 
                              : 'border-stone-200/80 hover:border-primary-container bg-transparent'
                          }`}
                        >
                          {/* Mini visual representation of tiers */}
                          <div className="flex flex-col items-center gap-0.5 mb-1.5 md:mb-2 h-8 md:h-10 justify-end w-10 md:w-12">
                            {tierNum >= 3 && <div className="w-3 md:w-4 h-1.5 md:h-2 bg-stone-300 rounded-sm" />}
                            {tierNum >= 2 && <div className="w-5.5 md:w-7 h-2 md:h-2.5 bg-stone-400 rounded-sm" />}
                            <div className="w-8 md:w-10 h-2.5 md:h-3 bg-stone-500 rounded-sm" />
                          </div>
                          <span className="font-label-caps text-[10px] md:text-xs uppercase font-bold text-forest leading-tight">
                            {name}
                          </span>
                          <span className="font-small text-[8px] md:text-[10px] text-stone-400 leading-normal">
                            {sizeDesc}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 4: Customer Details & Personal Notes */}
              {step === 4 && (
                <div className="space-y-6 fade-in">
                  
                  {/* Customer Contact info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="font-label-caps text-xs text-stone-400 uppercase tracking-widest font-bold block">
                        {t.nameLabel}
                      </label>
                      <input
                        type="text"
                        value={customCake.customerName}
                        onChange={(e) => setCustomCake(prev => ({ ...prev, customerName: e.target.value }))}
                        placeholder={t.namePlaceholder}
                        className="w-full input-minimalist py-2 text-forest placeholder:text-stone-300 text-sm focus:ring-0 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="font-label-caps text-xs text-stone-400 uppercase tracking-widest font-bold block">
                        {t.phoneLabel}
                      </label>
                      <input
                        type="tel"
                        required
                        value={customCake.customerPhone}
                        onChange={(e) => setCustomCake(prev => ({ ...prev, customerPhone: e.target.value }))}
                        onBlur={() => setTouched(prev => ({ ...prev, phone: true }))}
                        placeholder={t.phonePlaceholder}
                        className="w-full input-minimalist py-2 text-forest placeholder:text-stone-300 text-sm focus:ring-0 focus:outline-none"
                        style={{ borderBottomColor: touched.phone && !customCake.customerPhone.trim() ? 'var(--color-error)' : '' }}
                      />
                    </div>
                  </div>

                  {/* Delivery date picker */}
                  <div className="space-y-2">
                    <label className="font-label-caps text-xs text-stone-400 uppercase tracking-widest font-bold block">
                      {t.dateLabel}
                    </label>
                    <input
                      type="date"
                      required
                      value={customCake.deliveryDate}
                      onChange={(e) => setCustomCake(prev => ({ ...prev, deliveryDate: e.target.value }))}
                      onBlur={() => setTouched(prev => ({ ...prev, date: true }))}
                      className="input-minimalist py-2 text-forest text-sm focus:ring-0 focus:outline-none w-full md:max-w-xs cursor-pointer"
                      style={{ borderBottomColor: touched.date && !customCake.deliveryDate ? 'var(--color-error)' : '' }}
                    />
                  </div>

                  {/* Message write-in */}
                  <div className="space-y-2">
                    <label className="font-label-caps text-xs text-stone-400 uppercase tracking-widest font-bold block">
                      {t.messageLabel}
                    </label>
                    <input
                      type="text"
                      maxLength={40}
                      value={customCake.message}
                      onChange={(e) => setCustomCake(prev => ({ ...prev, message: e.target.value }))}
                      placeholder={t.messagePlaceholder}
                      className="w-full input-minimalist py-2 text-forest placeholder:text-stone-300 text-sm focus:ring-0 focus:outline-none"
                    />
                  </div>

                  {/* Decorative Toppers selector */}
                  <div className="space-y-2">
                    <label className="font-label-caps text-xs text-stone-400 uppercase tracking-widest font-bold block mb-1">
                      {t.stickerLabel}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {stickers.map((stk) => {
                        const isSelected = customCake.sticker === stk.key;
                        const label = lang === 'vi' ? stk.labelVi : stk.labelEn;
                        return (
                          <button
                            key={stk.key}
                            type="button"
                            onClick={() => setCustomCake(prev => ({ ...prev, sticker: stk.key }))}
                            className={`px-4 py-2 rounded-xl text-xs font-body-md transition-all duration-300 cursor-pointer flex items-center gap-1.5 border ${
                              isSelected 
                                ? 'bg-primary border-primary text-white font-bold shadow-md' 
                                : 'border-stone-200 text-stone-600 hover:border-primary-container hover:text-primary bg-transparent'
                            }`}
                          >
                            <span>{stk.emoji}</span>
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Color theme selectors */}
                  <div className="space-y-2">
                    <label className="font-label-caps text-xs text-stone-400 uppercase tracking-widest font-bold block">
                      {t.colorLabel}
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {colorThemes.map((theme) => {
                        const isSelected = customCake.colorTheme === theme.hex;
                        const label = lang === 'vi' ? theme.nameVi : theme.nameEn;
                        return (
                          <button
                            key={theme.hex}
                            type="button"
                            onClick={() => setCustomCake(prev => ({ ...prev, colorTheme: theme.hex }))}
                            className={`w-8 h-8 rounded-full border border-stone-200/80 shadow-md relative transition-all duration-300 cursor-pointer ${
                              isSelected ? 'scale-115 ring-2 ring-primary ring-offset-2' : 'hover:scale-105'
                            }`}
                            style={{ backgroundColor: theme.hex }}
                            title={label}
                          >
                            {isSelected && (
                              <span className="material-symbols-outlined text-xs absolute inset-0 flex items-center justify-center text-stone-600 font-bold select-none">
                                done
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Stepper Wizard Navigation Buttons */}
            <div className="flex justify-between items-center pt-8 border-t border-stone-100 mt-10">
              <button
                onClick={() => setStep(prev => Math.max(1, prev - 1))}
                disabled={step === 1}
                className={`px-6 py-2.5 rounded-full font-label-caps text-xs uppercase tracking-wider border-1.5 transition-all flex items-center gap-1 font-bold ${
                  step === 1 
                    ? 'border-stone-200 text-stone-300 cursor-not-allowed bg-transparent' 
                    : 'border-stone-300 text-stone-600 hover:border-primary hover:text-primary cursor-pointer bg-transparent'
                }`}
              >
                <span className="material-symbols-outlined text-sm">arrow_back</span>
                <span>{t.back}</span>
              </button>

              {step < 4 ? (
                <button
                  onClick={() => setStep(prev => Math.min(4, prev + 1))}
                  className="btn-primary px-8 py-3 rounded-full font-label-caps text-xs uppercase tracking-widest inline-flex items-center gap-1.5 font-bold cursor-pointer border-0"
                >
                  <span>{t.next}</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              ) : (
                <button
                  onClick={handleFormSubmit}
                  className="bg-forest text-white hover:bg-primary px-8 py-3.5 rounded-full font-label-caps text-xs uppercase tracking-widest inline-flex items-center gap-1.5 font-bold border-0 shadow-md transition-all duration-300 cursor-pointer"
                >
                  <span>{t.submit}</span>
                  <span className="material-symbols-outlined text-sm">done_all</span>
                </button>
              )}
            </div>
          </div>

          {/* Right: Dynamic Interactive Cake Preview Simulator */}
          <div className="order-1 lg:order-2 lg:col-span-5 bg-white rounded-3xl p-5 md:p-12 shadow-card border border-stone-100 flex flex-col items-center justify-center text-center gap-4 md:gap-6 min-h-[300px] lg:min-h-[520px]">
            <h3 className="font-label-caps text-xs text-stone-400 uppercase tracking-widest font-bold">
              {t.previewTitle}
            </h3>

            {/* SVG Interactive Cake Vector illustration */}
            <div className="w-full max-w-[180px] md:max-w-[280px] aspect-[4/5] flex items-center justify-center relative">
              <svg viewBox="0 0 200 240" className="w-full h-full drop-shadow-xl overflow-visible">
                
                {/* Stand shadow */}
                <ellipse cx="100" cy="210" rx="60" ry="10" fill="#EAE6DA" opacity="0.8" />
                {/* Cake Stand */}
                <path d="M 75,200 L 85,210 L 115,210 L 125,200 Z" fill="#D4AF37" />
                <ellipse cx="100" cy="200" rx="50" ry="8" fill="#F4D068" />
                <ellipse cx="100" cy="198" rx="48" ry="6" fill="#FDFBF7" />

                {/* --- Animated group container --- */}
                <g className="interactive-cake-group">

                  {/* --- Cake Tier 1 (Base Tier) --- */}
                  <g key="tier1" className="cake-tier">
                    {/* Side */}
                    <path d="M 60,150 L 60,190 A 40,10 0 0,0 140,190 L 140,150 Z" fill={getCakeColor()} />
                    {/* Bottom cream band */}
                    <ellipse cx="100" cy="190" rx="40" ry="9" fill={getCreamColor()} opacity="0.3" />
                    {/* Top slice cream details */}
                    <ellipse cx="100" cy="150" rx="40" ry="9" fill={getCreamColor()} />
                    <ellipse cx="100" cy="148" rx="38" ry="7.5" fill={getCakeColor()} />
                  </g>

                  {/* --- Cake Tier 2 (Middle Tier) --- */}
                  {customCake.tiers >= 2 && (
                    <g key="tier2" className="cake-tier tier-enter">
                      {/* Side */}
                      <path d="M 70,110 L 70,146 A 30,8 0 0,0 130,146 L 130,110 Z" fill={getCakeColor()} />
                      {/* Bottom border cream */}
                      <ellipse cx="100" cy="146" rx="30" ry="7" fill={getCreamColor()} opacity="0.3" />
                      {/* Top surface */}
                      <ellipse cx="100" cy="110" rx="30" ry="7" fill={getCreamColor()} />
                      <ellipse cx="100" cy="108" rx="28" ry="6" fill={getCakeColor()} />
                    </g>
                  )}

                  {/* --- Cake Tier 3 (Top Tier) --- */}
                  {customCake.tiers >= 3 && (
                    <g key="tier3" className="cake-tier tier-enter">
                      {/* Side */}
                      <path d="M 80,75 L 80,107 A 20,6 0 0,0 120,107 L 120,75 Z" fill={getCakeColor()} />
                      {/* Bottom cream */}
                      <ellipse cx="100" cy="107" rx="20" ry="5.5" fill={getCreamColor()} opacity="0.3" />
                      {/* Top surface */}
                      <ellipse cx="100" cy="75" rx="20" ry="5.5" fill={getCreamColor()} />
                      <ellipse cx="100" cy="73" rx="18.5" ry="4.5" fill={getCakeColor()} />
                    </g>
                  )}

                  {/* --- Decorative Elements Based on Occasion --- */}
                  
                  {/* Wedding details: Cascading flower strings or gold specs */}
                  {customCake.occasion === 'wedding' && (
                    <g 
                      key="wedding-decor" 
                      className="cake-tier" 
                      fill="#E5C158" 
                      stroke="none"
                      transform={`translate(0, ${customCake.tiers === 3 ? 0 : customCake.tiers === 2 ? 35 : 75})`}
                    >
                      {/* Golden sparkles cascading down */}
                      <circle cx="100" cy="70" r="2.5" />
                      <circle cx="95" cy="85" r="2" />
                      <circle cx="108" cy="98" r="1.5" />
                      
                      {customCake.tiers >= 2 && (
                        <>
                          <circle cx="85" cy="115" r="2" />
                          <circle cx="120" cy="120" r="1.5" />
                          <circle cx="112" cy="135" r="2" />
                        </>
                      )}
                      
                      {customCake.tiers >= 3 && (
                        <>
                          <circle cx="75" cy="155" r="2.5" />
                          <circle cx="130" cy="160" r="1.5" />
                          <circle cx="110" cy="175" r="2" />
                        </>
                      )}
                      
                      {/* Miniature floral bouquet toppers on top */}
                      <ellipse cx="100" cy="67" rx="8" ry="4" fill="#FAFAFA" opacity="0.9" />
                      <circle cx="97" cy="65" r="3" fill="#FCEEEF" />
                      <circle cx="104" cy="66" r="3" fill="#D5E7DE" />
                    </g>
                  )}

                  {/* Birthday details: Candles and sparklers */}
                  {customCake.occasion === 'birthday' && (
                    <g 
                      key="birthday-decor" 
                      className="cake-tier"
                      transform={`translate(0, ${customCake.tiers === 3 ? 0 : customCake.tiers === 2 ? 35 : 75})`}
                    >
                      {/* Candle body */}
                      <rect x="98" y="44" width="4" height="22" fill="#735c00" rx="1" />
                      {/* Candle stripe */}
                      <line x1="98" y1="52" x2="102" y2="55" stroke="#FFFFFF" strokeWidth="1" />
                      <line x1="98" y1="58" x2="102" y2="61" stroke="#FFFFFF" strokeWidth="1" />
                      {/* Flame */}
                      <path d="M 100,32 C 102,38 103,42 100,44 C 97,42 98,38 100,32 Z" fill="#F5E6A3" opacity="0.95" />
                      <path d="M 100,36 C 101,39 101.5,41 100,43 C 98.5,41 99,39 100,36 Z" fill="#E9C349" />
                    </g>
                  )}

                  {/* Event details: Star decorations */}
                  {customCake.occasion === 'event' && (
                    <g 
                      key="event-decor" 
                      className="cake-tier"
                      transform={`translate(0, ${customCake.tiers === 3 ? 0 : customCake.tiers === 2 ? 35 : 75})`}
                    >
                      {/* Star toppers on wires */}
                      <line x1="90" y1="72" x2="80" y2="52" stroke="#D4AF37" strokeWidth="1" />
                      <polygon points="80,47 82,51 86,51 83,54 84,58 80,55 76,58 77,54 74,51 78,51" fill="#D4AF37" />
                      
                      <line x1="110" y1="72" x2="120" y2="48" stroke="#D4AF37" strokeWidth="1" />
                      <polygon points="120,43 122,47 126,47 123,50 124,54 120,51 116,54 117,50 114,47 118,47" fill="#E9C349" />
                    </g>
                  )}

                  {/* --- Dynamic Topper / Sticker --- */}
                  {customCake.sticker !== 'none' && (() => {
                    const coords = getTopperCoordinates();
                    const selectedStickerObj = stickers.find(s => s.key === customCake.sticker);
                    return (
                      <g key={customCake.sticker} className="topper-drop">
                        {/* The stick of the topper */}
                        <line 
                          x1="100" 
                          y1={coords.bottomY} 
                          x2="100" 
                          y2={coords.topY} 
                          stroke="#7F7663" 
                          strokeWidth="1.5" 
                        />
                        {/* The topper badge */}
                        <circle 
                          cx="100" 
                          cy={coords.centerCircleY} 
                          r="11" 
                          fill="#D4AF37" 
                          stroke="#FDFBF7" 
                          strokeWidth="1" 
                          className="shadow-sm"
                        />
                        <text 
                          x="100" 
                          y={coords.textY} 
                          fontSize="10" 
                          textAnchor="middle" 
                          fill="#ffffff"
                          fontWeight="bold"
                        >
                          {selectedStickerObj?.emoji}
                        </text>
                      </g>
                    );
                  })()}

                </g>
              </svg>

              {/* Dynamic message overlay */}
              {customCake.message && (
                <div className="absolute bottom-16 left-1/2 -translate-x-1/2 max-w-[180px] bg-white/90 backdrop-blur-xs py-1 px-3.5 rounded-full border border-stone-200 shadow-sm z-20">
                  <p className="font-serif italic text-[9px] text-[#735c00] truncate font-semibold">
                    "{customCake.message}"
                  </p>
                </div>
              )}
            </div>

            {/* Simulated product details info */}
            <div className="space-y-1">
              <p className="font-h3 text-lg text-forest font-semibold italic">
                {customCake.occasion === 'birthday' ? 'Bespoke Birthday Cake' : customCake.occasion === 'event' ? 'Bespoke Event Cake' : 'Bespoke Wedding Cake'}
              </p>
              <p className="font-body-md text-stone-400 text-xs uppercase tracking-widest font-semibold">
                {customCake.flavor === 'matcha' ? 'Matcha Dream' : customCake.flavor === 'earlgrey' ? 'Earl Grey & Fig' : 'Vanilla Pearl'} • {customCake.tiers} Tier{customCake.tiers > 1 ? 's' : ''}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 md:py-24 px-6 bg-cream/70 border-t border-stone-200/40">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-h2 text-3xl md:text-5xl text-forest italic font-semibold">
              {t.galleryTitle}
            </h2>
            <p className="font-body-md text-sm md:text-base text-on-surface-variant max-w-xl mx-auto leading-relaxed">
              {t.galleryDesc}
            </p>
          </div>

          {/* Asymmetric Masonry Grid */}
          <div className="masonry-grid">
            
            {/* Gallery Item 1 */}
            <div className="masonry-item rounded-3xl overflow-hidden shadow-card relative group cursor-pointer border border-stone-200/20 bg-white">
              <img 
                className="w-full h-auto object-cover transition-transform duration-750 group-hover:scale-103" 
                src={images.galleryFloral} 
                alt="Floral Elegance Custom Cake"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="font-label-caps text-xs text-white uppercase tracking-widest font-bold">
                  {t.floralElegance}
                </span>
              </div>
            </div>

            {/* Gallery Item 2 */}
            <div className="masonry-item rounded-3xl overflow-hidden shadow-card relative group cursor-pointer border border-stone-200/20 bg-white">
              <img 
                className="w-full h-auto object-cover transition-transform duration-750 group-hover:scale-103" 
                src={images.gallerySage} 
                alt="Rustic Sage Green Custom Cake"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="font-label-caps text-xs text-white uppercase tracking-widest font-bold">
                  {t.rusticSage}
                </span>
              </div>
            </div>

            {/* Gallery Item 3 */}
            <div className="masonry-item rounded-3xl overflow-hidden shadow-card relative group cursor-pointer border border-stone-200/20 bg-white">
              <img 
                className="w-full h-auto object-cover transition-transform duration-750 group-hover:scale-103" 
                src={images.galleryMinimalism} 
                alt="Golden Minimalism Custom Cake"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="font-label-caps text-xs text-white uppercase tracking-widest font-bold">
                  {t.goldenMinimalism}
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Success Modal - custom styled for the "Mộc Vị Dream" theme */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 overflow-y-auto">
          {/* Backdrop */}
          <div 
            onClick={handleCloseSuccess}
            className="fixed inset-0 bg-black/30 backdrop-blur-md transition-opacity" 
          />
          
          {/* Modal Container */}
          <div className="relative bg-white rounded-3xl max-w-lg w-full p-8 md:p-10 shadow-float border border-stone-100 z-10 glassmorphism animate-fadeIn transform transition-all duration-300">
            {/* Header: Beautiful checkmark icon */}
            <div className="flex flex-col items-center text-center space-y-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-success/15 flex items-center justify-center text-success animate-pulse">
                <span className="material-symbols-outlined text-3xl font-bold">done</span>
              </div>
              <h2 className="font-h2 text-2xl md:text-3xl text-forest italic font-semibold">
                {lang === 'vi' ? 'Đặt Bánh Thành Công!' : 'Bespoke Order Sent!'}
              </h2>
              <p className="font-body-md text-xs text-stone-500 max-w-sm">
                {lang === 'vi' 
                  ? 'Nghệ nhân Mộc Vị đã tiếp nhận yêu cầu sáng tạo của bạn. Chúng tôi sẽ thì thầm qua điện thoại trong vòng 2 giờ.'
                  : 'Mộc Vị artisans have received your creation request. We will whisper via phone call within 2 hours.'}
              </p>
            </div>

            {/* Custom summary table details */}
            <div className="bg-cream/70 rounded-2xl p-5 border border-[#e8e0ba]/35 space-y-3 text-sm font-body-md text-forest mb-8">
              <div className="flex justify-between items-center border-b border-[#e8e0ba]/20 pb-2">
                <span className="text-stone-400 text-xs font-label-caps uppercase tracking-wider">{lang === 'vi' ? 'Người đặt' : 'Name'}</span>
                <span className="font-bold text-forest">{customCake.customerName || (lang === 'vi' ? 'Khách hàng' : 'Bespoke Guest')}</span>
              </div>
              <div className="flex justify-between items-center border-b border-[#e8e0ba]/20 pb-2">
                <span className="text-stone-400 text-xs font-label-caps uppercase tracking-wider">{lang === 'vi' ? 'Điện thoại' : 'Phone'}</span>
                <span className="font-bold text-primary font-mono">{customCake.customerPhone}</span>
              </div>
              <div className="flex justify-between items-center border-b border-[#e8e0ba]/20 pb-2">
                <span className="text-stone-400 text-xs font-label-caps uppercase tracking-wider">{lang === 'vi' ? 'Dịp thiết kế' : 'Occasion'}</span>
                <span className="font-semibold text-forest">
                  {customCake.occasion === 'wedding' ? (lang === 'vi' ? 'Bánh cưới lộng lẫy' : 'Wedding masterpiece') 
                    : customCake.occasion === 'event' ? (lang === 'vi' ? 'Sự kiện trang trọng' : 'Event thematic') 
                    : (lang === 'vi' ? 'Sinh nhật vui vẻ' : 'Birthday celebration')}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-[#e8e0ba]/20 pb-2">
                <span className="text-stone-400 text-xs font-label-caps uppercase tracking-wider">{lang === 'vi' ? 'Vị bánh & Số tầng' : 'Flavor & Tiers'}</span>
                <span className="font-semibold text-forest">
                  {customCake.flavor === 'matcha' ? 'Matcha Dream' : customCake.flavor === 'earlgrey' ? 'Earl Grey & Fig' : 'Vanilla Pearl'} • {customCake.tiers} {lang === 'vi' ? 'tầng' : 'tier(s)'}
                </span>
              </div>
              {customCake.sticker !== 'none' && (
                <div className="flex justify-between items-center border-b border-[#e8e0ba]/20 pb-2">
                  <span className="text-stone-400 text-xs font-label-caps uppercase tracking-wider">{lang === 'vi' ? 'Topper trang trí' : 'Sticker Topper'}</span>
                  <span className="font-semibold text-forest flex items-center gap-1">
                    <span>{stickers.find(s => s.key === customCake.sticker)?.emoji}</span>
                    <span>{lang === 'vi' ? stickers.find(s => s.key === customCake.sticker)?.labelVi : stickers.find(s => s.key === customCake.sticker)?.labelEn}</span>
                  </span>
                </div>
              )}
              {customCake.message && (
                <div className="flex justify-between items-start border-b border-[#e8e0ba]/20 pb-2">
                  <span className="text-stone-400 text-xs font-label-caps uppercase tracking-wider">{lang === 'vi' ? 'Lời chúc' : 'Message'}</span>
                  <span className="font-serif italic text-xs text-primary font-semibold text-right max-w-[180px] break-words">"{customCake.message}"</span>
                </div>
              )}
              <div className="flex justify-between items-center">
                <span className="text-stone-400 text-xs font-label-caps uppercase tracking-wider">{lang === 'vi' ? 'Ngày nhận bánh' : 'Delivery Date'}</span>
                <span className="font-bold text-forest font-mono">{customCake.deliveryDate}</span>
              </div>
            </div>

            {/* Confirm action button */}
            <button
              type="button"
              onClick={handleCloseSuccess}
              className="btn-primary w-full py-3.5 rounded-full font-label-caps text-xs uppercase tracking-widest font-bold shadow-md cursor-pointer border-0 text-center block"
            >
              {lang === 'vi' ? 'Đồng Ý & Tiếp Tục' : 'Understand & Continue'}
            </button>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast.show && (
        <div className="fixed bottom-6 right-6 z-[100] animate-slideInUp">
          <div className={`flex items-center gap-3 px-5 py-4 rounded-2xl shadow-float border glassmorphism max-w-sm ${
            toast.type === 'error' || toast.type === 'warning'
              ? 'border-red-200/50 bg-red-50/90 text-red-800'
              : 'border-emerald-200/50 bg-emerald-50/90 text-emerald-800'
          }`}>
            <span className="material-symbols-outlined text-xl">
              {toast.type === 'error' || toast.type === 'warning' ? 'error' : 'check_circle'}
            </span>
            <div className="flex-1">
              <p className="font-body-md text-xs font-semibold leading-relaxed">
                {toast.message}
              </p>
            </div>
            <button
              onClick={() => setToast(prev => ({ ...prev, show: false }))}
              className="text-stone-400 hover:text-stone-600 transition-colors p-0.5"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
