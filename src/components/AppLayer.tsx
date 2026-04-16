'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Types ─────────────────────────────────
type Step =
  | 'age'
  | 'concerns'
  | 'conditions'
  | 'safety'
  | 'scan'
  | 'processing'
  | 'results';

interface UserData {
  age?: string;
  concerns: string[];
  conditions: string[];
  safety: string[];
}

// ─── Constants ─────────────────────────────
const CONCERNS = [
  { id: 'pih', label: 'PIH / Dark Marks', emoji: '🟤' },
  { id: 'acne', label: 'Active Acne', emoji: '🔴' },
  { id: 'texture', label: 'Texture & Pores', emoji: '🧱' },
  { id: 'dullness', label: 'Dullness', emoji: '🌑' },
  { id: 'oiliness', label: 'Oiliness', emoji: '💧' },
  { id: 'sensitivity', label: 'Sensitivity', emoji: '🌡️' },
];

const CONDITIONS = [
  { id: 'pcos', label: 'PCOS', emoji: '🔬' },
  { id: 'thyroid', label: 'Thyroid Issues', emoji: '🧬' },
  { id: 'diabetes', label: 'Diabetes', emoji: '💉' },
  { id: 'none', label: 'None of these', emoji: '✅' },
];

const SAFETY = [
  { id: 'pregnant', label: 'Pregnant', emoji: '🤱' },
  { id: 'nursing', label: 'Nursing / Breastfeeding', emoji: '🍼' },
  { id: 'retinol', label: 'Currently using Retinol', emoji: '⚗️' },
  { id: 'none', label: 'None of the above', emoji: '✅' },
];

const AGE_RANGES = ['Under 18', '18–24', '25–34', '35–44', '45+'];

const STEPS: Step[] = ['age', 'concerns', 'conditions', 'safety', 'scan', 'processing', 'results'];

const STEP_LABELS: Record<Step, string> = {
  age: 'Your Age',
  concerns: 'Skin Concerns',
  conditions: 'Health Conditions',
  safety: 'Safety Check',
  scan: 'Face Scan',
  processing: 'Analyzing...',
  results: 'Your Results',
};

// ─── Roop tip bubbles ───────────────────────
const ROOP_TIPS: Record<Step, string> = {
  age: 'Arre yaar, let\'s start simple. Age helps me calibrate your hormonal skin patterns.',
  concerns: 'Pick all that apply! PIH + acne is super common for Fitzpatrick IV–VI skin.',
  conditions: 'This affects which actives I can recommend. No judgment, promise!',
  safety: 'Quick safety check! Some ingredients like retinol need to be avoided in certain situations.',
  scan: 'I\'ll analyze your skin using 478 facial landmarks. Zero photos stored — ever.',
  processing: 'Crunching your data with my melanin-optimized model. Almost there...',
  results: 'Okay, I\'ve decoded your skin! Here\'s your personalized protocol, yaar.',
};

// ─── Components ────────────────────────────

function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = ((current + 1) / total) * 100;
  return (
    <div style={{ padding: '0 0 28px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
        <span className="font-mono" style={{ fontSize: 13, color: 'var(--charcoal-60)' }}>
          Step {current + 1} of {total}
        </span>
        <span className="font-mono" style={{ fontSize: 13, color: 'var(--saffron)' }}>
          {Math.round(pct)}% complete
        </span>
      </div>
      <div className="progress-bar">
        <motion.div
          className="progress-fill"
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

function RoopTip({ tip }: { tip: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ display: 'flex', gap: 12, marginBottom: 32 }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          flexShrink: 0,
          background: 'var(--cream)', 
          borderRadius: '50%',
          border: '2px solid var(--charcoal)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          boxShadow: '0 3px 0 var(--charcoal)', 
        }}
      >
        {/* UPDATED: Pointing to the full image and framing the face */}
        <img 
          src="/images/roop-full.jpg" 
          alt="Roop" 
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover',
            objectPosition: 'center 15%', /* <--- THIS IS THE MAGIC FIX. It shifts the focus up to her head */
            transform: 'scale(1.2)' /* Zooms in slightly so her head fills the bubble */
          }}
          onError={(e) => {
             e.currentTarget.style.display = 'none';
             e.currentTarget.parentElement!.innerHTML = '👩🏾‍🔬';
          }}
        />
      </div>
      <div
        style={{
          background: 'var(--charcoal)',
          color: '#fff',
          borderRadius: '16px 16px 16px 4px',
          padding: '14px 20px',
          fontFamily: 'var(--font-body)',
          fontSize: 15,
          lineHeight: 1.6,
          boxShadow: '0 4px 0 rgba(30,30,30,0.15)',
          maxWidth: 480,
        }}
      >
        <strong style={{ color: 'var(--saffron)' }}>Roop:</strong> {tip}
      </div>
    </motion.div>
  );
}

// ─── Step views ────────────────────────────

function AgeStep({ onSelect }: { onSelect: (age: string) => void }) {
  return (
    <div>
      <h2
        className="font-display"
        style={{ fontSize: 40, marginBottom: 32, color: 'var(--charcoal)' }}
      >
        How old are you?
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {AGE_RANGES.map((age) => (
          <button
            key={age}
            className="option-card"
            onClick={() => onSelect(age)}
            id={`age-${age.replace(/\s/g, '-')}`}
          >
            <span>{age}</span>
            <span style={{ marginLeft: 'auto', color: 'var(--charcoal-60)' }}>→</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function MultiSelectStep({
  options,
  selected,
  onToggle,
  title,
}: {
  options: { id: string; label: string; emoji: string }[];
  selected: string[];
  onToggle: (id: string) => void;
  title: string;
}) {
  return (
    <div>
      <h2 className="font-display" style={{ fontSize: 40, marginBottom: 8, color: 'var(--charcoal)' }}>
        {title}
      </h2>
      <p style={{ fontFamily: 'var(--font-body)', color: 'var(--charcoal-60)', marginBottom: 28, fontSize: 16 }}>
        Select all that apply
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {options.map((opt) => (
          <button
            key={opt.id}
            className={`option-card ${selected.includes(opt.id) ? 'selected' : ''}`}
            onClick={() => onToggle(opt.id)}
            id={`option-${opt.id}`}
          >
            <span style={{ fontSize: 22 }}>{opt.emoji}</span>
            <span>{opt.label}</span>
            {selected.includes(opt.id) && (
              <span style={{ marginLeft: 'auto', color: 'var(--saffron)' }}>✓</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function ScanStep() {
  const [scanning, setScanning] = useState(false);
  const [done, setDone] = useState(false);

  const startScan = () => {
    setScanning(true);
    setTimeout(() => { setDone(true); }, 2500);
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h2 className="font-display" style={{ fontSize: 40, marginBottom: 12 }}>
        Face Scan
      </h2>
      <p style={{ fontFamily: 'var(--font-body)', color: 'var(--charcoal-60)', marginBottom: 40, fontSize: 16 }}>
        Position your face in the frame. We'll take it from here.
      </p>

      {/* Camera frame */}
      <div
        style={{
          width: 280,
          height: 320,
          margin: '0 auto 32px',
          border: '4px solid var(--charcoal)', // Thickened to 4px
          borderRadius: 24,
          background: scanning ? 'rgba(26,107,69,0.06)' : 'rgba(30,30,30,0.04)',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: scanning ? '0 0 0 6px rgba(26,107,69,0.2)' : '0 6px 0 rgba(30,30,30,0.12)', // Harder shadow
          transition: 'all 0.3s ease',
        }}
      >
        {/* Corner indicators */}
        {['tl', 'tr', 'bl', 'br'].map((corner) => (
          <div
            key={corner}
            style={{
              position: 'absolute',
              width: 24,
              height: 24,
              borderTop: corner.startsWith('t') ? `4px solid var(--saffron)` : 'none',
              borderBottom: corner.startsWith('b') ? `4px solid var(--saffron)` : 'none',
              borderLeft: corner.endsWith('l') ? `4px solid var(--saffron)` : 'none',
              borderRight: corner.endsWith('r') ? `4px solid var(--saffron)` : 'none',
              top: corner.startsWith('t') ? 16 : 'auto',
              bottom: corner.startsWith('b') ? 16 : 'auto',
              left: corner.endsWith('l') ? 16 : 'auto',
              right: corner.endsWith('r') ? 16 : 'auto',
            }}
          />
        ))}

        {/* Face outline guide */}
        <svg
          viewBox="0 0 280 320"
          style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
        >
          <ellipse
            cx="140"
            cy="160"
            rx="90"
            ry="110"
            stroke={done ? '#1A6B45' : scanning ? '#E8560A' : 'rgba(30,30,30,0.2)'}
            strokeWidth="3" // Thicker stroke
            strokeDasharray={scanning && !done ? '8 6' : 'none'}
            fill="none"
          />
        </svg>

        {/* Icon */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: 64,
            opacity: scanning ? 0.3 : 0.8,
          }}
        >
          {done ? '✅' : '🙂'}
        </div>

        {/* Scan line animation */}
        {scanning && !done && (
          <motion.div
            initial={{ top: 0 }}
            animate={{ top: '100%' }}
            transition={{ duration: 2.5, ease: 'linear', repeat: 0 }}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              height: 4,
              background: 'var(--saffron)',
              boxShadow: '0 0 16px var(--saffron)',
            }}
          />
        )}

        {/* Privacy badge */}
        <div
          style={{
            position: 'absolute',
            bottom: 12,
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(30,30,30,0.9)',
            color: '#fff',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            fontWeight: 700, // Bolder
            padding: '6px 12px',
            borderRadius: 6,
            whiteSpace: 'nowrap',
          }}
        >
          🔒 Zero photos stored
        </div>
      </div>

      <button
        className="btn-primary"
        onClick={startScan}
        disabled={scanning}
        style={{ fontSize: 18, padding: '16px 40px', opacity: scanning ? 0.6 : 1 }}
      >
        {done ? '✓ Scan Complete' : scanning ? '⚡ Scanning...' : '📸 Start Scan'}
      </button>
    </div>
  );
}

function ProcessingStep({ onDone }: { onDone: () => void }) {
  const steps2 = [
    { text: 'Initializing Fitzpatrick Sync...', done: false },
    { text: '478 landmarks detected ✓', done: false },
    { text: 'Isolating PIH zones...', done: false },
    { text: 'BiSeNetV2 lesion segmentation...', done: false },
    { text: 'Melanin-aware model running...', done: false },
    { text: 'Generating Clinderma Protocol ✓', done: false },
  ];

  const [current, setCurrent] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((c) => {
        const next = c + 1;
        setCompleted((prev) => [...prev, c]);
        if (next >= steps2.length) {
          clearInterval(interval);
          setTimeout(onDone, 800);
        }
        return Math.min(next, steps2.length - 1);
      });
    }, 600);
    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <div style={{ textAlign: 'center' }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
        style={{
          width: 80,
          height: 80,
          border: '6px solid var(--cream)', // Chunky borders
          borderTop: '6px solid var(--saffron)',
          borderRadius: '50%',
          margin: '0 auto 40px',
        }}
      />

      <h2 className="font-display" style={{ fontSize: 36, marginBottom: 32 }}>
        Analyzing Your Skin...
      </h2>

      <div className="terminal" style={{ textAlign: 'left', maxWidth: 480, margin: '0 auto' }}>
        {steps2.map((step, i) => (
          <div
            key={i}
            style={{
              padding: '4px 0',
              color: completed.includes(i) ? '#A8FF78' : i === current ? 'var(--saffron)' : 'rgba(168,255,120,0.3)',
              fontFamily: 'var(--font-mono)',
              fontSize: 13,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span>{completed.includes(i) ? '✓' : i === current ? '▶' : '○'}</span>
            <span>{step.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResultsStep({ userData }: { userData: UserData }) {
  const protocol = [
    { step: 'AM', items: ['Gentle cleanser (pH 5.5)', 'Niacinamide 5%', 'Vitamin C 15% (L-AA)', 'SPF 50+ PA++++'] },
    { step: 'PM', items: ['Oil cleanser → Gentle cleanser', 'Tranexamic Acid 5%', 'Azelaic Acid 10%', 'Barrier cream (ceramides)'] },
    { step: 'Weekly', items: ['Chemical exfoliant (AHA 10%)', 'Sheet mask (hyaluronic acid)', 'Derma-roller 0.25mm (optional)'] },
  ];

  return (
    <div>
      <div
        style={{
          background: 'var(--charcoal)',
          borderRadius: 16,
          padding: '24px',
          marginBottom: 28,
          border: '3px solid var(--saffron)', // Chunky border
          boxShadow: '0 6px 0 var(--saffron-dark)' // Added hard shadow here too
        }}
      >
        <div
          className="font-mono"
          style={{ color: '#A8FF78', fontSize: 13, marginBottom: 16, fontWeight: 700 }}
        >
          [SCAN RESULTS] — Fitzpatrick IV Detected
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
          {[
            { label: 'Active Lesions', value: '6', color: '#FF4444' },
            { label: 'PIH Coverage', value: '14.2%', color: '#8B4513' }, // Brown for PIH
            { label: 'Healthy Zones', value: '71.8%', color: '#A8FF78' }, // Neon green
          ].map((r) => (
            <div key={r.label} style={{ textAlign: 'center' }}>
              <div className="font-mono" style={{ fontSize: 32, fontWeight: 700, color: r.color }}>{r.value}</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 6 }}>{r.label}</div>
            </div>
          ))}
        </div>
      </div>

      <h2 className="font-display" style={{ fontSize: 32, marginBottom: 8 }}>
        Your Clinderma Protocol
      </h2>
      <p style={{ fontFamily: 'var(--font-body)', color: 'var(--charcoal-60)', marginBottom: 24, fontSize: 15 }}>
        8-week targeted regimen for Fitzpatrick IV skin
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {protocol.map((p) => (
          <div key={p.step} className="card" style={{ padding: 24 }}>
            <div
              style={{
                background: 'var(--saffron)',
                color: '#fff',
                borderRadius: 8,
                padding: '4px 12px',
                fontSize: 13,
                fontWeight: 700,
                fontFamily: 'var(--font-mono)',
                display: 'inline-block',
                marginBottom: 16,
                boxShadow: '0 3px 0 var(--saffron-dark)', // Button-like tags
              }}
            >
              {p.step}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {p.items.map((item) => (
                <div key={item} style={{ display: 'flex', gap: 12, fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 500, color: 'var(--charcoal)' }}>
                  <span style={{ color: 'var(--forest)', fontWeight: 800 }}>→</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main App Layer ─────────────────────────

interface AppLayerProps {
  onClose: () => void;
}

export default function AppLayer({ onClose }: AppLayerProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [userData, setUserData] = useState<UserData>({
    concerns: [],
    conditions: [],
    safety: [],
  });

  const step = STEPS[stepIndex];
  
  // Cleaned up the unused isNonLinear variable
  const showNext = step === 'concerns' || step === 'conditions' || step === 'safety' || step === 'scan';

  const next = () => setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
  const prev = () => setStepIndex((i) => Math.max(i - 1, 0));

  const toggleItem = (field: 'concerns' | 'conditions' | 'safety', id: string) => {
    setUserData((d) => ({
      ...d,
      [field]: d[field].includes(id) ? d[field].filter((x) => x !== id) : [...d[field], id],
    }));
  };

  return (
    <motion.div
      className="app-overlay"
      initial={{ y: '100vh' }}
      animate={{ y: 0 }}
      exit={{ y: '100vh' }}
      transition={{ type: 'spring', damping: 28, stiffness: 220 }}
    >
      {/* Top bar */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          background: 'var(--cream)',
          borderBottom: '2px solid var(--charcoal)',
          padding: '16px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 36, // Slightly larger
              height: 36,
              background: 'var(--saffron)',
              borderRadius: 10, // Rounder
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 3px 0 var(--saffron-dark)',
            }}
          >
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: '#fff', fontSize: 18 }}>R</span>
          </div>
          <span className="font-mono" style={{ fontSize: 14, fontWeight: 700, color: 'var(--charcoal)' }}>
            {STEP_LABELS[step]}
          </span>
        </div>

        <button
          onClick={onClose}
          className="btn-secondary"
          style={{
            padding: '8px 16px',
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            boxShadow: '0 3px 0 var(--charcoal)', // Hard tactile edge
          }}
        >
          ✕ Close
        </button>
      </div>

      {/* Content */}
      <div
        style={{
          maxWidth: 620,
          margin: '0 auto',
          padding: '40px 32px 80px', // Extra padding at bottom for scroll clearance
          minHeight: 'calc(100vh - 72px)',
        }}
      >
        {/* Progress */}
        <ProgressBar current={stepIndex} total={STEPS.length} />

        {/* Roop tip */}
        <RoopTip tip={ROOP_TIPS[step]} />

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
          >
            {step === 'age' && (
              <AgeStep
                onSelect={(age) => {
                  setUserData((d) => ({ ...d, age }));
                  next();
                }}
              />
            )}
            {step === 'concerns' && (
              <MultiSelectStep
                options={CONCERNS}
                selected={userData.concerns}
                onToggle={(id) => toggleItem('concerns', id)}
                title="What are your main skin concerns?"
              />
            )}
            {step === 'conditions' && (
              <MultiSelectStep
                options={CONDITIONS}
                selected={userData.conditions}
                onToggle={(id) => toggleItem('conditions', id)}
                title="Any health conditions?"
              />
            )}
            {step === 'safety' && (
              <MultiSelectStep
                options={SAFETY}
                selected={userData.safety}
                onToggle={(id) => toggleItem('safety', id)}
                title="Quick safety check"
              />
            )}
            {step === 'scan' && <ScanStep />}
            {step === 'processing' && <ProcessingStep onDone={next} />}
            {step === 'results' && <ResultsStep userData={userData} />}
          </motion.div>
        </AnimatePresence>

        {/* Nav buttons */}
        {showNext && (
          <div style={{ display: 'flex', gap: 12, marginTop: 40 }}>
            {stepIndex > 0 && (
              <button
                className="btn-secondary"
                onClick={prev}
                style={{ padding: '16px 28px', fontSize: 16 }}
              >
                ← Back
              </button>
            )}
            <button
              className="btn-primary"
              onClick={next}
              style={{ flex: 1, padding: '16px 24px', fontSize: 16, justifyContent: 'center' }}
            >
              Continue →
            </button>
          </div>
        )}

        {step === 'results' && (
          <div style={{ marginTop: 40, display: 'flex', gap: 12 }}>
            <button
              className="btn-primary"
              style={{ flex: 1, padding: '18px 24px', fontSize: 16, justifyContent: 'center' }}
              id="results-cta"
            >
              📲 Save My Protocol
            </button>
            <button
              className="btn-secondary"
              onClick={onClose}
              style={{ padding: '18px 28px', fontSize: 16 }}
            >
              ← Back to Site
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}