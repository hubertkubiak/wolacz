// Generates assets/banner.svg, assets/banner-dark.svg and assets/logo.svg.
// Usage: node scripts/banner.mjs
import { mkdirSync, writeFileSync } from 'node:fs';

const THEMES = {
  light: {
    bg: '#ffffff',
    border: '#d0d7de',
    text: '#1f2328',
    muted: '#656d76',
    red: '#d4213d',
    bubbleStroke: '#d0d7de',
  },
  dark: {
    bg: '#0d1117',
    border: '#30363d',
    text: '#e6edf3',
    muted: '#8d96a0',
    red: '#ff5a6e',
    bubbleStroke: '#30363d',
  },
};

const EXAMPLES = [
  ['Tomek', 'Tomku'],
  ['Hubert', 'Hubercie'],
  ['Kasia', 'Kasiu'],
];

const FONT =
  "ui-sans-serif, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

// Speech bubble in a 64×64 box; top half white, bottom half red (Polish flag).
const BUBBLE =
  'M16 6H48A12 12 0 0 1 60 18V34A12 12 0 0 1 48 46H30L18 58V46H16A12 12 0 0 1 4 34V18A12 12 0 0 1 16 6Z';

function bubble(id, t, transform) {
  return `<g transform="${transform}">
    <clipPath id="${id}"><path d="${BUBBLE}"/></clipPath>
    <g clip-path="url(#${id})">
      <rect x="0" y="0" width="64" height="26" fill="#ffffff"/>
      <rect x="0" y="26" width="64" height="38" fill="#d4213d"/>
    </g>
    <path d="${BUBBLE}" fill="none" stroke="${t.bubbleStroke}" stroke-width="1.5"/>
  </g>`;
}

function banner(t) {
  const slots = EXAMPLES.map(
    ([nominative, vocative], i) => `
    <g class="slot slot${i + 1}">
      <text x="565" y="300" text-anchor="end" fill="${t.muted}">${nominative}</text>
      <text x="600" y="298" text-anchor="middle" fill="${t.muted}">→</text>
      <text x="635" y="300" fill="${t.text}">Cześć, <tspan fill="${t.red}" font-weight="700">${vocative}</tspan>!</text>
    </g>`,
  ).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 360" width="1200" height="360" role="img" aria-labelledby="title desc">
  <title id="title">wolacz</title>
  <desc id="desc">Cześć, Tomku! — Polish first names in the vocative case. Tomek becomes Tomku, Hubert becomes Hubercie, Kasia becomes Kasiu.</desc>
  <style>
    .slot { opacity: 0; animation: cycle 9s infinite; }
    .slot2 { animation-delay: 3s; }
    .slot3 { animation-delay: 6s; }
    @keyframes cycle {
      0% { opacity: 0; transform: translateY(10px); }
      5%, 28% { opacity: 1; transform: translateY(0); }
      33%, 100% { opacity: 0; transform: translateY(-10px); }
    }
    @media (prefers-reduced-motion: reduce) {
      .slot { animation: none; }
      .slot1 { opacity: 1; }
    }
  </style>
  <rect x="1" y="1" width="1198" height="358" rx="24" fill="${t.bg}" stroke="${t.border}" stroke-width="2"/>
  ${bubble('bubble', t, 'translate(568 28)')}
  <g font-family="${FONT}">
    <text x="600" y="168" text-anchor="middle" font-size="84" font-weight="800" fill="${t.text}" letter-spacing="-2">wolacz</text>
    <text x="600" y="214" text-anchor="middle" font-size="26" fill="${t.muted}">Polish first names in the vocative case <tspan fill="${t.red}">(wołacz)</tspan></text>
    <g font-size="40">${slots}
    </g>
  </g>
</svg>
`;
}

function logo() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="128" height="128" role="img" aria-label="wolacz logo">
  ${bubble('logo-bubble', THEMES.light, 'translate(0 2)')}
</svg>
`;
}

mkdirSync('assets', { recursive: true });
writeFileSync('assets/banner.svg', banner(THEMES.light));
writeFileSync('assets/banner-dark.svg', banner(THEMES.dark));
writeFileSync('assets/logo.svg', logo());
console.log('Wrote assets/banner.svg, assets/banner-dark.svg, assets/logo.svg');
