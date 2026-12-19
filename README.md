# Child of a Stolen Land

A web diary laid out like a family photo album. The first screen shows the name and what the diary is; below it is a wall of photographs, one for every journal page. Adding an entry with a `photo` adds a photo to the wall. Built with [Astro](https://astro.build) as a static site.

## Run it on your laptop

You need [Node.js](https://nodejs.org) 22 or newer. Then, in this folder:

```sh
npm install      # once
npm run dev      # then open http://localhost:4321
```

`npm run build` makes the finished site in `dist/`, and `npm run preview` shows that build.

## Where things live

| What | Where |
| --- | --- |
| Diary entries | `src/content/entries/*.md` |
| Things I carried | `src/content/objects/*.md` |
| Words without translation | `src/content/words/*.md` |
| Colours, fonts, paper texture, photo look | `src/styles/tokens.css` |
| Interface words (menu, "next page"…) | `src/i18n/ui.ts` |
| Photos for the site | `public/photos/` |
| What each field means | `src/content.config.ts` |

### An entry's frontmatter

```yaml
---
title: "…"
number: 1                     # page number: reading order and previous/next
handwrittenDate: "summer"     # shown, can be vague
sortDate: 2009-07-01          # never shown, only for order
season: "Before"              # the contents page groups by this name
excerpt: "One line for the contents page."
contentNote: "this page is about the night we left"   # optional, gentle
marginNotes:                  # optional; put {{note:apricot}} in the text
  - id: apricot
    text: "a handwritten aside"
objects: [house-key]          # optional; file names from objects/
photo: /photos/river.jpg      # optional; the photo for this page in the album
photoAlt: "what the photo shows"
photoCaption: "handwritten under the photo"   # optional, defaults to the title
---
```

Write `~~like this~~` to cross a word out and leave it visible.

Season names exist only in the entries, so renaming a season means changing it in those files. Seasons appear in the order of their earliest entry.

## Photos

Placeholder photos from Wikimedia Commons are named `placeholder-*.jpg` and credited in `src/credits.ts` (shown on /credits/). Replace them with your own and remove their credit lines. The first-screen photos are set in `src/site.ts`.


Every photo must have its location and camera data removed before it goes on the site:

```sh
npm run photos -- ~/Pictures/some-photo.jpg
```

That writes a clean copy into `public/photos/` and checks that no metadata is left. The original is not changed.

## Translations later

Only English exists now. The structure is ready for Polish (`pl`) and Ukrainian (`uk`):

1. Add the language to `i18n.locales` in `astro.config.mjs` and to `languages` in `src/i18n/ui.ts`, with its interface words.
2. Put translated entries in `src/content/entries/pl/` (same file names as the English ones) and add a matching collection.
3. Add pages under `src/pages/pl/`.

English stays at the site root, with no `/en/` in the address.

## Privacy

No analytics, trackers or social share buttons. Sample content uses no real full names or home addresses.

An entry without a `photo` still appears in the album as an empty space where a photo used to be, with only its corners left.
