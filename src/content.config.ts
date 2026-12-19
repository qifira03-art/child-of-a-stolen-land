import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Entries — the diary pages.
 * One Markdown file per entry in src/content/entries/.
 * The season names come only from here (the `season` field), so they can be
 * renamed by editing the entries themselves. Seasons are shown in the order
 * of their earliest entry (by sortDate).
 */
const entries = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/entries' }),
  schema: z.object({
    title: z.string(),
    /** Page number in the notebook: decides reading order and prev/next. */
    number: z.number().int().positive(),
    /** Written at the top as a pupil dates a page. Can be vague: "summer". */
    handwrittenDate: z.string(),
    /** A real date used only for sorting and grouping. Never shown. */
    sortDate: z.coerce.date(),
    /** A season of a life, e.g. "Before", "Leaving", "After". */
    season: z.string(),
    /** One line for the contents page. */
    excerpt: z.string(),
    /**
     * Handwritten asides. In the text, put {{note:ID}} where the note belongs;
     * it sits in the red margin on desktop and inline on a phone.
     */
    marginNotes: z
      .array(z.object({ id: z.string(), text: z.string() }))
      .optional(),
    /** Things I carried that appear in this entry (file names in objects/). */
    objects: z.array(reference('objects')).optional(),
    /**
     * The photo that stands for this page in the album. Clicking it on the
     * title page opens the entry. Path under public/ (run `npm run photos`
     * first). Leave it out and the album shows an empty space with only the
     * photo corners left.
     */
    photo: z.string().optional(),
    photoAlt: z.string().optional(),
    /** Handwritten on the album page under the photo. Defaults to the title. */
    photoCaption: z.string().optional(),
    /** A small, gentle handwritten line above the entry. Never a warning banner. */
    contentNote: z.string().optional(),
    /** Marks test content. Sample entries must also say SAMPLE in the title. */
    sample: z.boolean().default(false),
    /** Hide an entry from the site without deleting it. */
    draft: z.boolean().default(false),
  }),
});

/** Things I carried — one object per file in src/content/objects/. */
const objects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/objects' }),
  schema: z.object({
    title: z.string(),
    /** Order on the gallery page. */
    order: z.number().int().default(100),
    /** Path under public/, e.g. /photos/key.jpg (strip EXIF first). */
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    /** Handwritten caption under the photo. */
    caption: z.string().optional(),
    sample: z.boolean().default(false),
  }),
});

/** Words without translation — one word per file in src/content/words/. */
const words = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/words' }),
  schema: z.object({
    /** The word as written at home, e.g. in Cyrillic. */
    word: z.string(),
    /** How it sounds, in Latin letters. */
    transliteration: z.string().optional(),
    /** Ukrainian, Russian, surzhyk, local… free text. */
    language: z.string(),
    /** The short meaning. The memory goes in the body of the file. */
    meaning: z.string(),
    sample: z.boolean().default(false),
  }),
});

export const collections = { entries, objects, words };
