'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Response bank ────────────────────────────────────────────────
const RESPONSES: Record<string, string> = {
  pih: '[ANALYSIS] PIH detected on Fitzpatrick IV skin. Protocol: Tyrosinase inhibitors + SPF 50 PA++++. Vitamin C 15% AM only.',
  acne: '[PROTOCOL] Active acne on melanin-rich skin. Salicylic acid 2% BHA recommended. Do NOT pick — PIH risk is high.',
  retinol: '[SAFETY] Retinol: buffer at 0.025%, 2x week maximum. Melanin-rich skin needs slow titration. Avoid eyes and lip border.',
  spf: '[CRITICAL] SPF 50 PA++++ every morning — no exceptions. UV drives melanin overproduction = more PIH. Non-negotiable.',
  niacinamide: '[APPROVED] Niacinamide 5–10% is ideal for FST IV–VI. Reduces melanin transfer, strengthens barrier. Begin protocol.',
  vitamin: '[ACTIVE] Vitamin C (L-AA 15%) + SPF = gold standard PIH protocol. 8–12 weeks for visible results. Stay consistent.',
  moisturizer: '[BARRIER] Ceramides + hyaluronic acid = barrier repair stack. Essential for all Fitzpatrick IV–VI protocols.',
  scan: '[SYSTEM] Face scan module ready. 478-point mesh overlay active. Navigate to Initialize Scan to begin analysis.',
  pcos: '[HORMONAL FLAG] PCOS detected in query. Restricting retinoids. Recommending sebum-balancing actives only.',
  melanin: '[DATA] Melanin-rich skin has 2–4x more melanocytes. UV + irritation = rapid PIH. Barrier protection is priority #1.',
  default: '[PROCESSING] Melanin levels analyzed. Healthy zones detected at F4-COORD. For precision diagnosis, use Initialize Scan.',
};

function getRoopResponse(input: string): string {
  const q = input.toLowerCase();
  for (const [key, val] of Object.entries(RESPONSES)) {
    if (key !== 'default' && q.includes(key)) return val;
  }
  return RESPONSES.default;
}

interface Message {
  role: 'user' | 'roop';
  text: string;
  id: number;
}

// ─── Typewriter for Roop messages ────────────────────────────────
function TypewriterText({ text, active }: { text: string; active: boolean }) {
  const [displayed, setDisplayed] = useState(active ? '' : text);

  useEffect(() => {
    if (!active) { setDisplayed(text); return; }
    setDisplayed('');
    let i = 0;
    const t = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(t);
      }
    }, 16);
    return () => clearInterval(t);
  }, [text, active]);

  return (
    <span>
      {displayed}
      {active && displayed.length < text.length && (
        <span
          style={{
            display: 'inline-block',
            width: 7,
            height: 12,
            background: '#A8FF78',
            marginLeft: 2,
            animation: 'blink 1s step-end infinite',
            verticalAlign: 'middle',
          }}
        />
      )}
    </span>
  );
}

interface FloatingRoopProps {
  onChatOpen?: () => void;
}

let msgCounter = 1;

export default function FloatingRoop({ onChatOpen: _onChatOpen }: FloatingRoopProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'roop',
      text: '[SYNC] Roop online. Arre yaar, need help with your protocol? Ask me anything.',
      id: 0,
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [latestRoopId, setLatestRoopId] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const handleSubmit = () => {
    const q = inputValue.trim();
    if (!q || isTyping) return;
    setInputValue('');

    const userMsg: Message = { role: 'user', text: q, id: ++msgCounter };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const reply = getRoopResponse(q);
      const roopMsg: Message = { role: 'roop', text: reply, id: ++msgCounter };
      setIsTyping(false);
      setLatestRoopId(roopMsg.id);
      setMessages((prev) => [...prev, roopMsg]);
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSubmit();
  };

  const SUGGESTIONS = ['PIH help', 'SPF guide', 'Retinol safe?', 'Vitamin C'];

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 28,
        left: 28,
        zIndex: 80,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 10,
      }}
    >
      {/* ─── CHAT WINDOW ───────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chat-window"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.94 }}
            transition={{ type: 'spring', damping: 22, stiffness: 280 }}
            style={{
              width: 340,
              background: 'var(--charcoal)',
              border: '2px solid #333',
              borderTop: '4px solid var(--saffron)',
              borderRadius: 10,
              boxShadow: '8px 8px 0 rgba(0,0,0,0.30)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              height: 460,
            }}
          >
            {/* Header */}
            <div
              style={{
                background: '#0A0A0A',
                borderBottom: '2px solid #1A1A1A',
                padding: '11px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                {/* Avatar in header */}
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    border: '2px solid var(--saffron)',
                    overflow: 'hidden',
                    flexShrink: 0,
                    background: '#222',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/roop-full.png"
                    alt="Roop"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 15%',
                      transform: 'scale(1.4)',
                    }}
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      color: 'var(--saffron)',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                    }}
                  >
                    ROOP TERMINAL CHAT
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <div
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: '#A8FF78',
                        animation: 'pulse-dot 2s ease-in-out infinite',
                      }}
                    />
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 9,
                        color: '#A8FF78',
                        letterSpacing: '0.05em',
                      }}
                    >
                      MELANIN-AWARE MODE
                    </span>
                  </div>
                </div>
              </div>
              {/* Close */}
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid #333',
                  borderRadius: 4,
                  color: 'rgba(255,255,255,0.5)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  width: 28,
                  height: 24,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.15s',
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = 'rgba(232,86,10,0.2)';
                  (e.currentTarget as HTMLButtonElement).style.color = 'var(--saffron)';
                  (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--saffron)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.06)';
                  (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.5)';
                  (e.currentTarget as HTMLButtonElement).style.borderColor = '#333';
                }}
              >
                ✕
              </button>
            </div>

            {/* Messages */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '14px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                background: '#111',
              }}
            >
              {messages.map((msg) =>
                msg.role === 'roop' ? (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}
                  >
                    {/* Roop avatar dot */}
                    <div
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        background: 'var(--saffron)',
                        flexShrink: 0,
                        overflow: 'hidden',
                        marginTop: 2,
                        border: '1.5px solid rgba(255,255,255,0.1)',
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/roop-full.png"
                        alt=""
                        style={{
                          width: '100%', height: '100%',
                          objectFit: 'cover', objectPosition: 'center 15%',
                          transform: 'scale(1.4)',
                        }}
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                    </div>
                    <div
                      style={{
                        background: '#0D0D0D',
                        border: '1px solid #222',
                        borderLeft: '3px solid var(--saffron)',
                        borderRadius: '0 6px 6px 6px',
                        padding: '9px 13px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 12,
                        color: '#A8FF78',
                        lineHeight: 1.65,
                        letterSpacing: '0.02em',
                        maxWidth: '85%',
                        wordBreak: 'break-word',
                      }}
                    >
                      <TypewriterText
                        text={msg.text}
                        active={msg.id === latestRoopId}
                      />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ display: 'flex', justifyContent: 'flex-end' }}
                  >
                    <div
                      style={{
                        background: 'var(--cream)',
                        border: '2px solid var(--charcoal)',
                        borderRadius: '6px 6px 2px 6px',
                        padding: '8px 12px',
                        fontFamily: 'var(--font-body)',
                        fontSize: 13,
                        color: 'var(--charcoal)',
                        maxWidth: '80%',
                        lineHeight: 1.55,
                        fontWeight: 500,
                        boxShadow: '2px 2px 0 var(--charcoal)',
                      }}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                )
              )}

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ display: 'flex', gap: 8 }}
                >
                  <div
                    style={{
                      width: 22, height: 22, borderRadius: '50%',
                      background: 'var(--saffron)', flexShrink: 0, overflow: 'hidden', marginTop: 2,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/roop-full.png" alt=""
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 15%', transform: 'scale(1.4)' }}
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  </div>
                  <div
                    style={{
                      background: '#0D0D0D', borderLeft: '3px solid var(--saffron)',
                      borderRadius: '0 6px 6px 6px', padding: '10px 14px',
                      display: 'flex', gap: 4, alignItems: 'center',
                    }}
                  >
                    {[0, 0.22, 0.44].map((delay, i) => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ repeat: Infinity, duration: 0.7, delay }}
                        style={{
                          width: 5, height: 5, borderRadius: '50%', background: '#A8FF78',
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Suggestion chips */}
            <div
              style={{
                background: '#0A0A0A',
                borderTop: '1px solid #1A1A1A',
                padding: '7px 12px',
                display: 'flex',
                gap: 5,
                flexWrap: 'wrap',
                flexShrink: 0,
              }}
            >
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => { setInputValue(s); inputRef.current?.focus(); }}
                  style={{
                    background: 'rgba(168,255,120,0.07)',
                    border: '1px solid rgba(168,255,120,0.2)',
                    borderRadius: 4,
                    padding: '3px 9px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    color: 'rgba(168,255,120,0.7)',
                    cursor: 'pointer',
                    letterSpacing: '0.04em',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = 'rgba(168,255,120,0.15)';
                    (e.currentTarget as HTMLButtonElement).style.color = '#A8FF78';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = 'rgba(168,255,120,0.07)';
                    (e.currentTarget as HTMLButtonElement).style.color = 'rgba(168,255,120,0.7)';
                  }}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Input */}
            <div
              style={{
                background: '#080808',
                borderTop: '2px solid #1A1A1A',
                padding: '10px 12px',
                display: 'flex',
                gap: 8,
                alignItems: 'center',
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 13,
                  color: 'var(--saffron)',
                  flexShrink: 0,
                  fontWeight: 700,
                }}
              >
                &gt;_
              </span>
              <input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about PIH, actives, SPF..."
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  color: '#A8FF78',
                  letterSpacing: '0.02em',
                }}
              />
              <button
                onClick={handleSubmit}
                disabled={!inputValue.trim() || isTyping}
                style={{
                  width: 32,
                  height: 28,
                  background: inputValue.trim() && !isTyping ? 'var(--saffron)' : '#1A1A1A',
                  border: 'none',
                  borderRadius: 5,
                  color: '#fff',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 15,
                  cursor: inputValue.trim() && !isTyping ? 'pointer' : 'default',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.15s',
                  flexShrink: 0,
                  boxShadow:
                    inputValue.trim() && !isTyping
                      ? '0 3px 0 var(--saffron-dark)'
                      : 'none',
                }}
              >
                ↵
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── AVATAR BUTTON ───────────────────────── */}
      <motion.button
        onClick={() => setIsOpen((v) => !v)}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.93 }}
        animate={!isOpen ? { y: [0, -6, 0] } : { y: 0 }}
        transition={
          !isOpen
            ? { y: { repeat: Infinity, duration: 3.5, ease: 'easeInOut' } }
            : {}
        }
        id="floating-roop-avatar"
        title="Chat with Roop"
        style={{
          width: 64,
          height: 64,
          borderRadius: '50%',
          background: 'var(--cream)',
          border: isOpen ? '2px solid var(--saffron)' : '2px solid var(--charcoal)',
          boxShadow: isOpen
            ? '0 4px 0 var(--saffron-dark)'
            : '0 4px 0 var(--charcoal)',
          cursor: 'pointer',
          outline: 'none',
          overflow: 'hidden',
          padding: 0,
          position: 'relative',
          transition: 'border-color 0.2s, box-shadow 0.2s',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/roop-full.png"
          alt="Chat with Roop"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 15%',
            transform: 'scale(1.4)',
          }}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            const p = e.currentTarget.parentElement;
            if (p) {
              p.style.fontSize = '26px';
              p.style.display = 'flex';
              p.style.alignItems = 'center';
              p.style.justifyContent = 'center';
              p.textContent = '👩🏾‍🔬';
            }
          }}
        />
        {/* Notification dot */}
        {!isOpen && (
          <div
            style={{
              position: 'absolute',
              top: 3,
              right: 3,
              width: 12,
              height: 12,
              background: 'var(--saffron)',
              border: '2px solid var(--cream)',
              borderRadius: '50%',
              animation: 'pulse-dot 2s ease-in-out infinite',
            }}
          />
        )}
      </motion.button>
    </div>
  );
}