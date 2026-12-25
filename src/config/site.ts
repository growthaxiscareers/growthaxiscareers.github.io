// Site-wide values. The live URL and base path live in astro.config.mjs (PRD 5.1).

export const site = {
  name: 'Growth Axis Careers',
  tagline: 'Careers, courses, countries and opportunities, explained simply for students and parents in India.',
  ownerName: 'Madan Kumar PC',
  ownerTitle: 'career counsellor',
  ownerCredentials: 'CAP Accredited Counsellor and International Certified Career Coach (ICCC)',
  ownerSite: 'https://pcmadankumar.github.io',
  contactEmail: 'pcmadankumar@gmail.com',
  contactUrl: 'https://pcmadankumar.github.io/contact.html',
  builtBy: 'Madan Kumar PC',
  builtByUrl: 'https://pcmadankumar.github.io/future-pathways.html',
  // GoatCounter is off until Madan decides (PRD Section 16, item 3).
  // When on, set this to the GoatCounter site code, e.g. 'futurepathways'.
  goatCounterCode: 'futurepathways',
  // Home page title for search results and AI tools (16 Nov 2026).
  homeTitle: 'Growth Axis Careers: Career and University Guides for India',
  // Search Console / Bing Webmaster verification codes: paste only the content="..." value.
  googleVerification: 'CkhIvHQiwvfybTPuHpEAg6DX5Ofo2TZp2kCGlo9l9nY',
  bingVerification: '',
  // Part B, PRD-ShortLinks-and-Support (16 Dec 2026). Both are public values, safe in the repo; never put a key secret here.
  // Razorpay Payment Button ID ("pl_..."), from a live-mode button where the payer chooses the amount. Empty = placeholder.
  razorpayButtonId: 'pl_UCzMKMGRDMMYBn', // live Donations-type button 'Support Growth Axis Careers' (Madan, 17 Dec 2026)
  // Web3Forms access key for the "Share an update" form (public by design). Empty = the form shows "not active yet".
  web3formsKey: '00102c06-02e5-498f-a8df-92f5e91b1403', // same key as the portfolio contact form (Madan, 16 Dec 2026)
} as const;

export type CategoryKey = 'careers' | 'opportunities' | 'courses' | 'countries' | 'universities';

export interface CategoryInfo {
  key: CategoryKey;
  name: string;
  shortName: string;
  path: string;
  blurb: string;
}

// Order here is the order used in the menu, the home page and the footer.
export const categories: CategoryInfo[] = [
  {
    key: 'careers',
    name: 'Careers',
    shortName: 'Careers',
    path: '/careers/',
    blurb: 'What a career is, how to get into it and what to study.',
  },
  {
    key: 'opportunities',
    name: 'Internships & Opportunities',
    shortName: 'Opportunities',
    path: '/opportunities/',
    blurb: 'Internships, summer programmes, competitions and webinars, with deadlines.',
  },
  {
    key: 'courses',
    name: 'Courses',
    shortName: 'Courses',
    path: '/courses/',
    blurb: 'Degree courses and where they lead.',
  },
  {
    key: 'countries',
    name: 'Countries',
    shortName: 'Countries',
    path: '/countries/',
    blurb: 'Studying in another country: costs, tests, visas and scholarships.',
  },
  {
    key: 'universities',
    name: 'Universities',
    shortName: 'Universities',
    path: '/universities/',
    blurb: 'One university at a time: entry rules, fees, dates and what parents should know.',
  },
];

export const categoryByKey = Object.fromEntries(categories.map((c) => [c.key, c])) as Record<
  CategoryKey,
  CategoryInfo
>;

export const gradeBands = [
  { key: '6-8', label: 'Grades 6 to 8', short: '6–8', path: '/start/grades-6-8/' },
  { key: '9-10', label: 'Grades 9 and 10', short: '9–10', path: '/start/grades-9-10/' },
  { key: '11-12', label: 'Grades 11 and 12', short: '11–12', path: '/start/grades-11-12/' },
] as const;

export interface NavItem {
  label: string;
  path: string;
}

// Main menu. Items whose pages are built in later phases are still listed so the
// menu does not change shape between phases.
export const mainNav: NavItem[] = [
  ...categories.map((c) => ({ label: c.shortName, path: c.path })),
  { label: 'Roadmaps', path: '/roadmaps/' },
  { label: 'Deadlines', path: '/deadlines/' },
  { label: 'For Parents', path: '/parents/' },
  { label: 'Start here', path: '/start/' },
  { label: 'About', path: '/about/' },
];
// Part B links (16 Dec 2026): in the top bar on desktop, at the end of the menu panel on phones, so the menu row stays one line.
export const extraNav: NavItem[] = [
  { label: 'Share an update', path: '/share/' },
  { label: 'Support site', path: '/support/' },
];
// "Browse all tags" now lives in the footer and on every tag chip, so the menu stays on one row.

// Sister site: Madan's portfolio (cross-linked from the menu and the footer).
export const sisterSite = {
  label: 'Madan Kumar PC',
  title: "Madan Kumar PC: Madan's portfolio, training and blog (opens in a new tab)",
  url: 'https://pcmadankumar.github.io/',
};
