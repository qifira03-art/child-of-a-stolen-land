// @ts-check
import { defineConfig } from 'astro/config';
import { remarkNotebook } from './src/lib/remark-notebook.mjs';

// English is the only language for now. Polish and Ukrainian will be added
// later as extra locales (see README → "Translations later").
export default defineConfig({
  // Set this when the site gets a real address (needed for canonical URLs).
  // site: 'https://example.com',
  i18n: {
    locales: ['en'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  markdown: {
    // GFM is on by default, so ~~like this~~ becomes <del> and is styled
    // as a ballpoint strike-through in tokens.css.
    gfm: true,
    smartypants: true,
    // {{note:id}} margin notes and loose-print photos (see the file).
    remarkPlugins: [remarkNotebook],
  },
});
