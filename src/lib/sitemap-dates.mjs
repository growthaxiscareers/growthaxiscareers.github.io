// Sitemap <lastmod> dates (25 Dec 2026). astro.config.mjs cannot use astro:content, so this reads each post's
// front matter straight from src/content/<category>/*.md.
//  - a post: its last_checked date (never earlier than published_date)
//  - a category page: the newest date among the posts it lists (main or extra category)
//  - a tag page: the newest date among the posts with that tag
//  - a "Start here" grade page: the newest date among the posts for that grade band
//  - the home page and the other pages built from posts (deadlines, roadmaps, parents, start, tags): the newest date
//    on the site
//  - fixed pages (about, contact, terms, privacy, refunds, support, share): no lastmod, since their text does not
//    change when posts do
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { load as yamlLoad } from 'js-yaml';

const CATEGORIES = ['careers', 'opportunities', 'courses', 'countries', 'universities'];
const TAG_FIELDS = ['tags_subject', 'tags_exam', 'tags_skill', 'tags_level', 'tags_audience'];
const FIXED = new Set(['/about/', '/contact/', '/terms/', '/privacy/', '/refunds/', '/support/', '/share/']);

const toDate = (v) => {
  if (!v) return null;
  const d = v instanceof Date ? v : new Date(String(v));
  return Number.isNaN(d.getTime()) ? null : d;
};
const newest = (dates) => dates.reduce((a, b) => (!a || (b && b > a) ? b : a), null);

/** @param {string} root project root (a file URL or path) */
export function loadSitemapDates(root, { drafts = false } = {}) {
  const posts = [];
  for (const cat of CATEGORIES) {
    const dir = join(root, 'src', 'content', cat);
    let files = [];
    try {
      files = readdirSync(dir).filter((f) => f.endsWith('.md') && !f.startsWith('_'));
    } catch {
      continue;
    }
    for (const f of files) {
      const text = readFileSync(join(dir, f), 'utf8');
      const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
      if (!m) continue;
      const d = /** @type {any} */ (yamlLoad(m[1]) ?? {});
      if (d.status !== 'published' && !drafts) continue;
      const published = toDate(d.published_date);
      const checked = toDate(d.last_checked);
      const date = newest([published, checked]);
      if (!date) continue;
      posts.push({
        path: `/${d.main_category || cat}/${f.replace(/\.md$/, '')}/`,
        categories: [d.main_category || cat, ...(d.extra_categories ?? [])],
        tags: TAG_FIELDS.flatMap((k) => d[k] ?? []),
        bands: d.grade_band ?? [],
        date,
      });
    }
  }
  const byPath = new Map(posts.map((p) => [p.path, p.date]));
  const siteNewest = newest(posts.map((p) => p.date));

  /** @param {string} pathname e.g. "/careers/" */
  return function lastmodFor(pathname) {
    if (byPath.has(pathname)) return byPath.get(pathname);
    if (FIXED.has(pathname)) return null;
    let m = /^\/([a-z]+)\/$/.exec(pathname);
    if (m && CATEGORIES.includes(m[1])) return newest(posts.filter((p) => p.categories.includes(m[1])).map((p) => p.date));
    m = /^\/tags\/([^/]+)\/$/.exec(pathname);
    if (m) return newest(posts.filter((p) => p.tags.includes(m[1])).map((p) => p.date)) ?? siteNewest;
    m = /^\/start\/grades-([0-9]+-[0-9]+)\/$/.exec(pathname);
    if (m) return newest(posts.filter((p) => p.bands.includes(m[1])).map((p) => p.date)) ?? siteNewest;
    return siteNewest;
  };
}
