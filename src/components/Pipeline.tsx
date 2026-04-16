'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

// ─── Lucide-style monoline SVG icons ─────
const ICONS = {
  phone: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2"/>
      <line x1="12" y1="18" x2="12.01" y2="18"/>
    </svg>
  ),
  brain: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.5 2C6.46 2 4 4.46 4 7.5c0 .96.26 1.86.71 2.63C3.65 10.98 3 12.17 3 13.5 3 16.54 5.46 19 8.5 19H9v3h6v-3h.5c3.04 0 5.5-2.46 5.5-5.5 0-1.33-.65-2.52-1.71-3.37.45-.77.71-1.67.71-2.63C20 4.46 17.54 2 14.5 2c-1.04 0-2.01.29-2.85.78A5.49 5.49 0 0 0 9.5 2Z"/>
    </svg>
  ),
  microscope: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 6 1-4h4l1 4"/>
      <path d="M5 10a7 7 0 0 1 14 0c0 2.76-1.59 5.16-4 6.32V20H9v-3.68C6.59 15.16 5 12.76 5 10Z"/>
      <line x1="8" y1="20" x2="16" y2="20"/>
      <line x1="12" y1="20" x2="12" y2="22"/>
    </svg>
  ),
  pill: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/>
      <line x1="8.5" y1="8.5" x2="15.5" y2="15.5"/>
    </svg>
  ),
};

const nodes = [
  {
    id: 1,
    icon: ICONS.phone,
    color: 'var(--saffron)',
    bgColor: 'rgba(232,86,10,0.08)',
    indexLabel: '01 — INTAKE',
    title: 'Smart Onboarding',
    body: '90 seconds. Zero friction. We infer what we can — your city via IP, AQI via API. We only ask what matters: pregnancy status, PCOS, current actives.',
    code: '[SYSTEM] Geo: Pune, India → AQI: 156 → UV Index: 8 → Profile: complete',
  },
  {
    id: 2,
    icon: ICONS.brain,
    color: 'var(--forest)',
    bgColor: 'rgba(26,107,69,0.08)',
    indexLabel: '02 — ANALYSIS',
    title: '478-Point Face Mesh',
    body: 'MediaPipe maps your facial topology in real-time. BiSeNetV2 isolates lesion regions. YOLO draws bounding boxes around every active zone.',
    code: '[MESH]   478 landmarks detected → Confidence: 98.4% → Fitzpatrick IV confirmed',
    hasMesh: true,
  },
  {
    id: 3,
    icon: ICONS.microscope,
    color: '#7C3AED',
    bgColor: 'rgba(124,58,237,0.08)',
    indexLabel: '03 — CLASSIFICATION',
    title: 'Melanin-Aware Detection',
    body: "We don't just detect \"dark spots.\" We classify: active inflammation (red/pink zones), PIH (brown post-acne marks), and texture abnormalities (indents, scars, keloids).",
    code: '[AI]     Melanin-optimized model active → PIH depth: moderate → 3-zone map output',
    hasDetection: true,
  },
  {
    id: 4,
    icon: ICONS.pill,
    color: 'var(--charcoal)',
    bgColor: 'rgba(30,30,30,0.05)',
    indexLabel: '04 — PROTOCOL',
    title: 'Clinderma Protocol',
    body: 'Safety-gated product recommendations. No retinol for pregnant users. No AHAs with strong actives. Just clean, science-backed, sequenced regimens.',
    code: '[READY]  Safety gate passed → 8-week protocol generated → 14 products ranked',
  },
];

function MeshVisual() {
  return (
    <div
      style={{
        marginTop: 20,
        background: '#0D0D0D',
        borderRadius: 6,
        padding: 24,
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 12,
        border: '1px solid #222',
        borderTop: '3px solid var(--forest)',
      }}
    >
      {[
        { label: 'ACTIVE LAYER', dot: '#FF6B6B', dashes: '#FF6B6B' },
        { label: 'PIH LAYER', dot: '#CD853F', dashes: '#CD853F' },
        { label: 'TEXTURE LAYER', dot: '#A8FF78', dashes: '#A8FF78' },
      ].map((layer, i) => (
        <div key={i} style={{ textAlign: 'center' }}>
          <div style={{ position: 'relative', width: 48, height: 48, margin: '0 auto 10px' }}>
            <svg viewBox="0 0 48 48" width="48" height="48">
              <ellipse cx="24" cy="24" rx="20" ry="22" stroke={layer.dashes} strokeWidth="1.5"
                strokeDasharray="4 3" fill="none" />
              <circle cx="24" cy="24" r="6" fill={layer.dot} opacity="0.8" />
            </svg>
          </div>
          <p className="font-mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.06em' }}>
            {layer.label}
          </p>
        </div>
      ))}
    </div>
  );
}

function DetectionGrid() {
  const categories = [
    { label: 'Active Inflammation', color: '#FF6B6B', pct: '12.0%', desc: 'Red / pink zones — live acne' },
    { label: 'PIH Marks', color: '#CD853F', pct: '14.2%', desc: 'Brown post-acne pigmentation' },
    { label: 'Healthy Zones', color: 'var(--forest)', pct: '73.8%', desc: 'Clear, balanced skin areas' },
  ];
  return (
    <div style={{ marginTop: 20, display: 'flex', gap: 12 }}>
      {categories.map((c, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          style={{
            flex: 1,
            background: 'var(--cream)',
            border: `2px solid ${c.color}`,
            borderRadius: 6,
            padding: '14px 16px',
            boxShadow: `4px 4px 0 ${c.color}40`,
          }}
        >
          <div className="font-mono" style={{ fontSize: 22, color: c.color, letterSpacing: '-0.02em', marginBottom: 6 }}>
            {c.pct}
          </div>
          <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 12, color: 'var(--charcoal)' }}>
            {c.label}
          </div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'var(--charcoal-60)', marginTop: 3 }}>
            {c.desc}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function PipelineNode({
  node,
  index,
  isLast,
}: {
  node: typeof nodes[0];
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <div ref={ref} style={{ position: 'relative', paddingLeft: 88 }}>
      {/* Vertical connector */}
      {!isLast && (
        <motion.div
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.7, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            left: 24,
            top: 56,
            width: 2,
            height: 'calc(100% - 8px)',
            background: `linear-gradient(to bottom, ${node.color}, rgba(30,30,30,0.08))`,
            transformOrigin: 'top',
          }}
        />
      )}

      {/* Node icon box */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : {}}
        transition={{ delay: index * 0.12, type: 'spring', stiffness: 220, damping: 18 }}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 52,
          height: 52,
          borderRadius: 8,
          background: node.bgColor,
          border: `2px solid ${node.color}`,
          boxShadow: `3px 3px 0 ${node.color}40`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: node.color,
          zIndex: 2,
          flexShrink: 0,
        }}
      >
        {node.icon}
      </motion.div>

      {/* Content card */}
      <motion.div
        initial={{ opacity: 0, x: 32 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: index * 0.12 + 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="card"
        style={{
          padding: '32px 36px',
          marginBottom: isLast ? 0 : 40,
          background: 'var(--white)',
        }}
      >
        {/* Index label */}
        <div
          className="font-mono"
          style={{
            fontSize: 11,
            color: node.color,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 12,
          }}
        >
          {node.indexLabel}
        </div>

        <h3
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            fontSize: 26,
            color: 'var(--charcoal)',
            letterSpacing: '-0.01em',
            marginBottom: 14,
          }}
        >
          {node.title}
        </h3>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 16,
            lineHeight: 1.75,
            color: 'var(--charcoal-80)',
            marginBottom: 18,
            maxWidth: '58ch',
          }}
        >
          {node.body}
        </p>

        <div className="terminal" style={{ fontSize: 11 }}>
          {node.code}
        </div>

        {node.hasMesh && <MeshVisual />}
        {node.hasDetection && <DetectionGrid />}
      </motion.div>
    </div>
  );
}

export default function Pipeline() {
  return (
    <div
      id="how-it-works"
      style={{
        background: 'var(--cream)',
        padding: '120px 0',
        borderTop: '2px solid var(--charcoal)',
      }}
    >
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 56px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 80 }}
        >
          <div className="font-mono tag tag-saffron" style={{ marginBottom: 20 }}>
            03 — THE ENGINE
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(40px, 5vw, 60px)',
              color: 'var(--charcoal)',
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              marginBottom: 20,
            }}
          >
            How BYND ROOP Works
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 18,
              color: 'var(--charcoal-60)',
              maxWidth: '50ch',
              lineHeight: 1.75,
            }}
          >
            From first selfie to full regimen in 90 seconds. Here's the science.
          </p>
        </motion.div>

        {/* Nodes */}
        <div style={{ position: 'relative' }}>
          {nodes.map((node, i) => (
            <PipelineNode key={node.id} node={node} index={i} isLast={i === nodes.length - 1} />
          ))}
        </div>
      </div>
    </div>
  );
}
