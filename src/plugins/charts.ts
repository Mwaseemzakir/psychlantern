// Turns a fenced ```chart block in a post into an accessible bar chart. Sätteri mdast plugin.
//
//   ```chart
//   title: Average estimate of African countries in the UN
//   unit: %
//   max: 100
//   note: Tversky and Kahneman (1974).
//   Wheel stopped on 10 | 25
//   Wheel stopped on 65 | 45
//   ```
//
// `title`, `max` and `note` are required, `unit` is optional. Every number must also appear in the
// article and come from one of its sources. The build fails on a malformed block.
// Output depends only on the file being rendered, so the name needs no extra data (see CLAUDE.md).

import type { MdastPluginDefinition } from 'satteri';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function chartHtml(source: string, file: string): string {
  const fail = (why: string): never => {
    throw new Error(`Chart in ${file}: ${why}`);
  };
  const options: Record<string, string> = {};
  const rows: { label: string; value: number; text: string }[] = [];
  for (const line of source.split('\n').map((l) => l.trim()).filter(Boolean)) {
    const option = /^(title|unit|max|note):\s*(.+)$/.exec(line);
    if (option) {
      options[option[1]] = option[2];
      continue;
    }
    const [label, text] = line.split('|').map((part) => part.trim());
    const value = Number(text);
    if (!label || !text || !Number.isFinite(value) || value < 0) fail(`cannot read the row "${line}"`);
    rows.push({ label, value, text });
  }
  const max = Number(options.max);
  if (!options.title || !options.note || !(max > 0)) fail('title, note and a positive max are required');
  if (!rows.length) fail('no rows');
  if (rows.some((row) => row.value > max)) fail('a value is larger than max');

  const unit = options.unit === '%' ? '%' : options.unit ? ` ${options.unit}` : '';
  const bars = rows
    .map(
      ({ label, value, text }) =>
        `<li><span class="chart-label">${escape(label)}</span>` +
        `<span class="chart-value">${escape(text + unit)}</span>` +
        `<span class="chart-track" aria-hidden="true"><span style="width:${((value / max) * 100).toFixed(1)}%"></span></span></li>`,
    )
    .join('');
  return (
    `<figure class="chart not-prose"><figcaption>${escape(options.title)}</figcaption>` +
    `<ul role="list">${bars}</ul><p class="chart-note">${escape(options.note)}</p></figure>`
  );
}

export const charts: MdastPluginDefinition = {
  name: 'charts',
  code(node, ctx) {
    if (node.lang !== 'chart') return;
    const file = ctx.fileURL ? decodeURIComponent(ctx.fileURL.pathname) : 'unknown file';
    ctx.replaceNode(node, { type: 'html', value: chartHtml(node.value, file) });
  },
};
