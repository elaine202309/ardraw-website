const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const file = path.join(ROOT, 'index.html');
let s = fs.readFileSync(file, 'utf8');

function rep(a, b) {
  if (!s.includes(a)) throw new Error('missing: ' + a.slice(0, 80));
  s = s.split(a).join(b);
}

rep('AR Draw: Paint &amp; Sketch turns your iPhone into an AR drawing projector. Pick a template or import a photo, place your paper under the camera, and follow every line with a real pencil.', 'AR Draw: Paint &amp; Sketch turns your iPhone into an AR drawing projector. Pick a template or import a photo, then trace with the camera — or switch to Draw with Screen for a full-screen reference.');

rep('<li><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>No printer needed</li>', '<li><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>Camera or screen mode</li>');

rep('<div class="hero-art" aria-label="AR Draw screenshots">', '<div class="hero-art" aria-label="AR Draw drawing modes">');
rep('<img src="images/ardraw-trace.webp" width="760" height="1649" alt="AR Tracing mode showing a line-art dog template over the camera view" fetchpriority="high">', '<img src="images/ardraw-screen.webp" width="760" height="1649" alt="Draw with Screen mode showing a full-screen line-art dog" fetchpriority="high">');
rep('<img src="images/ardraw-home.webp" width="760" height="1649" alt="AR Draw home screen with AR Tracing, Import Photo, Free Draw and template categories" fetchpriority="high">', '<img src="images/ardraw-modes.webp" width="760" height="1649" alt="Choose a Drawing Mode screen with Draw with Camera and Draw with Screen" fetchpriority="high">');

rep('<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/></svg>\n          <span><strong>25% opacity</strong><span>Adjust in AR Tracing</span></span>', '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3.5" width="16" height="13" rx="2.5"/><path d="M9 20.5h6M12 16.5v4"/></svg>\n          <span><strong>Screen mode</strong><span>No camera needed</span></span>');

rep('No tracing paper, no printer, no special equipment — just your phone, a sheet of paper and something to prop the phone up.', 'No tracing paper, no printer, no special equipment. Pick a reference, choose the camera or the screen, and trace with a pencil.');

rep('<h3>Choose a reference</h3>\n          <p>Browse templates by subject or import a photo from your library. On imports, preview Sketch, Watercolor and Line Art to find the clearest lines.</p>', '<h3>Choose a reference and a mode</h3>\n          <p>Browse templates by subject or import a photo from your library, then choose Draw with Camera or Draw with Screen. On imports, preview Sketch, Watercolor and Line Art to find the clearest lines.</p>');

rep('<h3>Set up your phone</h3>\n          <p>Lay your paper down and prop your iPhone above it. Open AR Tracing and adjust zoom, opacity and rotation until the reference lines up with the page.</p>', '<h3>Set up your workspace</h3>\n          <p>For Draw with Camera, lay your paper down and prop the iPhone above it. For Draw with Screen, keep the phone in front of you — no camera or stand is used.</p>');

rep('<h3>Trace and draw</h3>\n          <p>Follow the projected lines with a pencil. Lock the screen to avoid accidental taps, use the grid for proportions, and lift the phone when you are ready to finish by eye.</p>', '<h3>Trace and draw</h3>\n          <p>Follow the lines with a pencil. Adjust opacity and rotation, use the grid, lock the screen and set a timer in either mode. Lift the phone when you are ready to finish by eye.</p>');

rep('Phone stand or a stack of books', 'Phone stand (camera mode)');

rep('<h3>Live AR tracing</h3>\n          <p>See the reference on your camera feed, aligned with your paper. Adjust zoom, opacity and rotation in real time while you draw.</p>', '<h3>Draw with Camera</h3>\n          <p>Point the camera at your paper and trace the live overlay. Adjust zoom, opacity and rotation, and use the grid, screen lock and timer while you draw.</p>');

rep('<span class="feature-icon"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 10h16M10 4v16"/></svg></span>\n          <h3>Grid, lock and timer</h3>\n          <p>Keep proportions honest with the grid, lock the controls while you draw, and see how long each piece takes.</p>', '<span class="feature-icon"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="12.5" rx="2.5"/><path d="M9 20h6M12 16.5V20"/></svg></span>\n          <h3>Draw with Screen</h3>\n          <p>Use a full-screen reference while the display stays bright and awake. No camera or stand is used. Rotate, reset, change template, use the grid and lock the screen.</p>');

rep('<p>Pick a template, prop up your phone and trace your first picture tonight.</p>', '<p>Pick a template, choose Draw with Camera or Draw with Screen, and trace your first picture tonight.</p>');

const faqJson = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is AR Draw?",
      "acceptedAnswer": { "@type": "Answer", "text": "AR Draw: Paint & Sketch is an AR drawing app for iPhone. It projects a reference onto your paper through the camera in Draw with Camera, or shows it full-screen in Draw with Screen. You can use a ready-made template, import your own photo, or sketch in Free Draw." }
    },
    {
      "@type": "Question",
      "name": "How does AR tracing work?",
      "acceptedAnswer": { "@type": "Answer", "text": "Draw with Camera overlays the reference on the live camera view, aligned with your paper. Draw with Screen shows the reference full-screen and keeps the display bright and awake, with no camera. Adjust zoom, opacity and rotation, then trace the lines." }
    },
    {
      "@type": "Question",
      "name": "Do I need to print the template?",
      "acceptedAnswer": { "@type": "Answer", "text": "No. The template only appears on your phone screen. Your paper stays blank until you draw on it, which is what makes the method work." }
    },
    {
      "@type": "Question",
      "name": "Can I trace my own photos?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. Tap Import Photo, choose an image from your library, then pick Original, Sketch, Watercolor or Line Art before sending it to Draw with Camera or Draw with Screen." }
    },
    {
      "@type": "Question",
      "name": "What is Draw with Screen?",
      "acceptedAnswer": { "@type": "Answer", "text": "Draw with Screen shows a full-screen reference with the display bright and awake. No camera or stand is used. You can adjust opacity, rotate, reset or change the template, use the grid, lock the screen and set a timer." }
    },
    {
      "@type": "Question",
      "name": "What do I need besides the app?",
      "acceptedAnswer": { "@type": "Answer", "text": "An iPhone, paper and a pencil. Draw with Camera also needs something to hold the phone above the paper; Draw with Screen does not." }
    },
    {
      "@type": "Question",
      "name": "Can I draw without a template?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. Free Draw gives you a blank canvas with a color palette, adjustable brush size, eraser, undo and sharing. It is separate from the two tracing modes." }
    },
    {
      "@type": "Question",
      "name": "Does it work with any pencil?",
      "acceptedAnswer": { "@type": "Answer", "text": "Any ordinary pencil or pen works. The app provides the guide; the drawing happens on paper." }
    },
    {
      "@type": "Question",
      "name": "Where can I get help?",
      "acceptedAnswer": { "@type": "Answer", "text": "Email support@mxcode.com or visit the support page. Include your iPhone model, iOS version and a screenshot if something looks wrong." }
    }
  ]
}
</script>`;

s = s.replace(/<script type="application\/ld\+json">\s*\{\s*"@context": "https:\/\/schema.org",\s*"@type": "FAQPage"[\s\S]*?<\/script>/, faqJson);

const faqHtml = `<div class="faq reveal">
        <details class="faq-item">
          <summary>What is AR Draw?</summary>
          <p>AR Draw: Paint &amp; Sketch is an AR drawing app for iPhone. It projects a reference onto your paper through the camera in Draw with Camera, or shows it full-screen in Draw with Screen. You can use a ready-made template, import your own photo, or sketch in Free Draw.</p>
        </details>
        <details class="faq-item">
          <summary>How does AR tracing work?</summary>
          <p>Draw with Camera overlays the reference on the live camera view, aligned with your paper. Draw with Screen shows the reference full-screen and keeps the display bright and awake, with no camera. Adjust zoom, opacity and rotation, then trace the lines.</p>
        </details>
        <details class="faq-item">
          <summary>Do I need to print the template?</summary>
          <p>No. The template only appears on your phone screen. Your paper stays blank until you draw on it, which is what makes the method work.</p>
        </details>
        <details class="faq-item">
          <summary>Can I trace my own photos?</summary>
          <p>Yes. Tap Import Photo, choose an image from your library, then pick Original, Sketch, Watercolor or Line Art before sending it to Draw with Camera or Draw with Screen.</p>
        </details>
        <details class="faq-item">
          <summary>What is Draw with Screen?</summary>
          <p>Draw with Screen shows a full-screen reference with the display bright and awake. No camera or stand is used. You can adjust opacity, rotate, reset or change the template, use the grid, lock the screen and set a timer.</p>
        </details>
        <details class="faq-item">
          <summary>What do I need besides the app?</summary>
          <p>An iPhone, paper and a pencil. Draw with Camera also needs something to hold the phone above the paper; Draw with Screen does not.</p>
        </details>
        <details class="faq-item">
          <summary>Can I draw without a template?</summary>
          <p>Yes. Free Draw gives you a blank canvas with a color palette, adjustable brush size, eraser, undo and sharing. It is separate from the two tracing modes.</p>
        </details>
        <details class="faq-item">
          <summary>Does it work with any pencil?</summary>
          <p>Any ordinary pencil or pen works. The app provides the guide; the drawing happens on paper.</p>
        </details>
        <details class="faq-item">
          <summary>Where can I get help?</summary>
          <p>Email <a href="mailto:support@mxcode.com">support@mxcode.com</a> or visit the <a href="support.html">support page</a>. Include your iPhone model, iOS version and a screenshot if something looks wrong.</p>
        </details>
      </div>`;

s = s.replace(/<div class="faq reveal">[\s\S]*?<\/div>\n    <\/div>\n  <\/section>/, faqHtml + '\n    </div>\n  </section>');

fs.writeFileSync(file, s);
console.log('home updated');
