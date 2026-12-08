// Generates placeholder images: the default social image, the logo and one
// hero image per sample post. Run with: node scripts/make-placeholder-images.mjs
// Replace these with real images before launch.
import { readdirSync } from 'node:fs';
import sharp from 'sharp';

const BG = '#1c1917';
const ACCENT = '#fbbf24';
const LIGHT = '#fafaf9';

const lantern = (x, y, s) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <path d="M12 4h8M16 4v3" stroke="${LIGHT}" stroke-width="2" stroke-linecap="round" fill="none"/>
    <rect x="9" y="7" width="14" height="19" rx="4" fill="none" stroke="${LIGHT}" stroke-width="2"/>
    <path d="M16 12c2.2 2.4 2.6 4.4 1.2 6.2a1.6 1.6 0 0 1-2.4 0c-1.4-1.8-1-3.8 1.2-6.2Z" fill="${ACCENT}"/>
    <path d="M11 28h10" stroke="${LIGHT}" stroke-width="2" stroke-linecap="round"/>
  </g>`;

const font = `font-family="Segoe UI, Helvetica, Arial, sans-serif"`;

async function svgTo(file, svg, format = 'png') {
  await sharp(Buffer.from(svg))[format]({ quality: 85 }).toFile(file);
  console.log('wrote', file);
}

await svgTo(
  'public/og-default.png',
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="${BG}"/>
    <circle cx="1000" cy="120" r="260" fill="${ACCENT}" opacity="0.08"/>
    ${lantern(90, 170, 5)}
    <text x="300" y="300" ${font} font-size="88" font-weight="700" fill="${LIGHT}">PsychLantern</text>
    <text x="304" y="370" ${font} font-size="36" fill="#d6d3d1">Shining light on how the mind works</text>
  </svg>`,
);

await svgTo(
  'public/logo.png',
  `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
    <rect width="512" height="512" rx="96" fill="${BG}"/>${lantern(64, 56, 12)}
  </svg>`,
);

// One soft abstract hero per sample post folder.
const hues = ['#b45309', '#0f766e', '#7c3aed', '#be123c', '#1d4ed8', '#4d7c0f'];
const posts = readdirSync('src/content/posts');
for (const [i, slug] of posts.entries()) {
  const hue = hues[i % hues.length];
  await svgTo(
    `src/content/posts/${slug}/hero.jpg`,
    `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hue}"/><stop offset="1" stop-color="${BG}"/></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#g)"/>
      <circle cx="${400 + i * 150}" cy="${300 + (i % 3) * 80}" r="320" fill="${LIGHT}" opacity="0.07"/>
      <circle cx="${1200 - i * 90}" cy="620" r="220" fill="${ACCENT}" opacity="0.10"/>
      ${lantern(720, 330, 5)}
    </svg>`,
    'jpeg',
  );
}
