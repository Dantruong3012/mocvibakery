import React, { useState } from 'react';
import type { BakeryImages } from '../services/imageService';
import { ScrollReveal } from '../components/ScrollReveal';

interface Workshop {
  id: string;
  nameVi: string;
  nameEn: string;
  dateVi: string;
  dateEn: string;
  time: string;
  price: number;
  badgeVi?: string;
  badgeEn?: string;
  badgeStyle?: string;
  image: string;
}

interface WorkshopPageProps {
  lang: 'vi' | 'en';
  images?: BakeryImages;
  onShowToast: (message: string) => void;
}

export const WorkshopPage: React.FC<WorkshopPageProps> = ({ lang, images: _images, onShowToast }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    attendees: '1',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const workshops: Workshop[] = [
    {
      id: 'ws-1',
      nameVi: 'Nghệ Thuật Macaron',
      nameEn: 'The Art of Macaron',
      dateVi: '15 Tháng 10',
      dateEn: 'October 15',
      time: '09:00 - 12:00',
      price: 1500000,
      badgeVi: 'MỚI',
      badgeEn: 'NEW',
      badgeStyle: 'bg-blush text-error',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3AsREOK1YO64JXm81ihFVhq4kSrF32cbgP_JMngel5ZtwvFeWfkdzMz2ZmsRo7XQca44MTa_z0DOBJqHUorLVLKpIsQ5PfHrMCbVdpjoaR6D1pUKYzrxgP5gUxnZzl_ty768YnCMhkmbn39nfES9J_Vkz1-DlbLT5jpMlqMkP4uVlucLG9dMtXeIBIv8HhwIr_qndTgfIGPjMb8sNgTZ3hQ0YZRfiRtT76RVbAFsHZ_tvQMHfBNAfH7-ZyrJMGguWd2kZY-7ZrAJB',
    },
    {
      id: 'ws-2',
      nameVi: 'Tart Trái Cây Theo Mùa',
      nameEn: 'Seasonal Fruit Tartlet',
      dateVi: '22 Tháng 10',
      dateEn: 'October 22',
      time: '14:00 - 17:00',
      price: 1200000,
      badgeVi: 'SẮP HẾT CHỖ',
      badgeEn: 'SELLING FAST',
      badgeStyle: 'bg-gold-light text-warning',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDM5f3yf00EvTTkVnqb8fOM1H8Z52BoXJ2hqAYayPJyIJXjWc6Hk3K9W6L6tTC8TECcRPm_cggCp4Sxi7fDypedQx8G-E5pERZTuEqh5aCIiPXEIQYmJ4GvV7mhZEr_hgz-ZW8caqCGNgx2DCyCQDB182hh9DW_82ZcV9pzXpsK30--xrTW2gkKqeDyKLw1eoCmwe-3_ZZNr0x47McQ3tSRid5WaYOmDDE0a7BtbTiQVjmKMJSxrzJjdcSQ9N7VMAEKWl2vXpwGNbLx',
    },
    {
      id: 'ws-3',
      nameVi: 'Masterclass: Mousse Cake',
      nameEn: 'Masterclass: Mousse Cake',
      dateVi: '05 Tháng 11',
      dateEn: 'November 5',
      time: '09:00 - 15:00',
      price: 2800000,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCN_4VtFViS3PRPGXCJw_YLQwoqSOplH3XsEAtAYdeGp9Jan501peTvNo49l428PFps0p8IGcpijcVqwwz8p5DTRAsQpYvX8ydcUt_FXdHdP0v4qQ8UIa749zz32er_drwsrmmu2RhvafrIp_apMwGsQGd1ujryxcXUqPF0yddBDid8XP3NY2emfzCKVzcAjJT5qNjhADcy_UXsGnPtCQaznjpgF1BPGeqrU_NIH1LgBhuImIh4LjAsQWCTfx1_FOIoyE0Dm12j1ttD',
    },
  ];

  const t = {
    badge: lang === 'vi' ? 'Trải Nghiệm Lớp Học' : 'The Atelier Experience',
    title: lang === 'vi' ? 'Nơi Những Đôi Tay Kể Chuyện' : 'Where Hands Tell Stories',
    subtitle: lang === 'vi' 
      ? 'Bước vào không gian sáng tạo của chúng tôi, nơi nghệ thuật làm bánh ngọt được truyền đạt qua từng cử chỉ tỉ mỉ. Khám phá niềm vui của việc nhào nặn yêu thương thành những tác phẩm nghệ thuật.'
      : 'Step into our creative sanctuary, where the poetry of pastry is passed down through meticulous gestures. Discover the joy of shaping love into edible masterpieces.',
    ctaHero: lang === 'vi' ? 'Khám Phá Lớp Học' : 'Explore Workshops',
    sectionTitle: lang === 'vi' ? 'Lịch Học Sắp Tới' : 'Upcoming Schedule',
    sectionSubtitle: lang === 'vi' ? 'Tham gia cùng chúng tôi để làm chủ những kỹ thuật làm bánh tinh tế nhất.' : 'Join us to master the most delicate baking techniques.',
    viewAll: lang === 'vi' ? 'Xem toàn bộ lịch trình' : 'View full schedule',
    register: lang === 'vi' ? 'Đăng Ký Ngay' : 'Register Now',
    registerTitle: lang === 'vi' ? 'Đăng Ký Lớp Học' : 'Register for Class',
    nameLabel: lang === 'vi' ? 'Họ và tên *' : 'Full Name *',
    emailLabel: lang === 'vi' ? 'Địa chỉ Email *' : 'Email Address *',
    phoneLabel: lang === 'vi' ? 'Số điện thoại *' : 'Phone Number *',
    attendeesLabel: lang === 'vi' ? 'Số người tham gia' : 'Number of Attendees',
    cancel: lang === 'vi' ? 'Hủy' : 'Cancel',
    confirm: lang === 'vi' ? 'Xác Nhận Đăng Ký' : 'Confirm Registration',
    invalidPhone: lang === 'vi' ? 'Vui lòng nhập số điện thoại hợp lệ.' : 'Please enter a valid phone number.',
    invalidEmail: lang === 'vi' ? 'Vui lòng nhập địa chỉ email hợp lệ.' : 'Please enter a valid email address.',
    fieldRequired: lang === 'vi' ? 'Trường này không được để trống.' : 'This field is required.',
  };

  const handleOpenBooking = (ws: Workshop) => {
    setSelectedWorkshop(ws);
    setFormData({ name: '', email: '', phone: '', attendees: '1' });
    setErrors({});
    setIsModalOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = t.fieldRequired;
    
    if (!formData.email.trim()) {
      newErrors.email = t.fieldRequired;
    } else if (!formData.email.includes('@') || !formData.email.includes('.')) {
      newErrors.email = t.invalidEmail;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = t.fieldRequired;
    } else if (!/^[0-9+\s-]{8,15}$/.test(formData.phone.trim())) {
      newErrors.phone = t.invalidPhone;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Success
    setIsModalOpen(false);
    const className = lang === 'vi' ? selectedWorkshop?.nameVi : selectedWorkshop?.nameEn;
    onShowToast(
      lang === 'vi'
        ? `Đăng ký thành công lớp "${className}" cho ${formData.name}!`
        : `Successfully registered for "${className}" for ${formData.name}!`
    );
  };

  const formatPrice = (num: number) => {
    return num.toLocaleString('vi-VN') + '₫';
  };

  return (
    <div className="pt-16 min-h-screen bg-surface">
      {/* Hero Section */}
      <section className="relative min-h-[75vh] flex items-center justify-center py-20 overflow-hidden bg-cream border-b border-stone-200/40">
        <div className="absolute inset-0 w-full h-full z-0">
          <div 
            className="w-full h-full bg-cover bg-center opacity-70 mix-blend-multiply" 
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuB5unrlWEqzsnYs3FDYwaofsIU3WXinzzNctoyZoO53dXjFS1MMMsS_DJ6MmrKbrSvEPWKEni8SkzXdMA_J81NA6J4IxldA66qvTRo6_URhvhec3mUXSkCR6uDpC5wou_u1p8JniQS3PsubbmtguNTduYW9KIYQUX541N09T6Agq94Xmv1V8sYCzua32sL7bNOVuPkrwr84mJn9wsuvHLbbZvVLl0WXkLZOmpTmMkmBwQVRYeZi_QA1xxJ-QCCirR6n4iMDpVus4zNa')` 
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-cream/20 via-transparent to-surface z-10" />
        </div>
        
        <ScrollReveal>
          <div className="relative z-20 text-center px-6 max-w-4xl mx-auto flex flex-col items-center space-y-6">
            <span className="font-label-caps text-xs text-tertiary tracking-[0.22em] uppercase font-bold">
              {t.badge}
            </span>
            <h1 className="font-display-hero text-4xl sm:text-5xl md:text-7xl text-ink italic font-semibold leading-tight drop-shadow-sm">
              {t.title}
            </h1>
            <p className="font-body-md text-sm md:text-base text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
              {t.subtitle}
            </p>
            <button 
              onClick={() => document.getElementById('workshops-grid')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3.5 bg-primary text-white hover:bg-gold-light hover:text-on-primary-container font-label-caps text-xs uppercase rounded-full shadow-float flex items-center gap-2 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer font-bold tracking-wider"
            >
              {t.ctaHero}
              <span className="material-symbols-outlined text-sm">arrow_right_alt</span>
            </button>
          </div>
        </ScrollReveal>
      </section>

      {/* Upcoming Workshops */}
      <section id="workshops-grid" className="py-20 max-w-[1440px] mx-auto px-6 md:px-8 bg-surface">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-stone-200/60 pb-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-h2 text-3xl sm:text-4xl text-forest italic font-medium">{t.sectionTitle}</h2>
            <p className="font-body-md text-sm text-secondary">{t.sectionSubtitle}</p>
          </div>
          <button 
            onClick={() => onShowToast(lang === 'vi' ? 'Bạn đang xem toàn bộ lịch trình hiện có!' : 'You are viewing all available schedules!')}
            className="inline-flex items-center gap-2 font-label-caps text-xs text-tertiary hover:text-primary transition-colors mt-4 md:mt-0 font-bold bg-transparent border-0 cursor-pointer"
          >
            {t.viewAll}
            <span className="material-symbols-outlined text-[16px]">trending_flat</span>
          </button>
        </div>

        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {workshops.map((ws) => (
              <div 
                key={ws.id}
                onClick={() => handleOpenBooking(ws)}
                className="bg-cream rounded-2xl shadow-card overflow-hidden group cursor-pointer border border-stone-200/30 card-hover-effect flex flex-col h-full"
              >
                <div className="relative h-64 overflow-hidden bg-stone-100">
                  <img 
                    className="w-full h-full object-cover img-zoom" 
                    src={ws.image}
                    alt={lang === 'vi' ? ws.nameVi : ws.nameEn}
                  />
                  {((lang === 'vi' && ws.badgeVi) || (lang === 'en' && ws.badgeEn)) && (
                    <div className="absolute top-4 left-4">
                      <span className={`font-label-caps text-[10px] uppercase font-bold tracking-wider px-3 py-1.5 rounded-full shadow-sm ${ws.badgeStyle}`}>
                        {lang === 'vi' ? ws.badgeVi : ws.badgeEn}
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-h3 text-xl text-ink font-semibold mb-3">
                      {lang === 'vi' ? ws.nameVi : ws.nameEn}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-secondary text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-sm">calendar_today</span>
                        {lang === 'vi' ? ws.dateVi : ws.dateEn}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-sm">schedule</span>
                        {ws.time}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center mt-8 pt-4 border-t border-stone-200/50">
                    <span className="font-body-md text-base text-primary font-bold">
                      {formatPrice(ws.price)}
                    </span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleOpenBooking(ws); }}
                      className="text-primary hover:text-forest font-label-caps text-xs uppercase font-bold tracking-wider transition-colors cursor-pointer bg-transparent border-0"
                    >
                      {t.register}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Booking Form Modal */}
      {isModalOpen && selectedWorkshop && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Glass Overlay */}
          <div 
            onClick={() => setIsModalOpen(false)}
            className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm transition-opacity" 
          />
          
          {/* Modal Container */}
          <div className="relative w-full max-w-lg bg-cream rounded-3xl p-6 md:p-8 shadow-card-hover border border-stone-200/60 z-10 animate-fadeIn overflow-y-auto max-h-[90vh]">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-stone-400 hover:text-stone-700 cursor-pointer bg-transparent border-0"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <h3 className="font-h3 text-2xl text-forest font-semibold mb-1">
              {t.registerTitle}
            </h3>
            <p className="font-body-md text-sm text-secondary mb-6">
              {lang === 'vi' ? selectedWorkshop.nameVi : selectedWorkshop.nameEn} — {lang === 'vi' ? selectedWorkshop.dateVi : selectedWorkshop.dateEn} ({selectedWorkshop.time})
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-5">
              {/* Full Name */}
              <div className="artisan-input-wrapper">
                <input 
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder=" "
                  className={`artisan-input ${errors.name ? 'input-error' : ''}`}
                />
                <label className="artisan-label">{t.nameLabel}</label>
                {errors.name && <p className="text-xs text-error mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="artisan-input-wrapper">
                <input 
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder=" "
                  className={`artisan-input ${errors.email ? 'input-error' : ''}`}
                />
                <label className="artisan-label">{t.emailLabel}</label>
                {errors.email && <p className="text-xs text-error mt-1">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div className="artisan-input-wrapper">
                <input 
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder=" "
                  className={`artisan-input ${errors.phone ? 'input-error' : ''}`}
                />
                <label className="artisan-label">{t.phoneLabel}</label>
                {errors.phone && <p className="text-xs text-error mt-1">{errors.phone}</p>}
              </div>

              {/* Number of Attendees */}
              <div className="flex flex-col gap-1.5">
                <label className="font-label-caps text-xs text-secondary font-bold uppercase tracking-wider">
                  {t.attendeesLabel}
                </label>
                <div className="relative">
                  <select 
                    name="attendees"
                    value={formData.attendees}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border-b-1.5 border-stone-200 py-2.5 font-body-md text-sm text-forest focus:outline-none focus:border-primary cursor-pointer appearance-none"
                  >
                    <option value="1">1 {lang === 'vi' ? 'người' : 'person'}</option>
                    <option value="2">2 {lang === 'vi' ? 'người' : 'people'}</option>
                    <option value="3">3 {lang === 'vi' ? 'người' : 'people'}</option>
                    <option value="4">4 {lang === 'vi' ? 'người' : 'people'}</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-2 top-2 pointer-events-none text-stone-400">
                    expand_more
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-6">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2.5 rounded-full border border-stone-300 text-stone-600 font-label-caps text-xs uppercase font-bold hover:bg-stone-50 cursor-pointer bg-transparent"
                >
                  {t.cancel}
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-primary text-white font-label-caps text-xs uppercase font-bold hover:bg-forest shadow-float transition-all cursor-pointer"
                >
                  {t.confirm}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
