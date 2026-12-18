// Every fact on the site comes from here. Source: the client's own site as of 2026-12-18.
// Do not add licenses, insurance, years, reviews, prices or guarantees unless the client gives them.

export const site = {
  name: 'Hernandez Site Work',
  owner: 'Emilio Hernandez',
  city: 'Dallas',
  region: 'TX',
  area: 'Dallas–Fort Worth',
  phoneDisplay: '(469) 862-6356',
  phoneE164: '+14698626356',
  email: 'emiliohe1825@gmail.com',
  instagram: 'https://www.instagram.com/hernandez_sitework/',
  instagramHandle: '@hernandez_sitework',
  hours: 'Monday to Saturday, 7am to 5pm',
  // Public form id for Web3Forms (it is meant to sit in the page). Same one the old site used,
  // so quote requests keep landing in the owner's inbox.
  formId: '7c56c145-6dd7-47df-b961-fe497f187f3a',
} as const;

export const tel = `tel:${site.phoneE164}`;
export const sms = `sms:${site.phoneE164}?&body=${encodeURIComponent('Hi, I need a quote for: ')}`;
export const mailto = `mailto:${site.email}`;

export type ServiceKey = 'house-demolition' | 'lot-clearing' | 'lot-grading' | 'concrete-removal';

export const services: {
  key: ServiceKey;
  href: string;
  name: string;
  line: string;
}[] = [
  {
    key: 'house-demolition',
    href: '/house-demolition-dallas',
    name: 'House Demolition',
    line: 'Houses torn down, debris hauled off, slab out, light grade. Most take about a day.',
  },
  {
    key: 'lot-clearing',
    href: '/lot-clearing-dallas',
    name: 'Lot Clearing',
    line: 'Residential lots and land cleared so you can start building.',
  },
  {
    key: 'lot-grading',
    href: '/lot-grading-dallas',
    name: 'Lot Grading',
    line: 'Full lot grading and house pads, ready for the next step of your build.',
  },
  {
    key: 'concrete-removal',
    href: '/concrete-removal-dallas',
    name: 'Concrete Removal',
    line: 'Concrete broken up and removed. Price depends on size and thickness.',
  },
];

export const nav = [
  { href: '/house-demolition-dallas', label: 'House Demolition' },
  { href: '/lot-clearing-dallas', label: 'Lot Clearing' },
  { href: '/lot-grading-dallas', label: 'Lot Grading' },
  { href: '/concrete-removal-dallas', label: 'Concrete Removal' },
  { href: '/for-builders', label: 'For Builders' },
];

// The five states of a lot during a house demolition. Drawn by LotStates.astro.
export const lotStates = [
  { n: '01', name: 'Standing', text: 'The house as it is today. Utilities off, permit ready.' },
  { n: '02', name: 'Down', text: 'The house comes down. Most take about a day.' },
  { n: '03', name: 'Hauled off', text: 'All the debris loaded and hauled away.' },
  { n: '04', name: 'Slab out', text: 'Slab or pier-and-beam foundation removed.' },
  { n: '05', name: 'Light grade', text: 'Lot smoothed out with the existing dirt.' },
] as const;

// `a` is the plain-text answer (also used in the page's structured data).
// `aHtml` is the same answer with links, shown on the page. Keep the words identical.
export type Faq = { q: string; a: string; aHtml?: string };
