// Single source of truth for brand, contact details and pricing.
// Change a value here and the navbar, footer, contact section, pricing,
// FAQ, structured data and MCP tools all pick it up.

export const site = {
  name: "Piran's Web Co.",
  shortName: "Piran's Web Co",
  tagline: 'Websites & software for UK businesses',
  description:
    "Piran's Web Co. designs new websites, redesigns tired ones and builds custom software — booking systems, online shops, client portals — for UK small businesses. Fixed prices, agreed up front.",

  // Operational domain and contact destinations. These still point at the
  // existing domain/mailbox so nothing breaks. When the new domain is live,
  // change these three lines (and public/robots.txt + public/sitemap.xml).
  url: 'https://aiwebsolution.co.uk',
  email: 'PiranBeumkes@AIWebSolution.co.uk',
  phone: { display: '07435 517255', href: '+447435517255' },

  // Optional: paste a Cal.com / Calendly link here and a "Book a call"
  // button appears in the hero, contact section and after the form is sent.
  bookingUrl: '' as string,
} as const;

export type Tier = {
  id: string;
  name: string;
  price: number;
  from?: boolean;
  summary: string;
  bestFor: string;
  timeline: string;
  features: string[];
  popular?: boolean;
};

export const tiers: Tier[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 395,
    summary: 'A sharp one-page website that tells people what you do and gets them in touch.',
    bestFor: 'Sole traders, new businesses, single services',
    timeline: 'Live in about 1 week',
    features: [
      'Custom one-page design — no templates',
      'Looks right on phones, tablets and laptops',
      'Contact form straight to your inbox',
      'Google Business Profile set up or tidied',
      'Search-ready titles, descriptions and speed',
      '30 days of support after launch',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    price: 795,
    summary: 'A full website you can update yourself, built to be found on Google.',
    bestFor: 'Established small businesses and services',
    timeline: 'Live in about 2 weeks',
    popular: true,
    features: [
      'Everything in Starter',
      'Up to 6 pages',
      'Edit text, photos and posts yourself',
      'Blog or news section',
      'Page-by-page SEO and Google Analytics',
      'Content moved over from your old site',
      '60 days of support after launch',
    ],
  },
  {
    id: 'commerce',
    name: 'Shop & Booking',
    price: 1495,
    summary: 'Take payments, bookings or orders online — without paying monthly platform fees.',
    bestFor: 'Shops, classes, clinics, venues, activity providers',
    timeline: 'Live in about 3 weeks',
    features: [
      'Everything in Business',
      'Online shop or booking calendar',
      'Card payments via Stripe',
      'Customer accounts and email confirmations',
      'Up to 12 pages',
      '90 days of support after launch',
    ],
  },
  {
    id: 'software',
    name: 'Custom Software',
    price: 2500,
    from: true,
    summary: 'Bespoke web apps: portals, directories, dashboards and internal tools.',
    bestFor: 'Businesses that have outgrown spreadsheets and plug-ins',
    timeline: 'Scoped together, quoted in writing',
    features: [
      'Logins, user roles and secure data',
      'Client portals, directories, review platforms',
      'Admin dashboards and reporting',
      'Integrations: Stripe, email, calendars, CRMs',
      'Hosting, backups and monitoring set up',
      '6 months of support after launch',
    ],
  },
];

export const carePlans = [
  {
    name: 'Care',
    price: 29,
    features: ['Hosting and SSL certificate', 'Daily backups and security updates', 'Uptime monitoring', 'Small fixes when something breaks'],
  },
  {
    name: 'Care Plus',
    price: 69,
    features: ['Everything in Care', 'Up to 1 hour of changes every month', 'Monthly traffic and enquiries report', 'Priority replies — same working day'],
  },
];

export const addOns = [
  { name: 'Brand starter kit', price: 450, description: 'Logo, colour palette, fonts and social media graphics.' },
  { name: 'Copywriting', price: 150, description: 'Per page — we write it, you approve it.' },
];

// Christmas booking offer. The banner hides itself automatically after this date.
export const offer = {
  endsISO: '2026-12-23T23:59:59Z',
  short: 'Book before 23 December for a January launch — and get your first 3 months of Care free.',
};

export const formatGBP = (n: number) => `£${n.toLocaleString('en-GB')}`;

export const budgetOptions = [
  { value: 'starter', label: `Starter — ${formatGBP(395)}` },
  { value: 'business', label: `Business — ${formatGBP(795)}` },
  { value: 'commerce', label: `Shop & Booking — ${formatGBP(1495)}` },
  { value: 'software', label: `Custom Software — from ${formatGBP(2500)}` },
  { value: 'unsure', label: 'Not sure yet' },
];
