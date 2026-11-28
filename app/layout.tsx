import type { Metadata, Viewport } from 'next';
import { Libre_Franklin, Noto_Sans_Arabic, Source_Sans_3, Source_Serif_4 } from 'next/font/google';
import LangProvider from '@/components/LangProvider';
import './globals.css';

const display = Libre_Franklin({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--f-display', display: 'swap' });
const body = Source_Sans_3({ subsets: ['latin'], variable: '--f-body', display: 'swap' });
const serif = Source_Serif_4({ subsets: ['latin'], weight: ['400', '500'], style: ['italic'], variable: '--f-serif', display: 'swap' });
const arabic = Noto_Sans_Arabic({ subsets: ['arabic'], weight: ['400', '500', '600', '700'], variable: '--f-arabic', display: 'swap', preload: false });

export const metadata: Metadata = {
  title: 'Amina Agriculture | Irrigation & Landscaping, Bahrain',
  description:
    'Amina Agriculture Est. Automatic irrigation, landscaping and year round maintenance for ministries, companies and homes across Bahrain.',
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
