// Structured data (schema.org JSON-LD) for listing pages (25 Dec 2026): a CollectionPage and its breadcrumb trail.
// Base.astro prints whatever is passed as its `schema` prop; post pages build their own Article data.
import { site } from '../config/site';

interface Crumb {
  name: string;
  path: string; // site-relative, e.g. "/tags/"
}

export function collectionSchema(opts: {
  siteUrl: URL; // Astro.site
  name: string;
  description: string;
  path: string;
  crumbs: Crumb[]; // after Home, ending with this page
  posts?: { title: string; path: string }[];
}): object[] {
  const abs = (p: string) => new URL(p, opts.siteUrl).href;
  const page: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    inLanguage: 'en-IN',
    isPartOf: { '@type': 'WebSite', name: site.name, url: abs('/') },
  };
  if (opts.posts?.length) {
    page.mainEntity = {
      '@type': 'ItemList',
      numberOfItems: opts.posts.length,
      itemListElement: opts.posts.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(p.path), name: p.title })),
    };
  }
  const trail = [{ name: 'Home', path: '/' }, ...opts.crumbs];
  return [
    page,
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
    },
  ];
}
