'use client';

import { motion } from 'framer-motion';

interface FooterProps {
  onScanClick: () => void;
}

export default function Footer({ onScanClick }: FooterProps) {
  return (
    <footer
      style={{
        background: '#0D0D0D',
        color: '#fff',
        borderTop: '3px solid var(--saffron)',
        padding: '100px 0 48px',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 56px' }}>
        {/* CTA Block */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            textAlign: 'center',
            padding: '72px 60px',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderLeft: '3px solid var(--saffron)',
            borderRadius: 8,
            marginBottom: 80,
          }}
        >
          <div className="font-mono tag" style={{ color: 'var(--saffron)', borderColor: 'var(--saffron)', marginBottom: 28, display: 'inline-block' }}>
            06 — INITIALIZE
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(36px, 5vw, 64px)',
              marginBottom: 20,
              lineHeight: 1.0,
              letterSpacing: '-0.025em',
            }}
          >
            Your skin finally gets<br />
            <span style={{ color: 'var(--saffron)' }}>the science it deserves.</span>
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 18,
              color: 'rgba(255,255,255,0.55)',
              marginBottom: 40,
              lineHeight: 1.75,
            }}
          >
            Join 47,000+ users who've decoded their melanin-rich skin in 90 seconds.
          </p>
          <button
            className="btn-primary"
            onClick={onScanClick}
            id="footer-cta"
            style={{ fontSize: 18, padding: '18px 48px' }}
          >
            Initialize Free Scan
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
          <p className="font-mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 18, letterSpacing: '0.06em' }}>
            NO ACCOUNT REQUIRED · ZERO PHOTO STORAGE · 90 SECONDS
          </p>
        </motion.div>

        {/* Footer grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr',
            gap: 48,
            paddingBottom: 48,
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div
                style={{
                  width: 28,
                  height: 28,
                  background: 'var(--saffron)',
                  borderRadius: 6,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 3px 0 var(--saffron-dark)',
                }}
              >
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: '#fff', fontSize: 15 }}>R</span>
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 17 }}>BYND ROOP</span>
            </div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'rgba(255,255,255,0.4)', lineHeight: 1.7, maxWidth: 260 }}>
              The first AI skincare engine built for Fitzpatrick IV–VI skin. Melanin, finally seen.
            </p>
          </div>

          {[
            { title: 'Product', links: ['How It Works', 'The Science', 'Meet Roop', 'Clinderma'] },
            { title: 'Company', links: ['About', 'Research', 'Blog', 'Careers'] },
            { title: 'Legal', links: ['Privacy Policy', 'Terms of Use', 'HIPAA Notice', 'Cookie Policy'] },
          ].map((col) => (
            <div key={col.title}>
              <div className="font-mono" style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 18 }}>
                {col.title}
              </div>
              {col.links.map((link) => (
                <div key={link} style={{ marginBottom: 10 }}>
                  <a href="#" style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'rgba(255,255,255,0.4)', textDecoration: 'none', transition: 'color 0.15s' }}>
                    {link}
                  </a>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 28,
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <p className="font-mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.04em' }}>
            © 2025 BYND ROOP · BUILT FOR MELANIN-RICH SKIN · INDIA
          </p>
          <div style={{ display: 'flex', gap: 24 }}>
            {[
              { label: 'ZERO PHOTO STORAGE', color: 'var(--forest)' },
              { label: 'CLINICALLY VALIDATED', color: 'var(--saffron)' },
              { label: 'WCAG 2.1 AA', color: 'rgba(255,255,255,0.3)' },
            ].map((b) => (
              <span key={b.label} className="font-mono" style={{ fontSize: 10, color: b.color, letterSpacing: '0.08em' }}>
                {b.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
