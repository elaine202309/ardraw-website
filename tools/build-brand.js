const sharp = require('C:/Users/elain/imgtool/node_modules/sharp');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
// Final app icon: Pencil A — Color Pop Paper.
const primary = path.join(ROOT, 'brand', 'final', 'ArDraw-AppIcon.svg');

const jobs = [
  [primary, 'brand/final/ArDraw-AppIcon-1024.png', 1024],
  [primary, 'brand/ardraw-icon-1024.png', 1024],
  [primary, 'brand/ardraw-icon-512.png', 512],
  [primary, 'brand/ardraw-icon-180.png', 180],
  [primary, 'brand/ardraw-icon-64.png', 64],
  [primary, 'brand/ardraw-icon-32.png', 32],
  [primary, 'images/apple-touch-icon.png', 180],
  [primary, 'images/favicon-32.png', 32],
];

(async () => {
  for (const [src, out, size] of jobs) {
    await sharp(src)
      .resize(size, size)
      .flatten({ background: '#FFFFFF' })
      .removeAlpha()
      .png({ compressionLevel: 9 })
      .toFile(path.join(ROOT, out));
    console.log(out, size);
  }
  fs.copyFileSync(primary, path.join(ROOT, 'images/logo-mark.svg'));
  fs.copyFileSync(primary, path.join(ROOT, 'images/favicon.svg'));
  console.log('copied logo-mark.svg / favicon.svg');
})();
