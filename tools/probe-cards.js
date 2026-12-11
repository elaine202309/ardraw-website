const sharp = require('C:/Users/elain/imgtool/node_modules/sharp');

(async () => {
  const { data, info } = await sharp('images/source/templates.png')
    .removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  console.log('size', width, height, 'channels', channels);

  function bright(x, y) {
    const i = (y * width + x) * channels;
    return Math.min(data[i], data[i + 1], data[i + 2]);
  }
  function runsAtY(y, threshold = 250) {
    const runs = [];
    let start = null;
    for (let x = 0; x < width; x++) {
      const b = bright(x, y) >= threshold;
      if (b && start === null) start = x;
      if (!b && start !== null) { if (x - start > 30) runs.push([start, x - 1]); start = null; }
    }
    if (start !== null && width - start > 30) runs.push([start, width - 1]);
    return runs;
  }
  function runsAtX(x, threshold = 250) {
    const runs = [];
    let start = null;
    for (let y = 0; y < height; y++) {
      const b = bright(x, y) >= threshold;
      if (b && start === null) start = y;
      if (!b && start !== null) { if (y - start > 30) runs.push([start, y - 1]); start = null; }
    }
    if (start !== null && height - start > 30) runs.push([start, height - 1]);
    return runs;
  }

  for (const y of [400, 430, 470, 560, 640, 700, 900, 950, 1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300, 2400]) {
    console.log('y', y, 'bright runs', JSON.stringify(runsAtY(y)));
  }
  console.log('--- vertical at card centers ---');
  for (const x of [110, 230, 470, 600, 840, 970]) {
    console.log('x', x, 'bright runs', JSON.stringify(runsAtX(x)));
  }
})();
