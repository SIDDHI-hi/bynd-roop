'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const cards = [
  {
    index: '01',
    indexLabel: 'THE BIAS PROBLEM',
    stat: '85%',
    statColor: 'var(--saffron)',
    statFont: 'mono',
    headline: 'of AI skincare models are trained on Fitzpatrick I–III (light skin).',
    sub: "That's 3.2 billion people invisible to the algorithm.",
  },
  {
    index: '02',
    indexLabel: 'MISDIAGNOSIS',
    stat: 'Rosacea ≠ Acne',
    statColor: 'var(--charcoal)',
    statFont: 'display',
    headline: "But most apps don't know the difference when melanin is in the equation.",
    sub: 'Misdiagnosis leads to wrong actives — and skin that gets worse.',
  },
  {
    index: '03',
    indexLabel: 'THE PIH BLINDSPOT',
    stat: 'PIH',
    statColor: 'var(--forest)',
    statFont: 'display',
    headline: 'Is our #1 enemy. Post-inflammatory hyperpigmentation outlasts acne by months.',
    sub: '65% of Fitzpatrick IV–VI users develop PIH. Zero mainstream apps detect it properly.',
  },
];

// Dot progress indicator
function DotProgress({ current }: { current: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
      {cards.map((card, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
          <motion.div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: i < current + 1 ? 'var(--saffron)' : 'var(--charcoal-20)',
              border: `1.5px solid ${i < current + 1 ? 'var(--saffron)' : 'var(--charcoal-40)'}`,
              transition: 'all 0.3s ease',
            }}
          />
          {i < cards.length - 1 && (
            <div
              style={{
                height: 1,
                width: 28,
                background: i < current ? 'var(--saffron)' : 'var(--charcoal-20)',
                transition: 'background 0.3s ease',
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default function HorizontalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', `-${(cards.length - 1) * 85}vw`]);
  const activeCard = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 2]);

  return (
    <div
      ref={containerRef}
      id="problem"
      style={{
        height: `${cards.length * 100}vh`,
        position: 'relative',
        background: 'var(--cream)',
        borderTop: '2px solid var(--charcoal)',
      }}
    >
      {/* Sticky container */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Section header */}
        <div
          style={{
            padding: '28px 56px 20px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexShrink: 0,
            borderBottom: '1px solid var(--charcoal-20)',
          }}
        >
          <div>
            <div className="font-mono tag tag-saffron" style={{ marginBottom: 10 }}>
              02 — THE PROBLEM
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: 30,
                color: 'var(--charcoal)',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
              }}
            >
              Why Your Current App Fails You
            </h2>
          </div>
          <span className="font-mono" style={{ fontSize: 11, color: 'var(--charcoal-40)', letterSpacing: '0.08em' }}>
            SCROLL →
          </span>
        </div>

        {/* Horizontal track */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            overflow: 'hidden',
            padding: '24px 56px',
            minHeight: 0,
          }}
        >
          <motion.div
            ref={trackRef}
            style={{
              display: 'flex',
              gap: 24,
              x,
              willChange: 'transform',
              alignItems: 'center',
            }}
          >
            {cards.map((card, i) => (
              <div
                key={i}
                className="manifesto-card"
              >
                {/* Clinical index label */}
                <div
                  className="font-mono"
                  style={{
                    fontSize: 11,
                    color: 'var(--charcoal-40)',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    marginBottom: 48,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <span>{card.index}</span>
                  <span style={{ width: 24, height: 1, background: 'var(--charcoal-20)', display: 'inline-block' }} />
                  <span>{card.indexLabel}</span>
                </div>

                {/* Stat */}
                {card.statFont === 'mono' ? (
                  <div
                    className="stat-number"
                    style={{ color: card.statColor, lineHeight: 1 }}
                  >
                    {card.stat}
                  </div>
                ) : (
                  <div
                    className="font-display"
                    style={{
                      fontSize: 'clamp(42px, 4.5vw, 64px)',
                      color: card.statColor,
                      lineHeight: 1.05,
                      letterSpacing: '-0.02em',
                      fontWeight: 900,
                    }}
                  >
                    {card.stat}
                  </div>
                )}

                {/* Saffron rule */}
                <hr className="stat-divider" />

                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 22,
                    lineHeight: 1.65,
                    color: 'var(--charcoal)',
                    marginBottom: 20,
                    fontWeight: 400,
                    maxWidth: '44ch',
                  }}
                >
                  {card.headline}
                </p>

                <p
                  className="font-mono"
                  style={{
                    fontSize: 14,
                    color: card.statColor,
                    lineHeight: 1.65,
                    letterSpacing: '0.01em',
                  }}
                >
                  {card.sub}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Dot progress bar */}
        <div
          style={{
            padding: '12px 56px 24px',
            flexShrink: 0,
            borderTop: '1px solid var(--charcoal-20)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <DotProgress current={1} />
          <div
            className="font-mono"
            style={{ fontSize: 11, color: 'var(--charcoal-40)', letterSpacing: '0.08em' }}
          >
            {cards.map((c, i) => (
              <span key={i} style={{ marginLeft: i > 0 ? 24 : 0 }}>{c.index} {c.indexLabel}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
