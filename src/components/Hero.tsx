'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// ─── Typewriter Component ─────────────────────────────────────────
function LiveCounter() {
  const [count, setCount] = useState(2847);
  useEffect(() => {
    const t = setInterval(
      () => setCount((c) => c + Math.floor(Math.random() * 3)),
      3200
    );
    return () => clearInterval(t);
  }, []);
  return <>{count.toLocaleString()}</>;
}

// ─── HUD Annotation bubble ────────────────────────────────────────
function HudAnnotation({
  initial,
  animate,
  transition,
  crosshairColor,
  label,
  coord,
  value,
  style,
}: {
  initial: object;
  animate: object;
  transition: object;
  crosshairColor: string;
  label: string;
  coord: string;
  value: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      initial={initial as any}
      animate={animate as any}
      transition={transition as any}
      style={{
        position: 'absolute',
        zIndex: 20,
        background: 'rgba(13,13,13,0.92)',
        border: '2px solid var(--charcoal)',
        borderLeft: '3px solid ' + crosshairColor,
        borderRadius: 6,
        padding: '10px 14px',
        boxShadow: '4px 4px 0 rgba(0,0,0,0.4)',
        ...style,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <line x1="5" y1="0" x2="5" y2="10" stroke={crosshairColor} strokeWidth="2" />
          <line x1="0" y1="5" x2="10" y2="5" stroke={crosshairColor} strokeWidth="2" />
        </svg>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            color: crosshairColor,
            fontWeight: 700,
            letterSpacing: '0.06em',
          }}
        >
          {label}
        </span>
      </div>
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 9,
          color: 'rgba(255,255,255,0.45)',
          letterSpacing: '0.04em',
          marginBottom: 2,
        }}
      >
        {coord}
      </div>
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 17,
          fontWeight: 800,
          color: '#fff',
          letterSpacing: '-0.01em',
        }}
      >
        {value}
      </div>
    </motion.div>
  );
}

interface HeroProps {
  onScanClick: () => void;
}

export default function Hero({ onScanClick }: HeroProps) {
  const [showTerminal, setShowTerminal] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowTerminal(true), 1000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      id="hero"
      style={{
        minHeight: '100vh',
        background: 'var(--cream)',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 80,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Dot grid background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `radial-gradient(circle, rgba(30,30,30,0.055) 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div
        style={{
          maxWidth: 1400,
          margin: '0 auto',
          padding: '0 56px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 72,
          alignItems: 'center',
          width: '100%',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* ── LEFT COLUMN ──────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Live system badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{ marginBottom: 28 }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                borderRadius: 4,
                border: '1.5px solid var(--forest)',
                background: 'rgba(26,107,69,0.06)',
                padding: '5px 12px',
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: 'var(--forest)',
                letterSpacing: '0.08em',
                fontWeight: 700,
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: 'var(--forest)',
                  animation: 'pulse-dot 2s ease-in-out infinite',
                }}
              />
              LIVE SYSTEM — FITZPATRICK IV–VI ENGINE
            </span>
          </motion.div>

          {/* Hero Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(56px, 7vw, 100px)',
              lineHeight: 1.0,
              letterSpacing: '-0.025em',
              color: 'var(--charcoal)',
              marginBottom: 24,
            }}
          >
            Not Your<br />
            <span style={{ color: 'var(--saffron)' }}>Standard</span><br />
            Beauty App
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 19,
              fontWeight: 500,
              lineHeight: 1.75,
              color: 'var(--charcoal-80)',
              marginBottom: 40,
              maxWidth: '44ch',
            }}
          >
            85% of skincare AI ignores melanin.
            We built the engine that{' '}
            <em style={{ fontStyle: 'italic', fontWeight: 600, color: 'var(--saffron)' }}>
              sees you
            </em>.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}
          >
            <button
              className="btn-primary"
              onClick={onScanClick}
              id="hero-scan-btn"
              style={{ fontSize: 17, padding: '16px 36px' }}
            >
              Initialize Scan
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: 'var(--charcoal-40)',
                letterSpacing: '0.07em',
                fontWeight: 700,
              }}
            >
              → FITZPATRICK IV–VI OPTIMIZED · ZERO PHOTO STORAGE
            </span>
          </motion.div>

          {/* Terminal */}
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={showTerminal ? { opacity: 1, height: 'auto' } : {}}
            transition={{ duration: 0.5 }}
            style={{ marginTop: 32, overflow: 'hidden' }}
          >
            <div className="terminal" style={{ maxWidth: 500 }}>
              {showTerminal && (
                <>
                  <div>
                    <span style={{ color: 'var(--saffron)' }}>[SYSTEM]</span>
                    {' Geo: Pune → AQI: 156 → UV Index: 8'}
                  </div>
                  <div>
                    <span style={{ color: 'var(--saffron)' }}>[SYNC]&nbsp;&nbsp; </span>
                    <span>Active users today: </span>
                    <LiveCounter />
                  </div>
                  <div>
                    <span style={{ color: '#A8FF78' }}>[READY]</span>
                    {'  Fitzpatrick IV–VI engine online '}
                    <span className="terminal-cursor" />
                  </div>
                </>
              )}
            </div>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            style={{ display: 'flex', gap: 24, marginTop: 24, flexWrap: 'wrap' }}
          >
            {[
              { icon: '🔒', label: 'Zero photo storage' },
              { icon: '✅', label: 'Clinically validated' },
              { icon: '🇮🇳', label: 'Built for India' },
            ].map((b, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  fontSize: 13,
                  fontFamily: 'var(--font-body)',
                  fontWeight: 600,
                  color: 'var(--charcoal-60)',
                }}
              >
                <span style={{ fontSize: 14 }}>{b.icon}</span>
                {b.label}
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── RIGHT COLUMN — Mascot + HUD ──────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {/* Roop mascot — transparent PNG */}
          <motion.div
            className="animate-float"
            style={{ position: 'relative', zIndex: 10 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/roop-full.png"
              alt="Roop — BYND ROOP AI Dermatologist"
              style={{
                width: '100%',
                maxWidth: 460,
                height: 'auto',
                objectFit: 'contain',
                display: 'block',
                filter: 'drop-shadow(12px 24px 32px rgba(30,30,30,0.20))',
              }}
            />
          </motion.div>

          {/* Fitzpatrick Type Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            style={{
              position: 'absolute',
              top: '6%',
              left: '2%',
              zIndex: 20,
              background: 'var(--charcoal)',
              border: '2px solid var(--charcoal)',
              borderLeft: '4px solid var(--saffron)',
              borderRadius: 6,
              padding: '10px 14px',
              boxShadow: '4px 4px 0 rgba(0,0,0,0.35)',
              color: '#fff',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                color: 'var(--saffron)',
                fontWeight: 700,
                letterSpacing: '0.08em',
                marginBottom: 3,
              }}
            >
              FITZPATRICK TYPE
            </div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 28,
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: '-0.02em',
              }}
            >
              IV
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 8,
                color: 'rgba(255,255,255,0.45)',
                marginTop: 3,
                letterSpacing: '0.06em',
                fontWeight: 700,
              }}
            >
              MELANIN-AWARE MODE
            </div>
          </motion.div>

          {/* HUD — Inflammation */}
          <HudAnnotation
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.0 }}
            crosshairColor="#FF4444"
            label="ACTIVE INFLAMMATION"
            coord="F4-COORD: 23.4, 67.1"
            value="6 LESIONS"
            style={{ top: '20%', right: '-4%' }}
          />

          {/* HUD — PIH */}
          <HudAnnotation
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2 }}
            crosshairColor="#CD853F"
            label="PIH ZONES"
            coord="F4-COORD: 41.2, 28.5"
            value="14.2%"
            style={{ top: '42%', left: '-4%' }}
          />

          {/* HUD — Healthy */}
          <HudAnnotation
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            crosshairColor="#A8FF78"
            label="HEALTHY ZONES"
            coord="F4-COORD: 58.7, 91.2"
            value="71.8%"
            style={{ bottom: '18%', right: '-4%' }}
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0 }}
        style={{
          position: 'absolute',
          bottom: 28,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          zIndex: 5,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            color: 'var(--charcoal-40)',
            letterSpacing: '0.1em',
            fontWeight: 700,
          }}
        >
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          style={{
            width: 24,
            height: 40,
            border: '2px solid var(--charcoal-40)',
            borderRadius: 12,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: 4,
          }}
        >
          <div
            style={{
              width: 4,
              height: 10,
              background: 'var(--saffron)',
              borderRadius: 2,
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}