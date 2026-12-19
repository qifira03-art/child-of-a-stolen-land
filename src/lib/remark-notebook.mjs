/**
 * Two small Markdown helpers for diary entries.
 *
 * 1. Margin notes. Write {{note:ID}} in the text where the note belongs, and
 *    give the note's words in the entry's frontmatter under marginNotes.
 *    It becomes a handwritten aside: in the red margin on wide screens,
 *    inline on a phone.
 *
 * 2. Loose prints. A paragraph that holds only one image becomes a photo
 *    print. The image title (the part in quotes) is its handwritten caption:
 *      ![Alt text](/photos/river.jpg "summer, by the river")
 */

const NOTE = /\{\{\s*note:([\w-]+)\s*\}\}/g;

const escape = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function walk(node, fn, parent = null, index = 0) {
  fn(node, parent, index);
  if (node.children) {
    // copy, because fn may replace children
    for (let i = 0; i < node.children.length; i++) walk(node.children[i], fn, node, i);
  }
}

export function remarkNotebook() {
  return (tree, file) => {
    const fm = file.data?.astro?.frontmatter ?? {};
    const notes = new Map((fm.marginNotes ?? []).map((n) => [n.id, n.text]));
    let count = 0;

    // 1. margin notes inside text nodes
    walk(tree, (node, parent, index) => {
      if (node.type !== 'text' || !parent || !NOTE.test(node.value)) return;
      NOTE.lastIndex = 0;
      const parts = [];
      let last = 0;
      for (const m of node.value.matchAll(NOTE)) {
        if (m.index > last) parts.push({ type: 'text', value: node.value.slice(last, m.index) });
        const text = notes.get(m[1]);
        if (text === undefined) {
          file.message(`Margin note "${m[1]}" is used in the text but missing from marginNotes.`);
        } else {
          count++;
          parts.push({
            type: 'html',
            value: `<span class="margin-note hand" role="note" id="note-${escape(m[1])}">${escape(text)}</span>`,
          });
        }
        last = m.index + m[0].length;
      }
      if (last < node.value.length) parts.push({ type: 'text', value: node.value.slice(last) });
      parent.children.splice(index, 1, ...parts);
    });

    // 2. a paragraph with only an image → a loose print
    let photo = 0;
    walk(tree, (node, parent, index) => {
      if (node.type !== 'paragraph' || !parent) return;
      const kids = node.children.filter((c) => !(c.type === 'text' && !c.value.trim()));
      if (kids.length !== 1 || kids[0].type !== 'image') return;
      const img = kids[0];
      photo++;
      const caption = img.title
        ? `<figcaption class="hand">${escape(img.title)}</figcaption>`
        : '';
      parent.children[index] = {
        type: 'html',
        value:
          `<figure class="essay-photo ${photo % 2 ? 'lean-left' : 'lean-right'}">` +
          `<span class="print ${photo % 2 ? 'cornered' : 'taped'}"><img src="${escape(img.url)}" alt="${escape(img.alt ?? '')}" loading="lazy" decoding="async" /></span>` +
          caption +
          `</figure>`,
      };
    });

    void count;
  };
}
