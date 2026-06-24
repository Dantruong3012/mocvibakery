import React, { useState } from 'react';

interface NewsletterProps {
  lang: 'vi' | 'en';
}

export const Newsletter: React.FC<NewsletterProps> = ({ lang }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  const content = {
    title: lang === 'vi' ? 'Đăng Ký Nhận Tin' : 'Subscribe to Our Newsletter',
    desc: lang === 'vi' 
      ? 'Nhận thông tin về các bộ sưu tập mới và ưu đãi đặc quyền dành riêng cho bạn.' 
      : 'Receive news about new collections and exclusive offers tailored just for you.',
    label: lang === 'vi' ? 'Email của bạn' : 'Your Email Address',
    cta: lang === 'vi' ? 'Gửi Đi' : 'Submit',
  };

  if (subscribed) {
    return (
      <section className="py-24 px-6 text-center max-w-2xl mx-auto animate-fadeIn">
        <h2 className="font-h2 text-2xl sm:text-3xl text-forest mb-2 font-semibold italic">
          {lang === 'vi' ? 'Cảm Ơn Bạn!' : 'Thank You!'}
        </h2>
        <p className="font-body-md text-sm md:text-base text-secondary">
          {lang === 'vi' 
            ? `Bạn đã đăng ký nhận bản tin thành công với email: ${email}` 
            : `You have successfully subscribed to our newsletter with email: ${email}`}
        </p>
      </section>
    );
  }

  return (
    <section className="py-24 px-6 text-center max-w-2xl mx-auto">
      <h2 className="font-h2 text-2xl sm:text-3xl text-forest mb-2 font-semibold">
        {content.title}
      </h2>
      <p className="font-body-md text-sm md:text-base text-secondary mb-12">
        {content.desc}
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-6 relative items-end">
        <div className="relative flex-grow w-full text-left">
          <input 
            className="peer w-full bg-transparent border-0 border-b-2 border-outline-variant px-0 py-2 text-forest font-body-md focus:ring-0 focus:border-primary focus:outline-none transition-colors placeholder-transparent" 
            placeholder=" " 
            type="email"
            id="newsletter-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label 
            htmlFor="newsletter-email"
            className="absolute left-0 top-2 font-label-caps text-xs text-secondary uppercase tracking-widest transition-all pointer-events-none peer-focus:-top-4 peer-focus:text-primary peer-focus:text-[10px] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]"
          >
            {content.label}
          </label>
        </div>
        <button 
          className="text-primary font-label-caps text-xs uppercase tracking-widest hover:text-forest transition-colors self-start md:self-end mt-4 md:mt-0 pb-2 border-b-2 border-transparent hover:border-forest font-bold cursor-pointer whitespace-nowrap bg-transparent"
          type="submit"
        >
          {content.cta}
        </button>
      </form>
    </section>
  );
};
