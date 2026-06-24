import React, { useState, useEffect } from 'react';
import type { CartItem } from '../types';

interface CartPageProps {
  lang: 'vi' | 'en';
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onNavigate: (page: 'home' | 'menu' | 'detail' | 'bespoke' | 'cart' | 'checkout', param?: string) => void;
  discountPercent: number;
  setDiscountPercent: (percent: number) => void;
  promoCode: string;
  setPromoCode: (code: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  lang,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onNavigate,
  discountPercent,
  setDiscountPercent,
  promoCode,
  setPromoCode,
}) => {
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({
    show: false,
    message: '',
    type: 'success',
  });

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ show: true, message, type });
  };

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast(prev => ({ ...prev, show: false }));
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  // Translations
  const t = {
    title: lang === 'vi' ? 'Giỏ Hàng Của Bạn' : 'Your Shopping Cart',
    subtitle: lang === 'vi' ? 'Hoàn thiện hương vị ngọt ngào cho ngày hôm nay.' : 'Perfecting the sweet flavors for your day.',
    tableHeaderProduct: lang === 'vi' ? 'Sản Phẩm' : 'Product',
    tableHeaderPrice: lang === 'vi' ? 'Đơn Giá' : 'Price',
    tableHeaderQty: lang === 'vi' ? 'Số Lượng' : 'Quantity',
    tableHeaderTotal: lang === 'vi' ? 'Tổng' : 'Total',
    subtotal: lang === 'vi' ? 'Tạm tính' : 'Subtotal',
    shipping: lang === 'vi' ? 'Phí giao hàng' : 'Shipping fee',
    shippingCalc: lang === 'vi' ? 'Tính ở bước tiếp theo' : 'Calculated at next step',
    grandTotal: lang === 'vi' ? 'Tổng cộng' : 'Total',
    promoLabel: lang === 'vi' ? 'MÃ KHUYẾN MÃI (NẾU CÓ)' : 'PROMO CODE (IF ANY)',
    promoPlaceholder: lang === 'vi' ? 'Nhập mã...' : 'Enter code...',
    promoApply: lang === 'vi' ? 'ÁP DỤNG' : 'APPLY',
    checkoutBtn: lang === 'vi' ? 'Tiến Hành Thanh Toán' : 'Proceed to Checkout',
    continueBtn: lang === 'vi' ? 'Tiếp Tục Khám Phá' : 'Continue Exploring',
    emptyTitle: lang === 'vi' ? 'Giỏ hàng đang trống' : 'Your cart is empty',
    emptyDesc: lang === 'vi' ? 'Có vẻ như bạn chưa chọn hương vị ngọt ngào nào cho ngày hôm nay.' : 'It looks like you haven\'t chosen any sweet treats for today yet.',
    emptyCta: lang === 'vi' ? 'Khám Phá Menu Ngay' : 'Explore Our Menu Now',
    removeBtn: lang === 'vi' ? 'Xóa' : 'Remove',
    discountText: lang === 'vi' ? 'Khuyến mãi' : 'Discount',
    currency: '₫',
  };

  const formatPrice = (amount: number) => {
    return amount.toLocaleString('vi-VN') + t.currency;
  };

  // Calculations
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = Math.round(subtotal * (discountPercent / 100));
  const grandTotal = Math.max(0, subtotal - discountAmount);

  const handleApplyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (!code) {
      showToast(
        lang === 'vi' ? 'Vui lòng nhập mã khuyến mãi!' : 'Please enter a promo code!',
        'error'
      );
      return;
    }

    if (code === 'MOCVI10' || code === 'WELCOME') {
      setDiscountPercent(10);
      showToast(
        lang === 'vi' 
          ? 'Áp dụng mã thành công! Bạn được giảm 10%.' 
          : 'Promo code applied! You received a 10% discount.',
        'success'
      );
    } else {
      showToast(
        lang === 'vi' ? 'Mã khuyến mãi không hợp lệ.' : 'Invalid promo code.',
        'error'
      );
    }
  };

  const handleCheckout = () => {
    onNavigate('checkout');
  };

  return (
    <div className="pt-[140px] pb-24 px-4 md:px-8 max-w-[1440px] mx-auto min-h-[85vh]">
      {/* Header Section */}
      <div className="text-center mb-12 md:mb-16">
        <h1 className="font-h1 text-3xl sm:text-4xl md:text-5xl text-primary font-semibold italic mb-3">
          {t.title}
        </h1>
        <p className="font-body-md text-sm md:text-base text-stone-400">
          {t.subtitle}
        </p>
      </div>

      {cartItems.length === 0 ? (
        /* Empty Cart State */
        <div className="max-w-md mx-auto text-center py-16 px-6 bg-cream/60 rounded-3xl border border-stone-200/40 shadow-card glassmorphism animate-fadeIn">
          <span className="material-symbols-outlined text-6xl text-stone-300 mb-4 block">
            shopping_basket
          </span>
          <h2 className="font-h3 text-xl md:text-2xl text-forest mb-3 font-semibold">
            {t.emptyTitle}
          </h2>
          <p className="font-body-md text-xs md:text-sm text-stone-400 leading-relaxed mb-8">
            {t.emptyDesc}
          </p>
          <button
            onClick={() => onNavigate('menu')}
            className="btn-primary px-8 py-3.5 rounded-full font-label-caps text-xs uppercase tracking-widest font-bold cursor-pointer border-0 shadow-md"
          >
            {t.emptyCta}
          </button>
        </div>
      ) : (
        /* Stateful Cart Contents Grid */
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          
          {/* Cart Items List (Left / Main) */}
          <div className="w-full lg:w-2/3 flex flex-col gap-6">
            
            {/* Table Header (Desktop only) */}
            <div className="hidden md:grid grid-cols-12 gap-4 pb-3 border-b border-stone-200/80 font-label-caps text-xs text-stone-400 uppercase tracking-widest font-bold">
              <div className="col-span-6">{t.tableHeaderProduct}</div>
              <div className="col-span-2 text-center">{t.tableHeaderPrice}</div>
              <div className="col-span-2 text-center">{t.tableHeaderQty}</div>
              <div className="col-span-2 text-right">{t.tableHeaderTotal}</div>
            </div>

            {/* Items Loop */}
            {cartItems.map((item) => {
              const name = lang === 'vi' ? item.nameVi : item.nameEn;
              const size = lang === 'vi' ? item.sizeVi : item.sizeEn;
              return (
                <React.Fragment key={item.id}>
                  <div className="group grid grid-cols-1 md:grid-cols-12 gap-4 items-center py-4 bg-cream/40 md:bg-transparent rounded-2xl md:rounded-none p-4 md:p-0 shadow-card md:shadow-none hover:shadow-card-hover md:hover:shadow-none transition-all duration-300 border border-stone-200/20 md:border-none relative">
                    
                    {/* Product Details (Image & Text) */}
                    <div className="col-span-1 md:col-span-6 flex items-center gap-4">
                      <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-stone-100 shadow-sm border border-stone-200/20">
                        <img 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103" 
                          src={item.imageUrl} 
                          alt={name}
                        />
                      </div>
                      <div className="flex flex-col justify-center">
                        <h3 className="font-h3 text-lg md:text-[20px] text-forest leading-tight mb-1 font-semibold">
                          {name}
                        </h3>
                        {size && (
                          <p className="font-body-md text-stone-400 text-[10px] uppercase tracking-wider font-semibold">
                            {lang === 'vi' ? 'Kích thước' : 'Size'}: {size}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="col-span-1 md:col-span-2 flex justify-between md:justify-center items-center text-forest font-body-md text-xs md:text-sm font-semibold">
                      <span className="md:hidden text-stone-400 font-label-caps text-[10px] uppercase font-bold tracking-wider">{t.tableHeaderPrice}:</span>
                      <span>{formatPrice(item.price)}</span>
                    </div>

                    {/* Quantity controls */}
                    <div className="col-span-1 md:col-span-2 flex justify-between md:justify-center items-center">
                      <span className="md:hidden text-stone-400 font-label-caps text-[10px] uppercase font-bold tracking-wider">{t.tableHeaderQty}:</span>
                      <div className="flex items-center gap-2 border border-stone-200 rounded-full px-2.5 py-1 bg-white shadow-inner">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="qty-btn text-stone-400 hover:text-primary transition-colors p-0.5 flex items-center cursor-pointer bg-transparent border-0"
                        >
                          <span className="material-symbols-outlined text-[16px] font-bold">remove</span>
                        </button>
                        <span className="font-body-md text-xs font-bold text-forest w-5 text-center select-none">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="qty-btn text-stone-400 hover:text-primary transition-colors p-0.5 flex items-center cursor-pointer bg-transparent border-0"
                        >
                          <span className="material-symbols-outlined text-[16px] font-bold">add</span>
                        </button>
                      </div>
                    </div>

                    {/* Total Row */}
                    <div className="col-span-1 md:col-span-2 flex justify-between md:justify-end items-center text-primary font-h3 text-sm md:text-lg font-bold">
                      <span className="md:hidden text-stone-400 font-label-caps text-[10px] uppercase font-bold tracking-wider">{t.tableHeaderTotal}:</span>
                      <span>{formatPrice(item.price * item.quantity)}</span>
                      
                      {/* Desktop hover trash button */}
                      <button 
                        onClick={() => onRemoveItem(item.id)}
                        className="absolute -right-2 top-1/2 -translate-y-1/2 translate-x-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block text-stone-400 hover:text-error p-1 cursor-pointer bg-transparent border-0 outline-none"
                        title={t.removeBtn}
                      >
                        <span className="material-symbols-outlined text-[18px]">close</span>
                      </button>
                    </div>

                    {/* Mobile inline remove link */}
                    <div className="md:hidden mt-2 text-right">
                      <button 
                        onClick={() => onRemoveItem(item.id)}
                        className="text-red-400 hover:text-red-600 text-xs font-semibold uppercase tracking-wider bg-transparent border-0 cursor-pointer p-0"
                      >
                        {t.removeBtn}
                      </button>
                    </div>

                  </div>
                  {/* Divider line (Desktop only) */}
                  <hr className="hidden md:block border-stone-200/50 my-1" />
                </React.Fragment>
              );
            })}
          </div>

          {/* Order Summary Side Panel (Right / Sticky) */}
          <div className="w-full lg:w-1/3">
            <div className="sticky top-[100px] bg-cream shadow-float rounded-3xl p-6 md:p-8 flex flex-col gap-6 border border-stone-200/40 glassmorphism animate-fadeIn">
              <h2 className="font-h3 text-xl text-forest border-b border-stone-200/50 pb-3 font-semibold italic">
                {lang === 'vi' ? 'Tóm Tắt Đơn Hàng' : 'Order Summary'}
              </h2>

              <div className="flex flex-col gap-3">
                {/* Subtotal */}
                <div className="flex justify-between items-center font-body-md text-xs md:text-sm text-stone-500">
                  <span>{t.subtotal}</span>
                  <span className="font-bold text-forest">{formatPrice(subtotal)}</span>
                </div>

                {/* Promo discount */}
                {discountPercent > 0 && (
                  <div className="flex justify-between items-center font-body-md text-xs md:text-sm text-emerald-600">
                    <span>{t.discountText} ({discountPercent}%)</span>
                    <span className="font-bold">- {formatPrice(discountAmount)}</span>
                  </div>
                )}

                {/* Shipping */}
                <div className="flex justify-between items-center font-body-md text-xs md:text-sm text-stone-500">
                  <span>{t.shipping}</span>
                  <span className="text-stone-400 text-xs italic">{t.shippingCalc}</span>
                </div>
              </div>

              {/* Grand Total */}
              <div className="border-t border-stone-200/50 pt-4 flex justify-between items-center">
                <span className="font-h3 text-base md:text-lg text-forest font-semibold">{t.grandTotal}</span>
                <span className="font-h2 text-xl md:text-2xl text-primary font-bold">{formatPrice(grandTotal)}</span>
              </div>

              {/* Promo Code Input */}
              <div className="mt-2">
                <label className="font-label-caps text-[10px] text-stone-400 mb-2 block font-bold tracking-widest">
                  {t.promoLabel}
                </label>
                <div className="flex gap-3">
                  <input 
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="input-minimalist w-full font-body-md text-xs md:text-sm text-forest pb-1 focus:outline-none"
                    placeholder={t.promoPlaceholder} 
                    type="text"
                  />
                  <button 
                    onClick={handleApplyPromo}
                    className="text-primary font-label-caps text-xs tracking-widest hover:text-primary-container transition-colors font-bold cursor-pointer bg-transparent border-0"
                  >
                    {t.promoApply}
                  </button>
                </div>
              </div>

              {/* Checkout actions */}
              <div className="flex flex-col gap-3 mt-4">
                <button 
                  onClick={handleCheckout}
                  className="btn-primary w-full py-3.5 rounded-full font-label-caps text-xs uppercase tracking-widest font-bold text-center border-0 shadow-md"
                >
                  {t.checkoutBtn}
                </button>
                <button 
                  onClick={() => onNavigate('menu')}
                  className="btn-ghost w-full text-forest hover:text-primary py-2.5 rounded-full font-label-caps text-xs uppercase tracking-widest font-bold border-0 flex items-center justify-center gap-1.5 bg-transparent cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px] font-bold">arrow_back</span>
                  <span>{t.continueBtn}</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Toast Notification */}
      {toast.show && (
        <div className="fixed bottom-6 right-6 z-[100] animate-slideInUp">
          <div className={`flex items-center gap-3 px-5 py-4 rounded-2xl shadow-float border glassmorphism max-w-sm ${
            toast.type === 'error'
              ? 'border-red-200/50 bg-red-50/90 text-red-800'
              : 'border-emerald-200/50 bg-emerald-50/90 text-emerald-800'
          }`}>
            <span className="material-symbols-outlined text-xl">
              {toast.type === 'error' ? 'error' : 'check_circle'}
            </span>
            <div className="flex-1">
              <p className="font-body-md text-xs font-semibold leading-relaxed">
                {toast.message}
              </p>
            </div>
            <button
              onClick={() => setToast(prev => ({ ...prev, show: false }))}
              className="text-stone-400 hover:text-stone-600 transition-colors p-0.5 cursor-pointer bg-transparent border-0"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
