import React, { useState } from 'react';
import type { CartItem } from '../types';
import logo from '../assets/logo.svg';

interface CheckoutPageProps {
  lang: 'vi' | 'en';
  cartItems: CartItem[];
  discountPercent: number;
  onNavigate: (page: 'home' | 'menu' | 'detail' | 'bespoke' | 'cart' | 'checkout', param?: string) => void;
  onPlaceOrder: () => void;
}

interface FormState {
  email: string;
  fname: string;
  lname: string;
  address: string;
  city: string;
  zip: string;
  phone: string;
  payment: 'credit' | 'bank' | 'wallet';
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  lang,
  cartItems,
  discountPercent,
  onNavigate,
  onPlaceOrder,
}) => {
  const [form, setForm] = useState<FormState>({
    email: '',
    fname: '',
    lname: '',
    address: '',
    city: '',
    zip: '',
    phone: '',
    payment: 'credit',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderCode, setOrderCode] = useState('');

  // Translations
  const t = {
    backToCart: lang === 'vi' ? 'QUAY LẠI GIỎ HÀNG' : 'RETURN TO CART',
    shippingTitle: lang === 'vi' ? 'Thông Tin Giao Hàng' : 'Shipping Details',
    stepShipping: lang === 'vi' ? 'Giao Hàng' : 'Shipping',
    stepPayment: lang === 'vi' ? 'Thanh Toán' : 'Payment',
    stepReview: lang === 'vi' ? 'Xác Nhận' : 'Review',
    
    // Labels
    emailLabel: lang === 'vi' ? 'Địa chỉ Email *' : 'Email Address *',
    fnameLabel: lang === 'vi' ? 'Tên *' : 'First Name *',
    lnameLabel: lang === 'vi' ? 'Họ *' : 'Last Name *',
    addressLabel: lang === 'vi' ? 'Địa chỉ giao hàng *' : 'Street Address *',
    cityLabel: lang === 'vi' ? 'Thành phố *' : 'City *',
    zipLabel: lang === 'vi' ? 'Mã bưu điện (Tùy chọn)' : 'Postal Code (Optional)',
    phoneLabel: lang === 'vi' ? 'Số điện thoại * (Bắt buộc)' : 'Phone Number * (Required)',
    
    // Validation Errors
    errEmail: lang === 'vi' ? 'Vui lòng nhập email hợp lệ' : 'Please enter a valid email address',
    errRequired: lang === 'vi' ? 'Trường này là bắt buộc' : 'This field is required',
    errPhone: lang === 'vi' ? 'Số điện thoại là bắt buộc' : 'Phone number is required',

    // Payment Methods
    paymentTitle: lang === 'vi' ? 'Phương Thức Thanh Toán' : 'Payment Method',
    payCredit: lang === 'vi' ? 'Thẻ Tín Dụng' : 'Credit Card',
    payCreditDesc: 'Visa, Mastercard',
    payBank: lang === 'vi' ? 'Chuyển Khoản' : 'Bank Transfer',
    payBankDesc: lang === 'vi' ? 'Chuyển khoản trực tiếp' : 'Direct routing',
    payWallet: lang === 'vi' ? 'Ví Điện Tử' : 'E-Wallet',
    payWalletDesc: 'Apple Pay, Google Pay',

    // Order Summary
    summaryTitle: lang === 'vi' ? 'Đơn Hàng Của Bạn' : 'Your Order',
    subtotal: lang === 'vi' ? 'Tạm tính' : 'Subtotal',
    discount: lang === 'vi' ? 'Khuyến mãi' : 'Discount',
    shipping: lang === 'vi' ? 'Phí giao hàng' : 'Shipping',
    shippingFree: lang === 'vi' ? 'Miễn phí' : 'Free',
    grandTotal: lang === 'vi' ? 'Tổng cộng' : 'Total',
    btnPlaceOrder: lang === 'vi' ? 'XÁC NHẬN ĐẶT HÀNG' : 'PLACE ORDER',
    secureText: lang === 'vi' ? 'Thanh toán bảo mật mã hóa' : 'Secure encrypted checkout',
    currency: '₫',

    // Success Modal
    successTitle: lang === 'vi' ? 'Đặt Hàng Thành Công!' : 'Order Placed Successfully!',
    successDesc: lang === 'vi' 
      ? 'Cảm ơn bạn đã lựa chọn Mộc Vị Bakery. Đơn hàng của bạn đang được các nghệ nhân chuẩn bị bằng cả trái tim.' 
      : 'Thank you for choosing Mộc Vị Bakery. Your order is being prepared by our artisans with love.',
    successCodeLabel: lang === 'vi' ? 'Mã đơn hàng:' : 'Order Code:',
    successContact: lang === 'vi'
      ? 'Chúng tôi sẽ gọi điện thoại liên hệ với bạn trong vòng 15 phút tới để xác nhận giao hàng.'
      : 'We will call you within the next 15 minutes to confirm delivery details.',
    successHomeBtn: lang === 'vi' ? 'Quay Lại Trang Chủ' : 'Return to Home',
  };

  const formatPrice = (amount: number) => {
    return amount.toLocaleString('vi-VN') + t.currency;
  };

  // Calculations
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = Math.round(subtotal * (discountPercent / 100));
  const grandTotal = Math.max(0, subtotal - discountAmount);

  // Validation helper
  const validateField = (name: keyof FormState, value: string): string => {
    if (name === 'phone') {
      if (!value.trim()) return t.errPhone;
      // Regex for phone number: numbers and common symbols, 9-11 digits
      const phoneRegex = /^[0-9+\s-]{9,12}$/;
      if (!phoneRegex.test(value.trim())) {
        return lang === 'vi' ? 'Số điện thoại không hợp lệ (9-12 chữ số)' : 'Invalid phone number (9-12 digits)';
      }
    } else if (name === 'email') {
      if (!value.trim()) return t.errRequired;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value.trim())) return t.errEmail;
    } else if (name !== 'zip' && name !== 'payment') {
      if (!value.trim()) return t.errRequired;
    }
    return '';
  };

  const handleChange = (name: keyof FormState, value: string) => {
    setForm(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const errorMsg = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: errorMsg }));
    }
  };

  const handleBlur = (name: keyof FormState) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    const errorMsg = validateField(name, form[name]);
    setErrors(prev => ({ ...prev, [name]: errorMsg }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors: Partial<Record<keyof FormState, string>> = {};
    let hasError = false;

    Object.keys(form).forEach((key) => {
      const field = key as keyof FormState;
      const errorMsg = validateField(field, form[field]);
      if (errorMsg) {
        newErrors[field] = errorMsg;
        hasError = true;
      }
    });

    setErrors(newErrors);
    // Mark all as touched
    const newTouched: Partial<Record<keyof FormState, boolean>> = {};
    Object.keys(form).forEach((key) => {
      newTouched[key as keyof FormState] = true;
    });
    setTouched(newTouched);

    if (hasError) {
      // Scroll to the first error
      const firstErrorKey = Object.keys(newErrors)[0];
      const element = document.getElementById(firstErrorKey);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.focus();
      }
      return;
    }

    // Success! Generate order code
    const randCode = `MV-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderCode(randCode);
    setShowSuccess(true);
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
    onPlaceOrder();
  };

  return (
    <div className="bg-cream/45 min-h-screen flex flex-col">
      {/* Minimalist Checkout Header */}
      <header className="w-full py-6 px-4 md:px-8 border-b border-stone-200/50 max-w-[1440px] mx-auto bg-surface-container-lowest z-10 relative flex justify-between items-center">
        <button
          onClick={() => onNavigate('cart')}
          className="group flex items-center gap-1.5 text-stone-400 hover:text-primary transition-colors duration-300 bg-transparent border-0 cursor-pointer outline-none"
        >
          <span className="material-symbols-outlined text-[20px] group-hover:-translate-x-0.5 transition-transform duration-300">
            arrow_back
          </span>
          <span className="font-label-caps text-xs uppercase tracking-widest font-bold">
            {t.backToCart}
          </span>
        </button>
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 font-h2 text-xl md:text-2xl italic text-primary font-bold bg-transparent border-0 cursor-pointer outline-none"
        >
          <img src={logo} className="w-8 h-8 object-contain" alt="Mộc Vị Logo" />
          <span>Mộc Vị Bakery</span>
        </button>
        <div className="w-24 hidden md:block"></div> {/* Spacer for centering */}
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full max-w-[1440px] mx-auto px-4 md:px-8 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 relative items-start">
          
          {/* Left Column: Process & Forms */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-10">
            
            {/* Progress Indicator */}
            <div className="flex items-center w-full max-w-md mx-auto lg:mx-0">
              <div className="flex flex-col items-center gap-1.5 flex-1">
                <div className="w-6 h-6 rounded-full bg-forest text-white flex items-center justify-center font-label-caps text-[10px] font-bold">
                  1
                </div>
                <span className="font-label-caps text-[10px] uppercase font-bold tracking-widest text-forest">
                  {t.stepShipping}
                </span>
              </div>
              <div className="h-[1.5px] bg-[#735c00]/30 flex-1 -mt-4" />
              <div className="flex flex-col items-center gap-1.5 flex-1">
                <div className="w-6 h-6 rounded-full border border-[#735c00]/30 text-stone-400 flex items-center justify-center font-label-caps text-[10px] font-bold">
                  2
                </div>
                <span className="font-label-caps text-[10px] uppercase font-bold tracking-widest text-stone-400">
                  {t.stepPayment}
                </span>
              </div>
              <div className="h-[1.5px] bg-stone-200 flex-1 -mt-4" />
              <div className="flex flex-col items-center gap-1.5 flex-1">
                <div className="w-6 h-6 rounded-full border border-stone-200 text-stone-300 flex items-center justify-center font-label-caps text-[10px] font-bold">
                  3
                </div>
                <span className="font-label-caps text-[10px] uppercase font-bold tracking-widest text-stone-300">
                  {t.stepReview}
                </span>
              </div>
            </div>

            {/* Shipping Form Section */}
            <section className="bg-white rounded-3xl p-6 md:p-8 shadow-card border border-stone-100/50">
              <h1 className="font-h3 text-2xl text-forest italic mb-8 font-semibold">
                {t.shippingTitle}
              </h1>
              
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                
                {/* Email */}
                <div className="artisan-input-wrapper md:col-span-2">
                  <input 
                    id="email" 
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    className={`artisan-input ${errors.email ? 'input-error' : ''}`}
                    placeholder=" "
                  />
                  <label className="artisan-label" htmlFor="email">{t.emailLabel}</label>
                  {errors.email && (
                    <p className="text-error text-xs mt-1 font-body-md font-semibold">{errors.email}</p>
                  )}
                </div>

                {/* First Name */}
                <div className="artisan-input-wrapper">
                  <input 
                    id="fname" 
                    type="text"
                    value={form.fname}
                    onChange={(e) => handleChange('fname', e.target.value)}
                    onBlur={() => handleBlur('fname')}
                    className={`artisan-input ${errors.fname ? 'input-error' : ''}`}
                    placeholder=" "
                  />
                  <label className="artisan-label" htmlFor="fname">{t.fnameLabel}</label>
                  {errors.fname && (
                    <p className="text-error text-xs mt-1 font-body-md font-semibold">{errors.fname}</p>
                  )}
                </div>

                {/* Last Name */}
                <div className="artisan-input-wrapper">
                  <input 
                    id="lname" 
                    type="text"
                    value={form.lname}
                    onChange={(e) => handleChange('lname', e.target.value)}
                    onBlur={() => handleBlur('lname')}
                    className={`artisan-input ${errors.lname ? 'input-error' : ''}`}
                    placeholder=" "
                  />
                  <label className="artisan-label" htmlFor="lname">{t.lnameLabel}</label>
                  {errors.lname && (
                    <p className="text-error text-xs mt-1 font-body-md font-semibold">{errors.lname}</p>
                  )}
                </div>

                {/* Address */}
                <div className="artisan-input-wrapper md:col-span-2">
                  <input 
                    id="address" 
                    type="text"
                    value={form.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    onBlur={() => handleBlur('address')}
                    className={`artisan-input ${errors.address ? 'input-error' : ''}`}
                    placeholder=" "
                  />
                  <label className="artisan-label" htmlFor="address">{t.addressLabel}</label>
                  {errors.address && (
                    <p className="text-error text-xs mt-1 font-body-md font-semibold">{errors.address}</p>
                  )}
                </div>

                {/* City */}
                <div className="artisan-input-wrapper">
                  <input 
                    id="city" 
                    type="text"
                    value={form.city}
                    onChange={(e) => handleChange('city', e.target.value)}
                    onBlur={() => handleBlur('city')}
                    className={`artisan-input ${errors.city ? 'input-error' : ''}`}
                    placeholder=" "
                  />
                  <label className="artisan-label" htmlFor="city">{t.cityLabel}</label>
                  {errors.city && (
                    <p className="text-error text-xs mt-1 font-body-md font-semibold">{errors.city}</p>
                  )}
                </div>

                {/* Postal Code */}
                <div className="artisan-input-wrapper">
                  <input 
                    id="zip" 
                    type="text"
                    value={form.zip}
                    onChange={(e) => handleChange('zip', e.target.value)}
                    className="artisan-input"
                    placeholder=" "
                  />
                  <label className="artisan-label" htmlFor="zip">{t.zipLabel}</label>
                </div>

                {/* Phone */}
                <div className="artisan-input-wrapper md:col-span-2">
                  <input 
                    id="phone" 
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    onBlur={() => handleBlur('phone')}
                    className={`artisan-input ${errors.phone ? 'input-error' : ''}`}
                    placeholder=" "
                  />
                  <label className="artisan-label" htmlFor="phone">{t.phoneLabel}</label>
                  {errors.phone && (
                    <p className="text-error text-xs mt-1 font-body-md font-semibold">{errors.phone}</p>
                  )}
                </div>
              </form>
            </section>

            {/* Payment Selection Section */}
            <section className="bg-white rounded-3xl p-6 md:p-8 shadow-card border border-stone-100/50">
              <h2 className="font-h3 text-xl text-forest italic mb-6 font-semibold">
                {t.paymentTitle}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Credit Card */}
                <label className="cursor-pointer group select-none">
                  <input 
                    type="radio" 
                    name="payment" 
                    checked={form.payment === 'credit'}
                    onChange={() => setForm(prev => ({ ...prev, payment: 'credit' }))}
                    className="peer sr-only"
                  />
                  <div className="h-full bg-cream/30 hover:bg-cream rounded-2xl p-5 border-2 border-transparent peer-checked:border-primary-container peer-checked:shadow-float peer-checked:bg-cream transition-all duration-300 shadow-sm flex flex-col items-center justify-center gap-3 text-center border-stone-100 hover:border-primary-container/30">
                    <div className="w-12 h-12 rounded-full bg-blush flex items-center justify-center text-error group-hover:scale-105 transition-transform duration-300">
                      <span className="material-symbols-outlined icon-fill text-xl">credit_card</span>
                    </div>
                    <div>
                      <h3 className="font-label-caps text-xs text-forest uppercase font-bold mb-0.5">
                        {t.payCredit}
                      </h3>
                      <p className="font-small text-[10px] text-stone-400">
                        {t.payCreditDesc}
                      </p>
                    </div>
                  </div>
                </label>

                {/* Bank Transfer */}
                <label className="cursor-pointer group select-none">
                  <input 
                    type="radio" 
                    name="payment" 
                    checked={form.payment === 'bank'}
                    onChange={() => setForm(prev => ({ ...prev, payment: 'bank' }))}
                    className="peer sr-only"
                  />
                  <div className="h-full bg-cream/30 hover:bg-cream rounded-2xl p-5 border-2 border-transparent peer-checked:border-primary-container peer-checked:shadow-float peer-checked:bg-cream transition-all duration-300 shadow-sm flex flex-col items-center justify-center gap-3 text-center border-stone-100 hover:border-primary-container/30">
                    <div className="w-12 h-12 rounded-full bg-[#d5e7de] flex items-center justify-center text-success group-hover:scale-105 transition-transform duration-300">
                      <span className="material-symbols-outlined icon-fill text-xl">account_balance</span>
                    </div>
                    <div>
                      <h3 className="font-label-caps text-xs text-forest uppercase font-bold mb-0.5">
                        {t.payBank}
                      </h3>
                      <p className="font-small text-[10px] text-stone-400">
                        {t.payBankDesc}
                      </p>
                    </div>
                  </div>
                </label>

                {/* E-Wallet */}
                <label className="cursor-pointer group select-none">
                  <input 
                    type="radio" 
                    name="payment" 
                    checked={form.payment === 'wallet'}
                    onChange={() => setForm(prev => ({ ...prev, payment: 'wallet' }))}
                    className="peer sr-only"
                  />
                  <div className="h-full bg-cream/30 hover:bg-cream rounded-2xl p-5 border-2 border-transparent peer-checked:border-primary-container peer-checked:shadow-float peer-checked:bg-cream transition-all duration-300 shadow-sm flex flex-col items-center justify-center gap-3 text-center border-stone-100 hover:border-primary-container/30">
                    <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-warning group-hover:scale-105 transition-transform duration-300">
                      <span className="material-symbols-outlined icon-fill text-xl">wallet</span>
                    </div>
                    <div>
                      <h3 className="font-label-caps text-xs text-forest uppercase font-bold mb-0.5">
                        {t.payWallet}
                      </h3>
                      <p className="font-small text-[10px] text-stone-400">
                        {t.payWalletDesc}
                      </p>
                    </div>
                  </div>
                </label>

              </div>
            </section>
          </div>

          {/* Right Column: Sticky Order Summary */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
            <div className="bg-cream rounded-3xl p-6 md:p-8 shadow-float flex flex-col gap-6 border border-stone-200/40 glassmorphism animate-fadeIn">
              <h2 className="font-h3 text-xl text-forest border-b border-stone-200/50 pb-3 font-semibold italic">
                {t.summaryTitle}
              </h2>
              
              {/* Items List */}
              <div className="flex flex-col gap-4 max-h-[280px] overflow-y-auto hide-scrollbar">
                {cartItems.map((item) => {
                  const name = lang === 'vi' ? item.nameVi : item.nameEn;
                  const size = lang === 'vi' ? item.sizeVi : item.sizeEn;
                  return (
                    <div key={item.id} className="flex gap-4 items-center">
                      <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 shadow-sm relative border border-stone-200/20 bg-white">
                        <div className="absolute top-0 right-0 bg-forest text-white font-label-caps text-[9px] w-5 h-5 flex items-center justify-center rounded-bl-lg shadow-sm z-10 font-bold">
                          {item.quantity}
                        </div>
                        <img 
                          className="w-full h-full object-cover" 
                          src={item.imageUrl} 
                          alt={name}
                        />
                      </div>
                      <div className="flex-grow min-w-0">
                        <h3 className="font-body-md text-sm text-forest font-semibold truncate">
                          {name}
                        </h3>
                        {size && (
                          <p className="font-small text-[10px] text-stone-400 uppercase tracking-wide">
                            {size}
                          </p>
                        )}
                      </div>
                      <div className="font-body-md text-xs text-forest font-bold shrink-0">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Cost Breakdown */}
              <div className="flex flex-col gap-3 border-t border-stone-200/50 pt-4">
                
                {/* Subtotal */}
                <div className="flex justify-between font-body-md text-xs md:text-sm text-stone-500">
                  <span>{t.subtotal}</span>
                  <span className="font-bold text-forest">{formatPrice(subtotal)}</span>
                </div>

                {/* Discount */}
                {discountPercent > 0 && (
                  <div className="flex justify-between font-body-md text-xs md:text-sm text-emerald-600">
                    <span>{t.discount} ({discountPercent}%)</span>
                    <span className="font-bold">- {formatPrice(discountAmount)}</span>
                  </div>
                )}

                {/* Shipping */}
                <div className="flex justify-between font-body-md text-xs md:text-sm text-stone-500">
                  <span>{t.shipping}</span>
                  <span className="text-stone-400 text-xs italic font-semibold">{t.shippingFree}</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center border-t border-stone-200/50 pt-4">
                <span className="font-h3 text-base md:text-lg text-forest font-semibold">{t.grandTotal}</span>
                <span className="font-h2 text-xl md:text-2xl text-primary font-bold">{formatPrice(grandTotal)}</span>
              </div>

              {/* Confirm Checkout Action */}
              <div className="flex flex-col gap-3 mt-2">
                <button 
                  onClick={handleSubmit}
                  className="btn-primary w-full py-4 rounded-full font-label-caps text-xs uppercase tracking-widest font-bold text-center border-0 shadow-md cursor-pointer flex items-center justify-center gap-2 group text-white"
                >
                  <span>{t.btnPlaceOrder}</span>
                  <span className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform duration-300 font-bold">
                    arrow_forward
                  </span>
                </button>
                <p className="font-small text-[10px] text-stone-400 text-center flex items-center justify-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">lock</span>
                  <span>{t.secureText}</span>
                </p>
              </div>

            </div>
          </div>

        </div>
      </main>

      {/* Success Confirmation Modal */}
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fadeIn">
          {/* Backdrop Blur */}
          <div className="absolute inset-0 bg-forest/20 backdrop-blur-md" />
          
          {/* Modal Container */}
          <div className="relative bg-cream max-w-md w-full rounded-[32px] p-8 md:p-10 text-center shadow-float border border-stone-200/60 glassmorphism animate-fadeIn">
            {/* Whimsical Success Ring */}
            <div className="w-20 h-20 bg-[#d5e7de] text-success rounded-full flex items-center justify-center mx-auto mb-6 shadow-md border border-white">
              <span className="material-symbols-outlined text-4xl font-bold">done_all</span>
            </div>

            <h2 className="font-h2 text-2xl md:text-3xl text-forest mb-3 font-semibold italic">
              {t.successTitle}
            </h2>
            <p className="font-body-md text-stone-500 text-xs md:text-sm leading-relaxed mb-6">
              {t.successDesc}
            </p>

            {/* Order Code Container */}
            <div className="bg-white/80 border border-stone-200/50 rounded-2xl p-4 mb-6">
              <span className="font-label-caps text-[10px] text-stone-400 uppercase tracking-widest block mb-1 font-bold">
                {t.successCodeLabel}
              </span>
              <span className="font-h3 text-xl text-primary font-bold tracking-wider">
                {orderCode}
              </span>
            </div>

            <p className="font-body-md text-forest/70 text-xs leading-relaxed mb-8">
              {t.successContact}
            </p>

            <button
              onClick={handleCloseSuccess}
              className="btn-primary w-full py-3.5 rounded-full font-label-caps text-xs uppercase tracking-widest font-bold text-center border-0 shadow-md cursor-pointer text-white"
            >
              {t.successHomeBtn}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
