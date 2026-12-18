// One structured-data graph for the whole site. Pages add their own nodes through Base's `graph` prop.
// Only facts that are visible on the site go in here.
import { site, services, type Faq } from './site';

export function baseGraph(origin: string, image: string) {
  return [
    {
      '@type': ['Organization', 'HomeAndConstructionBusiness'],
      '@id': `${origin}/#business`,
      name: site.name,
      url: `${origin}/`,
      image,
      telephone: '+1-469-862-6356',
      email: site.email,
      knowsLanguage: ['en', 'es'],
      sameAs: [site.instagram],
      founder: { '@id': `${origin}/#emilio` },
      address: { '@type': 'PostalAddress', addressLocality: 'Dallas', addressRegion: 'TX', addressCountry: 'US' },
      areaServed: [
        { '@type': 'City', name: 'Dallas', containedInPlace: { '@type': 'State', name: 'Texas' } },
        { '@type': 'City', name: 'Fort Worth', containedInPlace: { '@type': 'State', name: 'Texas' } },
        { '@type': 'Place', name: 'Dallas–Fort Worth metroplex' },
      ],
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '07:00',
        closes: '17:00',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: '+1-469-862-6356',
        email: site.email,
        availableLanguage: ['English', 'Spanish'],
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Demolition and site work',
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@id': `${origin}${s.href}#service` },
        })),
      },
    },
    {
      '@type': 'Person',
      '@id': `${origin}/#emilio`,
      name: site.owner,
      jobTitle: 'Owner',
      worksFor: { '@id': `${origin}/#business` },
    },
    {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      url: `${origin}/`,
      name: site.name,
      inLanguage: 'en-US',
      publisher: { '@id': `${origin}/#business` },
    },
  ];
}

export function serviceNode(origin: string, href: string, name: string, description: string) {
  return {
    '@type': 'Service',
    '@id': `${origin}${href}#service`,
    name,
    serviceType: name,
    description,
    url: `${origin}${href}`,
    provider: { '@id': `${origin}/#business` },
    areaServed: [
      { '@type': 'City', name: 'Dallas' },
      { '@type': 'Place', name: 'Dallas–Fort Worth metroplex' },
    ],
  };
}

export function faqNode(origin: string, path: string, faqs: Faq[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${origin}${path === '/' ? '/' : path}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function crumbNode(origin: string, trail: { name: string; href: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', href: '/' }, ...trail].map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${origin}${c.href === '/' ? '/' : c.href}`,
    })),
  };
}

export function videoNode(origin: string, v: { name: string; file: string; poster: string; uploadDate: string }) {
  return {
    '@type': 'VideoObject',
    name: v.name,
    description: `${v.name}. ${site.name}, Dallas, Texas.`,
    thumbnailUrl: origin + v.poster,
    contentUrl: `${origin}/video/${v.file}`,
    uploadDate: v.uploadDate,
    publisher: { '@id': `${origin}/#business` },
  };
}
