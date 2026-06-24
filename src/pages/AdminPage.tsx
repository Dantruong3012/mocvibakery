import { useState, useEffect, useRef } from 'react';
import logo from '../assets/logo.svg';

// ─── Local Translation Dictionary ──────────────────────────────────────────

const T = {
  vi: {
    overview: 'Tổng quan',
    orders: 'Đơn hàng',
    consultations: 'Tư vấn khách',
    products: 'Sản phẩm',
    addProduct: 'Thêm sản phẩm',
    adminPanel: 'Bảng quản trị',
    todayRevenue: 'Doanh thu hôm nay',
    monthRevenue: 'Doanh thu tháng',
    weekOrders: 'Đơn hàng tuần này',
    monthCustomers: 'Khách mới tháng này',
    avgOrderValue: 'Giá trị TB/đơn',
    vsLastMonth: 'so với tháng trước',
    sevenDaysRevenue: 'Doanh thu 7 ngày qua',
    bestSellers: 'Bán chạy nhất',
    recentOrders: 'Đơn hàng gần đây',
    viewAll: 'Xem tất cả',
    orderCode: 'Mã đơn',
    customer: 'Khách hàng',
    productName: 'Sản phẩm',
    total: 'Tổng cộng',
    status: 'Trạng thái',
    actions: 'Thao tác',
    searchPlaceholder: 'Tìm khách hàng, mã đơn...',
    filterAll: 'Tất cả',
    unread: 'Chưa đọc',
    replied: 'Đã trả lời',
    pending: 'Chờ xử lý',
    searchProducts: 'Tìm sản phẩm...',
    sortBy: 'Sắp xếp:',
    bestSelling: 'Bán chạy',
    price: 'Giá',
    stock: 'Kho',
    addNew: 'Thêm mới',
    edit: 'Sửa',
    delete: 'Xoá',
    demoModeWarning: '💡 Bản thử nghiệm: Sản phẩm thêm mới sẽ được lưu vào Bộ nhớ trình duyệt (LocalStorage). Sản phẩm này sẽ tự động xuất hiện trên thực đơn chính.',
    resetDemo: 'Khôi phục dữ liệu gốc',
    successAdd: 'Thêm sản phẩm thành công! (Dữ liệu đã lưu vào LocalStorage)',
    successDelete: 'Đã xoá sản phẩm thành công!',
    restoredDefault: 'Đã xoá toàn bộ sản phẩm tự thêm và khôi phục dữ liệu mẫu!',
    // Form fields
    addNewProductTitle: 'Thêm sản phẩm mới',
    formSubtitle: 'Điền thông tin sản phẩm để đăng lên thực đơn',
    basicInfo: 'THÔNG TIN CƠ BẢN',
    productNameVi: 'Tên sản phẩm (VI)',
    productNameEn: 'Tên sản phẩm (EN)',
    category: 'Danh mục',
    priceVnd: 'Giá (VNĐ)',
    stockQty: 'Tồn kho (chiếc)',
    productDesc: 'MÔ TẢ SẢN PHẨM',
    descVi: 'Mô tả (Tiếng Việt)',
    descEn: 'Mô tả (English)',
    descViPlaceholder: 'Mô tả chi tiết về hương vị, thành phần, cách bảo quản...',
    descEnPlaceholder: 'Detailed description of flavors, ingredients, storage...',
    showOnMenu: 'Hiển thị trên thực đơn',
    image: 'HÌNH ẢNH SẢN PHẨM',
    uploadPrompt: 'Kéo thả ảnh hoặc click để chọn',
    uploadLimit: 'PNG, JPG tối đa 5MB. Ảnh sẽ được nén tự động để lưu trữ tối ưu.',
    cancel: 'Huỷ',
    saveProduct: 'Lưu sản phẩm',
    saved: 'Đã lưu!',
    emojiRep: 'Chọn biểu tượng bánh (Emoji đại diện)',
    emojiPlaceholder: 'Chọn Emoji...',
    backToList: 'Quay lại danh sách',
    selectConsultation: 'Chọn một cuộc trò chuyện để xem chi tiết',
    replyPlaceholder: 'Nhập tin nhắn phản hồi...',
    send: 'Gửi',
    close: 'Đóng',
    delivered: 'Đã giao',
    processing: 'Đang xử lý',
    cancelled: 'Đã huỷ',
    days: {
      Mon: 'T2', Tue: 'T3', Wed: 'T4', Thu: 'T5', Fri: 'T6', Sat: 'T7', Sun: 'CN'
    }
  },
  en: {
    overview: 'Overview',
    orders: 'Orders',
    consultations: 'Consultations',
    products: 'Products',
    addProduct: 'Add Product',
    adminPanel: 'Admin Panel',
    todayRevenue: 'Today\'s Revenue',
    monthRevenue: 'Month\'s Revenue',
    weekOrders: 'Weekly Orders',
    monthCustomers: 'Monthly New Customers',
    avgOrderValue: 'Avg Order Value',
    vsLastMonth: 'vs. last month',
    sevenDaysRevenue: '7-Day Revenue Trend',
    bestSellers: 'Best Sellers',
    recentOrders: 'Recent Orders',
    viewAll: 'View All',
    orderCode: 'Order ID',
    customer: 'Customer',
    productName: 'Product',
    total: 'Total',
    status: 'Status',
    actions: 'Actions',
    searchPlaceholder: 'Search customer, order ID...',
    filterAll: 'All',
    unread: 'Unread',
    replied: 'Replied',
    pending: 'Pending',
    searchProducts: 'Search products...',
    sortBy: 'Sort by:',
    bestSelling: 'Best Sellers',
    price: 'Price',
    stock: 'Stock',
    addNew: 'Add New',
    edit: 'Edit',
    delete: 'Delete',
    demoModeWarning: '💡 Demo Mode: Added products are stored in your browser\'s LocalStorage. They will instantly appear on the customer menu page.',
    resetDemo: 'Reset to Defaults',
    successAdd: 'Product added successfully! (Data saved to LocalStorage)',
    successDelete: 'Product deleted successfully!',
    restoredDefault: 'Deleted all custom products and restored default mock data!',
    // Form fields
    addNewProductTitle: 'Add New Product',
    formSubtitle: 'Fill in product details to publish to the menu',
    basicInfo: 'BASIC INFORMATION',
    productNameVi: 'Product Name (VI)',
    productNameEn: 'Product Name (EN)',
    category: 'Category',
    priceVnd: 'Price (VND)',
    stockQty: 'Stock (Qty)',
    productDesc: 'PRODUCT DESCRIPTION',
    descVi: 'Description (Vietnamese)',
    descEn: 'Description (English)',
    descViPlaceholder: 'Detailed description of flavors, ingredients, storage...',
    descEnPlaceholder: 'Detailed description of flavors, ingredients, storage...',
    showOnMenu: 'Show on menu',
    image: 'PRODUCT IMAGE',
    uploadPrompt: 'Drag & drop image or click to select',
    uploadLimit: 'PNG, JPG max 5MB. Image will be auto-compressed for efficient storage.',
    cancel: 'Cancel',
    saveProduct: 'Save Product',
    saved: 'Saved!',
    emojiRep: 'Select baking icon (Emoji representation)',
    emojiPlaceholder: 'Choose Emoji...',
    backToList: 'Back to List',
    selectConsultation: 'Select a conversation to view details',
    replyPlaceholder: 'Type a reply...',
    send: 'Send',
    close: 'Close',
    delivered: 'Delivered',
    processing: 'Processing',
    cancelled: 'Cancelled',
    days: {
      Mon: 'Mon', Tue: 'Tue', Wed: 'Wed', Thu: 'Thu', Fri: 'Fri', Sat: 'Sat', Sun: 'Sun'
    }
  }
};

// ─── Image Compression Helper ──────────────────────────────────────────────

const compressImage = (base64Str: string, maxWidth = 300, maxHeight = 300): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = base64Str;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;

      if (width > height) {
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
      } else {
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.7)); // Compress to 70% quality JPEG
      } else {
        resolve(base64Str);
      }
    };
    img.onerror = () => resolve(base64Str);
  });
};

// ─── Mock Data ──────────────────────────────────────────────────────────────

const MOCK_ORDERS = [
  { id: '#MV-2401', customer: 'Nguyễn Thị Lan', product: 'Strawberry Mousse Cake 6"', qty: 1, total: 540000, status: 'delivered', date: '2026-06-24', phone: '0901234567' },
  { id: '#MV-2402', customer: 'Trần Minh Khôi', product: 'Earl Grey Chiffon + Ispahan Macaron x4', qty: 2, total: 300000, status: 'processing', date: '2026-06-24', phone: '0912345678' },
  { id: '#MV-2403', customer: 'Lê Thị Hoa', product: 'Bespoke Birthday Cake 8"', qty: 1, total: 850000, status: 'pending', date: '2026-06-23', phone: '0923456789' },
  { id: '#MV-2404', customer: 'Phạm Văn Đức', product: 'Raspberry Rose Tart x2', qty: 2, total: 290000, status: 'delivered', date: '2026-06-23', phone: '0934567890' },
  { id: '#MV-2405', customer: 'Hoàng Thu Hà', product: 'Pistachio Entremet 6"', qty: 1, total: 480000, status: 'cancelled', date: '2026-06-22', phone: '0945678901' },
  { id: '#MV-2406', customer: 'Vũ Thanh Tâm', product: 'Workshop "Bánh Cưới" - 1 người', qty: 1, total: 1200000, status: 'processing', date: '2026-06-22', phone: '0956789012' },
  { id: '#MV-2407', customer: 'Đặng Thị Mai', product: 'Classic Croissant x6 + Matcha Yuzu', qty: 7, total: 500000, status: 'delivered', date: '2026-06-21', phone: '0967890123' },
  { id: '#MV-2408', customer: 'Bùi Văn Long', product: 'Spring Tartlet x3', qty: 3, total: 405000, status: 'pending', date: '2026-06-21', phone: '0978901234' },
];

const MOCK_CONSULTATIONS = [
  { id: 'C001', customer: 'Nguyễn Thị Hương', topic: 'Bánh cưới 2 tầng', message: 'Em muốn đặt bánh cưới cho ngày 15/7, 2 tầng phong cách Floral, khoảng 60 khách. Anh/chị tư vấn giúp em ạ?', status: 'unread', date: '2026-06-24 18:32', channel: 'zalo' },
  { id: 'C002', customer: 'Trần Quang Vinh', topic: 'Workshop cuối tuần', message: 'Cho hỏi lớp học bánh croissant có lịch vào cuối tuần không ạ? Tôi và vợ muốn tham gia cùng.', status: 'replied', date: '2026-06-24 16:10', channel: 'chat' },
  { id: 'C003', customer: 'Lê Ngọc Bích', topic: 'Custom cake sinh nhật', message: 'Mình muốn đặt bánh sinh nhật themed Harry Potter cho bé gái 8 tuổi, kích thước 6 inch. Giá khoảng bao nhiêu ạ?', status: 'unread', date: '2026-06-24 14:45', channel: 'zalo' },
  { id: 'C004', customer: 'Phan Thị Thu', topic: 'Bánh vegan', message: 'Shop có làm bánh thuần chay không ạ? Nhà mình có người ăn chay trường muốn dùng bánh ngày rằm.', status: 'pending', date: '2026-06-23 20:15', channel: 'email' },
  { id: 'C005', customer: 'Đinh Văn Hải', topic: 'Đặt số lượng lớn', message: 'Công ty mình cần đặt 50 hộp bánh quà tặng cho đối tác dịp cuối năm, mỗi hộp khoảng 200k, có chiết khấu không ạ?', status: 'replied', date: '2026-06-23 09:00', channel: 'email' },
];

const MOCK_PRODUCTS = [
  { id: 'm5', name: 'Strawberry Mousse Cake', category: 'Mousse', price: 540000, sold: 48, stock: 12, emoji: '🍓' },
  { id: '1',  name: 'Earl Grey Chiffon',      category: 'Chiffon', price: 480000, sold: 36, stock: 8,  emoji: '🫖' },
  { id: '2',  name: 'Raspberry Rose Tart',    category: 'Tart',    price: 145000, sold: 72, stock: 24, emoji: '🌹' },
  { id: '3',  name: 'Pistachio Entremet',     category: 'Entremet',price: 480000, sold: 29, stock: 5,  emoji: '🍃' },
  { id: '4',  name: 'Classic Croissant',      category: 'Viennoiserie', price: 65000, sold: 154, stock: 40, emoji: '🥐' },
  { id: 'm1', name: 'Earl Grey Mousse',       category: 'Mousse',  price: 120000, sold: 55, stock: 18, emoji: '🫖' },
  { id: 'm2', name: 'Ispahan Macaron',        category: 'Macaron', price: 45000,  sold: 210, stock: 60, emoji: '🌸' },
  { id: 'm3', name: 'Matcha Yuzu',            category: 'Entremet',price: 110000, sold: 44, stock: 10, emoji: '🍵' },
  { id: 'm4', name: 'Spring Tartlet',         category: 'Tart',    price: 135000, sold: 67, stock: 22, emoji: '🌼' },
];

const MOCK_STATS = {
  revenue: { today: 2340000, week: 14850000, month: 58200000, trend: +12.4 },
  orders: { today: 5, week: 38, month: 142, trend: +8.1 },
  newCustomers: { today: 3, week: 19, month: 74, trend: +5.6 },
  avgOrderValue: { value: 680000, trend: -2.3 },
  weeklySales: [
    { day: 'Mon', value: 1800000 },
    { day: 'Tue', value: 2400000 },
    { day: 'Wed', value: 1600000 },
    { day: 'Thu', value: 3200000 },
    { day: 'Fri', value: 2800000 },
    { day: 'Sat', value: 1650000 },
    { day: 'Sun', value: 1400000 },
  ],
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

const fmt = (n: number) =>
  n >= 1000000
    ? `${(n / 1000000).toFixed(1)}M`
    : n >= 1000
    ? `${(n / 1000).toFixed(0)}k`
    : n.toString();

const fmtVND = (n: number) => n.toLocaleString('vi-VN') + '₫';

const STATUS_CONFIG: Record<string, { label: string; bg: string; text: string; dot: string }> = {
  delivered:  { label: 'Đã giao',     bg: 'bg-emerald-50',  text: 'text-emerald-700', dot: 'bg-emerald-500' },
  processing: { label: 'Đang xử lý', bg: 'bg-blue-50',     text: 'text-blue-700',    dot: 'bg-blue-500'    },
  pending:    { label: 'Chờ xác nhận',bg: 'bg-amber-50',   text: 'text-amber-700',   dot: 'bg-amber-500'   },
  cancelled:  { label: 'Đã huỷ',      bg: 'bg-red-50',     text: 'text-red-700',     dot: 'bg-red-400'     },
};

const getStatusLabel = (status: string, lang: 'vi' | 'en') => {
  if (lang === 'en') {
    if (status === 'delivered') return 'Delivered';
    if (status === 'processing') return 'Processing';
    if (status === 'pending') return 'Pending';
    if (status === 'cancelled') return 'Cancelled';
  }
  return STATUS_CONFIG[status]?.label ?? status;
};

const CONSULT_STATUS: Record<string, { label: string; bg: string; text: string }> = {
  unread:  { label: 'Chưa đọc',  bg: 'bg-rose-50',    text: 'text-rose-700'   },
  replied: { label: 'Đã trả lời',bg: 'bg-emerald-50', text: 'text-emerald-700'},
  pending: { label: 'Chờ xử lý', bg: 'bg-amber-50',  text: 'text-amber-700'  },
};

const getConsultStatusLabel = (status: string, lang: 'vi' | 'en') => {
  if (lang === 'en') {
    if (status === 'unread') return 'Unread';
    if (status === 'replied') return 'Replied';
    if (status === 'pending') return 'Pending';
  }
  return CONSULT_STATUS[status]?.label ?? status;
};

const CHANNEL_ICON: Record<string, { icon: string; color: string }> = {
  zalo:  { icon: 'chat', color: 'text-blue-500' },
  chat:  { icon: 'forum', color: 'text-[#735c00]' },
  email: { icon: 'mail', color: 'text-stone-500' },
};

type AdminTab = 'dashboard' | 'orders' | 'consultations' | 'products' | 'add-product';

interface AdminPageProps {
  onClose: () => void;
  lang: 'vi' | 'en';
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function StatCard({ icon, label, value, sub, trend, color }: {
  icon: string; label: string; value: string; sub: string; trend?: number; color: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-card border border-stone-100 flex flex-col gap-3 group hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300">
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <span className="material-symbols-outlined text-xl">{icon}</span>
        </div>
        {trend !== undefined && (
          <span className={`text-xs font-bold flex items-center gap-0.5 ${trend >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
            <span className="material-symbols-outlined text-sm leading-none">
              {trend >= 0 ? 'trending_up' : 'trending_down'}
            </span>
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div>
        <p className="text-[10px] sm:text-xs text-stone-400 font-label-caps font-bold uppercase tracking-wider">{label}</p>
        <p className="text-2xl sm:text-3xl font-extrabold text-ink mt-0.5 font-body-md tracking-tight">{value}</p>
        <p className="text-[10px] sm:text-xs text-stone-400 mt-0.5">{sub}</p>
      </div>
    </div>
  );
}

function Badge({ status, type, lang }: { status: string; type: 'order' | 'consult'; lang: 'vi' | 'en' }) {
  const cfg = type === 'order' ? STATUS_CONFIG[status] : CONSULT_STATUS[status];
  if (!cfg) return null;
  const label = type === 'order' ? getStatusLabel(status, lang) : getConsultStatusLabel(status, lang);
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold font-label-caps ${cfg.bg} ${cfg.text}`}>
      {type === 'order' && <span className={`w-1.5 h-1.5 rounded-full ${(cfg as any).dot}`} />}
      {label}
    </span>
  );
}

function MiniBarChart({ data, lang }: { data: { day: string; value: number }[]; lang: 'vi' | 'en' }) {
  const max = Math.max(...data.map(d => d.value));
  const t = T[lang];
  return (
    <div className="flex items-end gap-1.5 h-16">
      {data.map((d, i) => {
        const translatedDay = (t.days as any)[d.day] || d.day;
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div
              className="w-full rounded-t-md bg-[#735c00]/20 group-hover:bg-[#735c00]/30 transition-all duration-500 hover:bg-[#735c00] cursor-default"
              style={{ height: `${(d.value / max) * 56}px` }}
              title={fmtVND(d.value)}
            />
            <span className="text-[9px] text-stone-400 font-label-caps">{translatedDay}</span>
          </div>
        );
      })}
    </div>
  );
}

// ─── Tab: Dashboard ──────────────────────────────────────────────────────────

function DashboardTab({ lang, products }: { lang: 'vi' | 'en'; products: any[] }) {
  const t = T[lang];
  const topProducts = [...products].sort((a, b) => b.sold - a.sold).slice(0, 5);
  const recentOrders = MOCK_ORDERS.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon="payments" label={t.todayRevenue} value={fmt(MOCK_STATS.revenue.today) + '₫'} sub={`${t.monthRevenue}: 58.2M₫`} trend={MOCK_STATS.revenue.trend} color="bg-[#735c00]/10 text-[#735c00]" />
        <StatCard icon="shopping_bag" label={t.orders} value={String(MOCK_STATS.orders.today)} sub={`${t.weekOrders}: ${MOCK_STATS.orders.week}`} trend={MOCK_STATS.orders.trend} color="bg-blue-50 text-blue-600" />
        <StatCard icon="person_add" label={lang === 'vi' ? 'Khách mới' : 'New Customers'} value={String(MOCK_STATS.newCustomers.today)} sub={`${t.monthCustomers}: ${MOCK_STATS.newCustomers.month}`} trend={MOCK_STATS.newCustomers.trend} color="bg-violet-50 text-violet-600" />
        <StatCard icon="analytics" label={t.avgOrderValue} value={fmt(MOCK_STATS.avgOrderValue.value) + '₫'} sub={t.vsLastMonth} trend={MOCK_STATS.avgOrderValue.trend} color="bg-amber-50 text-amber-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Weekly Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-4 sm:p-5 shadow-card border border-stone-100 group">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-ink font-h3">{t.sevenDaysRevenue}</h3>
              <p className="text-xs text-stone-400">{lang === 'vi' ? 'Tuần này' : 'This week'}: {fmt(MOCK_STATS.revenue.week)}₫</p>
            </div>
            <span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full font-bold">+12.4%</span>
          </div>
          <MiniBarChart data={MOCK_STATS.weeklySales} lang={lang} />
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-card border border-stone-100">
          <h3 className="font-semibold text-ink mb-4 font-h3">{t.bestSellers}</h3>
          <div className="space-y-3">
            {topProducts.map((p, i) => {
              const displayName = lang === 'en' && p.nameEn ? p.nameEn : p.name;
              return (
                <div key={p.id} className="flex items-center gap-3">
                  <span className="w-5 h-5 text-xs font-bold text-stone-400 flex-shrink-0 font-body-md">{i + 1}</span>
                  <span className="text-lg">{p.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-ink truncate font-body-md">{displayName}</p>
                    <div className="w-full bg-stone-100 rounded-full h-1 mt-1">
                      <div className="bg-[#735c00] h-1 rounded-full" style={{ width: `${(p.sold / 210) * 100}%` }} />
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#735c00] flex-shrink-0 font-body-md">{p.sold}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl shadow-card border border-stone-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-stone-100 flex items-center justify-between">
          <h3 className="font-semibold text-ink font-h3">{t.recentOrders}</h3>
          <span className="text-xs text-[#735c00] font-bold cursor-pointer hover:underline font-body-md">{t.viewAll} →</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs font-body-md">
            <thead>
              <tr className="text-stone-400 font-label-caps uppercase tracking-wider border-b border-stone-50">
                <th className="text-left px-5 py-2.5">{t.orderCode}</th>
                <th className="text-left px-5 py-2.5 hidden sm:table-cell">{t.customer}</th>
                <th className="text-left px-5 py-2.5 hidden md:table-cell">{t.productName}</th>
                <th className="text-right px-5 py-2.5">{t.total}</th>
                <th className="text-center px-5 py-2.5">{t.status}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {recentOrders.map(o => (
                <tr key={o.id} className="hover:bg-stone-50/50 transition-colors">
                  <td className="px-5 py-3 font-body-md font-bold text-[#735c00]">{o.id}</td>
                  <td className="px-5 py-3 hidden sm:table-cell font-medium text-ink">{o.customer}</td>
                  <td className="px-5 py-3 hidden md:table-cell text-stone-500 max-w-[200px] truncate">{o.product}</td>
                  <td className="px-5 py-3 text-right font-bold text-ink font-body-md">{fmtVND(o.total)}</td>
                  <td className="px-5 py-3 text-center"><Badge status={o.status} type="order" lang={lang} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── Tab: Orders ─────────────────────────────────────────────────────────────

function OrdersTab({ lang }: { lang: 'vi' | 'en' }) {
  const t = T[lang];
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const statuses = ['all', 'pending', 'processing', 'delivered', 'cancelled'];
  const filtered = MOCK_ORDERS.filter(o =>
    (filter === 'all' || o.status === filter) &&
    (o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.includes(search))
  );

  return (
    <div className="space-y-4 font-body-md">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-lg leading-none">search</span>
          <input
            type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#735c00]/30 font-body-md"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {statuses.map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border font-body-md ${
                filter === s ? 'bg-[#735c00] text-white border-[#735c00]' : 'bg-white text-stone-500 border-stone-200 hover:border-[#735c00]/30'
              }`}>
              {s === 'all' ? t.filterAll : getStatusLabel(s, lang)}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-card border border-stone-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs font-body-md">
            <thead>
              <tr className="text-stone-400 font-label-caps uppercase tracking-wider bg-stone-50 border-b border-stone-100">
                <th className="text-left px-3 sm:px-5 py-3">{t.orderCode}</th>
                <th className="text-left px-3 sm:px-5 py-3">{t.customer}</th>
                <th className="text-left px-3 sm:px-5 py-3 hidden lg:table-cell">{t.productName}</th>
                <th className="text-left px-3 sm:px-5 py-3 hidden sm:table-cell">{lang === 'vi' ? 'Ngày' : 'Date'}</th>
                <th className="text-right px-3 sm:px-5 py-3">{lang === 'vi' ? 'Tổng tiền' : 'Total'}</th>
                <th className="text-center px-3 sm:px-5 py-3">{t.status}</th>
                <th className="text-center px-3 sm:px-5 py-3">{t.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {filtered.map(o => (
                <tr key={o.id} className="hover:bg-amber-50/20 transition-colors group">
                  <td className="px-3 sm:px-5 py-3.5 font-body-md font-bold text-[#735c00]">{o.id}</td>
                  <td className="px-3 sm:px-5 py-3.5">
                    <p className="font-semibold text-ink">{o.customer}</p>
                    <p className="text-stone-400 text-[10px]">{o.phone}</p>
                  </td>
                  <td className="px-3 sm:px-5 py-3.5 hidden lg:table-cell text-stone-500 max-w-[220px] truncate">{o.product}</td>
                  <td className="px-3 sm:px-5 py-3.5 hidden sm:table-cell text-stone-400">{o.date}</td>
                  <td className="px-3 sm:px-5 py-3.5 text-right font-bold text-ink font-body-md">{fmtVND(o.total)}</td>
                  <td className="px-3 sm:px-5 py-3.5 text-center"><Badge status={o.status} type="order" lang={lang} /></td>
                  <td className="px-3 sm:px-5 py-3.5 text-center">
                    <div className="flex items-center justify-center gap-1 md:opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500 cursor-pointer border-0 bg-transparent transition-colors" title={lang === 'vi' ? 'Chi tiết' : 'Details'}>
                        <span className="material-symbols-outlined text-sm leading-none">visibility</span>
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-emerald-50 text-emerald-500 cursor-pointer border-0 bg-transparent transition-colors" title={lang === 'vi' ? 'Xác nhận' : 'Confirm'}>
                        <span className="material-symbols-outlined text-sm leading-none">check_circle</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-stone-400">
            <span className="material-symbols-outlined text-4xl block mb-2">inbox</span>
            <p className="text-sm">{lang === 'vi' ? 'Không tìm thấy đơn hàng phù hợp' : 'No matching orders found'}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Tab: Consultations ───────────────────────────────────────────────────────

function ConsultationsTab({ lang }: { lang: 'vi' | 'en' }) {
  const t = T[lang];
  const [selected, setSelected] = useState<typeof MOCK_CONSULTATIONS[0] | null>(null);
  const [reply, setReply] = useState('');
  const [filter, setFilter] = useState('all');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const filtered = MOCK_CONSULTATIONS.filter(c => filter === 'all' || c.status === filter);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 h-full relative font-body-md overflow-hidden">
      {/* List */}
      {(!isMobile || !selected) && (
        <div className="lg:col-span-2 flex flex-col h-full overflow-hidden space-y-3">
          <div className="flex gap-2 flex-shrink-0">
            {['all','unread','pending','replied'].map(s => (
              <button key={s} onClick={() => setFilter(s)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border font-body-md ${
                  filter === s ? 'bg-[#735c00] text-white border-[#735c00]' : 'bg-white text-stone-500 border-stone-200'
                }`}>
                {s === 'all' ? t.filterAll : s === 'unread' ? t.unread : s === 'pending' ? t.pending : t.replied}
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {filtered.map(c => (
              <button key={c.id} onClick={() => setSelected(c)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer group font-body-md ${
                  selected?.id === c.id ? 'bg-[#735c00] border-[#735c00] text-white' : 'bg-white border-stone-100 hover:border-[#735c00]/30 hover:shadow-sm'
                }`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`material-symbols-outlined text-sm ${selected?.id === c.id ? 'text-white/70' : CHANNEL_ICON[c.channel]?.color}`}>
                        {CHANNEL_ICON[c.channel]?.icon}
                      </span>
                      <p className={`font-semibold text-sm truncate ${selected?.id === c.id ? 'text-white' : 'text-ink'}`}>{c.customer}</p>
                      {c.status === 'unread' && <span className="w-2 h-2 rounded-full bg-rose-500 flex-shrink-0" />}
                    </div>
                    <p className={`text-xs font-medium mb-1 ${selected?.id === c.id ? 'text-white/80' : 'text-[#735c00]'}`}>{c.topic}</p>
                    <p className={`text-xs truncate ${selected?.id === c.id ? 'text-white/60' : 'text-stone-400'}`}>{c.message}</p>
                  </div>
                  <Badge status={c.status} type="consult" lang={lang} />
                </div>
                <p className={`text-[10px] mt-2 ${selected?.id === c.id ? 'text-white/50' : 'text-stone-300'}`}>{c.date}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Detail */}
      {(!isMobile || selected) && (
        <div className="lg:col-span-3 h-full overflow-hidden">
          {selected ? (
            <div className="bg-white rounded-2xl shadow-card border border-stone-100 flex flex-col h-full overflow-hidden">
              {/* Header */}
              <div className="px-3 sm:px-5 py-3 sm:py-4 border-b border-stone-100 flex items-center gap-2 sm:gap-3 flex-shrink-0">
                {isMobile && (
                  <button 
                    onClick={() => setSelected(null)}
                    className="p-2 -ml-2 rounded-xl hover:bg-stone-100 cursor-pointer bg-transparent border-0 transition-colors mr-1 text-stone-500 flex items-center justify-center"
                  >
                    <span className="material-symbols-outlined text-lg leading-none">arrow_back</span>
                  </button>
                )}
                <div className="w-9 h-9 rounded-full bg-[#735c00]/10 flex items-center justify-center text-[#735c00] font-bold text-sm">
                  {selected.customer[0]}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-ink text-sm">{selected.customer}</p>
                  <p className="text-xs text-stone-400">{selected.topic} · {selected.date}</p>
                </div>
                <Badge status={selected.status} type="consult" lang={lang} />
              </div>
              {/* Message */}
              <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-4">
                <div className="flex gap-2 sm:gap-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 text-xs font-bold flex-shrink-0">
                    {selected.customer[0]}
                  </div>
                  <div className="bg-stone-100 rounded-2xl rounded-tl-sm px-3 sm:px-4 py-2 sm:py-3 max-w-[85%] sm:max-w-[80%]">
                    <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-body-md">{selected.message}</p>
                  </div>
                </div>
                {selected.status === 'replied' && (
                  <div className="flex gap-2 sm:gap-3 justify-end">
                    <div className="bg-[#735c00] rounded-2xl rounded-tr-sm px-3 sm:px-4 py-2 sm:py-3 max-w-[85%] sm:max-w-[80%] text-left">
                      <p className="text-xs sm:text-sm text-white leading-relaxed font-body-md">
                        {lang === 'vi' 
                          ? 'Dạ chào bạn! Cảm ơn bạn đã liên hệ với Mộc Vị Bakery. Chúng tôi sẽ hỗ trợ bạn sớm nhất nhé 🍰' 
                          : 'Hello! Thank you for contacting Mộc Vị Bakery. We will assist you shortly 🍰'}
                      </p>
                    </div>
                    <img src={logo} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-stone-200 object-contain bg-white p-0.5 flex-shrink-0" alt="Mộc Vị Logo" />
                  </div>
                )}
              </div>
              {/* Reply input */}
              <div className="px-3 sm:px-4 py-2 sm:py-3 border-t border-stone-100 flex gap-2 flex-shrink-0">
                <input
                  type="text" value={reply} onChange={e => setReply(e.target.value)}
                  placeholder={t.replyPlaceholder}
                  className="flex-1 bg-stone-50 rounded-xl px-3 sm:px-4 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#735c00]/20 border border-stone-200 font-body-md"
                />
                <button
                  onClick={() => { setReply(''); }}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#735c00] text-white flex items-center justify-center cursor-pointer border-0 font-body-md hover:bg-[#5a4700] transition-colors flex-shrink-0"
                >
                  <span className="material-symbols-outlined text-sm sm:text-base leading-none">send</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-card border border-stone-100 h-full flex flex-col items-center justify-center text-stone-300">
              <span className="material-symbols-outlined text-5xl mb-3">chat_bubble_outline</span>
              <p className="text-sm font-body-md">{t.selectConsultation}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Tab: Products ───────────────────────────────────────────────────────────

function ProductsTab({ products, onDelete, onAddNew, onReset, lang }: {
  products: any[]; onDelete: (id: string) => void; onAddNew: () => void; onReset: () => void; lang: 'vi' | 'en';
}) {
  const t = T[lang];
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'sold' | 'price' | 'stock'>('sold');

  const filtered = products
    .filter(p => {
      const matchName = p.name.toLowerCase().includes(search.toLowerCase()) || 
                        (p.nameEn && p.nameEn.toLowerCase().includes(search.toLowerCase()));
      const matchCat = p.category.toLowerCase().includes(search.toLowerCase());
      return matchName || matchCat;
    })
    .sort((a, b) => b[sortBy] - a[sortBy]);

  return (
    <div className="space-y-4 font-body-md">
      {/* Demo Banner */}
      <div className="bg-amber-50/70 border border-amber-200/60 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-amber-900 text-xs sm:text-sm animate-fadeIn">
        <div className="flex items-start sm:items-center gap-2.5">
          <span className="material-symbols-outlined text-amber-600 text-xl leading-none mt-0.5 sm:mt-0 flex-shrink-0">info</span>
          <p className="leading-relaxed font-body-md">
            {t.demoModeWarning}
          </p>
        </div>
        <button 
          onClick={onReset}
          className="text-xs font-bold text-amber-700 bg-amber-100 hover:bg-amber-200 px-3.5 py-2 rounded-xl border-0 cursor-pointer transition-colors flex-shrink-0 self-start sm:self-center font-body-md"
        >
          {t.resetDemo}
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-center">
        <div className="relative flex-1 w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-lg leading-none">search</span>
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder={t.searchProducts}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#735c00]/30 font-body-md"
          />
        </div>
        <div className="flex gap-2 items-center w-full sm:w-auto justify-between sm:justify-start">
          <div className="flex gap-1.5 items-center">
            <span className="text-xs text-stone-400 hidden xs:inline">{t.sortBy}</span>
            {(['sold','price','stock'] as const).map(s => (
              <button key={s} onClick={() => setSortBy(s)}
                className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer border transition-all font-body-md ${
                  sortBy === s ? 'bg-[#735c00] text-white border-[#735c00]' : 'bg-white text-stone-500 border-stone-200'
                }`}>
                {s === 'sold' ? t.bestSelling : s === 'price' ? t.price : t.stock}
              </button>
            ))}
          </div>
          <button onClick={onAddNew}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#735c00] hover:bg-[#5a4700] text-white rounded-xl text-xs font-bold cursor-pointer border-0 transition-colors font-body-md flex-shrink-0">
            <span className="material-symbols-outlined text-base leading-none">add</span>
            {t.addNew}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(p => {
          const isCustom = p.id.startsWith('custom-');
          const displayName = lang === 'en' && p.nameEn ? p.nameEn : p.name;
          return (
            <div key={p.id} className="bg-white rounded-2xl p-4 shadow-card border border-stone-100 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-2xl flex-shrink-0 overflow-hidden border border-stone-100 shadow-inner">
                    {p.imageUrl ? (
                      <img src={p.imageUrl} alt={displayName} className="w-full h-full object-cover" />
                    ) : (
                      p.emoji || '🍰'
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <p className="font-semibold text-ink text-sm truncate font-body-md flex-1">{displayName}</p>
                      {isCustom && (
                        <span className="text-[9px] font-bold text-amber-700 bg-amber-50 border border-amber-200/50 px-1.5 py-0.5 rounded-md flex-shrink-0">
                          ✨ {lang === 'vi' ? 'Mới (Demo)' : 'New (Demo)'}
                        </span>
                      )}
                    </div>
                    <span className="inline-block mt-1 text-[10px] font-bold font-label-caps text-stone-400 bg-stone-50 px-2 py-0.5 rounded-full border border-stone-100">
                      {p.category}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-3 font-body-md">
                  <div className="text-center bg-stone-50 rounded-xl p-2">
                    <p className="text-[10px] text-stone-400 font-label-caps">{t.price}</p>
                    <p className="text-xs font-bold text-[#735c00]">{fmt(p.price)}₫</p>
                  </div>
                  <div className="text-center bg-stone-50 rounded-xl p-2">
                    <p className="text-[10px] text-stone-400 font-label-caps">{lang === 'vi' ? 'Đã bán' : 'Sold'}</p>
                    <p className="text-xs font-bold text-ink">{p.sold}</p>
                  </div>
                  <div className={`text-center rounded-xl p-2 ${p.stock <= 8 ? 'bg-red-50' : 'bg-stone-50'}`}>
                    <p className="text-[10px] text-stone-400 font-label-caps">{t.stock}</p>
                    <p className={`text-xs font-bold ${p.stock <= 8 ? 'text-red-500' : 'text-ink'}`}>{p.stock}</p>
                  </div>
                </div>

                {/* Popularity bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-stone-400">
                    <span>{lang === 'vi' ? 'Độ phổ biến' : 'Popularity'}</span>
                    <span>{Math.round((p.sold / 210) * 100)}%</span>
                  </div>
                  <div className="w-full bg-stone-100 rounded-full h-1.5">
                    <div className="bg-[#735c00] h-1.5 rounded-full transition-all" style={{ width: `${(p.sold / 210) * 100}%` }} />
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-4 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="flex-1 py-1.5 text-xs font-bold text-stone-400 border border-stone-200 rounded-lg bg-transparent cursor-not-allowed transition-colors font-body-md" disabled>
                  ✏️ {t.edit}
                </button>
                {isCustom ? (
                  <button 
                    onClick={() => onDelete(p.id)}
                    className="flex-1 py-1.5 text-xs font-bold text-red-500 border border-red-200 rounded-lg hover:bg-red-50 cursor-pointer bg-transparent transition-all font-body-md"
                  >
                    🗑 {t.delete}
                  </button>
                ) : (
                  <button 
                    className="flex-1 py-1.5 text-xs font-bold text-stone-300 border border-stone-150 rounded-lg bg-stone-50 cursor-not-allowed font-body-md"
                    disabled
                    title={lang === 'vi' ? 'Không thể xoá sản phẩm mẫu' : 'Cannot delete mock product'}
                  >
                    🔒 {t.delete}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Tab: Add Product ─────────────────────────────────────────────────────────

function AddProductTab({ onBack, onSave, showToast, lang }: {
  onBack: () => void; onSave: (product: any) => void; showToast: (msg: string, type?: any) => void; lang: 'vi' | 'en';
}) {
  const t = T[lang];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({
    name: '', nameEn: '', category: 'Mousse', price: '', stock: '',
    desc: '', descEn: '', available: true, emoji: '🍰'
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const EMOJIS = ['🍰', '🍓', '🥐', '🧁', '🍩', '🍪', '🍞', '🧀', '🍋', '🍵', '🌸', '🌹', '🫖', '🥯', '🥞', '🧇'];

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast(
          lang === 'vi' ? 'Kích thước ảnh quá lớn! Vui lòng chọn ảnh dưới 5MB.' : 'File size too large! Please choose an image under 5MB.',
          'warning'
        );
        return;
      }
      const reader = new FileReader();
      reader.onload = async (event) => {
        const rawBase64 = event.target?.result as string;
        showToast(lang === 'vi' ? 'Đang nén ảnh...' : 'Compressing image...', 'info');
        const compressed = await compressImage(rawBase64);
        setImagePreview(compressed);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (!form.name.trim()) {
      showToast(lang === 'vi' ? 'Vui lòng nhập tên sản phẩm tiếng Việt!' : 'Please enter Vietnamese product name!', 'warning');
      return;
    }
    const priceNum = Number(form.price);
    if (!form.price || isNaN(priceNum) || priceNum < 0) {
      showToast(lang === 'vi' ? 'Giá sản phẩm không hợp lệ!' : 'Invalid product price!', 'warning');
      return;
    }

    const newProduct = {
      id: 'custom-' + Date.now(),
      name: form.name.trim(),
      nameEn: form.nameEn.trim() || form.name.trim(),
      category: form.category,
      price: priceNum,
      sold: 0,
      stock: Number(form.stock) || 10,
      emoji: form.emoji,
      imageUrl: imagePreview || undefined,
      desc: form.desc.trim(),
      descEn: form.descEn.trim() || form.desc.trim(),
      available: form.available
    };

    onSave(newProduct);
  };

  const Field = ({ label, id, type='text', value, onChange, placeholder }: any) => (
    <div className="font-body-md">
      <label htmlFor={id} className="block text-xs font-bold text-stone-500 font-label-caps mb-1.5">{label}</label>
      <input
        id={id} type={type} value={value}
        onChange={(e: any) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#735c00]/30 focus:border-[#735c00]/50 transition-all font-body-md"
      />
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto space-y-5 font-body-md pb-8">
      <div className="flex items-center gap-3 mb-2">
        <button onClick={onBack} className="p-2 rounded-xl hover:bg-stone-100 cursor-pointer bg-transparent border-0 transition-colors">
          <span className="material-symbols-outlined text-stone-500 leading-none">arrow_back</span>
        </button>
        <div>
          <h2 className="font-bold text-ink font-h2">{t.addNewProductTitle}</h2>
          <p className="text-xs text-stone-400">{t.formSubtitle}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-stone-100 space-y-4">
        <h3 className="text-sm font-bold text-[#735c00] font-label-caps">{t.basicInfo}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={t.productNameVi} id="name-vi" value={form.name} onChange={(v: string) => setForm(f => ({...f, name: v}))} placeholder="VD: Bánh Mousse Dâu Tây" />
          <Field label={t.productNameEn} id="name-en" value={form.nameEn} onChange={(v: string) => setForm(f => ({...f, nameEn: v}))} placeholder="VD: Strawberry Mousse Cake" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-stone-500 font-label-caps mb-1.5">{t.category}</label>
            <select value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))}
              className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#735c00]/30 font-body-md">
              {['Mousse','Chiffon','Tart','Entremet','Viennoiserie','Macaron','Bespoke'].map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <Field label={t.priceVnd} id="price" type="number" value={form.price} onChange={(v: string) => setForm(f => ({...f, price: v}))} placeholder="480000" />
          <Field label={t.stockQty} id="stock" type="number" value={form.stock} onChange={(v: string) => setForm(f => ({...f, stock: v}))} placeholder="20" />
        </div>
      </div>

      {/* Description */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-stone-100 space-y-4">
        <h3 className="text-sm font-bold text-[#735c00] font-label-caps">{t.productDesc}</h3>
        <div>
          <label className="block text-xs font-bold text-stone-500 font-label-caps mb-1.5">{t.descVi}</label>
          <textarea value={form.desc} onChange={e => setForm(f => ({...f, desc: e.target.value}))}
            rows={3} placeholder={t.descViPlaceholder}
            className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#735c00]/30 resize-none font-body-md"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-stone-500 font-label-caps mb-1.5">{t.descEn}</label>
          <textarea value={form.descEn} onChange={e => setForm(f => ({...f, descEn: e.target.value}))}
            rows={3} placeholder={t.descEnPlaceholder}
            className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#735c00]/30 resize-none font-body-md"
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setForm(f => ({...f, available: !f.available}))}
            className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer border-0 ${form.available ? 'bg-[#735c00]' : 'bg-stone-300'}`}
          >
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${form.available ? 'translate-x-5' : ''}`} />
          </button>
          <span className="text-sm text-stone-600 font-body-md">{t.showOnMenu}</span>
        </div>
      </div>

      {/* Emoji Representative (Unique feature!) */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-stone-100 space-y-3">
        <h3 className="text-sm font-bold text-[#735c00] font-label-caps">{t.emojiRep}</h3>
        <div className="flex flex-wrap gap-2.5">
          {EMOJIS.map(emoji => (
            <button
              key={emoji}
              type="button"
              onClick={() => setForm(f => ({ ...f, emoji }))}
              className={`w-10 h-10 text-xl rounded-xl flex items-center justify-center border cursor-pointer transition-all ${
                form.emoji === emoji ? 'bg-[#735c00]/10 border-[#735c00] scale-105' : 'bg-stone-50 border-stone-200 hover:border-stone-400'
              }`}
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>

      {/* Product Image */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-stone-100">
        <h3 className="text-sm font-bold text-[#735c00] font-label-caps mb-3">{t.image}</h3>
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleImageChange} 
          accept="image/*" 
          className="hidden" 
        />
        
        {imagePreview ? (
          <div className="relative w-full aspect-video sm:aspect-[21/9] rounded-xl overflow-hidden border border-stone-200 shadow-inner group">
            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                type="button"
                onClick={() => setImagePreview(null)}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold border-0 cursor-pointer transition-colors"
              >
                {lang === 'vi' ? 'Gỡ ảnh' : 'Remove image'}
              </button>
            </div>
          </div>
        ) : (
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-stone-200 rounded-xl p-6 sm:p-8 text-center hover:border-[#735c00]/40 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-3xl text-stone-300 block mb-2">add_photo_alternate</span>
            <p className="text-xs text-stone-500 font-semibold font-body-md">{t.uploadPrompt}</p>
            <p className="text-[10px] text-stone-400 mt-1 font-body-md">{t.uploadLimit}</p>
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <button onClick={onBack} className="flex-1 py-3 border border-stone-200 rounded-xl text-sm font-bold text-stone-500 hover:bg-stone-50 cursor-pointer bg-white transition-colors font-body-md">
          {t.cancel}
        </button>
        <button onClick={handleSave}
          className="flex-1 py-3 bg-[#735c00] hover:bg-[#5a4700] text-white rounded-xl text-sm font-bold cursor-pointer border-0 transition-all flex items-center justify-center gap-2 font-body-md">
          <span className="material-symbols-outlined text-base leading-none">save</span> 
          {t.saveProduct}
        </button>
      </div>
    </div>
  );
}

// ─── Main Admin Page ─────────────────────────────────────────────────────────

export function AdminPage({ onClose, lang }: AdminPageProps) {
  const t = T[lang];
  const [tab, setTab] = useState<AdminTab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth >= 768;
    }
    return true;
  });
  const [customProducts, setCustomProducts] = useState<any[]>([]);

  // Local Toast Notification
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'info' | 'warning' }>({
    show: false,
    message: '',
    type: 'success'
  });

  const showLocalToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToast({ show: true, message, type });
  };

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => setToast(prev => ({ ...prev, show: false })), 3500);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  // Load custom products on mount
  useEffect(() => {
    const stored = localStorage.getItem('mocvi_custom_products');
    if (stored) {
      try {
        setCustomProducts(JSON.parse(stored));
      } catch (e) {
        console.error(e);
      }
    }

    // Auto-collapse sidebar on mobile
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  }, []);

  const handleAddProduct = (newProduct: any) => {
    const updated = [...customProducts, newProduct];
    setCustomProducts(updated);
    localStorage.setItem('mocvi_custom_products', JSON.stringify(updated));
    showLocalToast(
      lang === 'vi' 
        ? `Đã thêm bánh "${newProduct.name}" vào thực đơn!` 
        : `Successfully added "${newProduct.nameEn || newProduct.name}" to the menu!`,
      'success'
    );
    setTab('products');
  };

  const handleDeleteProduct = (id: string) => {
    const updated = customProducts.filter(p => p.id !== id);
    setCustomProducts(updated);
    localStorage.setItem('mocvi_custom_products', JSON.stringify(updated));
    showLocalToast(t.successDelete, 'success');
  };

  const handleResetDemoData = () => {
    setCustomProducts([]);
    localStorage.removeItem('mocvi_custom_products');
    showLocalToast(t.restoredDefault, 'info');
  };

  const allProducts = [...MOCK_PRODUCTS, ...customProducts];

  const NAV_ITEMS: { id: AdminTab; icon: string; label: string; badge?: number }[] = [
    { id: 'dashboard',     icon: 'grid_view',    label: t.overview },
    { id: 'orders',        icon: 'receipt_long', label: t.orders, badge: MOCK_ORDERS.filter(o => o.status === 'pending').length },
    { id: 'consultations', icon: 'forum',        label: t.consultations, badge: MOCK_CONSULTATIONS.filter(c => c.status === 'unread').length },
    { id: 'products',      icon: 'storefront',   label: t.products },
  ];

  const tabTitle: Record<AdminTab, string> = {
    dashboard: t.overview,
    orders: t.orders,
    consultations: t.consultations,
    products: t.products,
    'add-product': t.addProduct,
  };

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[300] flex font-body-md text-ink"
      style={{ background: '#F4F1EA' }}
    >
      {/* ── Sidebar Backdrop for Mobile ── */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-[290] bg-stone-900/35 backdrop-blur-xs md:hidden"
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={`fixed md:relative top-0 bottom-0 left-0 z-[300] md:z-auto h-full flex flex-col bg-[#FDFBF7] text-stone-600 border-r border-stone-200/60 transition-all duration-300 overflow-hidden flex-shrink-0
          ${sidebarOpen ? 'w-56 translate-x-0' : 'w-0 -translate-x-full md:w-16 md:translate-x-0'}`}
      >
        {/* Logo */}
        <div className="px-4 py-5 border-b border-stone-200/60 flex items-center gap-3">
          <img src={logo} className="w-8 h-8 object-contain bg-white rounded-lg p-0.5 border border-stone-200 flex-shrink-0" alt="Mộc Vị Logo" />
          {sidebarOpen && (
            <div className="min-w-0 font-body-md">
              <p className="text-sm font-bold leading-none truncate font-h2 text-[#735c00]">Mộc Vị</p>
              <p className="text-[10px] text-stone-400 mt-0.5">{t.adminPanel}</p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 space-y-1 px-2">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setTab(item.id);
                if (window.innerWidth < 768) {
                  setSidebarOpen(false);
                }
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer border-0 group font-body-md ${
                tab === item.id 
                  ? 'bg-[#735c00] text-white shadow-sm' 
                  : 'text-stone-500 hover:bg-[#735c00]/10 hover:text-[#735c00]'
              }`}
            >
              <span className="material-symbols-outlined text-xl leading-none flex-shrink-0">{item.icon}</span>
              {sidebarOpen && (
                <span className="text-sm font-medium flex-1 truncate">{item.label}</span>
              )}
              {sidebarOpen && item.badge ? (
                <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">{item.badge}</span>
              ) : null}
            </button>
          ))}
        </nav>

        {/* Collapse toggle */}
        <div className="px-2 py-4 border-t border-stone-200/60">
          <button
            onClick={() => setSidebarOpen(o => !o)}
            className="w-full flex items-center justify-center p-2.5 rounded-xl text-stone-400 hover:bg-stone-100 hover:text-forest cursor-pointer border-0 bg-transparent transition-all"
          >
            <span className="material-symbols-outlined text-xl leading-none">
              {sidebarOpen ? 'chevron_left' : 'chevron_right'}
            </span>
          </button>
        </div>
      </aside>

      {/* ── Main content ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b border-stone-200/60 px-4 sm:px-6 py-3 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            {/* Mobile Sidebar Toggle Button */}
            <button
              onClick={() => setSidebarOpen(o => !o)}
              className="md:hidden p-1.5 rounded-xl hover:bg-stone-100 text-stone-500 cursor-pointer bg-transparent border-0 flex items-center justify-center transition-colors"
              aria-label="Toggle Menu"
            >
              <span className="material-symbols-outlined text-xl">menu</span>
            </button>
            <div>
              <h1 className="font-bold text-ink text-base sm:text-lg leading-tight font-h1">
                {tabTitle[tab]}
              </h1>
              <p className="text-[10px] sm:text-xs text-stone-400 font-body-md">
                Mộc Vị Bakery · {new Date().toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative">
              <button className="p-2 rounded-xl hover:bg-stone-100 cursor-pointer bg-transparent border-0 transition-colors text-stone-500 flex items-center justify-center">
                <span className="material-symbols-outlined text-xl leading-none">notifications</span>
              </button>
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">3</span>
            </div>
            <button
              onClick={onClose}
              className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-xl text-xs font-bold cursor-pointer border-0 transition-colors font-body-md"
            >
              <span className="material-symbols-outlined text-base leading-none">close</span>
              {t.close}
            </button>
          </div>
        </header>

        {/* Content area */}
        <main className={`flex-1 ${tab === 'consultations' ? 'flex flex-col overflow-hidden p-2 sm:p-6' : 'overflow-y-auto p-4 sm:p-6'} bg-[#F4F1EA]`}>
          {tab === 'dashboard'     && <DashboardTab lang={lang} products={allProducts} />}
          {tab === 'orders'        && <OrdersTab lang={lang} />}
          {tab === 'consultations' && <ConsultationsTab lang={lang} />}
          {tab === 'products'      && (
            <ProductsTab 
              products={allProducts} 
              onDelete={handleDeleteProduct} 
              onAddNew={() => setTab('add-product')} 
              onReset={handleResetDemoData}
              lang={lang} 
            />
          )}
          {tab === 'add-product'   && (
            <AddProductTab 
              onBack={() => setTab('products')} 
              onSave={handleAddProduct} 
              showToast={showLocalToast}
              lang={lang} 
            />
          )}
        </main>
      </div>

      {/* Custom Toast Notification Overlay */}
      {toast.show && (
        <div className="fixed bottom-6 right-6 z-[9999] animate-slideInUp flex items-center gap-3 px-5 py-3.5 bg-white border border-stone-100 rounded-2xl shadow-float max-w-sm">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
            toast.type === 'success' ? 'bg-emerald-50 text-emerald-600' :
            toast.type === 'warning' ? 'bg-amber-50 text-amber-600' :
            'bg-blue-50 text-blue-600'
          }`}>
            <span className="material-symbols-outlined text-lg leading-none">
              {toast.type === 'success' ? 'check_circle' :
               toast.type === 'warning' ? 'warning' : 'info'}
            </span>
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold text-ink font-body-md leading-relaxed">{toast.message}</p>
          </div>
          <button 
            type="button"
            onClick={() => setToast(prev => ({ ...prev, show: false }))}
            className="p-1 rounded-lg text-stone-400 hover:bg-stone-50 cursor-pointer border-0 bg-transparent flex items-center justify-center flex-shrink-0"
          >
            <span className="material-symbols-outlined text-base leading-none">close</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default AdminPage;
