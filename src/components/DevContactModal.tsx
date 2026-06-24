/**
 * DevContactModal.tsx
 * ─────────────────────────────────────────────────────────
 * Standalone developer-contact popup.
 * Appears automatically after 10 s (timer is managed in App.tsx).
 *
 * TO REMOVE: delete this file, then in App.tsx:
 *   1. Remove the import line below the other imports
 *   2. Remove the `showDevContactModal` useState declaration
 *   3. Remove the 10-second useEffect block
 *   4. Remove the <DevContactModal … /> JSX element
 * ─────────────────────────────────────────────────────────
 */

import React, { useState } from 'react';

interface DevContactModalProps {
  lang: 'vi' | 'en';
  show: boolean;
  onClose: () => void;
}

export const DevContactModal: React.FC<DevContactModalProps> = ({ lang, show, onClose }) => {
  const [showConfirm, setShowConfirm] = useState(false);

  if (!show) return null;

  const handleCloseAttempt = () => {
    setShowConfirm(true);
  };

  const handleCancelClose = () => {
    setShowConfirm(false);
  };

  const handleConfirmClose = () => {
    setShowConfirm(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Dark blur backdrop — clicking it triggers the close attempt */}
      <div
        onClick={handleCloseAttempt}
        className="absolute inset-0 bg-stone-900/40 backdrop-blur-md"
      />

      {/* Modal card */}
      <div className="relative w-full max-w-md bg-cream/95 backdrop-blur-lg border border-white/50 rounded-3xl p-8 shadow-2xl animate-fadeIn z-10 text-ink overflow-hidden">
        
        {/* Custom Confirmation Overlay (Replaces browser alert/confirm) */}
        {showConfirm && (
          <div className="absolute inset-0 bg-[#FDFBF7]/98 backdrop-blur-md flex flex-col justify-center items-center p-6 text-center z-50 animate-fadeIn font-body-md">
            <div className="w-14 h-14 rounded-full bg-amber-50 text-[#735c00] flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-3xl leading-none">help</span>
            </div>
            <h3 className="font-h3 text-2xl text-forest font-semibold leading-snug mb-3">
              {lang === 'vi' ? 'Bạn chắc chứ?' : 'Are you sure?'}
            </h3>
            <p className="font-body-md text-sm text-stone-500 mb-6 max-w-[320px] leading-relaxed">
              {lang === 'vi' 
                ? 'Bạn thật sự không muốn contact với dev để lên kế hoạch cho dự án của mình sao?' 
                : 'Do you really not want to contact the developer to plan your project?'}
            </p>
            <div className="flex gap-3 w-full max-w-[280px]">
              <button 
                onClick={handleCancelClose}
                className="flex-1 py-3 bg-stone-100 hover:bg-stone-200 text-stone-600 font-bold text-sm rounded-xl transition-colors cursor-pointer border-0 font-body-md flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-base leading-none">undo</span>
                {lang === 'vi' ? 'Quay lại' : 'Go back'}
              </button>
              <button 
                onClick={handleConfirmClose}
                className="flex-1 py-3 bg-[#735c00] hover:bg-[#5a4700] text-white font-bold text-sm rounded-xl transition-all cursor-pointer border-0 font-body-md flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-base leading-none">close</span>
                {lang === 'vi' ? 'Đóng lại' : 'Close'}
              </button>
            </div>
          </div>
        )}

        {/* Close button */}
        <button
          onClick={handleCloseAttempt}
          aria-label="Close"
          className="absolute top-5 right-5 text-stone-400 hover:text-stone-700 transition-colors cursor-pointer bg-transparent border-0 outline-none p-1 rounded-full hover:bg-stone-100/50"
        >
          <span className="material-symbols-outlined text-lg">close</span>
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <span className="font-label-caps text-[10px] text-primary tracking-widest uppercase font-bold bg-gold-light/40 px-3 py-1 rounded-full border border-gold-light/20">
            {lang === 'vi' ? 'Hợp Tác Sáng Tạo' : 'Creative Collaboration'}
          </span>

          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-3xl text-forest italic font-semibold leading-tight mt-4"
          >
            {lang === 'vi' ? 'Cùng Hoàn Thiện Thiết Kế' : "Let's Perfect the Design"}
          </h2>

          <p className="font-body-md text-xs text-stone-500 mt-2 leading-relaxed">
            {lang === 'vi'
              ? 'Liên hệ với nhà phát triển để trao đổi chi tiết về thiết kế, bổ sung tính năng hoặc đóng góp ý kiến.'
              : 'Contact the developer to discuss design details, customize features, or share feedback.'}
          </p>
        </div>

        {/* Content */}
        <div className="space-y-4">

          {/* Developer profile → Facebook */}
          <a
            href="https://www.facebook.com/truong.prince.186/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-stone-200/50 shadow-xs hover:shadow-md hover:border-primary-container/40 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white flex-shrink-0">
              <span className="material-symbols-outlined text-2xl">person</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-label-caps text-[9px] text-stone-400 font-bold uppercase tracking-wider">
                {lang === 'vi' ? 'Nhà Phát Triển' : 'Developer'}
              </div>
              <div className="font-body-md text-base font-semibold text-ink group-hover:text-primary transition-colors truncate">
                Dan dev
              </div>
            </div>
            <span className="material-symbols-outlined text-stone-400 group-hover:translate-x-1 transition-transform text-sm flex-shrink-0">
              arrow_forward_ios
            </span>
          </a>

          {/* Contact row list */}
          <div className="flex flex-col gap-3">

            {/* Zalo */}
            <a
              href="https://zalo.me/0398599715"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-xl bg-white/70 border border-stone-200/30 hover:border-primary-container/30 hover:bg-white transition-all duration-300 group"
            >
              <span className="material-symbols-outlined text-[#0068FF] text-xl group-hover:scale-110 transition-transform flex-shrink-0">
                chat
              </span>
              <div className="flex-1 min-w-0">
                <span className="text-stone-400 text-[10px] font-label-caps font-bold block leading-none mb-0.5">ZALO</span>
                <span className="text-sm text-stone-700 font-medium">0398 599 715</span>
              </div>
              <span className="material-symbols-outlined text-stone-300 text-sm flex-shrink-0">open_in_new</span>
            </a>

            {/* Email */}
            <a
              href="mailto:dantruong30122020@gmail.com"
              className="flex items-center gap-3 p-3.5 rounded-xl bg-white/70 border border-stone-200/30 hover:border-primary-container/30 hover:bg-white transition-all duration-300 group"
            >
              <span className="material-symbols-outlined text-primary text-xl group-hover:scale-110 transition-transform flex-shrink-0">
                mail
              </span>
              <div className="flex-1 min-w-0">
                <span className="text-stone-400 text-[10px] font-label-caps font-bold block leading-none mb-0.5">EMAIL</span>
                <span className="text-xs text-stone-700 font-medium break-all">dantruong30122020@gmail.com</span>
              </div>
              <span className="material-symbols-outlined text-stone-300 text-sm flex-shrink-0">open_in_new</span>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com/dantruong8334"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-xl bg-white/70 border border-stone-200/30 hover:border-primary-container/30 hover:bg-white transition-all duration-300 group"
            >
              <span className="material-symbols-outlined text-pink-500 text-xl group-hover:scale-110 transition-transform flex-shrink-0">
                camera_alt
              </span>
              <div className="flex-1 min-w-0">
                <span className="text-stone-400 text-[10px] font-label-caps font-bold block leading-none mb-0.5">INSTAGRAM</span>
                <span className="text-sm text-stone-700 font-medium">@dantruong8334</span>
              </div>
              <span className="material-symbols-outlined text-stone-300 text-sm flex-shrink-0">open_in_new</span>
            </a>

          </div>
        </div>
      </div>
    </div>
  );
};

export default DevContactModal;
