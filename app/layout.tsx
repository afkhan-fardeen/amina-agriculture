import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, IBM_Plex_Sans_Arabic, Instrument_Serif, Manrope } from 'next/font/google';
import LangProvider from '@/components/LangProvider';
import './globals.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], axes: ['opsz'], variable: '--f-display', display: 'swap' });
const body = Manrope({ subsets: ['latin'], variable: '--f-body', display: 'swap' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: 'italic', variable: '--f-serif', display: 'swap' });
const arabic = IBM_Plex_Sans_Arabic({ subsets: ['arabic'], weight: ['400', '500', '600', '700'], variable: '--f-arabic', display: 'swap', preload: false });

export const metadata: Metadata = {
  title: 'Amina Agriculture — Irrigation & Landscaping, Bahrain',
  description:
    'Amina Agriculture Est. — automatic irrigation, landscaping and year-round maintenance for ministries, companies and homes across Bahrain.',
  icons: { icon: '/assets/logo-mark.svg' },
};

export const viewport: Viewport = { themeColor: '#0a1330', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${display.variable} ${body.variable} ${serif.variable} ${arabic.variable}`} suppressHydrationWarning>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
