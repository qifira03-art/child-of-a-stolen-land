import { getCollection, type CollectionEntry } from 'astro:content';

export type Entry = CollectionEntry<'entries'>;

/** All published entries in reading order (by page number). */
export async function getEntries(): Promise<Entry[]> {
  const all = await getCollection('entries', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.number - b.data.number);
}

/**
 * Entries grouped by season. Season names come from the entries themselves;
 * seasons are ordered by their earliest sortDate.
 */
export async function getSeasons(): Promise<{ name: string; entries: Entry[] }[]> {
  const entries = await getEntries();
  const map = new Map<string, Entry[]>();
  for (const e of entries) {
    const list = map.get(e.data.season) ?? [];
    list.push(e);
    map.set(e.data.season, list);
  }
  const first = (list: Entry[]) => Math.min(...list.map((e) => e.data.sortDate.getTime()));
  return [...map.entries()]
    .map(([name, list]) => ({ name, entries: list }))
    .sort((a, b) => first(a.entries) - first(b.entries));
}

export const entryHref = (e: Entry) => `/entries/${e.id}/`;
