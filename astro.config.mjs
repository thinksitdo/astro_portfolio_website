// @ts-check
import { defineConfig, passthroughImageService } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { noindexPaths } from './src/lib/noindex.mjs';
import { figuresPlugin, imageReferencesPlugin, sectionsPlugin } from './src/lib/markdown-plugins.mjs';
import { readdirSync, readFileSync } from 'node:fs';

// Projects used to live at /academic-artistic/<slug>/. Research projects (kind academic) moved to /research/<slug>/
// and performance projects to /performance/<slug>/; the old addresses redirect to the new ones
const projectDir = './src/content/academic-artistic';
const oldProjectRedirects = Object.fromEntries(
  readdirSync(projectDir).filter((f) => f.endsWith('.md')).map((f) => {
    const slug = f.replace(/\.md$/, '');
    const academic = /^kind:\s*academic\s*$/m.test(readFileSync(`${projectDir}/${f}`, 'utf8'));
    return [`/academic-artistic/${slug}/`, `/${academic ? 'research' : 'performance'}/${slug}/`];
  }),
);

export default defineConfig({
  site: 'https://scottrobinson.co.uk',
  output: 'static',
  integrations: [
    // Pages marked noindex are left out of the sitemap
    sitemap({ filter: (page) => !noindexPaths.includes(new URL(page).pathname) }),
  ],
  trailingSlash: 'always',
  redirects: { '/academic-artistic/': '/performance/', ...oldProjectRedirects },
  // Images are supplied at the right size and compression, so Astro publishes them unchanged
  image: { service: passthroughImageService() },
  markdown: {
    // Figures run first so the sections pass sees them and keeps them at full width
    processor: satteri({ mdastPlugins: [imageReferencesPlugin], hastPlugins: [figuresPlugin, sectionsPlugin] }),
  },
});
