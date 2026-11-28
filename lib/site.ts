// Single source of truth for SEO / local SEO details.
// Set NEXT_PUBLIC_SITE_URL in Vercel to the live domain (e.g. https://www.example.com).
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')
).replace(/\/$/, '');

export const BUSINESS = {
  name: 'Amina Agriculture Est.',
  legalName: 'Amina Agriculture Est.',
  arabicName: 'مؤسسة أمينة الزراعية',
  phone: '+97339197532',
  officePhone: '+97317760450',
  email: 'aminaagriculture@yahoo.com',
  address: {
    streetAddress: 'Flat 2, Building 2027, Road 1550, Block 815',
    addressLocality: 'Isa Town',
    postOfficeBoxNumber: '80547',
    addressCountry: 'BH',
  },
  // Approximate centre of Isa Town. Replace with the exact office pin from Google Maps if available.
  geo: { latitude: 26.1736, longitude: 50.5478 },
  crNumber: '66406-1',
} as const;

export const SERVICES = [
  ['Automatic irrigation', 'Irrigation systems installed and maintained, with fertilizer injection and water filtration.'],
  ['Soft landscape', "Lawns, trees, shrubs and planting suited to Bahrain's climate."],
  ['Hard landscape', 'Paving, walkways and built garden features.'],
  ['Water features', 'Fountains and waterfalls, designed and built.'],
  ['Garden and irrigation maintenance', 'Scheduled care for gardens and irrigation by our own crews.'],
  ['Irrigation and landscaping supplies', 'Irrigation parts, UPVC fittings, fertilizer, river stones, peat moss, garden sand, tools, plants and flowers.'],
] as const;
