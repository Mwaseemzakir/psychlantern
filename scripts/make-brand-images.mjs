// Generates the brand images: the default social image (public/og-default.png) and the logo
// (public/logo.png). Run with: node scripts/make-brand-images.mjs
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

