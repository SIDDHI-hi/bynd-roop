'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  {
    value: '94.2%',
    label: 'PIH detection accuracy',
    sub: 'vs. 61% industry average',
    color: 'var(--saffron)',
  },
  {
    value: '90s',
    label: 'Sign-up to personalized protocol',
    sub: 'vs. 7-day wait for dermatologists',
    color: 'var(--forest)',
  },
  {
    value: '0',
    label: 'Photos stored on our servers',
    sub: 'Volatile memory — on-device processing',
    color: 'var(--charcoal)',
  },
];

const tableRows = [
  { feature: 'Training Data', generic: 'Fitzpatrick I–III biased', bynd: 'FST IV–VI optimized' },
  { feature: 'PIH Detection', generic: 'Generic "dark spots"', bynd: 'Depth + tone classification' },
  { feature: 'Safety Screening', generic: 'Post-recommendation warnings', bynd: 'Pre-scan safety gate' },
  { feature: 'Environmental Context', generic: 'Static, generic advice', bynd: 'Live AQI + UV integration' },
  { feature: 'Skin Tone Calibration', generic: 'None', bynd: 'Fitzpatrick auto-detection' },
  { feature: 'Photo Privacy', generic: 'Cloud storage', bynd: '100% on-device processing' },
];

function AnimatedStat({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="bento-cell"
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{ background: index === 1 ? 'var(--off-white)' : 'var(--cream)' }}
    >
      <motion.div
        className="stat-number"
        style={{ color: stat.color }}
        initial={{ scale: 0.6, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : {}}
        transition={{ delay: index * 0.1 + 0.15, type: 'spring', stiffness: 200, damping: 16 }}
      >
        {stat.value}
      </motion.div>

      <hr style={{ width: 32, height: 2, background: stat.color, border: 'none', margin: '20px 0 14px' }} />

      <div
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 17,
          fontWeight: 600,
          color: 'var(--charcoal)',
          marginBottom: 6,
          lineHeight: 1.4,
        }}
      >
        {stat.label}
      </div>
      <div
        className="font-mono"
        style={{ fontSize: 11, color: 'var(--charcoal-40)', letterSpacing: '0.04em' }}
      >
        {stat.sub}
      </div>
    </motion.div>
  );
}

export default function ProofSection() {
  const tableRef = useRef<HTMLDivElement>(null);
  const tableInView = useInView(tableRef, { once: true });

  return (
    <div
      id="proof"
      style={{
        background: 'var(--white)',
        padding: '120px 0',
        borderTop: '2px solid var(--charcoal)',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 56px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: 72 }}
        >
          <div className="font-mono tag tag-saffron" style={{ marginBottom: 20 }}>
            05 — THE PROOF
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
            Why We're Different
          </h2>
        </motion.div>

        {/* Stat bento */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 20,
            marginBottom: 20,
          }}
        >
          {stats.map((stat, i) => (
            <AnimatedStat key={i} stat={stat} index={i} />
          ))}
        </div>

        {/* Comparison table */}
        <motion.div
          ref={tableRef}
          initial={{ opacity: 0, y: 32 }}
          animate={tableInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.25, duration: 0.55 }}
          style={{
            border: '2px solid var(--charcoal)',
            borderRadius: 8,
            overflow: 'hidden',
            boxShadow: 'var(--shadow-hard)',
          }}
        >
          {/* Table head */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              background: '#0D0D0D',
              padding: '20px 32px',
              gap: 24,
              borderBottom: '1px solid #222',
            }}
          >
            {['Feature', 'Generic Apps', 'BYND ROOP'].map((label, i) => (
              <div
                key={i}
                className="font-mono"
                style={{
                  fontSize: 11,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: i === 2 ? 'var(--saffron)' : i === 1 ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.9)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                {i === 2 && (
                  <span
                    style={{
                      background: 'var(--saffron)',
                      color: '#fff',
                      borderRadius: 3,
                      padding: '2px 6px',
                      fontSize: 9,
                    }}
                  >
                    OUR SYSTEM
                  </span>
                )}
                {label}
              </div>
            ))}
          </div>

          {/* Rows */}
          {tableRows.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -16 }}
              animate={tableInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.32 + i * 0.05 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: 24,
                padding: '16px 32px',
                background: i % 2 === 0 ? 'var(--white)' : 'var(--cream)',
                borderTop: '1px solid rgba(30,30,30,0.06)',
              }}
            >
              <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14, color: 'var(--charcoal)' }}>
                {row.feature}
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--charcoal-40)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FF6B6B" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
                {row.generic}
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 600, color: 'var(--forest)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                {row.bynd}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
