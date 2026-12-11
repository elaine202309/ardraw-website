const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const src = fs.readFileSync(path.join(ROOT, 'brand/ardraw-icon-sketch.svg'), 'utf8');

const variants = [
  {
    name: 'ink',
    bg: ['#18203C', '#0E1326', '#070A12'],
    glow: ['#8B6CFF', '.3'],
    mark: '#fff',
    facet: '#DCD7FF',
    facet2: '#E4E0FF',
    cut: '#CFC8FF',
    band: '#9B8BFF',
    graphite: '#6A5AA8',
    dots: false,
  },
  {
    name: 'paper',
    bg: ['#FCF8F0', '#F5EDDF', '#EDE2CF'],
    glow: ['#FFFFFF', '.55'],
    mark: '#23273D',
    facet: '#B9B2A1',
    facet2: '#C9C2B1',
    cut: '#9C9585',
    band: '#5B4BE0',
    graphite: '#15131F',
    dots: true,
  },
  {
    name: 'mist',
    bg: ['#F4F6FF', '#E9EDFF', '#DDE3FF'],
    glow: ['#FFFFFF', '.6'],
    mark: '#2B2A63',
    facet: '#B9B4E3',
    facet2: '#C9C5EA',
    cut: '#9C96C9',
    band: '#6247F0',
    graphite: '#171329',
    dots: false,
  },
];

for (const v of variants) {
  let s = src;

  // background gradient
  s = s.replace('stop-color="#3D5BFF"', `stop-color="${v.bg[0]}"`);
  s = s.replace('offset=".52" stop-color="#6247F0"', `offset=".52" stop-color="${v.bg[1]}"`);
  s = s.replace('offset="1" stop-color="#7C3AED"', `offset="1" stop-color="${v.bg[2]}"`);

  // glow (use a non-#fff token so the mark recolor does not touch it)
  s = s.replace('stop-color="#fff" stop-opacity=".24"', `stop-color="${v.glow[0]}" stop-opacity="${v.glow[1]}"`);

  // optional dot grid, under the grain
  if (v.dots) {
    const grid = `  <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse">
    <circle cx="2" cy="2" r="1.7" fill="${v.mark}" opacity=".09"/>
  </pattern>
  <rect width="1024" height="1024" fill="url(#dots)"/>

`;
    s = s.replace('  <rect width="1024" height="1024" filter="url(#grain)" opacity=".09"/>', grid + '  <rect width="1024" height="1024" filter="url(#grain)" opacity=".09"/>');
  }

  // mark and detail colors
  s = s.split('#fff').join(v.mark);
  s = s.split('#DCD7FF').join(v.facet);
  s = s.split('#E4E0FF').join(v.facet2);
  s = s.split('#CFC8FF').join(v.cut);
  s = s.split('#6247F0').join(v.band);
  s = s.split('#2A1A66').join(v.graphite);

  fs.writeFileSync(path.join(ROOT, `brand/ardraw-icon-${v.name}.svg`), s);
  console.log('wrote', v.name);
}
