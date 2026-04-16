'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface NavProps {
  onScanClick: () => void;
}

export default function Nav({ onScanClick }: NavProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 90,
        padding: '0 56px',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(253,246,236,0.96)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--charcoal-20)' : 'none',
        backdropFilter: 'none',
        transition: 'background 0.3s ease, border-color 0.3s ease',
      }}
    >
      {/* Wordmark */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div
          style={{
            width: 30,
            height: 30,
            background: 'var(--saffron)',
            borderRadius: 6,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 3px 0 var(--saffron-dark)',
          }}
        >
          <span
            style={{
              color: '#fff',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 16,
              lineHeight: 1,
            }}
          >
            R
          </span>
        </div>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 17,
            color: 'var(--charcoal)',
            letterSpacing: '-0.01em',
          }}
        >
          BYND ROOP
        </span>
      </div>

      {/* Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
        {['How It Works', 'Meet Roop', 'The Science'].map((link) => (
          <a key={link} href="#" className="nav-link">
            {link}
          </a>
        ))}
      </div>

      {/* CTA */}
      <button
        className="btn-primary"
        onClick={onScanClick}
        style={{ padding: '10px 22px', fontSize: 14 }}
        id="nav-cta"
      >
        Initialize Scan
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </button>
    </motion.nav>
  );
}
