import { BUSINESS, SERVICES, SITE_URL } from '@/lib/site';

export default function JsonLd() {
  const business = {
    '@type': ['LocalBusiness', 'LandscapingBusiness'],
    '@id': `${SITE_URL}/#business`,
    name: BUSINESS.name,
    alternateName: BUSINESS.arabicName,
    url: SITE_URL,
    logo: `${SITE_URL}/assets/logo-mark.svg`,
    image: `${SITE_URL}/assets/og.jpg`,
    description:
      'Automatic irrigation, landscaping, water features and year round garden maintenance for ministries, companies and homes across Bahrain.',
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.address.streetAddress,
      addressLocality: BUSINESS.address.addressLocality,
      postOfficeBoxNumber: BUSINESS.address.postOfficeBoxNumber,
      addressCountry: BUSINESS.address.addressCountry,
    },
    geo: { '@type': 'GeoCoordinates', ...BUSINESS.geo },
    areaServed: { '@type': 'Country', name: 'Bahrain' },
    contactPoint: [
      { '@type': 'ContactPoint', telephone: BUSINESS.phone, contactType: 'customer service', availableLanguage: ['en', 'ar'], areaServed: 'BH' },
      { '@type': 'ContactPoint', telephone: BUSINESS.officePhone, contactType: 'office', availableLanguage: ['en', 'ar'], areaServed: 'BH' },
    ],
    taxID: BUSINESS.crNumber,
    knowsLanguage: ['en', 'ar'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Irrigation and landscaping services',
      itemListElement: SERVICES.map(([name, description]) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name, description, areaServed: { '@type': 'Country', name: 'Bahrain' }, provider: { '@id': `${SITE_URL}/#business` } },
      })),
    },
  };

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      business,
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BUSINESS.name,
        inLanguage: ['en', 'ar'],
        publisher: { '@id': `${SITE_URL}/#business` },
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
