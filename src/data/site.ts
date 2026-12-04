export const site = {
  name: 'Floors To You OKC',
  legalName: 'Floors To You',
  tagline: "The showroom comes to you - and the floors stop people mid-sentence",
  domain: 'https://floorstoyouokc.com',
  logo: '/images/brand/floors-to-you-okc-logo.webp',
  address: {
    street: '4020 West Reno Avenue',
    city: 'Oklahoma City',
    region: 'OK',
    postalCode: '73107',
    country: 'US',
  },
  geo: { lat: 35.4659, lng: -97.5705 },
  hours: [
    { day: 'Monday', open: '08:00', close: '17:00' },
    { day: 'Tuesday', open: '08:00', close: '17:00' },
    { day: 'Wednesday', open: '08:00', close: '17:00' },
    { day: 'Thursday', open: '08:00', close: '17:00' },
    { day: 'Friday', open: '08:00', close: '17:00' },
    { day: 'Saturday', open: '10:00', close: '15:00' },
    { day: 'Sunday', open: null, close: null },
  ],
  // Human-readable summary of `hours` (winter hours). Keep in step with the array above and public/llms.txt.
  hoursSummary: 'Mon–Fri 8am–5pm · Sat 10am–3pm · Sun closed',
  phone: '(405) 913-7381',
  phoneE164: '+14059137381',
  phoneSchema: '+1-405-913-7381',
  // Google Business Profile listing (cid) — used for schema hasMap + sameAs.
  mapsUrl: 'https://maps.google.com/maps?cid=7397502184600393072',
  email: 'floorstoyouinfo@allinfloors.com',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=100088814169249',
    // Google Business Profile (place_id verified via Birdeye listing for
    // "Floors To You OKC", 4020 W Reno Ave, OKC 73107). Linking the GBP in
    // sameAs is a primary local-pack/entity signal.
    google: 'https://www.google.com/maps/place/?q=place_id:ChIJ7ZDMcfcRsocRcFVIEgs1qWY',
    googleMaps: 'https://maps.google.com/maps?cid=7397502184600393072',
  },
  promises: [
    'Price-match guarantee on the same or similar material',
    'We bring the showroom to you',
    'Next-day install on in-stock material',
    '0% APR financing for 24 months',
    'We handle prep, install, baseboard & cleanup',
    '100% product & labor guarantee',
  ],
  // Synchrony applicant portal for Floors To You OKC (merchant MI229131700).
  // Single source of truth — used by the /financing apply buttons.
  financingUrl: 'https://www.mysynchrony.com/mmc/MI229131700',
  serviceRadiusMiles: 50,
  foundingDate: '2018',
  paymentAccepted: ['Cash', 'Credit Card', 'Financing', 'Synchrony'],
  priceRange: '$$',
};

export type SiteConfig = typeof site;
