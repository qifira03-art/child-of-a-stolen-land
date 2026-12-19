/**
 * Interface words (not essay text) for each language.
 * Only English is filled in. Polish ('pl') and Ukrainian ('uk') get their own
 * blocks here later; any missing key falls back to English.
 */
export const languages = { en: 'English' } as const;
export const defaultLang = 'en';
export type Lang = keyof typeof languages;

export const ui = {
  en: {
    'site.title': 'Child of a Stolen Land',
    'nav.cover': 'cover',
    'nav.contents': 'contents',
    'nav.carried': 'things I carried',
    'nav.words': 'words without translation',
    'nav.about': 'about',
    'entry.previous': 'previous page',
    'entry.next': 'next page',
    'entry.page': 'page',
    'cover.latest': 'the last page written',
    'cover.subject': 'Exercise book',
    'cover.for': 'for',
    'cover.of': 'of',
    'cover.open': 'open the page',
    'contents.title': 'Contents',
    'album.kicker': 'a family album',
    'home.kind': 'a web diary',
    // What this diary is and why it exists, in a sentence or two.
    'home.purpose': '[What this diary is, and why — a few lines written by the author]',
    'home.toWall': 'the wall of photographs',
    'wall.title': 'The wall',
    'wall.hint': 'every photograph is a page. Choose one to read it.',
    'wall.new': 'new',
    'album.hint': 'choose a photograph to open its page',
    'album.pages': 'Pages of the album',
    'album.allPages': 'all pages, in order',
    'entry.backToAlbum': 'back to the album',
    // The author's short handwritten line under the cover.
    'cover.authorLine': '[A short line by the author goes here]',
    // What fills the "of ____" line on the cover label.
    'cover.owner': '[name or nickname — the author]',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function t(lang: Lang = defaultLang, key: UIKey): string {
  return (ui[lang] as Record<string, string>)[key] ?? ui[defaultLang][key];
}
