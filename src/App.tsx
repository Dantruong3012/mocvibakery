import { useState, useEffect, useCallback } from 'react';
import { fetchBakeryImages } from './services/imageService';
import type { BakeryImages } from './services/imageService';
import type { CartItem } from './types';

// Layout components
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Pages
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { BespokePage } from './pages/BespokePage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { WorkshopPage } from './pages/WorkshopPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { FindUsPage } from './pages/FindUsPage';
import { DevContactModal } from './components/DevContactModal'; // Remove this line + the modal state/effect to disable the feature
import { FloatingContact } from './components/FloatingContact'; // Remove this line + <FloatingContact /> below to disable
import { AdminPage } from './pages/AdminPage';

type Page = 'home' | 'menu' | 'detail' | 'bespoke' | 'cart' | 'checkout' | 'workshop' | 'story' | 'findus';

function App() {
  const [images, setImages] = useState<BakeryImages | null>(null);
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState<'vi' | 'en'>('en');
  const [currentPage, setCurrentPage] = useState<Page>(() => {
    const params = new URLSearchParams(window.location.search);
    return (params.get('page') as Page) || 'home';
  });
  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('page') !== 'detail' && params.get('page') !== 'bespoke' ? params.get('param') || 'all' : 'all';
  });
  const [selectedProductId, setSelectedProductId] = useState<string | null>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('page') === 'detail' ? params.get('param') || null : null;
  });
  const [selectedBespokeType, setSelectedBespokeType] = useState<string>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('page') === 'bespoke' ? params.get('param') || 'birthday' : 'birthday';
  });
  const [cart, setCart] = useState<CartItem[]>([]);
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [promoCode, setPromoCode] = useState<string>('');
  const [toast, setToast] = useState<{ show: boolean; message: string }>({
    show: false,
    message: '',
  });
  const [showDevContactModal, setShowDevContactModal] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  // ── Admin helpers with browser history support ─────────
  const openAdmin = useCallback(() => {
    if (!showAdmin) {
      history.pushState({ admin: true }, '', window.location.href);
      setShowAdmin(true);
    }
  }, [showAdmin]);

  const closeAdmin = useCallback(() => {
    setShowAdmin(false);
  }, []);

  // Browser back button closes admin panel
  useEffect(() => {
    const onPop = (_e: PopStateEvent) => {
      if (showAdmin) {
        setShowAdmin(false);
        // Don't navigate away — the popState already moved back
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [showAdmin]);

  // Keyboard shortcut: Ctrl + Shift + A
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        if (showAdmin) closeAdmin(); else openAdmin();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [showAdmin, openAdmin, closeAdmin]);

  // Sync browser back/forward buttons with App routing states
  useEffect(() => {
    const handlePopRoute = (e: PopStateEvent) => {
      // If event state contains page routing data
      if (e.state && e.state.page) {
        const { page, param } = e.state;
        setCurrentPage(page);
        if (page === 'detail') setSelectedProductId(param);
        else if (page === 'bespoke') setSelectedBespokeType(param);
        else setSelectedCategory(param);
      } else {
        // Fallback to URL search parameters parsing
        const params = new URLSearchParams(window.location.search);
        const page = (params.get('page') as Page) || 'home';
        const param = params.get('param') || 'all';
        setCurrentPage(page);
        if (page === 'detail') setSelectedProductId(param);
        else if (page === 'bespoke') setSelectedBespokeType(param);
        else setSelectedCategory(param);
      }
    };
    window.addEventListener('popstate', handlePopRoute);
    return () => window.removeEventListener('popstate', handlePopRoute);
  }, []);

  // Initialize history state entry on initial load
  useEffect(() => {
    if (!window.history.state) {
      const params = new URLSearchParams(window.location.search);
      const page = params.get('page') || 'home';
      const param = params.get('param') || 'all';
      window.history.replaceState({ page, param }, '', window.location.search || `?page=${page}`);
    }
  }, []);

  // Auto-hide toast after 3s
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => setToast(prev => ({ ...prev, show: false })), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  // Dev contact modal auto popup after 1 minute
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowDevContactModal(true);
    }, 60000); // 1 minute (60 seconds)
    return () => clearTimeout(timer);
  }, []);

  // Load images & seed default cart on mount
  useEffect(() => {
    const loadImages = async () => {
      try {
        const fetchedImages = await fetchBakeryImages();
        setImages(fetchedImages);
        setCart([
          {
            id: 'cart-1',
            nameVi: 'Mousse Dâu Tây Tươi',
            nameEn: 'Fresh Strawberry Mousse',
            price: 450000,
            quantity: 1,
            sizeVi: '6 inch',
            sizeEn: '6 inch',
            imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNX13h0YgQja-ZKfwIPQHZuKz_yhC7YSFbRJSApdKRgpJKmcPzO_BgC7FXOhOdHzupW-CgCM0GH-SL7r3QO6GjVf4iUBk33C7WdUO8i-IohWBUa4ov5fLFNmYPg1Jj7epojJACR6gQAspZ6RWcxxUMApa7F1N0RVpEIggaMlT7kaaim9CS24hDB9QPhGHTtDAwhAKHUK9ARSHZ3mcL0wiQ5xOds6FhWy4OY_76LUvr9UZ-Ab5u8PSkpPHG8_qa748KJ0LWlRLR1uw2',
          },
          {
            id: 'cart-2',
            nameVi: 'Earl Grey Chiffon',
            nameEn: 'Earl Grey Chiffon',
            price: 85000,
            quantity: 2,
            sizeVi: 'Lát cắt lẻ',
            sizeEn: 'Single Slice',
            imageUrl: fetchedImages.earlGreyChiffon,
          },
        ]);
      } catch (error) {
        console.error('Failed to load bakery images: ', error);
      } finally {
        setLoading(false);
      }
    };
    loadImages();
  }, []);

  // ─── Navigation ────────────────────────────────────────────────
  const handleNavigate = (page: Page, param: string = 'all') => {
    // Only push to history if navigating to a different page/param
    const currentParams = new URLSearchParams(window.location.search);
    const currentPageInUrl = currentParams.get('page') || 'home';
    const currentParamInUrl = currentParams.get('param') || 'all';

    if (page !== currentPageInUrl || param !== currentParamInUrl) {
      const search = `?page=${page}${param !== 'all' ? `&param=${param}` : ''}`;
      window.history.pushState({ page, param }, '', search);
    }

    setCurrentPage(page);
    if (page === 'detail') setSelectedProductId(param);
    else if (page === 'bespoke') setSelectedBespokeType(param);
    else setSelectedCategory(param);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ─── Cart handlers ─────────────────────────────────────────────
  const handleAddToCart = useCallback((item: CartItem) => {
    setCart(prev => {
      const existing = prev.find(
        c => c.id === item.id && (c.sizeVi === item.sizeVi || c.sizeEn === item.sizeEn)
      );
      if (existing) {
        return prev.map(c =>
          c.id === item.id && (c.sizeVi === item.sizeVi || c.sizeEn === item.sizeEn)
            ? { ...c, quantity: c.quantity + item.quantity }
            : c
        );
      }
      return [...prev, item];
    });
  }, []);

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // ─── Order ─────────────────────────────────────────────────────
  const handlePlaceOrder = () => {
    setCart([]);
    setDiscountPercent(0);
    setPromoCode('');
    handleNavigate('home');
  };

  // ─── Toast ─────────────────────────────────────────────────────
  const showToast = useCallback((message: string) => {
    setToast({ show: true, message });
  }, []);

  // ─── Loading screen ────────────────────────────────────────────
  if (loading || !images) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
        <p className="font-serif italic text-forest text-lg">
          {lang === 'vi' ? 'Đang tải hương vị giấc mơ...' : 'Loading the taste of dreams...'}
        </p>
      </div>
    );
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // ─── Render ────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-surface text-on-surface font-body-md antialiased overflow-x-hidden selection:bg-gold-light selection:text-ink">
      {currentPage !== 'checkout' && (
        <Navbar
          lang={lang}
          onChangeLang={setLang}
          onNavigate={handleNavigate}
          currentPage={currentPage}
          cartCount={cartCount}
          onOpenAdmin={openAdmin}
        />
      )}

      <main className="transition-opacity duration-300">
        {currentPage === 'home' ? (
          <HomePage
            lang={lang}
            images={images}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onShowToast={showToast}
          />
        ) : currentPage === 'menu' ? (
          <MenuPage
            lang={lang}
            images={images}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onAddToCart={(id) => {
              const itemDetails: Record<string, { name: string; price: number; imageUrl: string; size: string }> = {
                '1': { name: 'Earl Grey Chiffon', price: 120000, imageUrl: images.earlGreyChiffon, size: lang === 'vi' ? '6 inch' : '6 inch' },
                '2': { name: 'Raspberry Rose Tart', price: 145000, imageUrl: images.raspberryRoseTart, size: lang === 'vi' ? '6 inch' : '6 inch' },
                '3': { name: 'Pistachio Entremet', price: 160000, imageUrl: images.pistachioEntremet, size: lang === 'vi' ? '6 inch' : '6 inch' },
                '4': { name: 'Classic Croissant', price: 65000, imageUrl: images.classicCroissant, size: lang === 'vi' ? 'Tiêu chuẩn' : 'Standard' },
                'm1': { name: 'Earl Grey Mousse', price: 120000, imageUrl: images.earlGreyMousseMenu, size: lang === 'vi' ? 'Cái đơn' : 'Individual' },
                'm2': { name: 'Ispahan Macaron', price: 45000, imageUrl: images.ispahanMacaron, size: lang === 'vi' ? 'Cái đơn' : 'Single macaron' },
                'm3': { name: 'Matcha Yuzu', price: 110000, imageUrl: images.matchaYuzu, size: lang === 'vi' ? 'Cái đơn' : 'Individual' },
                'm4': { name: 'Spring Tartlet', price: 135000, imageUrl: images.springTartlet, size: lang === 'vi' ? 'Cái đơn' : 'Individual' },
                'm5': { name: 'Fresh Strawberry Mousse', price: 540000, imageUrl: images.strawberryMousse, size: lang === 'vi' ? '6 inch' : '6 inch' },
              };
              let item = itemDetails[id];
              let isCustom = false;
              let customNameVi = '';
              let customNameEn = '';

              if (!item) {
                const stored = localStorage.getItem('mocvi_custom_products');
                if (stored) {
                  try {
                    const parsed = JSON.parse(stored);
                    const found = parsed.find((p: any) => p.id === id);
                    if (found) {
                      item = {
                        name: found.name,
                        price: Number(found.price) || 0,
                        imageUrl: found.imageUrl || '',
                        size: lang === 'vi' ? 'Tiêu chuẩn' : 'Standard'
                      };
                      isCustom = true;
                      customNameVi = found.name;
                      customNameEn = found.nameEn || found.name;
                    }
                  } catch (e) {
                    console.error('Failed to parse custom products for cart lookup', e);
                  }
                }
              }

              if (item) {
                handleAddToCart({
                  id,
                  nameVi: isCustom ? customNameVi : item.name,
                  nameEn: isCustom ? customNameEn : item.name,
                  price: item.price,
                  quantity: 1,
                  sizeVi: item.size,
                  sizeEn: item.size,
                  imageUrl: item.imageUrl,
                });
                const displayName = lang === 'en' && isCustom ? customNameEn : item.name;
                showToast(
                  lang === 'vi'
                    ? `Đã thêm 1 bánh ${displayName} vào giỏ hàng!`
                    : `Added 1x ${displayName} to cart!`
                );
              }
            }}
            onViewDetails={(id) => handleNavigate('detail', id)}
          />
        ) : currentPage === 'bespoke' ? (
          <BespokePage
            lang={lang}
            images={images}
            initialType={selectedBespokeType}
            onNavigate={handleNavigate}
          />
        ) : currentPage === 'cart' ? (
          <CartPage
            lang={lang}
            cartItems={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onNavigate={handleNavigate}
            discountPercent={discountPercent}
            setDiscountPercent={setDiscountPercent}
            promoCode={promoCode}
            setPromoCode={setPromoCode}
          />
        ) : currentPage === 'checkout' ? (
          <CheckoutPage
            lang={lang}
            cartItems={cart}
            discountPercent={discountPercent}
            onNavigate={handleNavigate}
            onPlaceOrder={handlePlaceOrder}
          />
        ) : currentPage === 'workshop' ? (
          <WorkshopPage
            lang={lang}
            images={images}
            onShowToast={showToast}
          />
        ) : currentPage === 'story' ? (
          <OurStoryPage
            lang={lang}
            images={images}
            onNavigate={handleNavigate}
          />
        ) : currentPage === 'findus' ? (
          <FindUsPage
            lang={lang}
            images={images}
            onShowToast={showToast}
          />
        ) : (
          // 'detail' page
          <ProductDetailPage
            productId={selectedProductId || 'm5'}
            lang={lang}
            images={images}
            onNavigate={handleNavigate}
            onAddToCart={(id, name, quantity, size) => {
              const itemDetails: Record<string, { price: number; imageUrl: string }> = {
                '1': { price: 120000, imageUrl: images.earlGreyChiffon },
                '2': { price: 145000, imageUrl: images.raspberryRoseTart },
                '3': { price: 160000, imageUrl: images.pistachioEntremet },
                '4': { price: 65000, imageUrl: images.classicCroissant },
                'm1': { price: 120000, imageUrl: images.earlGreyMousseMenu },
                'm2': { price: 45000, imageUrl: images.ispahanMacaron },
                'm3': { price: 110000, imageUrl: images.matchaYuzu },
                'm4': { price: 135000, imageUrl: images.springTartlet },
                'm5': { price: 540000, imageUrl: images.strawberryMousse },
              };
              const details = itemDetails[id] || { price: 120000, imageUrl: images.earlGreyChiffon };
              handleAddToCart({
                id,
                nameVi: name,
                nameEn: name,
                price: details.price,
                quantity,
                sizeVi: size,
                sizeEn: size,
                imageUrl: details.imageUrl,
              });
              showToast(
                lang === 'vi'
                  ? `Đã thêm ${quantity} bánh ${name} (${size}) vào giỏ hàng!`
                  : `Added ${quantity}x ${name} (${size}) to cart!`
              );
            }}
          />
        )}
      </main>

      <Footer lang={lang} />

      {/* Global Toast Notification */}
      {toast.show && (
        <div className="fixed bottom-6 right-6 z-[100] animate-slideInUp">
          <div className="flex items-center gap-3 px-5 py-4 rounded-2xl shadow-float border glassmorphism max-w-sm border-emerald-200/50 bg-emerald-50/90 text-emerald-800">
            <span className="material-symbols-outlined text-xl">check_circle</span>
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

      {/* Developer Collaboration Modal — delete DevContactModal.tsx to remove */}
      <DevContactModal
        lang={lang}
        show={showDevContactModal}
        onClose={() => setShowDevContactModal(false)}
      />

      {/* Floating Contact Widget — delete FloatingContact.tsx to remove */}
      <FloatingContact lang={lang} show={currentPage === 'home'} />

      {/* Admin Panel — open via Navbar, Ctrl+Shift+A */}
      {showAdmin && <AdminPage onClose={closeAdmin} lang={lang} />}
    </div>
  );
}

export default App;
