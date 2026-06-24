/**
 * FloatingContact.tsx
 * ─────────────────────────────────────────────────────────
 * Draggable floating contact widget.
 * Sub-buttons fan out in a radial arc around the main button.
 * Supports pointer drag (mouse + touch). Snaps to nearest edge.
 * Only visible when `show` prop is true.
 *
 * TO REMOVE: delete this file, then in App.tsx:
 *   1. Remove:  import { FloatingContact } from './components/FloatingContact';
 *   2. Remove:  <FloatingContact lang={lang} show={currentPage === 'home'} />
 * ─────────────────────────────────────────────────────────
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';

interface FloatingContactProps {
  lang: 'vi' | 'en';
  show: boolean;
}

const ZALO_NUMBER = '0398599715';
const PHONE_NUMBER = '0398599715';
const BTN_SIZE = 56;   // main button px
const MARGIN = 20;     // edge margin px
const RADIUS = 82;     // arc radius px

// Convert polar (angle in degrees, radius) → cartesian offset from center
const polar = (angleDeg: number, r: number) => ({
  x: Math.round(r * Math.cos((angleDeg * Math.PI) / 180)),
  y: Math.round(-r * Math.sin((angleDeg * Math.PI) / 180)), // invert Y for CSS
});

export const FloatingContact: React.FC<FloatingContactProps> = ({ lang, show }) => {

  // ── Position (top-left corner of widget) ───────────────
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const dragging   = useRef(false);
  const didDrag    = useRef(false);
  const dragStart  = useRef({ px: 0, py: 0, ox: 0, oy: 0 });
  const wrapperRef = useRef<HTMLDivElement>(null);
  const snapping   = useRef(false);

  const initPos = useCallback(() => {
    setPos({
      x: window.innerWidth  - BTN_SIZE - MARGIN,
      y: window.innerHeight - BTN_SIZE - MARGIN,
    });
  }, []);

  useEffect(() => {
    initPos();
    window.addEventListener('resize', initPos);
    return () => window.removeEventListener('resize', initPos);
  }, [initPos]);

  // ── Drag ────────────────────────────────────────────────
  const onPointerDown = useCallback((e: React.PointerEvent<HTMLButtonElement>) => {
    dragging.current = true;
    didDrag.current  = false;
    snapping.current = false;
    dragStart.current = {
      px: e.clientX,
      py: e.clientY,
      ox: pos?.x ?? 0,
      oy: pos?.y ?? 0,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.stopPropagation();
  }, [pos]);

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragging.current) return;
    const dx = e.clientX - dragStart.current.px;
    const dy = e.clientY - dragStart.current.py;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) didDrag.current = true;

    const maxX = window.innerWidth  - BTN_SIZE - MARGIN;
    const maxY = window.innerHeight - BTN_SIZE - MARGIN;
    setPos({
      x: Math.max(MARGIN, Math.min(maxX, dragStart.current.ox + dx)),
      y: Math.max(MARGIN, Math.min(maxY, dragStart.current.oy + dy)),
    });
  }, []);

  const onPointerUp = useCallback((e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragging.current) return;
    dragging.current = false;
    snapping.current = true;
    e.currentTarget.releasePointerCapture(e.pointerId);

    // Snap to nearest horizontal edge
    if (didDrag.current && pos) {
      const mid    = window.innerWidth / 2;
      const snapX  = pos.x + BTN_SIZE / 2 < mid ? MARGIN : window.innerWidth - BTN_SIZE - MARGIN;
      setPos(p => p ? { ...p, x: snapX } : p);
    }
  }, [pos]);

  // ── UI state ────────────────────────────────────────────
  const [open, setOpen]           = useState(false);
  const [chatOpen, setChatOpen]   = useState(false);
  const [chatMsg, setChatMsg]     = useState('');
  const [chatHistory, setChatHistory] = useState<{ from: 'user' | 'bot'; text: string }[]>([]);
  const chatEndRef  = useRef<HTMLDivElement>(null);
  const firstOpen   = useRef(true);

  const t = {
    zalo:        'Zalo',
    phone:       lang === 'vi' ? 'Gọi Điện' : 'Call',
    chat:        lang === 'vi' ? 'Tư Vấn'   : 'Live Chat',
    chatTitle:   lang === 'vi' ? 'Tư Vấn Trực Tiếp'          : 'Live Consultation',
    chatSub:     lang === 'vi' ? 'Mộc Vị • Phản hồi trong vài phút' : 'Mộc Vị • Replies in minutes',
    chatPH:      lang === 'vi' ? 'Nhắn tin cho chúng tôi...'  : 'Send us a message...',
    chatGreet:   lang === 'vi'
      ? 'Xin chào! 👋 Bạn có thể nhắn tin trực tiếp cho Dan dev thông qua Zalo: 0398599715 hoặc hỏi tôi bất cứ điều gì tại đây nhé!'
      : 'Hello! 👋 You can message Dan dev directly via Zalo at 0398599715 or ask me anything here!',
    botReply:    lang === 'vi'
      ? 'Cảm ơn bạn! Để được hỗ trợ nhanh nhất, bạn có thể nhắn tin trực tiếp cho Dan dev qua Zalo: 0398599715 nhé! 🍰'
      : 'Thank you! For the fastest support, feel free to message Dan dev directly via Zalo at 0398599715! 🍰',
  };

  const [isTyping, setIsTyping] = useState(false);
  const typingTimeoutRef = useRef<any>(null);
  const lastSentTime = useRef<number>(0);

  const sendMessage = () => {
    const text = chatMsg.trim();
    if (!text) return;

    // Prevent immediate double submissions (throttling)
    const now = Date.now();
    if (now - lastSentTime.current < 250) return;
    lastSentTime.current = now;

    // Add user message
    setChatHistory(h => [...h, { from: 'user', text }]);
    setChatMsg('');

    // Trigger typing indicator
    setIsTyping(true);

    // Clear previous bot reply timer to avoid duplicates/overlap
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      setChatHistory(h => [...h, { from: 'bot', text: t.botReply }]);
      setIsTyping(false);
      typingTimeoutRef.current = null;
    }, 1500); // 1.5s typing feel
  };

  const handleChatOpen = () => {
    if (firstOpen.current) {
      setChatHistory([{ from: 'bot', text: t.chatGreet }]);
      firstOpen.current = false;
    }
    setChatOpen(true);
    setOpen(false);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isTyping]);

  // Close speed dial on outside click
  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  if (!show || !pos) return null;

  // Determine widget quadrant → arc direction
  const onRight  = pos.x + BTN_SIZE / 2 > window.innerWidth  / 2;
  const onBottom = pos.y + BTN_SIZE / 2 > window.innerHeight / 2;

  // Arc centre angle: point inward toward the page centre
  // Top-right → arc goes left/down-left; Bottom-right → up/up-left; etc.
  let arcCenter = 135;
  if ( onRight &&  onBottom) arcCenter = 135; // upper-left quadrant arc
  if (!onRight &&  onBottom) arcCenter =  45; // upper-right quadrant arc
  if ( onRight && !onBottom) arcCenter = 225; // lower-left quadrant arc
  if (!onRight && !onBottom) arcCenter = 315; // lower-right quadrant arc

  // 3 buttons spread ±50° around arcCenter
  const angles = [arcCenter - 50, arcCenter, arcCenter + 50];

  const items = [
    {
      key: 'zalo',
      label: t.zalo,
      icon: <span style={{ fontFamily: 'sans-serif', fontWeight: 900, fontSize: 18, lineHeight: 1 }}>Z</span>,
      bg: '#0068FF',
      action: () => { window.open(`https://zalo.me/${ZALO_NUMBER}`, '_blank'); },
    },
    {
      key: 'phone',
      label: t.phone,
      icon: <span className="material-symbols-outlined text-xl leading-none">phone</span>,
      bg: '#10b981',
      action: () => { window.location.href = `tel:${PHONE_NUMBER}`; },
    },
    {
      key: 'chat',
      label: t.chat,
      icon: <span className="material-symbols-outlined text-xl leading-none">forum</span>,
      bg: '#735c00',
      action: handleChatOpen,
    },
  ];

  // Chat window: offset from widget, away from edges
  const chatWinW   = 316;
  const chatLeft   = onRight ? pos.x - chatWinW - 12 : pos.x + BTN_SIZE + 12;
  const chatBottom = window.innerHeight - pos.y - BTN_SIZE;

  return (
    <>
      {/* ── Chat Window ── */}
      {chatOpen && (
        <div
          className="fixed z-[149] flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-white/20 animate-fadeIn"
          style={{
            width: Math.min(chatWinW, window.innerWidth - 32),
            maxHeight: 420,
            left: Math.max(8, Math.min(chatLeft, window.innerWidth - chatWinW - 8)),
            bottom: Math.max(16, chatBottom),
            background: 'rgba(253,251,247,0.97)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div className="flex items-center gap-3 px-4 py-3 bg-[#735c00] text-white">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">MV</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold leading-none">{t.chatTitle}</p>
              <p className="text-[10px] text-white/70 mt-0.5">{t.chatSub}</p>
            </div>
            <button onClick={() => setChatOpen(false)} className="text-white/70 hover:text-white cursor-pointer bg-transparent border-0 outline-none p-1">
              <span className="material-symbols-outlined text-base leading-none">close</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3" style={{ minHeight: 120 }}>
            {chatHistory.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.from === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-[#735c00] text-white text-[10px] font-bold flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">MV</div>
                )}
                <div className={`max-w-[78%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                  msg.from === 'user' ? 'bg-[#735c00] text-white rounded-br-sm' : 'bg-stone-100 text-stone-700 rounded-bl-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start items-end gap-1.5 animate-fadeIn">
                <div className="w-6 h-6 rounded-full bg-[#735c00] text-white text-[10px] font-bold flex items-center justify-center mr-0.5 flex-shrink-0">MV</div>
                <div className="bg-stone-100 px-3.5 py-2.5 rounded-2xl rounded-bl-sm flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-[#735c00] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-[#735c00] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-[#735c00] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="px-3 py-3 border-t border-stone-200/60 flex gap-2">
            <input
              type="text" value={chatMsg}
              onChange={e => setChatMsg(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder={t.chatPH}
              className="flex-1 bg-stone-100 rounded-full px-4 py-2 text-xs text-stone-700 focus:outline-none focus:ring-2 focus:ring-[#735c00]/30 placeholder:text-stone-400 border-0"
            />
            <button
              onClick={sendMessage} disabled={!chatMsg.trim()}
              className="w-8 h-8 rounded-full bg-[#735c00] disabled:bg-stone-300 text-white flex items-center justify-center cursor-pointer border-0 flex-shrink-0"
            >
              <span className="material-symbols-outlined text-sm leading-none">send</span>
            </button>
          </div>
        </div>
      )}

      {/* ── Draggable Widget ── */}
      <div
        ref={wrapperRef}
        style={{
          position: 'fixed',
          left: pos.x,
          top: pos.y,
          width: BTN_SIZE,
          height: BTN_SIZE,
          zIndex: 150,
          touchAction: 'none',
          userSelect: 'none',
          transition: dragging.current ? 'none' : 'left 0.3s cubic-bezier(0.34,1.56,0.64,1), top 0.3s cubic-bezier(0.34,1.56,0.64,1)',
        }}
      >
        {/* ── Radial arc sub-buttons ── */}
        {items.map((item, idx) => {
          const { x, y } = polar(angles[idx], RADIUS);
          const delay    = open ? idx * 50 : (items.length - 1 - idx) * 35;
          const springMs = 280;
          return (
            <div
              key={item.key}
              style={{
                position: 'absolute',
                // Centre sub-button on the main button centre, then offset
                left: BTN_SIZE / 2 - 22 + (open ? x : 0),
                top:  BTN_SIZE / 2 - 22 + (open ? y : 0),
                width: 44,
                height: 44,
                transition: `opacity ${springMs}ms ease ${delay}ms, left ${springMs}ms cubic-bezier(0.34,1.56,0.64,1) ${delay}ms, top ${springMs}ms cubic-bezier(0.34,1.56,0.64,1) ${delay}ms, transform ${springMs}ms cubic-bezier(0.34,1.56,0.64,1) ${delay}ms`,
                opacity: open ? 1 : 0,
                transform: open ? 'scale(1)' : 'scale(0.4)',
                pointerEvents: open ? 'auto' : 'none',
                zIndex: 2,
              }}
            >
              <button
                onClick={() => { if (!didDrag.current) item.action(); }}
                aria-label={item.label}
                style={{ background: item.bg }}
                className="w-11 h-11 rounded-full text-white shadow-xl flex items-center justify-center cursor-pointer border-0 outline-none ring-4 ring-white/30 hover:scale-110 active:scale-90 transition-transform duration-150"
              >
                {item.icon}
              </button>

              {/* Tooltip — always visible when open */}
              <span
                style={{
                  position: 'absolute',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  // Position label on the outside of the arc
                  ...(x > 10  ? { left: '110%', marginLeft: 4 } :
                      x < -10 ? { right: '110%', marginRight: 4 } :
                      y < 0   ? { left: '50%', transform: 'translate(-50%, -130%)' } :
                                { left: '50%', transform: 'translate(-50%, 130%)' }),
                  whiteSpace: 'nowrap',
                  pointerEvents: 'none',
                }}
                className="text-[10px] font-bold text-stone-600 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-md border border-stone-200/50 select-none font-label-caps"
              >
                {item.label}
              </span>
            </div>
          );
        })}

        {/* ── Main button (draggable) ── */}
        <button
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onClick={() => { if (!didDrag.current) { setOpen(o => !o); if (chatOpen) setChatOpen(false); } }}
          style={{ WebkitTapHighlightColor: 'transparent' }}
          className={`absolute inset-0 w-full h-full rounded-full text-white shadow-xl flex items-center justify-center cursor-grab active:cursor-grabbing border-0 outline-none transition-all duration-300 ring-4 ${
            open ? 'bg-stone-500 scale-90 ring-stone-400/20' : 'bg-[#735c00] hover:bg-[#5a4700] ring-[#735c00]/20'
          }`}
          aria-label={open ? 'Close' : 'Contact'}
        >
          <span className={`material-symbols-outlined text-2xl leading-none transition-transform duration-300 ${open ? 'rotate-45' : 'rotate-0'}`}>
            {open ? 'close' : 'support_agent'}
          </span>
        </button>

        {/* Pulse ring */}
        {!open && !chatOpen && (
          <span className="absolute inset-0 rounded-full bg-[#735c00]/25 animate-ping pointer-events-none" style={{ zIndex: -1 }} />
        )}
      </div>
    </>
  );
};

export default FloatingContact;
