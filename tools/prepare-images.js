const sharp = require('C:/Users/elain/imgtool/node_modules/sharp');
const path = require('path');
const fs = require('fs');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'images', 'source');
const OUT = path.join(ROOT, 'images');

const shots = [
  ['home.png', 'ardraw-home.webp'],
  ['templates.png', 'ardraw-templates.webp'],
  ['ar-trace.png', 'ardraw-trace.webp'],
  ['choose-style.png', 'ardraw-styles.webp'],
  ['free-draw.png', 'ardraw-draw.webp'],
  ['ar-trace-photo.png', 'ardraw-trace-photo.webp'],
  ['drawing-modes.png', 'ardraw-modes.webp'],
  ['draw-screen.png', 'ardraw-screen.webp'],
];

const templateRows = [
  { y: 418, names: ['anatomy-eye-study', 'anatomy-eye', 'anatomy-legs'] },
  { y: 922, names: ['cute-panda', 'cute-shiba', 'cute-puppy'] },
  { y: 1423, names: ['animal-dog', 'animal-golden', 'animal-kitten'] },
  { y: 1924, names: ['people-woman-wind', 'people-woman-bob', 'people-boy'] },
];
const cols = [80, 452, 824];

const styles = ['style-original', 'style-sketch', 'style-watercolor', 'style-lineart'];
const styleXs = [68, 358, 645, 932];

// Later category screenshots. Each row has three cards; the first card in every
// row carries a PRO badge, so only cards 2 and 3 are cropped.
const moreRows = [
  ['categories-1.png', 287, ['aesthetics-flower-face', 'aesthetics-orange-hair']],
  ['categories-1.png', 805, ['cars-race', 'cars-red-race']],
  ['categories-1.png', 1322, ['nature-mountain', 'nature-sunset']],
  ['categories-2.png', 217, ['architecture-bigben', 'architecture-pagoda']],
  ['categories-2.png', 734, ['basic-pc', 'basic-can']],
  ['categories-2.png', 1252, ['food-fruit', 'food-burger']],
  ['categories-2.png', 1763, ['object-pda', 'object-watch']],
];

(async () => {
  fs.mkdirSync(path.join(OUT, 'templates'), { recursive: true });

  for (const [src, dst] of shots) {
    await sharp(path.join(SRC, src))
      .resize({ width: 760 })
      .webp({ quality: 90 })
      .toFile(path.join(OUT, dst));
  }

  const thumbs = [];
  for (const row of templateRows) {
    for (let c = 0; c < 3; c++) {
      const name = row.names[c];
      // These two first cards carry a PRO badge over the artwork; crop lower.
      const badgeCard = name === 'cute-panda' || name === 'people-woman-wind';
      const top = row.y + 8 + (badgeCard ? 80 : 0);
      const height = badgeCard ? 235 : 315;
      const buf = await sharp(path.join(SRC, 'templates.png'))
        .extract({ left: cols[c] + 8, top, width: 279, height })
        .resize(520, badgeCard ? 438 : 588)
        .webp({ quality: 92 })
        .toFile(path.join(OUT, 'templates', name + '.webp'));
      thumbs.push({ name, buf });
    }
  }

  for (const [file, rowY, names] of moreRows) {
    for (let c = 0; c < 2; c++) {
      await sharp(path.join(SRC, file))
        .extract({ left: cols[c + 1] + 8, top: rowY + 8, width: 279, height: 315 })
        .resize(520, 588)
        .webp({ quality: 92 })
        .toFile(path.join(OUT, 'templates', names[c] + '.webp'));
    }
  }

  // contact sheet for visual verification
  const cellW = 220, cellH = 248;
  const composites = [];
  for (let i = 0; i < thumbs.length; i++) {
    const buf = await sharp(path.join(OUT, 'templates', thumbs[i].name + '.webp'))
      .resize(210, 237).toBuffer();
    composites.push({ input: buf, left: (i % 3) * cellW + 10, top: Math.floor(i / 3) * cellH + 10 });
  }
  await sharp({ create: { width: cellW * 3 + 20, height: cellH * 4 + 20, channels: 3, background: '#e9ebf2' } })
    .composite(composites)
    .png()
    .toFile(path.join(ROOT, 'tools', 'contact-templates.png'));

  for (let i = 0; i < styles.length; i++) {
    await sharp(path.join(SRC, 'choose-style.png'))
      .extract({ left: styleXs[i], top: 1975, width: 200, height: 210 })
      .resize(400, 420)
      .webp({ quality: 92 })
      .toFile(path.join(OUT, 'templates', styles[i] + '.webp'));
  }
  const styleCells = await Promise.all(styles.map(async (s) => {
    const buf = await sharp(path.join(OUT, 'templates', s + '.webp')).resize(200, 210).toBuffer();
    return { buf, s };
  }));
  await sharp({ create: { width: 4 * 210 + 10, height: 230, channels: 3, background: '#e9ebf2' } })
    .composite(styleCells.map((c, i) => ({ input: c.buf, left: i * 210 + 5, top: 5 })))
    .png()
    .toFile(path.join(ROOT, 'tools', 'contact-styles.png'));

  console.log('done');
})();
