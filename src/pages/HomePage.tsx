import React from 'react';
import type { BakeryImages } from '../services/imageService';
import { Hero } from '../components/Hero';
import { BentoCollections } from '../components/BentoCollections';
import { Bestsellers } from '../components/Bestsellers';
import { BrandStory } from '../components/BrandStory';
import { Testimonials } from '../components/Testimonials';
import { SeasonalBanner } from '../components/SeasonalBanner';
import { Newsletter } from '../components/Newsletter';
import { ScrollReveal } from '../components/ScrollReveal';
import type { CartItem } from '../types';

type Page = 'home' | 'menu' | 'detail' | 'bespoke' | 'cart' | 'checkout';

interface HomePageProps {
  lang: 'vi' | 'en';
  images: BakeryImages;
  onNavigate: (page: Page, param?: string) => void;
  onAddToCart: (item: Omit<CartItem, 'quantity'> & { quantity: number }) => void;
  onShowToast: (message: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  images,
  onNavigate,
  onAddToCart,
  onShowToast,
}) => {
  const productsList = [
    {
      id: '1',
      name: 'Earl Grey Chiffon',
      price: '120.000đ',
      description: lang === 'vi'
        ? 'Bánh chiffon trà bá tước mềm xốp, phủ kem mascarpone vani Madagascar.'
        : 'Soft and fluffy Earl Grey chiffon cake, topped with Madagascar vanilla bean mascarpone cream.',
      imageUrl: images.earlGreyChiffon,
      badge: 'Bestseller' as const,
    },
    {
      id: '2',
      name: 'Raspberry Rose Tart',
      price: '145.000đ',
      description: lang === 'vi'
        ? 'Đế tart bơ Pháp, nhân kem vải hoa hồng và mâm xôi tươi tắn.'
        : 'Flaky French butter tart shell filled with sweet rose lychee cream and fresh raspberries.',
      imageUrl: images.raspberryRoseTart,
      badge: 'New' as const,
    },
    {
      id: '3',
      name: 'Pistachio Entremet',
      price: '160.000đ',
      description: lang === 'vi'
        ? 'Hòa quyện tinh tế giữa hạt dẻ cười Iran và sô-cô-la trắng nguyên bản.'
        : 'An elegant layered cake blending rich Iranian pistachios and premium white chocolate.',
      imageUrl: images.pistachioEntremet,
      badge: 'Seasonal' as const,
    },
    {
      id: '4',
      name: 'Classic Croissant',
      price: '65.000đ',
      description: lang === 'vi'
        ? 'Bánh sừng bò ngập hương vị bơ Pháp truyền thống, giòn rụm từng lớp vỏ mỏng.'
        : 'Traditional French butter croissant, exceptionally flaky and crispy with paper-thin layers.',
      imageUrl: images.classicCroissant,
    },
  ];

  const handleAddToCartFromList = (id: string) => {
    const prod = productsList.find((p) => p.id === id);
    if (!prod) return;

    const priceNum = parseInt(prod.price.replace(/\./g, '').replace('đ', ''));
    const defaultSize = id === '4' ? (lang === 'vi' ? 'Tiêu chuẩn' : 'Standard') : '6 inch';

    onAddToCart({
      id,
      nameVi: prod.name,
      nameEn: prod.name,
      price: priceNum,
      quantity: 1,
      sizeVi: defaultSize,
      sizeEn: defaultSize,
      imageUrl: prod.imageUrl,
    });

    onShowToast(
      lang === 'vi'
        ? `Đã thêm 1 bánh ${prod.name} vào giỏ hàng!`
        : `Added 1x ${prod.name} to cart!`
    );
  };

  return (
    <>
      <Hero imageUrl={images.hero} lang={lang} />

      <ScrollReveal>
        <BentoCollections
          matchaMousseUrl={images.matchaMousse}
          macaronsUrl={images.macarons}
          weddingCakeUrl={images.weddingCake}
          lang={lang}
          onNavigate={onNavigate}
        />
      </ScrollReveal>

      <ScrollReveal>
        <Bestsellers
          products={productsList}
          lang={lang}
          onAddToCart={handleAddToCartFromList}
          onViewDetails={(id) => onNavigate('detail', id)}
        />
      </ScrollReveal>

      <ScrollReveal>
        <BrandStory
          handsUrl={images.bakerHands}
          ingredientsUrl={images.ingredients}
          interiorUrl={images.interior}
          lang={lang}
        />
      </ScrollReveal>

      <ScrollReveal>
        <Testimonials avatarUrl={images.customer} lang={lang} />
      </ScrollReveal>

      <ScrollReveal>
        <SeasonalBanner imageUrl={images.autumnTart} lang={lang} />
      </ScrollReveal>

      <ScrollReveal>
        <Newsletter lang={lang} />
      </ScrollReveal>
    </>
  );
};
