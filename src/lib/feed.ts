// RSS feeds (FPC-231, 9 Dec 2026): /rss.xml for every published post and
// /<category>/rss.xml for one section. Items carry the summary, date, section and
// tags only; readers click through to the site.
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getAllPosts, byNewest, postsInCategory, type Post } from './content';
import { site, categoryByKey, type CategoryKey } from '../config/site';

/** Published posts only, even in a build with drafts shown. */
export async function feedPosts(): Promise<Post[]> {
  return (await getAllPosts()).filter((p) => p.status === 'published').sort(byNewest);
}

const xmlEscape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function feedResponse(
  context: APIContext,
  posts: Post[],
  opts: { title: string; description: string; selfPath: string; homePath: string },
) {
  const siteUrl = context.site ?? new URL('https://growthaxiscareers.github.io');
  const self = new URL(opts.selfPath, siteUrl).href;
  return rss({
    title: opts.title,
    description: opts.description,
    site: new URL(opts.homePath, siteUrl).href,
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
      dc: 'http://purl.org/dc/elements/1.1/',
      media: 'http://search.yahoo.com/mrss/',
    },
    customData: [
      '<language>en-IN</language>',
      `<atom:link href="${self}" rel="self" type="application/rss+xml"/>`,
      posts[0] ? `<lastBuildDate>${posts[0].publishedDate.toUTCString()}</lastBuildDate>` : '',
    ].join(''),
    items: posts.map((p) => {
      const image = p.coverImage
        ? new URL(p.coverImage.src, siteUrl).href
        : new URL(`/images/preview-${p.category}.png`, siteUrl).href;
      return {
        title: p.title,
        link: p.path,
        pubDate: p.publishedDate,
        description: p.summary,
        categories: [categoryByKey[p.category].shortName, ...p.tags.map((t) => t.name)],
        customData:
          `<dc:creator>${xmlEscape(p.author ?? site.ownerName)}</dc:creator>` +
          `<media:content url="${xmlEscape(image)}" medium="image"/>`,
      };
    }),
  });
}

export function sectionFeed(context: APIContext, all: Post[], key: CategoryKey) {
  const c = categoryByKey[key];
  return feedResponse(context, postsInCategory(all, key), {
    title: `${site.name}: ${c.name}`,
    description: c.blurb,
    selfPath: `${c.path}rss.xml`,
    homePath: c.path,
  });
}
