import React, { useState, useEffect } from 'react';
import type { BakeryImages } from '../services/imageService';

interface ProductDetailPageProps {
  productId: string;
  lang: 'vi' | 'en';
  images: BakeryImages;
  onNavigate: (page: 'home' | 'menu' | 'detail', param?: string) => void;
  onAddToCart: (id: string, name: string, quantity: number, size: string) => void;
}

interface DetailInfo {
  ingredients: string[];
  flavors: string[];
  storage: string[];
}

interface ProductDetails {
  id: string;
  nameVi: string;
  nameEn: string;
  price: string;
  badge?: 'Bestseller' | 'New' | 'Seasonal';
  rating: number;
  reviewsCount: number;
  descVi: string;
  descEn: string;
  imageUrl: string;
  sizesVi: string[];
  sizesEn: string[];
  detailsVi: DetailInfo;
  detailsEn: DetailInfo;
  reviewVi: { text: string; author: string; date: string };
  reviewEn: { text: string; author: string; date: string };
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId,
  lang,
  images,
  onNavigate,
  onAddToCart,
}) => {
  const [activeTab, setActiveTab] = useState<'ingredients' | 'flavors' | 'storage'>('ingredients');
  const [selectedSizeIndex, setSelectedSizeIndex] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);

  // Scroll to top on mount or product change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setQuantity(1);
    setSelectedSizeIndex(0);
    // Randomize favorite state or keep false
    setIsFavorite(false);
  }, [productId]);

  // Unified Product Database
  const productsDb: Record<string, ProductDetails> = {
    // Mockup Main Product
    'm5': {
      id: 'm5',
      nameVi: 'Mousse Dâu Tây Tươi',
      nameEn: 'Fresh Strawberry Mousse',
      price: '540.000 ₫',
      badge: 'Seasonal',
      rating: 4.5,
      reviewsCount: 128,
      descVi: 'Một vũ điệu nhẹ nhàng của mùa xuân. Lớp mousse dâu tây mượt mà ôm trọn cốt bánh chiffon mỏng nhẹ, điểm xuyết thạch dâu chua thanh, mang đến trải nghiệm tinh khôi và ngọt ngào như sương mai.',
      descEn: 'A gentle spring dance. Smooth strawberry mousse embraces a light, delicate chiffon cake, dotted with tart-sweet strawberry jelly, bringing a pure and sweet experience like morning dew.',
      imageUrl: images.strawberryMousse,
      sizesVi: ['4 inch', '6 inch', '8 inch'],
      sizesEn: ['4 inch', '6 inch', '8 inch'],
      detailsVi: {
        ingredients: [
          'Dâu tây tươi Đà Lạt chuẩn VietGAP',
          'Whipping cream Pháp thượng hạng',
          'Bột mì nguyên cám hữu cơ',
          'Đường mía chưa tinh luyện'
        ],
        flavors: [
          'Ngọt thanh dịu nhẹ từ dâu tây tươi',
          'Chua nhẹ tự nhiên, cân bằng vị giác',
          'Béo ngậy mượt mà của whipping cream',
          'Cốt bánh mềm xốp, tan trong miệng'
        ],
        storage: [
          'Bảo quản lạnh ở nhiệt độ 2-5°C',
          'Sử dụng tốt nhất trong vòng 48 giờ',
          'Tránh để bánh ở nhiệt độ phòng quá 30 phút',
          'Đậy kín khi cất vào tủ lạnh để tránh lẫn mùi'
        ]
      },
      detailsEn: {
        ingredients: [
          'VietGAP-standard fresh Da Lat strawberries',
          'Premium French whipping cream',
          'Organic whole wheat flour',
          'Unrefined cane sugar'
        ],
        flavors: [
          'Delicate sweet taste from fresh strawberries',
          'Natural light tartness, balancing the palate',
          'Smooth, rich texture of whipping cream',
          'Soft and spongy cake layers that melt in the mouth'
        ],
        storage: [
          'Keep refrigerated at 2-5°C',
          'Best consumed within 48 hours',
          'Do not leave at room temperature for over 30 minutes',
          'Store in an airtight container to prevent odor mixing'
        ]
      },
      reviewVi: {
        text: 'Bánh ngon tuyệt vời, vị dâu rất tươi và không bị ngọt gắt. Phù hợp cho những ai thích vị thanh mát.',
        author: 'Hà Nguyễn',
        date: 'Đã mua 2 ngày trước'
      },
      reviewEn: {
        text: 'Absolutely delicious cake! The strawberry flavor is very fresh and not overly sweet. Perfect for those who love refreshing flavors.',
        author: 'Ha Nguyen',
        date: 'Purchased 2 days ago'
      }
    },
    // Home Page Bestsellers
    '1': {
      id: '1',
      nameVi: 'Earl Grey Chiffon',
      nameEn: 'Earl Grey Chiffon',
      price: '120.000 ₫',
      badge: 'Bestseller',
      rating: 5.0,
      reviewsCount: 182,
      descVi: 'Bánh chiffon trà bá tước mềm xốp, phủ kem mascarpone vani Madagascar béo ngậy thanh lịch.',
      descEn: 'Soft and fluffy Earl Grey chiffon cake, topped with elegant Madagascar vanilla bean mascarpone cream.',
      imageUrl: images.earlGreyChiffon,
      sizesVi: ['Lát đơn', '6 inch', '8 inch'],
      sizesEn: ['Single slice', '6 inch', '8 inch'],
      detailsVi: {
        ingredients: [
          'Trà Bá Tước Twinings trứ danh',
          'Kem Mascarpone Pháp nhập khẩu',
          'Trứng gà ta hữu cơ tươi',
          'Hạt vani Madagascar nguyên bản'
        ],
        flavors: [
          'Thơm đậm hương cam bergamot từ trà đen',
          'Vị ngọt béo ngậy mượt mà của mascarpone',
          'Cốt chiffon nhẹ xốp như mây'
        ],
        storage: [
          'Bảo quản tủ mát nhiệt độ 2-6°C',
          'Thưởng thức tốt nhất trong 72 giờ',
          'Đậy kín để giữ ẩm cốt bánh'
        ]
      },
      detailsEn: {
        ingredients: [
          'Famous Twinings Earl Grey tea',
          'Imported French Mascarpone cheese',
          'Fresh local organic eggs',
          'Authentic Madagascar vanilla beans'
        ],
        flavors: [
          'Rich bergamot aroma from fine black tea',
          'Smooth and velvety mascarpone sweetness',
          'Chiffon texture light and airy as a cloud'
        ],
        storage: [
          'Store in refrigerator at 2-6°C',
          'Best enjoyed within 72 hours',
          'Keep sealed to maintain chiffon moisture'
        ]
      },
      reviewVi: {
        text: 'Trà thơm vô cùng, kem ngọt dịu ăn không hề ngấy. Sẽ mua lại nhiều lần nữa!',
        author: 'Lê Minh',
        date: 'Đã mua 1 tuần trước'
      },
      reviewEn: {
        text: 'Incredibly fragrant tea flavor, light cream that is not heavy at all. Will definitely purchase again!',
        author: 'Le Minh',
        date: 'Purchased 1 week ago'
      }
    },
    '2': {
      id: '2',
      nameVi: 'Raspberry Rose Tart',
      nameEn: 'Raspberry Rose Tart',
      price: '145.000 ₫',
      badge: 'New',
      rating: 4.8,
      reviewsCount: 94,
      descVi: 'Đế tart bơ Pháp giòn rụm, nhân kem vải hoa hồng thơm dịu và mâm xôi đỏ tươi căng mọng.',
      descEn: 'Flaky French butter tart shell filled with sweet rose lychee cream and fresh, juicy red raspberries.',
      imageUrl: images.raspberryRoseTart,
      sizesVi: ['Cái đơn', 'Hộp 4 cái', 'Hộp 6 cái'],
      sizesEn: ['Single tart', 'Box of 4', 'Box of 6'],
      detailsVi: {
        ingredients: [
          'Bơ nhạt Elle & Vire hảo hạng',
          'Mâm xôi tươi nhập khẩu hữu cơ',
          'Chiết xuất cánh hoa hồng tự nhiên',
          'Vải thiều chín mọng nước'
        ],
        flavors: [
          'Hương thơm ngát thanh tao của hoa hồng',
          'Vị chua sắc của mâm xôi cân bằng vị ngọt vải',
          'Đế tart giòn tan ngập vị bơ Pháp'
        ],
        storage: [
          'Bảo quản mát trong ngày là ngon nhất',
          'Có thể giữ lạnh trong vòng 24 giờ',
          'Tránh nơi có độ ẩm cao để đế bánh không bị mềm'
        ]
      },
      detailsEn: {
        ingredients: [
          'Premium Elle & Vire French butter',
          'Fresh organic imported raspberries',
          'Natural rose petal extract',
          'Sweet and juicy fresh lychees'
        ],
        flavors: [
          'Delicate floral aroma of fresh roses',
          'Sharp tart raspberry balancing sweet lychee',
          'Crisp, crumbly buttery tart pastry crust'
        ],
        storage: [
          'Best consumed on the day of purchase',
          'Can be refrigerated up to 24 hours',
          'Keep away from high humidity to maintain crust crispness'
        ]
      },
      reviewVi: {
        text: 'Vẻ ngoài xinh đẹp như một bông hồng nhỏ, vị mâm xôi chua chua rất kích thích vị giác.',
        author: 'Khánh Linh',
        date: 'Đã mua 3 ngày trước'
      },
      reviewEn: {
        text: 'Looks like a beautiful little rose, and the raspberry tartness is so delightful.',
        author: 'Khanh Linh',
        date: 'Purchased 3 days ago'
      }
    },
    '3': {
      id: '3',
      nameVi: 'Pistachio Entremet',
      nameEn: 'Pistachio Entremet',
      price: '160.000 ₫',
      badge: 'Seasonal',
      rating: 4.9,
      reviewsCount: 76,
      descVi: 'Sự kết hợp sang trọng giữa hạt dẻ cười Iran thơm bùi và sô-cô-la trắng nguyên bản tinh tế.',
      descEn: 'An elegant layered cake blending rich Iranian pistachios and premium, delicate white chocolate.',
      imageUrl: images.pistachioEntremet,
      sizesVi: ['4 inch', '6 inch'],
      sizesEn: ['4 inch', '6 inch'],
      detailsVi: {
        ingredients: [
          'Hạt dẻ cười Iran cao cấp',
          'Sô-cô-la trắng Valrhona nổi tiếng',
          'Kem sữa tươi nguyên kem Pháp',
          'Cốt hạt giòn bùi feuilletine'
        ],
        flavors: [
          'Vị hạt dẻ cười đậm đà đặc trưng',
          'Sô-cô-la trắng ngọt dịu tan chảy',
          'Lớp bánh giòn tan xen kẽ kem mượt'
        ],
        storage: [
          'Giữ lạnh ở 2-4°C mọi lúc',
          'Dùng trong vòng 48 giờ để giữ hương vị tốt nhất',
          'Không nên đông đá'
        ]
      },
      detailsEn: {
        ingredients: [
          'Premium Iranian pistachios',
          'Renowned Valrhona white chocolate',
          'French whole milk dairy cream',
          'Crunchy feuilletine hazelnut flakes'
        ],
        flavors: [
          'Intense and nutty pistachio aroma',
          'Melt-in-the-mouth sweet white chocolate',
          'Textural play of crunchy base and smooth mousse'
        ],
        storage: [
          'Keep refrigerated at 2-4°C at all times',
          'Consume within 48 hours for premium taste',
          'Freezing is not recommended'
        ]
      },
      reviewVi: {
        text: 'Lớp hạt dẻ cười thơm lắm luôn, bánh làm cực kỳ cầu kỳ và đẳng cấp.',
        author: 'Tuấn Đạt',
        date: 'Đã mua 5 ngày trước'
      },
      reviewEn: {
        text: 'The pistachio layer is so aromatic, very intricate and high-class entremet.',
        author: 'Tuan Dat',
        date: 'Purchased 5 days ago'
      }
    },
    '4': {
      id: '4',
      nameVi: 'Classic Croissant',
      nameEn: 'Classic Croissant',
      price: '65.000 ₫',
      rating: 4.9,
      reviewsCount: 320,
      descVi: 'Bánh sừng bò ngập hương vị bơ Pháp truyền thống, giòn rụm ngoài vỏ và mềm dai bên trong.',
      descEn: 'Traditional French butter croissant, exceptionally flaky and crispy with paper-thin layers.',
      imageUrl: images.classicCroissant,
      sizesVi: ['Cái đơn', 'Hộp 2 cái', 'Hộp 5 cái'],
      sizesEn: ['Single pastry', 'Box of 2', 'Box of 5'],
      detailsVi: {
        ingredients: [
          'Bơ Pháp cao cấp AOP',
          'Bột mì hữu cơ cao cấp',
          'Men khô hoạt tính tự nhiên',
          'Muối biển tinh khiết'
        ],
        flavors: [
          'Mùi bơ nướng thơm nức mũi',
          'Vỏ ngoài giòn tan, ruột dai mềm xốp xơ',
          'Hậu vị béo ngậy ngọt nhẹ'
        ],
        storage: [
          'Để nhiệt độ phòng trong túi kín tối đa 2 ngày',
          'Trước khi ăn nên nướng lại ở 180°C trong 3 phút',
          'Không nên bảo quản trong ngăn mát tủ lạnh'
        ]
      },
      detailsEn: {
        ingredients: [
          'Premium French AOP butter',
          'High-grade organic flour',
          'Natural active dry yeast',
          'Pure sea salt'
        ],
        flavors: [
          'Heavenly toasted butter fragrance',
          'Flaky, crispy shell with elastic honeycomb crumb',
          'Subtle sweet-savory buttery aftertaste'
        ],
        storage: [
          'Keep at room temp in a sealed bag up to 2 days',
          'Reheat in oven at 180°C for 3 minutes before eating',
          'Refrigeration is not recommended as it dries out'
        ]
      },
      reviewVi: {
        text: 'Bánh nhiều lớp, cắn một miếng giòn tan rụng tơi tả. Thơm đậm vị bơ Pháp đúng điệu.',
        author: 'Lan Anh',
        date: 'Đã mua hôm qua'
      },
      reviewEn: {
        text: 'So many layers, super flaky and buttery. Taste exactly like Paris croissants.',
        author: 'Lan Anh',
        date: 'Purchased yesterday'
      }
    },
    // Menu Page Items
    'm1': {
      id: 'm1',
      nameVi: 'Earl Grey Mousse',
      nameEn: 'Earl Grey Mousse',
      price: '120.000 ₫',
      badge: 'Bestseller',
      rating: 4.7,
      reviewsCount: 112,
      descVi: 'Mousse trà bá tước thơm lừng, sốt cam bergamot, đế bánh quy bơ hạnh nhân giòn rụm.',
      descEn: 'Earl grey infused mousse, bergamot curd, almond sable.',
      imageUrl: images.earlGreyMousseMenu,
      sizesVi: ['Cái đơn', 'Hộp 4 cái'],
      sizesEn: ['Individual', 'Box of 4'],
      detailsVi: {
        ingredients: [
          'Trà bá tước hảo hạng',
          'Sốt cam bergamot tươi dẻo',
          'Đế bánh quy hạnh nhân',
          'Whipping cream Pháp'
        ],
        flavors: [
          'Vị trà thanh lịch nồng nàn',
          'Chua dịu của cam bergamot trung hoà vị béo',
          'Đế bánh quy giòn rụm bùi bùi'
        ],
        storage: [
          'Bảo quản lạnh 2-5°C',
          'Dùng ngon nhất trong vòng 48 giờ'
        ]
      },
      detailsEn: {
        ingredients: [
          'Fine Earl Grey loose tea',
          'Fresh bergamot citrus curd',
          'Almond cookie crumble base',
          'French whipping cream'
        ],
        flavors: [
          'Elegant and aromatic tea notes',
          'Zesty bergamot tartness cut through creaminess',
          'Nutty, crispy almond sable crunch'
        ],
        storage: [
          'Keep cold at 2-5°C',
          'Best consumed within 48 hours'
        ]
      },
      reviewVi: {
        text: 'Sự kết hợp tuyệt vời giữa trà bá tước và sốt cam chua chua ngọt ngọt.',
        author: 'Dương Trần',
        date: 'Đã mua 4 ngày trước'
      },
      reviewEn: {
        text: 'A wonderful combination of Earl Grey and sweet-tart citrus gel. Love it!',
        author: 'Duong Tran',
        date: 'Purchased 4 days ago'
      }
    },
    'm2': {
      id: 'm2',
      nameVi: 'Ispahan Macaron',
      nameEn: 'Ispahan Macaron',
      price: '45.000 ₫',
      badge: 'New',
      rating: 4.8,
      reviewsCount: 89,
      descVi: 'Ganache béo ngậy vị hoa hồng và vải thiều thanh mát, nhân quả mâm xôi tươi ngọt ngào.',
      descEn: 'Rose, lychee ganache, fresh raspberry center.',
      imageUrl: images.ispahanMacaron,
      sizesVi: ['Cái đơn', 'Hộp 6 cái', 'Hộp 12 cái'],
      sizesEn: ['Single macaron', 'Box of 6', 'Box of 12'],
      detailsVi: {
        ingredients: [
          'Bột hạnh nhân siêu mịn nhập từ Mỹ',
          'Nước cất hoa hồng tự nhiên',
          'Quả vải thiều ngọt lịm',
          'Mâm xôi tươi hữu cơ'
        ],
        flavors: [
          'Vỏ macaron giòn xốp dẻo nhẹ',
          'Hương vải hoa hồng ngọt ngào lãng mạn',
          'Nhân mâm xôi chua dịu đầy bất ngờ'
        ],
        storage: [
          'Tránh ánh nắng mặt trời trực tiếp',
          'Nên bảo quản tủ mát 2-6°C',
          'Có thể lưu giữ được 5 ngày'
        ]
      },
      detailsEn: {
        ingredients: [
          'Super fine US almond flour',
          'Pure natural rosewater',
          'Sweet lychee fruit flesh',
          'Organic fresh raspberries'
        ],
        flavors: [
          'Crispy macaron shell with a chewy center',
          'Romantic sweet blend of rose and lychee',
          'Surprising tart fresh raspberry core'
        ],
        storage: [
          'Keep away from direct sunlight',
          'Store in refrigerator at 2-6°C',
          'Stays fresh for up to 5 days'
        ]
      },
      reviewVi: {
        text: 'Bánh macaron ngon nhất mình từng ăn ở Việt Nam, chuẩn vị bánh Ispahan Pháp!',
        author: 'Ngọc Mai',
        date: 'Đã mua 1 tuần trước'
      },
      reviewEn: {
        text: 'The best macaron I have tasted in Vietnam, tastes just like Paris Ispahan!',
        author: 'Ngoc Mai',
        date: 'Purchased 1 week ago'
      }
    },
    'm3': {
      id: 'm3',
      nameVi: 'Matcha Yuzu',
      nameEn: 'Matcha Yuzu',
      price: '110.000 ₫',
      rating: 4.6,
      reviewsCount: 73,
      descVi: 'Kem cheese trà xanh thượng hạng, gel yuzu chua thanh, đế mè đen thơm bùi.',
      descEn: 'Ceremonial matcha cream cheese, yuzu gel, black sesame base.',
      imageUrl: images.matchaYuzu,
      sizesVi: ['Cái đơn', 'Bánh ổ 6 inch'],
      sizesEn: ['Individual', '6 inch cake'],
      detailsVi: {
        ingredients: [
          'Trà xanh Uji Matcha Nhật Bản',
          'Phô mai kem Philadelphia',
          'Nước cốt yuzu (quýt Nhật) tươi',
          'Đế mè đen rang xay nhuyễn'
        ],
        flavors: [
          'Vị trà xanh hơi đắng nhẹ thanh tao',
          'Chua thơm bùng nổ của sốt yuzu quý phái',
          'Mè đen bùi ngậy giòn ở lớp đáy'
        ],
        storage: [
          'Bảo quản lạnh 2-5°C trong hộp kín',
          'Sử dụng trong 48 giờ để mè đen không bị ỉu'
        ]
      },
      detailsEn: {
        ingredients: [
          'Japanese Uji ceremonial matcha',
          'Philadelphia cream cheese',
          'Fresh yuzu citrus juice extract',
          'Ground roasted black sesame paste'
        ],
        flavors: [
          'Sophisticated, slightly bitter matcha profile',
          'Burst of refreshing and aromatic yuzu tartness',
          'Nutty, rich roasted black sesame base'
        ],
        storage: [
          'Store cold at 2-5°C in an airtight container',
          'Eat within 48 hours to keep the sesame base crisp'
        ]
      },
      reviewVi: {
        text: 'Vị trà xanh siêu đậm đà, kết hợp với yuzu chua thanh ăn cực kỳ lôi cuốn.',
        author: 'Hoàng Long',
        date: 'Đã mua 5 ngày trước'
      },
      reviewEn: {
        text: 'Super rich matcha taste, paired with the sour yuzu notes, it is absolutely addictive.',
        author: 'Hoang Long',
        date: 'Purchased 5 days ago'
      }
    },
    'm4': {
      id: 'm4',
      nameVi: 'Spring Tartlet',
      nameEn: 'Spring Tartlet',
      price: '135.000 ₫',
      badge: 'Seasonal',
      rating: 4.9,
      reviewsCount: 104,
      descVi: 'Kem trứng custard vani hảo hạng, trái cây mọng tươi theo mùa và lá vàng trang trí lấp lánh.',
      descEn: 'Vanilla bean pastry cream, fresh seasonal berries, shiny gold leaf.',
      imageUrl: images.springTartlet,
      sizesVi: ['Cái đơn', 'Hộp 4 cái'],
      sizesEn: ['Individual', 'Box of 4'],
      detailsVi: {
        ingredients: [
          'Sữa tươi organic Đà Lạt',
          'Lòng đỏ trứng gà ta hữu cơ',
          'Quả vani tự nhiên Pháp',
          'Dâu tây, việt quất, mâm xôi chín',
          'Lá vàng ẩm thực 24k'
        ],
        flavors: [
          'Kem trứng custard sánh mịn ngọt thanh thơm ngậy',
          'Các loại quả mọng chua ngọt sảng khoái',
          'Đế tart bơ giòn rụm'
        ],
        storage: [
          'Bảo quản lạnh 2-6°C',
          'Dùng ngon nhất trong vòng 24 giờ vì hoa quả tươi cắt lát'
        ]
      },
      detailsEn: {
        ingredients: [
          'Organic fresh Da Lat milk',
          'Local organic egg yolks',
          'Natural French vanilla beans',
          'Fresh strawberries, blueberries, raspberries',
          'Edible 24k gold leaf flakes'
        ],
        flavors: [
          'Smooth, rich, and fragrant vanilla bean custard',
          'Vibrant, juicy tartness from mixed spring berries',
          'Golden, buttery crisp pastry crust'
        ],
        storage: [
          'Refrigerate at 2-6°C',
          'Best consumed within 24 hours due to freshly cut fruits'
        ]
      },
      reviewVi: {
        text: 'Bánh đẹp như một khu vườn nhỏ, hoa quả cực kỳ tươi mọng và ngọt ngào.',
        author: 'Minh Thư',
        date: 'Đã mua 3 ngày trước'
      },
      reviewEn: {
        text: 'As beautiful as a tiny spring garden, fruits are sweet, juicy, and extremely fresh.',
        author: 'Minh Thu',
        date: 'Purchased 3 days ago'
      }
    },
    // Related Products Items (from mockup)
    'r1': {
      id: 'r1',
      nameVi: 'Trà Bá Tước Chanh Vàng',
      nameEn: 'Earl Grey Lemon Chiffon',
      price: '480.000 ₫',
      badge: 'Bestseller',
      rating: 4.8,
      reviewsCount: 201,
      descVi: 'Cốt bánh chiffon xốp mịn xen kẽ vụn lá trà đen Earl Grey cao cấp, phủ lớp kem chanh vàng chua ngọt quyến rũ.',
      descEn: 'Spongy Earl Grey tea cake layers covered in a smooth, tangy lemon glaze cream.',
      imageUrl: images.earlGreyLemon,
      sizesVi: ['6 inch', '8 inch'],
      sizesEn: ['6 inch', '8 inch'],
      detailsVi: {
        ingredients: ['Lá trà Earl Grey hảo hạng', 'Nước cốt chanh vàng tươi', 'Kem tươi phô mai', 'Bột mì hữu cơ'],
        flavors: ['Mùi trà thơm mát ngào ngạt', 'Vị chanh chua dịu sảng khoái', 'Kem ngậy nhẹ thanh mát'],
        storage: ['Bảo quản tủ mát 2-6°C', 'Sử dụng tốt nhất trong 48 giờ']
      },
      detailsEn: {
        ingredients: ['Premium Earl Grey tea leaves', 'Fresh lemon juice', 'Cream cheese frosting', 'Organic cake flour'],
        flavors: ['Deep aromatic bergamot and tea fragrance', 'Zesty sour lemon tang', 'Light and creamy frosting sweetness'],
        storage: ['Keep refrigerated at 2-6°C', 'Best consumed within 48 hours']
      },
      reviewVi: { text: 'Bánh rất ngon, vị chua của chanh kết hợp trà đen ăn cực kỳ vừa miệng.', author: 'Phan Lâm', date: 'Đã mua 1 tuần trước' },
      reviewEn: { text: 'Delightful cake, the lemon tartness balanced with black tea is a perfect match.', author: 'Phan Lam', date: 'Purchased 1 week ago' }
    },
    'r2': {
      id: 'r2',
      nameVi: 'Matcha Đậu Đỏ Cuộn',
      nameEn: 'Matcha Red Bean Roll',
      price: '350.000 ₫',
      rating: 4.7,
      reviewsCount: 88,
      descVi: 'Bánh cuộn bông lan trà xanh Uji đậm vị kết hợp nhân đậu đỏ ngọt bùi nhuyễn mịn và whipped cream mát lạnh.',
      descEn: 'Matcha sponge cake rolled with smooth red bean paste and light whipped cream.',
      imageUrl: images.matchaRedBean,
      sizesVi: ['Cuộn dài (20cm)', 'Cuộn ngắn (10cm)'],
      sizesEn: ['Full Roll (20cm)', 'Half Roll (10cm)'],
      detailsVi: {
        ingredients: ['Bột matcha Nhật nhập khẩu', 'Đậu đỏ Azuki ngọt bùi', 'Kem whipping Pháp', 'Đường phèn thanh tinh'],
        flavors: ['Vị trà đắng thanh mát nhẹ', 'Nhân đậu đỏ bùi mịn ngọt đậm vừa', 'Whipped cream tan nhẹ trong miệng'],
        storage: ['Bảo quản ngăn mát 2-5°C', 'Dùng ngon trong 48 giờ']
      },
      detailsEn: {
        ingredients: ['Imported Japanese matcha powder', 'Azuki red beans paste', 'French whipping cream', 'Pure cane sugar'],
        flavors: ['Sophisticated bitter-sweet tea flavor', 'Sweet and nutty red bean paste core', 'Ethereal cream melting instantly'],
        storage: ['Store cold at 2-5°C', 'Consume within 48 hours']
      },
      reviewVi: { text: 'Bánh cuộn siêu mềm mịn, vị matcha rất rõ chứ không bị giả.', author: 'Hoài Nam', date: 'Đã mua 4 ngày trước' },
      reviewEn: { text: 'Roll cake is incredibly soft, matcha taste is authentic and premium.', author: 'Hoai Nam', date: 'Purchased 4 days ago' }
    },
    'r3': {
      id: 'r3',
      nameVi: 'Lavender Mật Ong',
      nameEn: 'Lavender Honey Entremet',
      price: '520.000 ₫',
      badge: 'New',
      rating: 4.9,
      reviewsCount: 64,
      descVi: 'Chiếc bánh mousse hoa oải hương màu tím mộng mơ hòa quyện vị ngọt tự nhiên của mật ong rừng nguyên chất.',
      descEn: 'Lavender-infused mousse reflecting a soft purple hue, glazed and paired with wildflower honey.',
      imageUrl: images.lavenderHoney,
      sizesVi: ['4 inch', '6 inch'],
      sizesEn: ['4 inch', '6 inch'],
      detailsVi: {
        ingredients: ['Hoa oải hương hữu cơ khô', 'Mật ong rừng tự nhiên', 'Mousse kem phô mai', 'Gương bóng tráng gương tím'],
        flavors: ['Hương oải hương thư thái thanh khiết', 'Ngọt ngọt dịu dịu đặc trưng mật ong', 'Cảm giác mousse lướt nhẹ mềm mượt'],
        storage: ['Bảo quản lạnh 2-4°C', 'Dùng trong vòng 48 giờ']
      },
      detailsEn: {
        ingredients: ['Organic dried lavender flowers', 'Pure wildflower honey', 'Cheese mousse cream', 'Purple mirror glaze'],
        flavors: ['Soothing floral aroma of lavender', 'Rich, natural sweet honey notes', 'Silky, melting glaze and mousse feel'],
        storage: ['Keep refrigerated at 2-4°C', 'Best consumed within 48 hours']
      },
      reviewVi: { text: 'Chiếc bánh đẹp xuất sắc nhất từng thấy, vị hoa oải hương dịu dàng lãng mạn.', author: 'Hồng Nhung', date: 'Đã mua 3 ngày trước' },
      reviewEn: { text: 'Most gorgeous cake ever! The lavender scent is gentle and highly romantic.', author: 'Hong Nhung', date: 'Purchased 3 days ago' }
    },
    'r4': {
      id: 'r4',
      nameVi: 'Tart Socola Mâm Xôi',
      nameEn: 'Chocolate Raspberry Tart',
      price: '420.000 ₫',
      rating: 4.9,
      reviewsCount: 154,
      descVi: 'Sô-cô-la đen ganache nguyên bản đậm đà trong đế vỏ tart giòn, phủ lớp mâm xôi tươi đỏ và đường bột.',
      descEn: 'Rich, dark chocolate ganache inside a crispy butter tart, topped with fresh red raspberries.',
      imageUrl: images.chocolateRaspberry,
      sizesVi: ['Cái đơn', 'Bánh lớn 7 inch'],
      sizesEn: ['Single tart', 'Large 7 inch tart'],
      detailsVi: {
        ingredients: ['Sô-cô-la đen 70% nhập Bỉ', 'Mâm xôi đỏ tươi', 'Bột hạnh nhân Pháp', 'Bơ động vật thượng hạng'],
        flavors: ['Đắng đậm đặc trưng sô-cô-la cao cấp', 'Chua thanh mọng nước quả mâm xôi', 'Vỏ tart giòn tan béo ngậy bơ'],
        storage: ['Bảo quản nhiệt độ mát hoặc tủ lạnh 2-6°C', 'Dùng trong vòng 3 ngày']
      },
      detailsEn: {
        ingredients: ['70% Belgian dark chocolate', 'Fresh red raspberries', 'Almond flour crust', 'Premium unsalted butter'],
        flavors: ['Intense bitter-sweet dark cocoa taste', 'Vibrant juicy fruit acidity', 'Rich, buttery crumble pastry shell'],
        storage: ['Keep in cool pantry or fridge at 2-6°C', 'Best eaten within 3 days']
      },
      reviewVi: { text: 'Socola cực kỳ nguyên chất, đắng đậm đà ăn kèm mâm xôi chua ngọt siêu hợp rơ.', author: 'Duy Bách', date: 'Đã mua 6 ngày trước' },
      reviewEn: { text: 'Very pure high-quality chocolate, cocoa bitterness goes so well with tart raspberries.', author: 'Duy Bach', date: 'Purchased 6 days ago' }
    }
  };

  // Find product by id, default to strawberry mousse if not found
  const product: ProductDetails = productsDb[productId] || productsDb['m5'];

  const getBadgeStyle = (badge?: string) => {
    switch (badge) {
      case 'Bestseller':
        return 'bg-gold-light text-[#735c00]';
      case 'New':
        return 'bg-blush text-error';
      case 'Seasonal':
        return 'bg-[#d5e7de] text-forest';
      default:
        return 'hidden';
    }
  };

  const getTranslatedBadge = (badge?: string) => {
    if (!badge) return '';
    if (lang === 'vi') {
      if (badge === 'Bestseller') return 'Bán Chạy';
      if (badge === 'New') return 'Mới';
      if (badge === 'Seasonal') return 'Theo Mùa';
    }
    return badge;
  };

  const handleAddToCartClick = () => {
    const size = lang === 'vi' ? product.sizesVi[selectedSizeIndex] : product.sizesEn[selectedSizeIndex];
    const name = lang === 'vi' ? product.nameVi : product.nameEn;
    onAddToCart(product.id, name, quantity, size);
  };

  // Selected language translations
  const name = lang === 'vi' ? product.nameVi : product.nameEn;
  const description = lang === 'vi' ? product.descVi : product.descEn;
  const sizes = lang === 'vi' ? product.sizesVi : product.sizesEn;
  const activeDetails = lang === 'vi' ? product.detailsVi : product.detailsEn;
  const activeReview = lang === 'vi' ? product.reviewVi : product.reviewEn;

  // Localized general texts
  const t = {
    back: lang === 'vi' ? 'Quay lại thực đơn' : 'Back to Menu',
    home: lang === 'vi' ? 'Trang chủ' : 'Home',
    pastries: lang === 'vi' ? 'Bánh ngọt' : 'Pastries',
    reviews: lang === 'vi' ? 'đánh giá' : 'reviews',
    sizeLabel: lang === 'vi' ? 'Kích thước' : 'Cake Size',
    addToCart: lang === 'vi' ? 'Thêm vào giỏ' : 'Add to Cart',
    ingredients: lang === 'vi' ? 'Nguyên liệu' : 'Ingredients',
    flavors: lang === 'vi' ? 'Hương vị' : 'Flavor Profile',
    storage: lang === 'vi' ? 'Bảo quản' : 'Storage Guidelines',
    recommendation: lang === 'vi' ? 'Có thể bạn sẽ thích' : 'You May Also Like',
    tabIcons: {
      ingredients: 'eco',
      flavors: 'spa',
      storage: 'temp_preferences_custom'
    }
  };

  // 4 items to recommend (excluding current product if possible, else take r1-r4)
  const relatedList = Object.values(productsDb)
    .filter(p => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      {/* Editorial Breadcrumb Navigation */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-8 pt-28 pb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-widest text-stone-400">
          <button onClick={() => onNavigate('home')} className="hover:text-primary transition-colors cursor-pointer bg-transparent">
            {t.home}
          </button>
          <span>/</span>
          <button onClick={() => onNavigate('menu')} className="hover:text-primary transition-colors cursor-pointer bg-transparent">
            {t.pastries}
          </button>
          <span>/</span>
          <span className="text-forest font-semibold">{name}</span>
        </div>
      </div>

      {/* Main Details Grid */}
      <main className="max-w-[1440px] mx-auto px-6 md:px-8 py-8 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left: Floating Cake Image */}
          <div className="lg:col-span-6 relative rounded-3xl bg-blush/60 p-12 md:p-20 flex justify-center items-center h-[420px] md:h-[600px] overflow-hidden group shadow-inner border border-stone-200/20">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/15 transition-opacity duration-500 group-hover:opacity-0" />
            
            {/* Elegant Floating Background Graphic */}
            <div className="absolute top-10 left-10 opacity-20 text-rose-400 transform -rotate-12 transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110 pointer-events-none select-none">
              <span className="material-symbols-outlined text-4xl">eco</span>
            </div>
            <div className="absolute bottom-12 right-12 opacity-15 text-stone-400 transform rotate-45 pointer-events-none select-none">
              <span className="material-symbols-outlined text-5xl">auto_awesome</span>
            </div>

            {/* Favorite heart button over image */}
            <button 
              onClick={() => setIsFavorite(!isFavorite)}
              className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer text-stone-400 hover:text-red-500 border border-stone-100"
              aria-label="Add to favorites"
            >
              <span 
                className={`material-symbols-outlined text-[20px] transition-colors duration-300 ${isFavorite ? 'text-red-500' : 'text-stone-400'}`}
                style={{ fontVariationSettings: isFavorite ? "'FILL' 1" : "'FILL' 0" }}
              >
                favorite
              </span>
            </button>

            {/* Main Product Image (Animates via floating-cake) */}
            <img 
              className="w-[80%] h-[80%] object-contain floating-cake z-10 drop-shadow-2xl transition-transform duration-500 group-hover:scale-105 pointer-events-none select-none" 
              src={product.imageUrl} 
              alt={name}
            />
          </div>

          {/* Right: Detailed Product Copy */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            {/* Seasonal / Bestseller Badge */}
            <div className="flex gap-2 items-center">
              {product.badge && (
                <span className={`font-label-caps text-[10px] px-3.5 py-1.5 rounded-full uppercase tracking-wider font-bold shadow-sm ${getBadgeStyle(product.badge)}`}>
                  {getTranslatedBadge(product.badge)}
                </span>
              )}
            </div>

            {/* Title & Star Ratings */}
            <div className="space-y-3">
              <h1 className="font-h1 text-4xl md:text-5xl lg:text-6xl text-forest font-semibold leading-tight">
                {name}
              </h1>
              
              <div className="flex items-center gap-1 text-primary-container">
                {Array.from({ length: 5 }).map((_, i) => {
                  const starVal = i + 1;
                  const isHalf = starVal > product.rating && starVal - 0.5 <= product.rating;
                  const isFull = starVal <= product.rating;
                  return (
                    <span 
                      key={i} 
                      className={`material-symbols-outlined text-lg ${isFull || isHalf ? 'filled-icon' : ''}`}
                    >
                      {isFull ? 'star' : isHalf ? 'star_half' : 'star'}
                    </span>
                  );
                })}
                <span className="font-small text-stone-400 text-xs ml-2">
                  ({product.reviewsCount} {t.reviews})
                </span>
              </div>

              {/* Large Premium Price Tag */}
              <p className="font-h2 text-3xl md:text-4xl text-primary italic font-medium pt-2">
                {product.price}
              </p>
            </div>

            {/* Editorial Blockquote Description */}
            <p className="font-body-lg text-base md:text-lg text-on-surface-variant italic leading-relaxed border-l-2 border-primary-container pl-5 py-2 my-2 bg-white/40 rounded-r-xl pr-4">
              "{description}"
            </p>

            {/* Cake Size Selection */}
            <div className="space-y-3 pt-2">
              <label className="font-label-caps text-xs text-stone-400 uppercase tracking-widest block font-bold">
                {t.sizeLabel}
              </label>
              <div className="flex flex-wrap gap-3">
                {sizes.map((sizeOption, idx) => {
                  const isSelected = selectedSizeIndex === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedSizeIndex(idx)}
                      className={`px-6 py-2.5 rounded-full font-body-md text-sm border-1.5 transition-all duration-300 cursor-pointer ${
                        isSelected 
                          ? 'bg-primary border-primary text-white shadow-md font-bold' 
                          : 'border-outline-variant text-stone-600 hover:border-primary-container hover:text-primary bg-transparent'
                      }`}
                    >
                      {sizeOption}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Controls & Add to Cart */}
            <div className="flex items-center gap-6 pt-4 border-t border-stone-200/60 mt-4">
              {/* Stepper Quantity Counter */}
              <div className="flex items-center border-b-2 border-stone-300 pb-1.5">
                <button 
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  className="text-stone-400 hover:text-primary transition-colors p-1 cursor-pointer bg-transparent border-0"
                >
                  <span className="material-symbols-outlined text-lg">remove</span>
                </button>
                <span className="font-body-md text-base px-6 min-w-[3.5rem] text-center text-forest font-bold">
                  {quantity}
                </span>
                <button 
                  onClick={() => setQuantity(prev => prev + 1)}
                  className="text-stone-400 hover:text-primary transition-colors p-1 cursor-pointer bg-transparent border-0"
                >
                  <span className="material-symbols-outlined text-lg">add</span>
                </button>
              </div>

              {/* Elevated Action Button */}
              <button 
                onClick={handleAddToCartClick}
                className="btn-primary flex-1 text-white py-4 rounded-full font-label-caps text-sm uppercase tracking-widest flex justify-center items-center gap-2 font-bold cursor-pointer border-0"
              >
                <span>{t.addToCart}</span>
                <span className="material-symbols-outlined text-lg">shopping_bag</span>
              </button>
            </div>

            {/* Interactive Info Tabs */}
            <div className="mt-8 border-t border-stone-200/80 pt-6">
              <div className="flex border-b border-stone-200" id="detail-tabs">
                {(['ingredients', 'flavors', 'storage'] as const).map((tab) => {
                  const isActive = activeTab === tab;
                  const label = tab === 'ingredients' ? t.ingredients : tab === 'flavors' ? t.flavors : t.storage;
                  return (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`font-label-caps text-xs uppercase tracking-wider pb-3.5 px-4 -mb-[1px] transition-all cursor-pointer bg-transparent border-0 ${
                        isActive 
                          ? 'text-primary border-b-2 border-primary font-bold' 
                          : 'text-stone-400 hover:text-primary'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Tab Content Display */}
              <div className="py-5 font-body-md text-sm text-stone-600 leading-relaxed min-h-[140px]">
                {activeTab === 'ingredients' && (
                  <ul className="space-y-3.5 fade-in">
                    {activeDetails.ingredients.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary text-lg">eco</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {activeTab === 'flavors' && (
                  <ul className="space-y-3.5 fade-in">
                    {activeDetails.flavors.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary text-lg">spa</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {activeTab === 'storage' && (
                  <ul className="space-y-3.5 fade-in">
                    {activeDetails.storage.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary text-lg mt-0.5">thermostat</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Testimonial review snippet */}
            <div className="bg-cream rounded-2xl p-5 border border-[#e8e0ba]/35 mt-2 shadow-sm">
              <p className="font-body-md italic text-stone-600 text-sm mb-3">
                "{activeReview.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#e8e0ba]/50 flex items-center justify-center text-forest font-bold text-xs">
                  {activeReview.author.charAt(0)}
                </div>
                <div>
                  <span className="font-body-md text-xs text-forest font-semibold block">{activeReview.author}</span>
                  <span className="font-small text-[10px] text-stone-400 uppercase tracking-wider">{activeReview.date}</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* Related Products Recommendation section */}
      <section className="bg-cream py-16 md:py-24 border-t border-stone-200/40">
        <div className="max-w-[1440px] mx-auto px-6 md:px-8">
          <h2 className="font-h2 text-3xl md:text-4xl text-forest text-center mb-12 font-medium">
            {t.recommendation}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedList.map((item) => {
              const itemName = lang === 'vi' ? item.nameVi : item.nameEn;
              const itemDesc = lang === 'vi' ? item.descVi : item.descEn;
              return (
                <div 
                  key={item.id}
                  onClick={() => onNavigate('detail', item.id)}
                  className="group bg-white rounded-3xl p-5 shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300 cursor-pointer relative border border-stone-100 flex flex-col justify-between h-full"
                >
                  {item.badge && (
                    <div className="absolute top-6 left-6 z-10">
                      <span className={`px-3.5 py-1 rounded-full font-label-caps text-[9px] uppercase font-bold tracking-widest ${getBadgeStyle(item.badge)}`}>
                        {getTranslatedBadge(item.badge)}
                      </span>
                    </div>
                  )}

                  <div>
                    <div className="aspect-square rounded-2xl overflow-hidden mb-5 bg-[#FAFAFA] flex items-center justify-center border border-stone-100/50">
                      <img 
                        className="object-cover w-[80%] h-[80%] group-hover:scale-105 transition-transform duration-500 drop-shadow-md" 
                        src={item.imageUrl} 
                        alt={itemName}
                      />
                    </div>
                    <h3 className="font-h3 text-lg text-forest mb-1 font-semibold group-hover:text-primary transition-colors">
                      {itemName}
                    </h3>
                    <p className="font-small text-stone-400 text-xs line-clamp-2 leading-relaxed mb-4">
                      {itemDesc}
                    </p>
                  </div>

                  <p className="font-body-md text-primary font-bold text-sm pt-3 border-t border-stone-100">
                    {item.price}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
