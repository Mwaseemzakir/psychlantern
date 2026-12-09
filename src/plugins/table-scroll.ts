// Wraps every Markdown table in <div class="table-scroll"> (styled in global.css), so a table wider
// than a phone screen scrolls sideways inside its own box instead of widening the whole page.
// Tables that fit look exactly as before. This is a Sätteri hast plugin, like ad-slots.ts.
//
// The wrapper gets no tabindex: current Chrome and Firefox make an overflowing box keyboard-scrollable
// by themselves, and a tab stop on every table would be noise on desktop, where none of them overflow.
//
// Its output depends only on the file being rendered, so the name needs no extra data (see CLAUDE.md).

import type { HastPluginDefinition } from 'satteri';

export const tableScroll: HastPluginDefinition = {
  name: 'table-scroll',
  element: {
    filter: ['table'],
    visit(node, ctx) {
      ctx.wrapNode(node, { type: 'element', tagName: 'div', properties: { className: ['table-scroll'] }, children: [] });
    },
  },
};
