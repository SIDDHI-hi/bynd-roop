'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const traits = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="8" r="4" /><path d="M6 20v-2a6 6 0 0 1 12 0v2" />
      </svg>
    ),
    title: 'Fitzpatrick IV Skin',
    body: 'Warm golden-brown — just like 70% of South Asia. Built to understand your melanin.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    title: 'Empathetic by Design',
    body: 'Zero judgment. She knows PIH isn\'t permanent, acne isn\'t your fault, and your skin is not a problem to be fixed.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    title: 'Terminal Chat Access',
    body: 'Ask her anything in plain language — Hinglish included. She explains dermatology without the jargon.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 12l2 2 4-4m5 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Safety-First Protocol',
    body: 'Pregnancy? PCOS? Rx meds? She gates recommendations accordingly — before you ever see a product.',
  },
];

const chatHistory = [
  {
    q: 'Why do my acne marks turn brown?',
    a: "Arre yaar, that's PIH — post-inflammatory hyperpigmentation. When your skin gets inflamed, melanocytes go into overdrive producing extra pigment. It's not a scar — it's just excess melanin. 100% treatable with the right tyrosinase inhibitors.",
  },
  {
    q: 'Why is my PIH not fading?',
    a: "Because PIH is stubborn AF on melanin-rich skin. Retinol alone won't cut it. You need tyrosinase inhibitors — vitamin C 15%, kojic acid, or tranexamic acid 5% — PLUS SPF 50 every. single. day. Without SPF those marks aren't going anywhere.",
  },
  {
    q: 'Is niacinamide safe for my skin type?',
    a: "Haan bilkul! Niacinamide is one of the best-documented actives for Fitzpatrick IV–VI. It reduces melanin transfer to keratinocytes, strengthens your barrier, and is virtually side-effect free. Start at 5% — you can go up to 10% comfortably.",
  },
];

export default function RoopShowcase() {
  const [activeChat, setActiveChat] = useState(0);

  return (
    <div
      id="meet-roop"
      style={{
        background: 'var(--cream)',
        padding: '120px 0',
        borderTop: '2px solid var(--charcoal)',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 56px' }}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: 72 }}
        >
          <div className="font-mono tag tag-saffron" style={{ marginBottom: 20 }}>
            04 — MEET ROOP
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(40px, 5vw, 60px)',
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              color: 'var(--charcoal)',
            }}
          >
            Your AI Skincare Confidante
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.15fr',
            gap: 72,
            alignItems: 'start',
          }}
        >
          {/* ── LEFT: Roop image ──── */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <div
              style={{
                position: 'relative',
                background: 'var(--off-white)',
                border: '2px solid var(--charcoal)',
                borderRadius: 8,
                boxShadow: 'var(--shadow-hard)',
                overflow: 'hidden',
                padding: '40px 32px 0',
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              {/* Corner label */}
              <div
                style={{
                  position: 'absolute',
                  top: 16,
                  left: 16,
                }}
              >
                <div
                  className="font-mono"
                  style={{
                    background: 'var(--charcoal)',
                    color: '#fff',
                    borderRadius: 4,
                    padding: '4px 10px',
                    fontSize: 10,
                    letterSpacing: '0.08em',
                  }}
                >
                  ROOP — AI DERMATOLOGY ENGINE
                </div>
              </div>

              {/* Status badge */}
              <div
                style={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                }}
              >
                <div
                  className="font-mono tag tag-forest"
                  style={{ background: 'rgba(26,107,69,0.06)', fontSize: 10 }}
                >
                  ◆ ONLINE
                </div>
              </div>

              <Image
                src="/roop-hero.png"
                alt="Roop — BYND ROOP AI Scientist"
                width={480}
                height={480}
                style={{
                  width: '100%',
                  maxWidth: 420,
                  height: 'auto',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
            </div>

            {/* Drag hint */}
            <p
              className="font-mono"
              style={{ textAlign: 'center', fontSize: 10, color: 'var(--charcoal-40)', marginTop: 12, letterSpacing: '0.08em' }}
            >
              FITZPATRICK IV · CLAY RENDER · v2.4
            </p>
          </motion.div>

          {/* ── RIGHT: Bio + Chat ─── */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 20,
                lineHeight: 1.75,
                color: 'var(--charcoal-80)',
                marginBottom: 40,
                maxWidth: '46ch',
              }}
            >
              Empathetic. Hinglish. Zero medical jargon. Roop explains your PIH in plain language — and tells you exactly what to do about it.
            </p>

            {/* Trait list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 40 }}>
              {traits.map((t, i) => (
                <motion.div
                  key={i}
                  className="trait-card"
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 6,
                      background: 'var(--cream)',
                      border: '2px solid var(--charcoal-20)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--charcoal)',
                      flexShrink: 0,
                    }}
                  >
                    {t.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontWeight: 600,
                        fontSize: 15,
                        color: 'var(--charcoal)',
                        marginBottom: 3,
                      }}
                    >
                      {t.title}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 13,
                        color: 'var(--charcoal-60)',
                        lineHeight: 1.55,
                      }}
                    >
                      {t.body}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Chat window */}
            <div
              style={{
                border: '2px solid var(--charcoal)',
                borderRadius: 8,
                overflow: 'hidden',
                boxShadow: 'var(--shadow-hard)',
              }}
            >
              {/* Chat header */}
              <div
                style={{
                  background: '#0D0D0D',
                  borderBottom: '1px solid #222',
                  padding: '14px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      overflow: 'hidden',
                      border: '2px solid var(--saffron)',
                      flexShrink: 0,
                    }}
                  >
                    <Image src="/roop-hero.png" alt="Roop" width={32} height={32} style={{ objectFit: 'cover', objectPosition: 'top', width: '100%', height: '100%' }} />
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, color: '#fff', fontSize: 14 }}>Roop</div>
                    <div className="font-mono" style={{ fontSize: 10, color: 'var(--saffron)', letterSpacing: '0.06em' }}>◆ MELANIN-AWARE MODE</div>
                  </div>
                </div>

                {/* Q selector */}
                <div style={{ display: 'flex', gap: 6 }}>
                  {chatHistory.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveChat(i)}
                      style={{
                        background: activeChat === i ? 'var(--saffron)' : 'rgba(255,255,255,0.08)',
                        border: `1px solid ${activeChat === i ? 'var(--saffron)' : 'rgba(255,255,255,0.15)'}`,
                        borderRadius: 4,
                        padding: '3px 10px',
                        color: '#fff',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 10,
                        cursor: 'pointer',
                        letterSpacing: '0.06em',
                        transition: 'all 0.15s',
                      }}
                    >
                      Q{i + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* Messages */}
              <div style={{ background: '#111', padding: '20px' }}>
                {/* User */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 14 }}>
                  <div
                    style={{
                      background: 'rgba(255,255,255,0.1)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '8px 8px 2px 8px',
                      padding: '10px 14px',
                      fontFamily: 'var(--font-body)',
                      fontSize: 14,
                      color: 'rgba(255,255,255,0.9)',
                      maxWidth: '80%',
                      lineHeight: 1.6,
                    }}
                  >
                    {chatHistory[activeChat].q}
                  </div>
                </div>

                {/* Roop */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeChat}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    style={{ display: 'flex', gap: 10 }}
                  >
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: 'var(--saffron)',
                        border: '2px solid rgba(255,255,255,0.2)',
                        flexShrink: 0,
                        overflow: 'hidden',
                      }}
                    >
                      <Image src="/roop-hero.png" alt="Roop" width={28} height={28} style={{ objectFit: 'cover', objectPosition: 'top', width: '100%', height: '100%' }} />
                    </div>
                    <div
                      style={{
                        background: '#1A1A1A',
                        border: '1px solid #2A2A2A',
                        borderLeft: '3px solid var(--saffron)',
                        borderRadius: '0 8px 8px 8px',
                        padding: '12px 16px',
                        fontFamily: 'var(--font-body)',
                        fontSize: 14,
                        color: 'rgba(255,255,255,0.88)',
                        lineHeight: 1.7,
                        maxWidth: '86%',
                      }}
                    >
                      <strong style={{ color: 'var(--saffron)', fontSize: 11, fontFamily: 'var(--font-mono)', letterSpacing: '0.06em', display: 'block', marginBottom: 6 }}>
                        ROOP
                      </strong>
                      {chatHistory[activeChat].a}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
