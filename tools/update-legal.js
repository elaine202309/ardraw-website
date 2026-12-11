const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');

const privacy = `
<div class="callout">
  <strong>The short version</strong>
  <p>AR Draw needs camera access to show the live overlay and access only to the photos you choose. We do not sell your photos or drawings, and purchases are handled by Apple.</p>
</div>

<p><strong>Effective date:</strong> December 10, 2026<br><strong>Last updated:</strong> December 10, 2026</p>

<p>AR Draw: Paint &amp; Sketch (“AR Draw”, “the app”) is an iPhone drawing app that projects a reference image onto paper through the camera. This policy explains what the app accesses, why it needs it, and how that information is handled. In this policy, “we” and “us” refer to the developer of AR Draw. You can contact us at <a href="mailto:support@mxcode.com">support@mxcode.com</a>.</p>

<p>This policy applies to the AR Draw app and this website. It does not apply to the App Store or other Apple services, which are governed by <a href="https://www.apple.com/legal/privacy/" rel="noopener">Apple’s Privacy Policy</a>.</p>

<nav class="toc" aria-label="On this page">
  <strong>On this page</strong>
  <ol>
    <li><a href="#camera">Camera access</a></li>
    <li><a href="#photos">Photos you import</a></li>
    <li><a href="#drawings">Drawings and exports</a></li>
    <li><a href="#purchases">Purchases and subscriptions</a></li>
    <li><a href="#diagnostics">Diagnostics and analytics</a></li>
    <li><a href="#not">What we do not do</a></li>
    <li><a href="#retention">How long we keep information</a></li>
    <li><a href="#rights">Your privacy rights</a></li>
    <li><a href="#children">Children</a></li>
    <li><a href="#international">International users</a></li>
    <li><a href="#security">Security</a></li>
    <li><a href="#changes">Changes to this policy</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</nav>

<h2 id="camera">1. Camera access</h2>
<p>AR Draw asks for camera access so it can show the live view of your paper behind the reference image. The camera is used only while you are in AR Tracing. We do not record or upload the camera feed. If you tap the capture button, a still image is saved on your device for you to keep or share — that action is started by you.</p>
<p>You can review or revoke camera access at any time in <strong>Settings → Privacy &amp; Security → Camera</strong>. AR Tracing will not work without it.</p>

<h2 id="photos">2. Photos you import</h2>
<p>When you tap <strong>Import Photo</strong>, iOS asks you to choose an image. The selected image is used to create the reference you trace and to show the Original, Sketch, Watercolor and Line Art previews.</p>
<p>We do not sell your photos, use them for advertising, or share them with third parties. You choose the image you want to use, and iOS controls what the app can access. You can change photo access in <strong>Settings → Privacy &amp; Security → Photos</strong>.</p>

<h2 id="drawings">3. Drawings and exports</h2>
<p>Sketches you make in Free Draw are stored on your device. They leave the app only when you choose to share or export them. We do not receive a copy of your drawings.</p>

<h2 id="purchases">4. Purchases and subscriptions</h2>
<p>In-app purchases and subscriptions are processed by Apple. We do not receive your full payment card details. Apple may provide us with limited information, such as confirmation that a purchase completed and which product was purchased, so we can unlock the feature and respond to support requests.</p>
<p>You can manage or cancel subscriptions in your Apple Account settings. Refunds and billing questions are handled by Apple. For help, see <a href="https://support.apple.com/" rel="noopener">Apple Support</a>.</p>

<h2 id="diagnostics">5. Diagnostics and analytics</h2>
<p>If you have enabled “Share with App Developers” in iOS, Apple may provide us with crash reports and aggregated usage information. We use this to find bugs, understand which features are used and improve the app. This information is not used to identify you personally.</p>
<p>The app does not display third-party advertising. If we add a third-party analytics service in a future version, we will update this policy and the App Store privacy information before it takes effect.</p>

<h2 id="not">6. What we do not do</h2>
<ul>
  <li>We do not sell your photos, drawings or personal information.</li>
  <li>We do not use your camera feed or imported photos for advertising.</li>
  <li>We do not require an account, name, email address or contacts to use the app.</li>
  <li>We do not use the camera feed or imported photos to track you across other apps or websites.</li>
</ul>

<h2 id="retention">7. How long we keep information</h2>
<p>Photos and drawings you create stay on your device until you delete them or remove the app. Diagnostics provided by Apple are retained according to Apple’s policies. Support emails are kept only as long as needed to answer your question, resolve a dispute, or meet legal obligations.</p>

<h2 id="rights">8. Your privacy rights</h2>
<p>Depending on where you live, you may have the right to access, correct, delete, restrict or object to the processing of your personal information, to request portability, to withdraw consent, and to lodge a complaint with your local data protection authority. To make a request, email <a href="mailto:support@mxcode.com">support@mxcode.com</a>. We may need to verify your identity before responding.</p>
<p>If you are in the European Economic Area or the United Kingdom, our legal bases for processing are: your consent (camera and photo access, granted through iOS), and our legitimate interests in providing support, maintaining security and improving the app. You can withdraw consent at any time through iOS Settings.</p>
<p>If you are a California resident, we do not sell personal information or share it for cross-context behavioral advertising. You may request to know, delete or correct personal information, and you may use an authorized agent. We will not discriminate against you for exercising these rights.</p>

<h2 id="children">9. Children</h2>
<p>AR Draw is not directed to children under 13. We do not knowingly collect personal information from children. If you are in the European Economic Area or the United Kingdom, the age of digital consent may be 16. If you are a parent or guardian and believe a child has sent us personal information, contact us and we will delete it.</p>

<h2 id="international">10. International users</h2>
<p>The app stores your photos and drawings on your device. If you email support, your message and email address may be processed in the People’s Republic of China and in other countries where our service providers operate. We take reasonable steps to protect information when it is transferred internationally.</p>

<h2 id="security">11. Security</h2>
<p>We use reasonable technical and organisational measures to protect the information we handle. Your photos and drawings are protected by the security of your device and your Apple Account. No method of storage or transmission is completely secure, so we cannot guarantee absolute security.</p>

<h2 id="changes">12. Changes to this policy</h2>
<p>If this policy changes, we will update the date at the top of this page. If a change materially affects how we handle your information, we will provide notice in the app or on this page before the change takes effect.</p>

<h2 id="contact">13. Contact</h2>
<p>Questions about this policy or your information can be sent to <a href="mailto:support@mxcode.com">support@mxcode.com</a>.</p>
`;

const terms = `
<div class="callout">
  <strong>The short version</strong>
  <p>AR Draw is licensed, not sold. You keep your photos and drawings. Subscriptions and purchases are handled by Apple. Please use the app lawfully and do not redistribute the template library.</p>
</div>

<p><strong>Effective date:</strong> December 10, 2026<br><strong>Last updated:</strong> December 10, 2026</p>

<p>These Terms of Use (“Terms”) apply to AR Draw: Paint &amp; Sketch (the “app”) for iPhone and to this website. By downloading or using AR Draw, you agree to these Terms. If you do not agree, do not use the app.</p>

<p>If you are a consumer, nothing in these Terms affects any mandatory rights you have under the law of your country of residence.</p>

<nav class="toc" aria-label="On this page">
  <strong>On this page</strong>
  <ol>
    <li><a href="#agreement">Agreement</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#eula">Apple Standard EULA</a></li>
    <li><a href="#purchases">Purchases and subscriptions</a></li>
    <li><a href="#content">Your photos and drawings</a></li>
    <li><a href="#templates">Templates and intellectual property</a></li>
    <li><a href="#use">Acceptable use</a></li>
    <li><a href="#availability">Availability and changes</a></li>
    <li><a href="#disclaimer">Drawing results and disclaimers</a></li>
    <li><a href="#liability">Limitation of liability</a></li>
    <li><a href="#apple">Apple’s role</a></li>
    <li><a href="#law">Governing law and disputes</a></li>
    <li><a href="#changes">Changes to these Terms</a></li>
    <li><a href="#general">General</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</nav>

<h2 id="agreement">1. Agreement</h2>
<p>These Terms form a binding agreement between you and the developer of AR Draw. You must be able to form a binding contract to use the app. If you are under the age of majority where you live, you may use the app only with the involvement of a parent or guardian.</p>

<h2 id="license">2. License</h2>
<p>We grant you a personal, non-exclusive, non-transferable, revocable license to use AR Draw on Apple devices that you own or control, as permitted by the App Store terms. The app is licensed, not sold.</p>
<p>You may not copy, modify, distribute, sell, sublicense, rent, lease or reverse engineer the app, its templates or its artwork, except where the law expressly allows it. You may not remove or alter any proprietary notices.</p>

<h2 id="eula">3. Apple Standard EULA</h2>
<p>Apple’s Standard End User License Agreement also applies to the app: <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener">apple.com/legal/internet-services/itunes/dev/stdeula</a>. If these Terms conflict with the Apple Standard EULA or the App Store terms, the Apple terms control to the extent required by Apple.</p>

<h2 id="purchases">4. Purchases and subscriptions</h2>
<p>AR Draw may offer in-app purchases or auto-renewing subscriptions. The price, period and any trial are shown in the app before you confirm. Payment is charged to your Apple Account when you confirm the purchase.</p>
<ul>
  <li>Subscriptions renew automatically for the same period unless you cancel at least 24 hours before the end of the current period. Your account is charged for renewal within 24 hours before the end of the current period.</li>
  <li>You can manage or cancel a subscription in your Apple Account settings under Subscriptions. Deleting the app does not cancel a subscription.</li>
  <li>Refunds and billing questions are handled by Apple, not by us.</li>
  <li>If a free trial is offered, any unused portion is forfeited when you purchase a subscription.</li>
</ul>

<h2 id="content">5. Your photos and drawings</h2>
<p>You retain all rights to the photos you import and the drawings you make. We do not claim ownership of your work.</p>
<p>You grant us a non-exclusive, worldwide, royalty-free license to process the photos you select solely to provide the app’s features to you. This license ends when you delete the relevant photo or the app. We do not use your photos or drawings for advertising or sell them.</p>
<p>You represent that you have the rights needed to use the photos you import and that your use does not infringe anyone else’s rights.</p>

<h2 id="templates">6. Templates and intellectual property</h2>
<p>The templates, interface, illustrations, text and code in AR Draw are owned by us or our licensors. They are provided for use inside the app to create your own drawings.</p>
<p>You may not extract the template library, redistribute it, sell it, sublicense it, or use it to build a competing product. You may share screenshots or photos of your own finished drawings.</p>

<h2 id="use">7. Acceptable use</h2>
<p>You agree not to use AR Draw to break the law, infringe someone else’s rights, or create or distribute content that is unlawful or harmful. You also agree not to:</p>
<ul>
  <li>reverse engineer, decompile or attempt to extract the source code or template library;</li>
  <li>interfere with the app’s operation, security or technical limits;</li>
  <li>bypass or attempt to bypass purchases or feature restrictions;</li>
  <li>use automated means to scrape, copy or redistribute the app or its content;</li>
  <li>resell, sublicense or commercially redistribute the app or its templates.</li>
</ul>
<p>We may suspend or end your access to the app if you materially violate these Terms or use the app unlawfully.</p>

<h2 id="availability">8. Availability and changes</h2>
<p>We may update, change or discontinue features or templates. We do not guarantee that every template or feature will remain available. The app may require a compatible iPhone and a supported version of iOS. We may also update these Terms; the date at the top of this page will change when we do.</p>

<h2 id="disclaimer">9. Drawing results and disclaimers</h2>
<p>AR Draw is a drawing aid. The quality of a traced drawing depends on your setup, lighting, materials and skill. We do not guarantee any particular artistic result, and the app is not a substitute for professional art instruction.</p>
<p>To the maximum extent permitted by law, AR Draw is provided “as is” and “as available”, without warranties of any kind, whether express or implied, including fitness for a particular purpose and non-infringement. Some jurisdictions do not allow the exclusion of certain warranties, so part of this section may not apply to you.</p>

<h2 id="liability">10. Limitation of liability</h2>
<p>To the maximum extent permitted by law, we are not liable for indirect, incidental, special, consequential or punitive damages, or for lost profits, data or creative work, arising from your use of AR Draw.</p>
<p>Where liability cannot be excluded, our total liability arising from the app is limited to the amount you paid for the app in the twelve months before the claim, or USD 10 if you have not paid for the app. Nothing in these Terms excludes or limits liability that cannot be excluded by law, including fraud, death or personal injury caused by negligence, or mandatory consumer rights.</p>

<h2 id="apple">11. Apple’s role</h2>
<p>Apple is not a party to these Terms and has no obligation to provide maintenance or support for AR Draw. Apple is not responsible for any claims relating to the app. Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce them. The App Store Terms of Service also apply to your download and use of the app.</p>

<h2 id="law">12. Governing law and disputes</h2>
<p>These Terms are governed by the laws of the People’s Republic of China, without regard to conflict-of-law rules. Before starting a formal claim, please contact us at <a href="mailto:support@mxcode.com">support@mxcode.com</a> so we can try to resolve the issue informally.</p>
<p>Any dispute that is not resolved informally will be brought in the competent courts at the developer’s place of residence in the People’s Republic of China, unless mandatory law in your country of residence gives you the right to bring a claim in your local courts. Nothing in these Terms limits mandatory consumer rights.</p>

<h2 id="changes">13. Changes to these Terms</h2>
<p>We may update these Terms from time to time. If we make a material change, we will provide notice in the app or on this page before it takes effect. Continued use of the app after the change means you accept the updated Terms.</p>

<h2 id="general">14. General</h2>
<p>If any provision of these Terms is found unenforceable, the remaining provisions remain in effect. These Terms, together with the Apple Standard EULA and the App Store terms, are the entire agreement between you and us regarding the app. Our failure to enforce a provision is not a waiver. You may not assign these Terms; we may assign them in connection with a merger, acquisition or sale of the app.</p>

<h2 id="contact">15. Contact</h2>
<p>Questions about these Terms can be sent to <a href="mailto:support@mxcode.com">support@mxcode.com</a>.</p>
`;

function replaceProse(file, content) {
  const full = path.join(ROOT, file);
  let s = fs.readFileSync(full, 'utf8');
  const indented = content.trim().split('\n').map((line) => (line ? '      ' + line : '')).join('\n');
  const replaced = s.replace(
    /<div class="container prose">[\s\S]*?<\/div>\n  <\/section>/,
    `<div class="container prose">\n${indented}\n    </div>\n  </section>`
  );
  if (replaced === s) throw new Error('prose block not found in ' + file);
  fs.writeFileSync(full, replaced);
  console.log('updated', file);
}

replaceProse('privacy.html', privacy);
replaceProse('terms.html', terms);
