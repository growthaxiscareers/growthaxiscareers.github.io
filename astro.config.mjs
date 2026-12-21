// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeSections from './src/lib/rehype-sections.mjs';

// The live address and base path live ONLY here (PRD Section 5.1).
// If the GitHub organisation name changes, change `site` here and the repo name on GitHub.
export default defineConfig({
  site: 'https://growthaxiscareers.github.io',
  base: '/',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  markdown: {
    // Long posts open as a list of sections (src/lib/rehype-sections.mjs).
    rehypePlugins: [rehypeSections],
  },
  integrations: [
    sitemap({
      // Pages that search engines should not list (PRD 5.4).
      filter: (page) => !/\/(review|search|saved)\/$/.test(page),
    }),
  ],
});
