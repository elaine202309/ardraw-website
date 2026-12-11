const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const src = fs.readFileSync(path.join(ROOT, 'brand/ardraw-icon-sketch.svg'), 'utf8');

const colorPopWashes = `
  <radialGradient gradientUnits="userSpaceOnUse" id="w1" cx="0" cy="0" r="1" gradientTransform="translate(250 220) scale(450)">
    <stop stop-color="#4F8DFF" stop-opacity=".5"/><stop offset="1" stop-color="#8FB8FF" stop-opacity="0"/>
  </radialGradient>
  <radialGradient gradientUnits="userSpaceOnUse" id="w2" cx="0" cy="0" r="1" gradientTransform="translate(800 800) scale(460)">
    <stop stop-color="#FF6FA5" stop-opacity=".45"/><stop offset="1" stop-color="#FF9DB6" stop-opacity="0"/>
  </radialGradient>
  <rect width="1024" height="1024" fill="url(#w1)"/>
  <rect width="1024" height="1024" fill="url(#w2)"/>
  <radialGradient gradientUnits="userSpaceOnUse" id="w3" cx="0" cy="0" r="1" gradientTransform="translate(770 230) scale(330)">
    <stop stop-color="#FFD166" stop-opacity=".38"/><stop offset="1" stop-color="#FFD166" stop-opacity="0"/>
  </radialGradient>
  <rect width="1024" height="1024" fill="url(#w3)"/>
`;

const watercolorWashes = `
  <radialGradient gradientUnits="userSpaceOnUse" id="w1" cx="0" cy="0" r="1" gradientTransform="translate(280 280) scale(370)">
    <stop stop-color="#4F8DFF" stop-opacity=".6"/><stop offset="1" stop-color="#6FA8FF" stop-opacity="0"/>
  </radialGradient>
  <radialGradient gradientUnits="userSpaceOnUse" id="w2" cx="0" cy="0" r="1" gradientTransform="translate(750 300) scale(380)">
    <stop stop-color="#A855F7" stop-opacity=".55"/><stop offset="1" stop-color="#A78BFA" stop-opacity="0"/>
  </radialGradient>
  <radialGradient gradientUnits="userSpaceOnUse" id="w3" cx="0" cy="0" r="1" gradientTransform="translate(330 770) scale(350)">
    <stop stop-color="#FF6B8A" stop-opacity=".5"/><stop offset="1" stop-color="#FF8FA3" stop-opacity="0"/>
  </radialGradient>
  <radialGradient gradientUnits="userSpaceOnUse" id="w4" cx="0" cy="0" r="1" gradientTransform="translate(760 780) scale(310)">
    <stop stop-color="#FFC24B" stop-opacity=".42"/><stop offset="1" stop-color="#FFD166" stop-opacity="0"/>
  </radialGradient>
  <rect width="1024" height="1024" fill="url(#w1)"/>
  <rect width="1024" height="1024" fill="url(#w2)"/>
  <rect width="1024" height="1024" fill="url(#w3)"/>
  <rect width="1024" height="1024" fill="url(#w4)"/>
`;

const variants = [
  {
    name: 'lively-colorpop',
    bg: ['#FFFFFF', '#FFFBF2', '#FFF4E6'],
    glow: ['#FFFFFF', '.55'],
    mark: 'url(#mark)',
    insertGradient: `
    <linearGradient id="mark" x1="280" y1="240" x2="770" y2="800" gradientUnits="userSpaceOnUse">
      <stop stop-color="#2F6BFF"/><stop offset=".52" stop-color="#7C3AED"/><stop offset="1" stop-color="#FF5C8A"/>
    </linearGradient>`,
    washes: colorPopWashes,
    dots: '',
    facet: '#FFD1E0',
    facet2: '#D6E4FF',
    cut: '#C9B6FF',
    band: '#FFC24B',
    graphite: '#1B1430',
    grain: '.03',
  },
  {
    name: 'lively-watercolor',
    bg: ['#FFFFFF', '#FFFBF2', '#FFF3E4'],
    glow: ['#FFFFFF', '.6'],
    mark: '#1E2238',
    insertGradient: '',
    washes: watercolorWashes,
    dots: '',
    facet: '#B9B2A1',
    facet2: '#C9C2B1',
    cut: '#9C9585',
    band: '#FF5C8A',
    graphite: '#15131F',
    grain: '.03',
  },
  {
    name: 'lively-sunset',
    bg: ['#3D5BFF', '#8B5CF6', '#FF6B8A'],
    glow: ['#FFE6C7', '.22'],
    mark: '#fff',
    insertGradient: '',
    washes: '',
    dots: '',
    facet: '#FFE0C2',
    facet2: '#FFD1E8',
    cut: '#FFC2D8',
    band: '#FFD166',
    graphite: '#3A1530',
    grain: '.09',
  },
];

for (const v of variants) {
  let s = src;

  s = s.replace('stop-color="#3D5BFF"', `stop-color="${v.bg[0]}"`);
  s = s.replace('offset=".52" stop-color="#6247F0"', `offset=".52" stop-color="${v.bg[1]}"`);
  s = s.replace('offset="1" stop-color="#7C3AED"', `offset="1" stop-color="${v.bg[2]}"`);
  s = s.replace('stop-color="#fff" stop-opacity=".24"', `stop-color="${v.glow[0]}" stop-opacity="${v.glow[1]}"`);

  if (v.insertGradient) s = s.replace('  </defs>', v.insertGradient + '\n  </defs>');

  if (v.washes) {
    s = s.replace('  <rect width="1024" height="1024" fill="url(#glow)"/>', '  <rect width="1024" height="1024" fill="url(#glow)"/>\n' + v.washes);
  }

  if (v.dots) {
    const dots = `  <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse">
    <circle cx="2" cy="2" r="1.7" fill="${v.dots}" opacity=".07"/>
  </pattern>
  <rect width="1024" height="1024" fill="url(#dots)"/>

`;
    s = s.replace('  <rect width="1024" height="1024" filter="url(#grain)" opacity=".09"/>', dots + '  <rect width="1024" height="1024" filter="url(#grain)" opacity=".09"/>');
  }

  s = s.replace('  <rect width="1024" height="1024" filter="url(#grain)" opacity=".09"/>', `  <rect width="1024" height="1024" filter="url(#grain)" opacity="${v.grain}"/>`);

  s = s.split('#fff').join(v.mark);
  s = s.split('#DCD7FF').join(v.facet);
  s = s.split('#E4E0FF').join(v.facet2);
  s = s.split('#CFC8FF').join(v.cut);
  s = s.split('#6247F0').join(v.band);
  s = s.split('#2A1A66').join(v.graphite);

  fs.writeFileSync(path.join(ROOT, `brand/ardraw-icon-${v.name}.svg`), s);
  console.log('wrote', v.name);
}
