// /llms.txt for AI tools (25 Dec 2026): built at each build, so it always lists every published post.
// Replaces the hand-written public/llms.txt.
import type { APIRoute } from 'astro';
import { site, categories } from '../config/site';
import { getVisiblePosts, byNewest } from '../lib/content';
import { roadmaps } from '../lib/roadmaps';
import finderExtra from '../data/finder-extra.json';

export const GET: APIRoute = async ({ site: siteUrl }) => {
  const abs = (p: string) => new URL(p, siteUrl).href;
  const posts = (await getVisiblePosts()).filter((p) => p.status === 'published');
  const nProfiles = posts.filter((p) => p.category === 'universities' && p.glance).length;
  const nFinder = nProfiles + (finderExtra as unknown[]).length;
  const nRoles = roadmaps.roles.length;
  // Collapse line breaks so each entry stays on one line.
  const line = (s: string) => s.replace(/\s+/g, ' ').trim();
  const cambridge = posts.find((p) => p.path === '/courses/cambridge-a-levels-in-india/');

  const out: string[] = [
    `# ${site.name}`,
    '',
    `> Free career, course and university guides for school students and parents in India, written by career counsellor ${site.ownerName}. Every guide links to official sources, gives a short summary for parents, and lists the key dates for the current admission cycle. Facts are checked against official sites; each page shows when it was last updated.`,
    '',
    `Written by ${site.ownerName}, a ${site.ownerCredentials} and Cambridge Programme Coordinator in Tamil Nadu, India: ${site.ownerSite}`,
    '',
    'Audience: students in Grades 6 to 12 (Indian boards and Cambridge IGCSE / AS & A Level) and their parents.',
    '',
    `Formerly Future Pathways (futurepathways.github.io); renamed ${site.name} in December 2026. Old futurepathways.github.io links still work and lead here.`,
    '',
    '## Sections',
    '',
    ...categories.map((c) => {
      const extra =
        c.key === 'universities'
          ? ` Includes the University Finder: a filterable table of ${nFinder} universities and colleges, ${nProfiles} with a full profile here and the rest linking to their official websites.`
          : '';
      return `- [${c.name}](${abs(c.path)}): ${c.blurb.replace(/\.$/, '')}.${extra}`;
    }),
    '',
    '## Tools and most useful pages',
    '',
    `- [University Finder](${abs('/universities/')}): compare ${nFinder} universities and colleges in India and abroad by region, type, way in, cost and Cambridge A Level acceptance.`,
    `- [Upcoming Deadlines](${abs('/deadlines/')}): every application deadline and key date on the site, soonest first. Only dates confirmed on the organiser's own page are listed.`,
    `- [Career Roadmaps](${abs('/roadmaps/')}): ${nRoles} roles mapped to the school subjects to keep, Indian degrees and entrance exams.`,
    ...(cambridge ? [`- [${cambridge.title}](${abs(cambridge.path)}): ${line(cambridge.summary)}`] : []),
    `- [For Parents](${abs('/parents/')}): a starting point for parents.`,
    `- [Start here by grade](${abs('/start/')}): what to do in Grades 6 to 8, 9 and 10, and 11 and 12.`,
    `- [Browse all tags](${abs('/tags/')}): every topic, grouped by subject, exam, skill, level and audience.`,
  ];

  for (const c of categories) {
    const list = posts.filter((p) => p.category === c.key).sort(byNewest);
    if (!list.length) continue;
    out.push('', `## ${c.name} guides (${list.length})`, '');
    for (const p of list) out.push(`- [${line(p.title)}](${abs(p.path)}): ${line(p.summary)}`);
  }

  out.push(
    '',
    '## Notes',
    '',
    '- Fees, dates and rules change every year. Each guide names the admission cycle it describes and links to the official page; check it before applying.',
    `- Contact: ${site.contactEmail} or ${site.contactUrl}`,
    `- RSS feed of all posts: ${abs('/rss.xml')}`,
    `- Sitemap: ${abs('/sitemap-index.xml')}`,
    '',
  );

  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
