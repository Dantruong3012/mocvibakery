import React from 'react';
import logo from '../assets/logo.svg';

interface FooterProps {
  lang: 'vi' | 'en';
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const content = {
    col2Title: lang === 'vi' ? 'Liên Kết' : 'Links',
    col3Title: lang === 'vi' ? 'Liên Hệ' : 'Contact',
    col4Title: lang === 'vi' ? 'Theo Dõi' : 'Follow Us',
    address: lang === 'vi' ? '123 Phố Nghệ Nhân, Quận 1, TP. HCM' : '123 Artisan Street, District 1, HCMC',
  };

  return (
    <footer className="w-full py-16 px-6 bg-cream">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto text-center md:text-left">
        <div className="space-y-4 flex flex-col items-center md:items-start">
          <div className="flex items-center gap-2 font-h1 text-4xl text-forest font-bold">
            <img src={logo} className="w-8 h-8 object-contain" alt="Mộc Vị Logo" />
            <span>Mộc Vị</span>
          </div>
          <p className="font-small text-xs text-forest opacity-85 leading-relaxed text-center md:text-left">
            © {new Date().getFullYear()} Mộc Vị Bakery. <br />Handcrafted with love.
          </p>
        </div>
        <div>
          <h4 className="font-label-caps text-xs uppercase text-forest mb-4 font-bold tracking-wider">
            {content.col2Title}
          </h4>
          <ul className="space-y-2 font-small text-xs text-secondary">
            <li>
              <a className="hover:text-primary transition-all duration-300" href="#">Privacy Policy</a>
            </li>
            <li>
              <a className="hover:text-primary transition-all duration-300" href="#">Shipping & Returns</a>
            </li>
            <li>
              <a className="hover:text-primary transition-all duration-300" href="#">Terms of Service</a>
            </li>
            <li>
              <a className="hover:text-primary transition-all duration-300" href="#">Press Kit</a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-caps text-xs uppercase text-forest mb-4 font-bold tracking-wider">
            {content.col3Title}
          </h4>
          <ul className="space-y-2 font-small text-xs text-secondary leading-relaxed">
            <li>hello@mocvi.com</li>
            <li>+84 123 456 789</li>
            <li>{content.address}</li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-caps text-xs uppercase text-forest mb-4 font-bold tracking-wider font-bold">
            {content.col4Title}
          </h4>
          <div className="flex gap-4 justify-center md:justify-start">
            <a className="text-secondary hover:text-primary transition-colors cursor-pointer" href="#" aria-label="Instagram">
              <span className="material-symbols-outlined">photo_camera</span>
            </a>
            <a className="text-secondary hover:text-primary transition-colors cursor-pointer" href="#" aria-label="Facebook">
              <span className="material-symbols-outlined">thumb_up</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
