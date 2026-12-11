const fs = require('fs');
const path = require('path');
const QRCode = require('C:/Users/elain/imgtool/node_modules/qrcode');

const url = 'https://apps.apple.com/us/app/ar-draw-paint-sketch/id6839998495';
const out = path.join(__dirname, '..', 'images', 'qr-appstore.svg');

QRCode.toString(url, {
  type: 'svg',
  errorCorrectionLevel: 'H',
  margin: 2,
  color: { dark: '#23273D', light: '#FFFFFF' },
}).then((svg) => {
  fs.writeFileSync(out, svg);
  console.log('wrote', out, svg.length, 'bytes');
});
