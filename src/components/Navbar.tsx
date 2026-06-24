import React, { useState, useEffect, useRef } from 'react';
import logo from '../assets/logo.svg';

interface NavbarProps {
  lang: 'vi' | 'en';
  onChangeLang: (lang: 'vi' | 'en') => void;
  onNavigate: (page: 'home' | 'menu' | 'detail' | 'bespoke' | 'cart' | 'checkout' | 'workshop' | 'story' | 'findus', category?: string) => void;
  currentPage: 'home' | 'menu' | 'detail' | 'bespoke' | 'cart' | 'checkout' | 'workshop' | 'story' | 'findus';
  cartCount: number;
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onChangeLang, onNavigate, currentPage, cartCount, onOpenAdmin }) => {
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const prevCount = useRef(cartCount);

  useEffect(() => {
    if (cartCount > prevCount.current) {
      setShouldAnimate(true);
      const timer = setTimeout(() => setShouldAnimate(false), 500);
      return () => clearTimeout(timer);
    }
    prevCount.current = cartCount;
  }, [cartCount]);

  const menuTranslations = {
    pastries: lang === 'vi' ? 'Bánh Ngọt' : 'Pastries',
    bespokeCakes: lang === 'vi' ? 'Bánh Thiết Kế' : 'Bespoke Cakes',
    workshops: lang === 'vi' ? 'Học Làm Bánh' : 'Workshops',
    ourStory: lang === 'vi' ? 'Về Chúng Tôi' : 'Our Story',
    findUs: lang === 'vi' ? 'Tìm Cửa Hàng' : 'Find Us',
  };

  const categories = [
    { key: 'all', label: lang === 'vi' ? 'Tất cả' : 'All' },
    { key: 'mousse', label: 'Mousse' },
    { key: 'macaron', label: 'Macaron' },
    { key: 'cake', label: lang === 'vi' ? 'Bánh Kem' : 'Cakes' },
    { key: 'cheesecake', label: 'Cheesecake' },
    { key: 'seasonal', label: lang === 'vi' ? 'Theo Mùa' : 'Seasonal' },
  ];

  const bespokeCategories = [
    { key: 'birthday', label: lang === 'vi' ? 'Bánh Sinh Nhật' : 'Birthday Cakes' },
    { key: 'event', label: lang === 'vi' ? 'Bánh Sự Kiện' : 'Event Cakes' },
    { key: 'wedding', label: lang === 'vi' ? 'Bánh Cưới' : 'Wedding Cakes' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50">
      {/* Navbar Background & Blur Wrapper */}
      <div className="absolute inset-0 bg-surface/85 backdrop-blur-md shadow-float -z-10" />
      
      <div className="relative flex justify-between items-center w-full px-6 md:px-8 py-4 max-w-[1440px] mx-auto">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 font-h2 text-xl md:text-2xl italic text-primary font-bold cursor-pointer bg-transparent border-0 outline-none"
        >
          <img src={logo} className="w-8 h-8 object-contain" alt="Mộc Vị Logo" />
          <span>Mộc Vị Bakery</span>
        </button>
        <div className="hidden md:flex space-x-6 items-center">
          {/* Pastries Menu with Dropdown */}
          <div className="relative group py-2">
            <button
              onClick={() => onNavigate('menu')}
              className={`font-body-md text-sm uppercase tracking-wider transition-colors duration-300 pb-1 cursor-pointer bg-transparent border-0 outline-none flex items-center gap-0.5 ${currentPage === 'menu' ? 'text-primary border-b-2 border-primary font-bold' : 'text-secondary hover:text-primary'}`}
            >
              <span>{menuTranslations.pastries}</span>
              <span className="material-symbols-outlined text-xs select-none transition-transform duration-300 group-hover:rotate-180">
                expand_more
              </span>
            </button>
            {/* Dropdown Menu */}
            <div className="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-card border border-stone-100 p-2 w-48 text-left transition-all duration-300 origin-top-left z-50 invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 pointer-events-none group-hover:pointer-events-auto before:content-[''] before:absolute before:-top-3 before:left-0 before:right-0 before:h-3">
              <div className="py-1 font-body-md">
                {categories.map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => onNavigate('menu', cat.key)}
                    className="w-full text-left block px-4 py-2 hover:bg-stone-50 rounded-lg text-sm text-secondary hover:text-primary transition-colors cursor-pointer bg-transparent border-0 font-body-md"
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bespoke Cakes Menu with Dropdown */}
          <div className="relative group py-2">
            <button
              onClick={() => onNavigate('bespoke', 'birthday')}
              className={`font-body-md text-sm uppercase tracking-wider transition-colors duration-300 pb-1 cursor-pointer bg-transparent border-0 outline-none flex items-center gap-0.5 ${currentPage === 'bespoke' ? 'text-primary border-b-2 border-primary font-bold' : 'text-secondary hover:text-primary'}`}
            >
              <span>{menuTranslations.bespokeCakes}</span>
              <span className="material-symbols-outlined text-xs select-none transition-transform duration-300 group-hover:rotate-180">
                expand_more
              </span>
            </button>
            {/* Dropdown Menu */}
            <div className="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-card border border-stone-100 p-2 w-48 text-left transition-all duration-300 origin-top-left z-50 invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 pointer-events-none group-hover:pointer-events-auto before:content-[''] before:absolute before:-top-3 before:left-0 before:right-0 before:h-3">
              <div className="py-1 font-body-md">
                {bespokeCategories.map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => onNavigate('bespoke', cat.key)}
                    className="w-full text-left block px-4 py-2 hover:bg-stone-50 rounded-lg text-sm text-secondary hover:text-primary transition-colors cursor-pointer bg-transparent border-0 font-body-md"
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('workshop')}
            className={`font-body-md text-sm uppercase tracking-wider transition-colors duration-300 pb-1 cursor-pointer bg-transparent border-0 outline-none ${
              currentPage === 'workshop' 
                ? 'text-primary border-b-2 border-primary font-bold' 
                : 'text-secondary hover:text-primary'
            }`}
          >
            {menuTranslations.workshops}
          </button>
          <button 
            onClick={() => onNavigate('story')}
            className={`font-body-md text-sm uppercase tracking-wider transition-colors duration-300 pb-1 cursor-pointer bg-transparent border-0 outline-none ${
              currentPage === 'story' 
                ? 'text-primary border-b-2 border-primary font-bold' 
                : 'text-secondary hover:text-primary'
            }`}
          >
            {menuTranslations.ourStory}
          </button>
          <button 
            onClick={() => onNavigate('findus')}
            className={`font-body-md text-sm uppercase tracking-wider transition-colors duration-300 pb-1 cursor-pointer bg-transparent border-0 outline-none ${
              currentPage === 'findus' 
                ? 'text-primary border-b-2 border-primary font-bold' 
                : 'text-secondary hover:text-primary'
            }`}
          >
            {menuTranslations.findUs}
          </button>

          {/* Admin button — desktop */}
          <button
            onClick={onOpenAdmin}
            className="flex items-center gap-1.5 font-label-caps text-xs font-bold uppercase tracking-wider text-white bg-[#1C3A2E] hover:bg-[#735c00] px-3 py-1.5 rounded-full transition-all duration-300 cursor-pointer border-0 outline-none"
          >
            <span className="material-symbols-outlined text-sm leading-none">admin_panel_settings</span>
            Admin
          </button>
        </div>
        <div className="flex items-center space-x-4">
          {/* Language Switcher */}
          <div className="flex items-center gap-1 text-xs font-mono border border-outline-variant/60 rounded-full px-2.5 py-1 bg-white/50">
            <button
              onClick={() => onChangeLang('vi')}
              className={`hover:text-primary transition-colors cursor-pointer font-bold ${lang === 'vi' ? 'text-primary' : 'text-stone-400'}`}
            >
              VI
            </button>
            <span className="text-stone-300">|</span>
            <button
              onClick={() => onChangeLang('en')}
              className={`hover:text-primary transition-colors cursor-pointer font-bold ${lang === 'en' ? 'text-primary' : 'text-stone-400'}`}
            >
              EN
            </button>
          </div>

          <button className="hover:opacity-80 transition-all duration-300 ease-in-out text-primary cursor-pointer bg-transparent border-0">
            <span className="material-symbols-outlined text-xl">search</span>
          </button>
          <button 
            onClick={() => onNavigate('cart')}
            className={`hover:opacity-80 text-primary relative cursor-pointer bg-transparent border-0 outline-none flex items-center transition-all duration-300 ease-in-out scale-95 ${
              currentPage === 'cart' ? 'border-b-2 border-primary pb-0.5 font-bold' : ''
            }`}
          >
            <span className={`material-symbols-outlined text-xl inline-block ${
              shouldAnimate 
                ? 'animate-cartPop' 
                : cartCount > 0 
                  ? 'animate-cartIdle' 
                  : ''
            }`}>
              shopping_bag
            </span>
            {cartCount > 0 && (
              <span className={`absolute -top-1 -right-1.5 bg-gold-light text-ink text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-bold ${
                shouldAnimate ? 'animate-badgePop' : ''
              }`}>
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden text-primary cursor-pointer bg-transparent border-0 outline-none flex items-center"
            aria-label="Menu"
          >
            <span className="material-symbols-outlined text-xl">menu</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden animate-fadeIn">
          {/* Backdrop */}
          <div 
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute inset-0 bg-stone-900/35 backdrop-blur-xs" 
          />
          
          {/* Drawer Content */}
          <div className="absolute top-0 right-0 h-full w-[280px] bg-cream shadow-2xl p-6 flex flex-col justify-between border-l border-stone-200/50 z-50">
            <div>
              {/* Header */}
              <div className="flex justify-between items-center mb-8 border-b border-stone-100 pb-4">
                <div className="flex items-center gap-2">
                  <img src={logo} className="w-6 h-6 object-contain" alt="Mộc Vị Logo" />
                  <span className="font-serif italic text-primary text-xl font-bold">Mộc Vị Bakery</span>
                </div>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-stone-400 hover:text-stone-700 cursor-pointer bg-transparent border-0 outline-none"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              {/* Navigation Links */}
              <div className="space-y-6 flex flex-col items-start">
                <button 
                  onClick={() => { onNavigate('home'); setIsMobileMenuOpen(false); }}
                  className={`font-body-md text-base uppercase tracking-wider text-left bg-transparent border-0 cursor-pointer outline-none w-full py-1 ${
                    currentPage === 'home' ? 'text-primary font-bold border-l-2 border-primary pl-3' : 'text-secondary hover:text-primary pl-3'
                  }`}
                >
                  {lang === 'vi' ? 'Trang Chủ' : 'Home'}
                </button>
                
                <button 
                  onClick={() => { onNavigate('menu'); setIsMobileMenuOpen(false); }}
                  className={`font-body-md text-base uppercase tracking-wider text-left bg-transparent border-0 cursor-pointer outline-none w-full py-1 ${
                    currentPage === 'menu' ? 'text-primary font-bold border-l-2 border-primary pl-3' : 'text-secondary hover:text-primary pl-3'
                  }`}
                >
                  {menuTranslations.pastries}
                </button>

                <button 
                  onClick={() => { onNavigate('bespoke', 'birthday'); setIsMobileMenuOpen(false); }}
                  className={`font-body-md text-base uppercase tracking-wider text-left bg-transparent border-0 cursor-pointer outline-none w-full py-1 ${
                    currentPage === 'bespoke' ? 'text-primary font-bold border-l-2 border-primary pl-3' : 'text-secondary hover:text-primary pl-3'
                  }`}
                >
                  {menuTranslations.bespokeCakes}
                </button>

                <button 
                  onClick={() => { onNavigate('workshop'); setIsMobileMenuOpen(false); }}
                  className={`font-body-md text-base uppercase tracking-wider text-left bg-transparent border-0 cursor-pointer outline-none w-full py-1 ${
                    currentPage === 'workshop' ? 'text-primary font-bold border-l-2 border-primary pl-3' : 'text-secondary hover:text-primary pl-3'
                  }`}
                >
                  {menuTranslations.workshops}
                </button>

                <button 
                  onClick={() => { onNavigate('story'); setIsMobileMenuOpen(false); }}
                  className={`font-body-md text-base uppercase tracking-wider text-left bg-transparent border-0 cursor-pointer outline-none w-full py-1 ${
                    currentPage === 'story' ? 'text-primary font-bold border-l-2 border-primary pl-3' : 'text-secondary hover:text-primary pl-3'
                  }`}
                >
                  {menuTranslations.ourStory}
                </button>

                <button 
                  onClick={() => { onNavigate('findus'); setIsMobileMenuOpen(false); }}
                  className={`font-body-md text-base uppercase tracking-wider text-left bg-transparent border-0 cursor-pointer outline-none w-full py-1 ${
                    currentPage === 'findus' ? 'text-primary font-bold border-l-2 border-primary pl-3' : 'text-secondary hover:text-primary pl-3'
                  }`}
                >
                  {menuTranslations.findUs}
                </button>

                {/* Admin — mobile */}
                <button
                  onClick={() => { onOpenAdmin(); setIsMobileMenuOpen(false); }}
                  className="flex items-center gap-2 font-body-md text-base uppercase tracking-wider text-left cursor-pointer outline-none w-full py-1 pl-3 text-[#1C3A2E] hover:text-[#735c00] bg-transparent border-0 font-bold"
                >
                  <span className="material-symbols-outlined text-base leading-none">admin_panel_settings</span>
                  Admin
                </button>
              </div>
            </div>

            {/* Bottom Section - Language */}
            <div className="border-t border-stone-200/60 pt-6 flex flex-col gap-4">
              <div className="flex items-center gap-3 text-sm font-mono">
                <span className="text-secondary text-xs uppercase tracking-wider font-label-caps">{lang === 'vi' ? 'Ngôn ngữ:' : 'Language:'}</span>
                <button
                  onClick={() => { onChangeLang('vi'); setIsMobileMenuOpen(false); }}
                  className={`cursor-pointer font-bold outline-none bg-transparent border-0 ${lang === 'vi' ? 'text-primary' : 'text-stone-400'}`}
                >
                  VI
                </button>
                <span className="text-stone-300">|</span>
                <button
                  onClick={() => { onChangeLang('en'); setIsMobileMenuOpen(false); }}
                  className={`cursor-pointer font-bold outline-none bg-transparent border-0 ${lang === 'en' ? 'text-primary' : 'text-stone-400'}`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
