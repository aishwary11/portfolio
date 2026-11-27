import type { Metadata, Viewport } from 'next';
import { Archivo, Geist_Mono, Instrument_Serif, Inter } from 'next/font/google';
import type { ReactNode } from 'react';

import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { SkipLink } from '@/components/layout/SkipLink';
import { PROFILE, SITE_URL } from '@/data/profile';
import { buildPersonSchema, buildWebSiteSchema } from '@/lib/structured-data';
import { THEME_INIT_SCRIPT } from '@/lib/theme';

import './globals.css';

/**
 * The display face carries the headlines at 800 with tight tracking; body copy
 * is Inter and every label, date and count is mono. `optional` gives each
 * webfont only the short block window, so above-fold text paints once.
 */
const archivo = Archivo({
  variable: '--font-archivo',
  subsets: ['latin'],
  display: 'optional',
});

const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'optional',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'optional',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'optional',
});

const SOCIAL_DESCRIPTION = `${PROFILE.title} with 8+ years building distributed, event-driven FinTech, BFSI and HealthTech platforms on Node.js, Go, Python/FastAPI, Kafka, PostgreSQL and Kubernetes.`;

export const metadata: Metadata = {
  /** Makes every relative URL below resolve absolutely, as crawlers require. */
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} — ${PROFILE.title} & Backend Architect`,
    template: `%s · ${PROFILE.name}`,
  },
  description: PROFILE.summary,
  applicationName: `${PROFILE.name} Portfolio`,
  keywords: [
    PROFILE.name,
    'Technical Lead',
    'Backend Architect',
    'Distributed Systems',
    'Event-Driven Architecture',
    'Node.js',
    'Golang',
    'Python',
    'FastAPI',
    'Pydantic',
    'PostgreSQL',
    'Apache Kafka',
    'Redis',
    'Kubernetes',
    'AWS EKS',
    'Microservices',
    'Multi-Tenant SaaS',
    'Fintech',
    'BFSI',
    'HealthTech',
    'AI/LLM',
    'RAG',
    'pgvector',
  ],
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: '/',
    siteName: `${PROFILE.name} — ${PROFILE.title}`,
    title: `${PROFILE.name} — ${PROFILE.title} & Backend Architect`,
    description: SOCIAL_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PROFILE.name} — ${PROFILE.title} & Backend Architect`,
    description: SOCIAL_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180' }],
    shortcut: '/favicon.svg',
  },
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: PROFILE.name,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // Capping or locking zoom fails WCAG 1.4.4.
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6efe6' },
    { media: '(prefers-color-scheme: dark)', color: '#16100a' },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    /* The init script below sets `class` and `style` on this element before React
       hydrates, which is a mismatch React should be told to expect. */
    <html
      lang="en"
      suppressHydrationWarning
      /* Font variables live here, on :root, so the tokens declared in @theme can
         resolve them. */
      className={`${archivo.variable} ${instrumentSerif.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <head>
        {/* Blocking on purpose: it has to win the race against first paint, or
            the page renders in the wrong palette and then corrects itself. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="antialiased">
        <div aria-hidden="true" className="grain" />
        <SkipLink />
        <div aria-hidden="true" className="scroll-progress" />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />

        {/* Structured data, so the resume resolves to an entity rather than
            leaving crawlers to infer one from the prose. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildPersonSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildWebSiteSchema()) }}
        />
      </body>
    </html>
  );
}
