const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const file = path.join(ROOT, 'how-to-use.html');
let s = fs.readFileSync(file, 'utf8');

function rep(a, b) {
  if (!s.includes(a)) throw new Error('missing: ' + a.slice(0, 80));
  s = s.split(a).join(b);
}

rep('<title>How to Use AR Draw: Paint &amp; Sketch — AR Tracing Guide</title>', '<title>How to Use AR Draw: Paint &amp; Sketch — Drawing Modes &amp; Tracing Guide</title>');
rep('<meta name="description" content="A step-by-step guide to AR Draw: Paint &amp; Sketch — choose a template or import a photo, prop up your iPhone, align the overlay and trace on paper. Includes tips and troubleshooting.">', '<meta name="description" content="A step-by-step guide to AR Draw: Paint &amp; Sketch — choose a template or import a photo, pick Draw with Camera or Draw with Screen, align the reference and trace on paper. Includes tips and troubleshooting.">');
rep('<meta property="og:title" content="How to Use AR Draw: Paint &amp; Sketch — AR Tracing Guide">', '<meta property="og:title" content="How to Use AR Draw: Paint &amp; Sketch — Drawing Modes &amp; Tracing Guide">');
rep('<p>From choosing a template to your first pencil line — plus the small setup details that make AR tracing easier.</p>', '<p>From choosing a reference and a drawing mode to your first pencil line — plus the small setup details that make tracing easier.</p>');

const howto = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to use AR Draw: Paint & Sketch",
  "description": "Use Draw with Camera or Draw with Screen to trace a template or photo on paper.",
  "totalTime": "PT5M",
  "tool": [
    { "@type": "HowToTool", "name": "iPhone with AR Draw" },
    { "@type": "HowToTool", "name": "Paper" },
    { "@type": "HowToTool", "name": "Pencil" },
    { "@type": "HowToTool", "name": "Phone stand (for Draw with Camera)" }
  ],
  "step": [
    { "@type": "HowToStep", "name": "Choose a reference and a mode", "text": "Choose a template or import a photo, then pick Draw with Camera or Draw with Screen." },
    { "@type": "HowToStep", "name": "Set up your workspace", "text": "For Draw with Camera, prop the iPhone above the paper. For Draw with Screen, keep the phone in front of you; no camera or stand is used." },
    { "@type": "HowToStep", "name": "Draw with Camera", "text": "Point the camera at your paper and adjust zoom, opacity and rotation. Use the grid for proportions and lock the screen when it is set." },
    { "@type": "HowToStep", "name": "Trace the drawing", "text": "Follow the lines with a pencil, starting with the largest shapes before adding details." },
    { "@type": "HowToStep", "name": "Draw with Screen", "text": "Use a full-screen reference with the display bright and awake. No camera is used. Adjust opacity, rotation and grid, then lock the screen and trace." },
    { "@type": "HowToStep", "name": "Finish by eye", "text": "Lift the phone, refine the drawing, add shading and erase any guide marks." }
  ]
}
</script>`;
s = s.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, howto);

const block = `<div class="callout">
        <strong>Quick version</strong>
        <p>Pick a template or import a photo, choose Draw with Camera or Draw with Screen, adjust the reference, then trace. The setup takes about a minute.</p>
      </div>

      <nav class="toc" aria-label="On this page">
        <strong>On this page</strong>
        <ol>
          <li><a href="#template">Choose a reference and mode</a></li>
          <li><a href="#setup">Set up your workspace</a></li>
          <li><a href="#camera">Draw with Camera</a></li>
          <li><a href="#trace">Trace the drawing</a></li>
          <li><a href="#screen">Draw with Screen</a></li>
          <li><a href="#finish">Finish by eye</a></li>
          <li><a href="#import">Import your own photo</a></li>
          <li><a href="#free-draw">Free Draw</a></li>
          <li><a href="#tips">Tips and troubleshooting</a></li>
        </ol>
      </nav>

      <div class="guide-step" id="template">
        <span class="num" aria-hidden="true">01</span>
        <div>
          <h2>Choose a reference and a mode</h2>
          <p>Open AR Draw and browse the template library by subject: Anatomy, Cute, Animals, People, Aesthetics, Cars, Nature, Architecture, Basic, Food and Object. Use the search field at the top of the home screen to look for a template.</p>
          <p>Tap a template or <strong>Import Photo</strong>, then choose <strong>Draw with Camera</strong> or <strong>Draw with Screen</strong>. On imports, preview Sketch, Watercolor and Line Art to find the clearest lines.</p>
          <figure class="figure">
            <div class="phone">
              <img src="images/ardraw-modes.webp" width="760" height="1649" loading="lazy" alt="Choose a Drawing Mode screen with Draw with Camera and Draw with Screen">
            </div>
            <figcaption>Pick Draw with Camera or Draw with Screen after choosing a reference.</figcaption>
          </figure>
        </div>
      </div>

      <div class="guide-step" id="setup">
        <span class="num" aria-hidden="true">02</span>
        <div>
          <h2>Set up your workspace</h2>
          <p>The setup depends on the mode:</p>
          <ul>
            <li><strong>Draw with Camera</strong> — put your paper on a flat, stable surface and prop the iPhone above it so the rear camera looks straight down. A phone stand, tripod or stack of books all work.</li>
            <li><strong>Draw with Screen</strong> — keep the phone in front of you, or wherever you can see the screen comfortably. No camera, stand or special lighting is needed; the display stays bright and awake.</li>
          </ul>
          <p>For camera mode, keep the phone roughly 20–30 cm above the page, parallel to the table, and avoid casting a shadow over the paper.</p>
        </div>
      </div>

      <div class="guide-step" id="camera">
        <span class="num" aria-hidden="true">03</span>
        <div>
          <h2>Draw with Camera</h2>
          <p>With Draw with Camera (AR Tracing) open, point the camera at your paper. The reference appears on the live view; adjust it until the drawing sits where you want it on the page:</p>
          <ul>
            <li><strong>Zoom</strong> — switch between 0.5x, 1x and 2x to change the size of the reference.</li>
            <li><strong>Opacity</strong> — use the slider to make the lines stronger or softer. 25% is a good starting point; raise it if the lines are hard to see.</li>
            <li><strong>Rotate</strong> — turn the reference to match the angle of your paper.</li>
            <li><strong>Reset</strong> — return the overlay to its starting position.</li>
            <li><strong>Change</strong> — swap to a different template without leaving the camera.</li>
            <li><strong>Grid</strong> — turn on the grid to check proportions and alignment.</li>
            <li><strong>Lock</strong> — freeze the controls once everything is set, so a stray tap does not move the reference.</li>
          </ul>
          <p>There is also a torch button for dim rooms and a timer that starts when you begin tracing.</p>
          <figure class="figure">
            <div class="phone">
              <img src="images/ardraw-trace-photo.webp" width="760" height="1649" loading="lazy" alt="A photo reference overlaid on a sheet of paper in Draw with Camera">
            </div>
            <figcaption>Draw with Camera: an imported photo projected over the paper, with the zoom and opacity controls below.</figcaption>
          </figure>
        </div>
      </div>

      <div class="guide-step" id="trace">
        <span class="num" aria-hidden="true">04</span>
        <div>
          <h2>Trace the drawing</h2>
          <p>In either mode, start with the largest shapes and the main outlines. Work slowly, keep your pencil relaxed and check the reference every few lines — it is easier to correct a small drift early than at the end.</p>
          <ul>
            <li>Trace the outside silhouette first, then move to internal details.</li>
            <li>Do not press too hard. Light guide lines are easier to erase and refine later.</li>
            <li>If the reference is busy, lower the opacity slightly and focus on one area at a time.</li>
            <li>Use the timer to see how long the piece takes. There is no right pace.</li>
          </ul>
          <figure class="figure">
            <div class="phone">
              <img src="images/ardraw-trace.webp" width="760" height="1649" loading="lazy" alt="Draw with Camera view with a dog template, zoom controls, opacity slider, rotate, reset and change buttons">
            </div>
            <figcaption>Zoom, opacity, rotate, reset and change stay within reach while you trace.</figcaption>
          </figure>
        </div>
      </div>

      <div class="guide-step" id="screen">
        <span class="num" aria-hidden="true">05</span>
        <div>
          <h2>Draw with Screen</h2>
          <p>Choose <strong>Draw with Screen</strong> from the mode screen. The reference fills the display and the screen stays bright and awake, so you can work from a full-screen reference without setting up the camera. No camera or stand is used.</p>
          <ul>
            <li><strong>Opacity</strong> — adjust the slider to make the lines stronger or softer.</li>
            <li><strong>Rotate, Reset and Change</strong> — turn the reference, return it to its starting position, or swap the template.</li>
            <li><strong>Grid, Lock and Timer</strong> — check proportions, freeze the controls while you draw, and track your session.</li>
          </ul>
          <figure class="figure">
            <div class="phone">
              <img src="images/ardraw-screen.webp" width="760" height="1649" loading="lazy" alt="Draw with Screen mode showing a full-screen dog line art with opacity, rotate, reset and change controls">
            </div>
            <figcaption>Draw with Screen: a full-screen reference with the display kept bright and awake.</figcaption>
          </figure>
        </div>
      </div>

      <div class="guide-step" id="finish">
        <span class="num" aria-hidden="true">06</span>
        <div>
          <h2>Finish by eye</h2>
          <p>When the main lines are down, put the phone aside and look at the drawing on its own. This is where the piece stops being a copy of the reference:</p>
          <ul>
            <li>Strengthen the lines you want to keep and erase construction marks.</li>
            <li>Add shading, texture or color from the photo or from your imagination.</li>
            <li>Correct small proportions by eye — a little variation is what makes the drawing yours.</li>
            <li>Use the capture button if you want to save the camera setup, or share the finished sketch from Free Draw.</li>
          </ul>
        </div>
      </div>

      <div class="guide-step" id="import">
        <span class="num" aria-hidden="true">07</span>
        <div>
          <h2>Import your own photo</h2>
          <p>Tap <strong>Import Photo</strong> on the home screen, choose an image from your library, then preview it in four versions:</p>
          <ul>
            <li><strong>Original</strong> — the photo as it is.</li>
            <li><strong>Sketch</strong> — pencil-style shading.</li>
            <li><strong>Watercolor</strong> — a softer, painterly look.</li>
            <li><strong>Line Art</strong> — clean outlines with the least visual noise.</li>
          </ul>
          <p>Line Art is usually the easiest to trace. Pick a version and tap <strong>Use</strong> to continue to the drawing screen, then choose Draw with Camera or Draw with Screen.</p>
          <figure class="figure">
            <div class="phone">
              <img src="images/ardraw-styles.webp" width="760" height="1649" loading="lazy" alt="Choose Style screen with Original, Sketch, Watercolor and Line Art previews of a dog photo">
            </div>
            <figcaption>Choose Style previews the photo before you choose a drawing mode.</figcaption>
          </figure>
          <p>For best results, choose a photo with a clear subject and simple background. A busy scene becomes a busy line drawing.</p>
        </div>
      </div>

      <div class="guide-step" id="free-draw">
        <span class="num" aria-hidden="true">08</span>
        <div>
          <h2>Free Draw</h2>
          <p><strong>Free Draw</strong> is a blank canvas for painting or sketching when you do not want a reference. Pick a color from the palette, adjust the brush size with the slider, and use the eraser when you need it. Undo and clear are at the top of the canvas, and the share button exports your sketch.</p>
          <p>Free Draw is separate from the two tracing modes: use it to sketch a rough idea on screen, then trace a cleaner version with Draw with Camera or Draw with Screen.</p>
        </div>
      </div>

`;
s = s.replace(/<div class="callout">[\s\S]*?(?=      <div class="guide-step" id="tips">)/, block);
s = s.replace(/(<div class="guide-step" id="tips">\s*<span class="num" aria-hidden="true">)08(<\/span>)/, function (m, a, b) { return a + '09' + b; });

const lastTip = `<div class="tip">
              <h3>The paper keeps sliding</h3>
              <p>Tape the corners down or use a cutting mat. A stable page makes the overlay much easier to follow.</p>
            </div>`;
const extraTips = `<div class="tip">
              <h3>Draw with Screen dims</h3>
              <p>Draw with Screen keeps the display awake while it is open. If the screen still dims, check Auto-Lock and Low Power Mode in iOS Settings.</p>
            </div>
            <div class="tip">
              <h3>Draw with Screen vs Free Draw</h3>
              <p>Draw with Screen traces a reference; Free Draw is a blank canvas for drawing on the screen.</p>
            </div>`;
if (!s.includes(lastTip)) throw new Error('last tip not found');
s = s.replace(lastTip, lastTip + '\n            ' + extraTips);
s = s.replace('turn on the torch in AR Tracing', 'turn on the torch in Draw with Camera');
s = s.replace('The phone is tilted. Keep it parallel to the table and use Rotate to correct the angle of the reference.', 'In Draw with Camera, the phone is tilted. Keep it parallel to the table and use Rotate to correct the angle of the reference.');

fs.writeFileSync(file, s);
console.log('guide updated');
