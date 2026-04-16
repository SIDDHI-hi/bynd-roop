'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import HorizontalScroll from '@/components/HorizontalScroll';
import Pipeline from '@/components/Pipeline';
import RoopShowcase from '@/components/RoopShowcase';
import ProofSection from '@/components/ProofSection';
import Footer from '@/components/Footer';
import AppLayer from '@/components/AppLayer';
import FloatingRoop from '@/components/FloatingRoop';

export default function Home() {
  const [appOpen, setAppOpen] = useState(false);

  const openApp = () => setAppOpen(true);
  const closeApp = () => setAppOpen(false);

  // ─── CRITICAL: BODY SCROLL LOCK ─────────────────
  // Prevents the background website from scrolling when 
  // the clinical app layer is active.
  useEffect(() => {
    if (appOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup function to ensure scroll is restored if the component unmounts
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [appOpen]);

  return (
    <>
      {/* Main scrollable site */}
      <div style={{ position: 'relative' }}>
        <Nav onScanClick={openApp} />
        <main>
          <Hero onScanClick={openApp} />
          <HorizontalScroll />
          <Pipeline />
          <RoopShowcase />
          <ProofSection />
        </main>
        <Footer onScanClick={openApp} />
      </div>

      {/* Floating Roop helper */}
      <FloatingRoop onChatOpen={openApp} />

      {/* App Layer overlay */}
      <AnimatePresence>
        {appOpen && <AppLayer onClose={closeApp} />}
      </AnimatePresence>
    </>
  );
}