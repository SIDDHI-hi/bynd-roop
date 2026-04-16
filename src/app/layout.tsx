import type { Metadata, Viewport } from 'next';
import { Poppins, JetBrains_Mono } from 'next/font/google';
import './globals.css';

// ─── 1. OPTIMIZED FONT LOADING ─────────────────
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

// ─── 2. METADATA ───────────────────────────────
export const metadata: Metadata = {
  title: 'BYND ROOP — AI Skincare for Melanin-Rich Skin',
  description:
    'The only AI skincare engine built for Fitzpatrick IV–VI skin tones. 94.2% PIH detection accuracy. Privacy-first. Meet Roop, your melanin-aware AI confidante.',
  keywords: [
    'AI skincare',
    'melanin',
    'Fitzpatrick',
    'PIH',
    'post-inflammatory hyperpigmentation',
    'skin analysis',
    'India skincare',
    'dark skin',
    'acne',
  ],
  authors: [{ name: 'BYND ROOP' }],
  openGraph: {
    title: 'BYND ROOP — AI Skincare for Melanin-Rich Skin',
    description: '85% of AI skincare ignores your skin. We built the engine that sees you.',
    type: 'website',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BYND ROOP',
    description: 'AI skincare built for melanin-rich skin tones.',
  },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#E8560A',
};

// ─── 3. ROOT LAYOUT ────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Inject the Next.js font variables into the HTML root
    <html lang="en" className={`${poppins.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}