import type { Metadata, Viewport } from 'next';
import { Libre_Franklin, Noto_Sans_Arabic, Source_Sans_3, Libre_Baskerville } from 'next/font/google';
import LangProvider from '@/components/LangProvider';
import { SITE_URL } from '@/lib/site';
import './globals.css';

const display = Libre_Franklin({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--f-display', display: 'swap' });
const body = Source_Sans_3({ subsets: ['latin'], variable: '--f-body', display: 'swap' });
const serif = Libre_Baskerville({ subsets: ['latin'], weight: '400', style: 'italic', variable: '--f-serif', display: 'swap' });
const arabic = Noto_Sans_Arabic({ subsets: ['arabic'], weight: ['400', '500', '600', '700'], variable: '--f-arabic', display: 'swap', preload: false });

const TITLE = 'Amina Agriculture | Irrigation & Landscaping Company in Bahrain';
const DESC =
  'Amina Agriculture Est. in Isa Town, Bahrain: automatic irrigation, landscaping, water features and year round garden maintenance for ministries, companies and homes. Request a quotation.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESC,
  applicationName: 'Amina Agriculture',
  keywords: [
    'irrigation Bahrain', 'landscaping Bahrain', 'landscaping company Bahrain', 'garden maintenance Bahrain',
    'automatic irrigation system Bahrain', 'water features Bahrain', 'Isa Town landscaping',
    'ري وتنسيق حدائق البحرين', 'شركة تنسيق حدائق البحرين', 'أنظمة الري البحرين', 'صيانة حدائق البحرين',
  ],
  alternates: { canonical: '/' },
  icons: { icon: '/assets/logo-mark.svg' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Amina Agriculture',
    title: TITLE,
    description: DESC,
    locale: 'en_BH',
    alternateLocale: ['ar_BH'],
    images: [{ url: '/assets/og.jpg', width: 1200, height: 630, alt: 'Trimmed green lawn beside a modern house in Bahrain' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: ['/assets/og.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  other: { 'geo.region': 'BH', 'geo.placename': 'Isa Town, Bahrain' },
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
