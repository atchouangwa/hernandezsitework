import type { APIRoute } from 'astro';
import { services, site } from '../data/site';

// Plain-text summary of the site for AI assistants. Facts only, all from the site's own pages.
const serviceLines: Record<string, string> = {
  'house-demolition': 'Residential house demolition in Dallas for builders, developers and owners. Most homes are down in about a day.',
  'lot-clearing': 'Lot and land clearing in Dallas for new construction. Lots cleared so you can build.',
  'lot-grading': 'Lot grading and house pads in Dallas for builders and homeowners.',
  'concrete-removal': 'Concrete broken up and removed in Dallas, priced by size and thickness.',
};

export const GET: APIRoute = ({ site: siteUrl }) => {
  const origin = siteUrl!.origin;
  const link = (name: string, path: string, line: string) => `- [${name}](${origin}${path}): ${line}`;

  const body = [
    `# ${site.name}`,
    '',
    `> ${site.name} is a Dallas-based site work company. It tears down houses, clears and grades lots, and removes concrete for builders and developers across the ${site.area} area.`,
    '',
    '## Contact',
    '',
    `- Phone (call or text): ${site.phoneDisplay}`,
    `- Email: ${site.email}`,
    `- Hours: ${site.hours}`,
    '- Languages: English and Spanish. Se habla español.',
    `- Service area: based in Dallas, Texas. Most jobs are in Dallas, and jobs are taken across the ${site.area} area, as far as Fort Worth.`,
    '',
    '## Pages',
    '',
    link('Home', '/', 'House demolition, lot clearing, lot grading and concrete removal in Dallas.'),
    ...services.map((s) => link(s.name, s.href, serviceLines[s.key])),
    link('For Builders', '/for-builders', 'House demolition, lot clearing, grading and house pads for Dallas home builders and developers.'),
    link(
      'House Demolition Cost Guide',
      '/house-demolition-cost-dallas',
      'What changes the cost of a house demolition in Dallas: house size, foundation type, lot access, what else is on the lot, debris volume and haul distance.',
    ),
    link(
      'Dallas Demolition Permit Checklist',
      '/dallas-demolition-permit-guide',
      'What the City of Dallas asks for before a house demolition, as a plain-English checklist.',
    ),
    link('About', '/about', `About ${site.name} and how the company works.`),
    link('Free Quote', '/free-quote', 'Request a free quote by form, call or text.'),
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
