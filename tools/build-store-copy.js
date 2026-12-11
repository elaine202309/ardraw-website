const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'app-store');
const NAME = 'AR Draw: Paint & Sketch';

const languages = [
  {
    locale: 'zh-Hans',
    label: 'Chinese (Simplified)',
    subtitle: '把照片投到纸上照着描',
    promo: 'AR Draw: Paint & Sketch 把你的 iPhone 变成 AR 投影仪。选一个模板或导入照片，把参考图叠在纸上，用真正的铅笔描下每一根线。',
    keywords: 'ar绘画,描摹,临摹,素描,画画,投影,铅笔,照片,动漫,人像,模板,涂色,手绘,描线,画图,速写',
    description: `AR Draw: Paint & Sketch 把你的 iPhone 变成一台 AR 绘画投影仪。

选择一个模板或导入一张照片，把纸放在手机下方，参考图就会出现在屏幕上，并对齐纸面。用真正的铅笔沿着线条描，再抬起手机，凭眼睛完成画面。

不需要描图纸，不需要打印机。只要手机、一张纸和一支铅笔。

使用方法
1. 选择模板，或从相册导入照片。
2. 把 iPhone 架在纸的上方。
3. 调整缩放、透明度和旋转，让参考图对齐纸面。
4. 沿着线条描，最后凭眼睛补充细节。

AR TRACING
• 实时相机叠加，参考图与纸面对齐
• 0.5x、1x、2x 缩放
• 透明度滑块，可让参考线更明显或更淡
• 不用离开相机就能旋转、重置和更换参考图
• 网格、屏幕锁定、手电筒和计时器
• 拍下摆放效果，或分享作品

模板
• Anatomy、Cute、Animals、People、Aesthetics
• Cars、Nature、Architecture、Basic、Food、Object
• 搜索模板库
• 干净的线稿，专门用来描摹

导入自己的照片
• 从相册导入任意照片
• 预览 Original、Sketch、Watercolor 和 Line Art
• 选线条最清楚的一版，发送到 AR Tracing

FREE DRAW
• 想直接在屏幕上画时的空白画布
• 完整调色板，可调笔刷大小
• 橡皮擦、撤销、清空和分享

适合谁
• 想跟着真实线条学习绘画的初学者
• 练习比例和人像的业余画手
• 想画宠物、朋友或喜欢角色的人
• 想找一种安静“从屏幕回到纸上”活动的家长和老师

需要什么
一部 iPhone、纸、铅笔，以及一个能把手机架在纸上方的东西。手机支架、三脚架或一摞书都可以。

关于描摹
AR Draw 是描摹辅助工具，不是魔法铅笔。App 只负责显示参考线，画仍然由你的手完成。可以用它建立对比例的自信，再尝试脱离参考自由画。

两种绘制方式
• Draw with Camera — 用相机把参考图叠在纸上，对着屏幕描。
• Draw with Screen — 全屏显示参考图，屏幕保持常亮，不使用相机或支架。

隐私：AR Draw 使用相机显示参考图背后的实时画面。导入的照片只用于生成你要描的参考图。详情见隐私政策。

支持：support@mxcode.com`,
    whatsnew: '首个版本。包含 Draw with Camera & Draw with Screen、内置模板、支持 Original / Sketch / Watercolor / Line Art 预览的照片导入，以及 Free Draw。',
    captions: [
      ['把任何照片投到纸上', '导入照片，架好 iPhone，参考图就会叠在纸面上。'],
      ['用真正的铅笔描', '跟着屏幕上的线条在纸上画；缩放、透明度和旋转都触手可及。'],
      ['每个题材都有模板', 'Anatomy、动物、人物、汽车、自然、建筑等，全部是干净的线稿。'],
      ['把照片变成线稿', '描之前先预览 Original、Sketch、Watercolor 和 Line Art。'],
      ['直接在屏幕上画', 'Free Draw 提供完整调色板、笔刷大小、橡皮擦和分享。'],
    ],
  },
  {
    locale: 'zh-Hant',
    label: 'Chinese (Traditional)',
    subtitle: '把照片投到紙上照著描',
    promo: 'AR Draw: Paint & Sketch 把你的 iPhone 變成 AR 投影機。選一個模板或匯入照片，把參考圖疊在紙上，用真正的鉛筆描下每一根線。',
    keywords: 'ar繪畫,描摹,臨摹,素描,畫畫,投影,鉛筆,照片,動漫,人像,模板,塗色,手繪,描線,畫圖,速寫',
    description: `AR Draw: Paint & Sketch 把你的 iPhone 變成一台 AR 繪畫投影機。

選擇一個模板或匯入一張照片，把紙放在手機下方，參考圖就會出現在螢幕上，並對齊紙面。用真正的鉛筆沿著線條描，再抬起手機，憑眼睛完成畫面。

不需要描圖紙，不需要印表機。只要手機、一張紙和一支鉛筆。

使用方式
1. 選擇模板，或從相簿匯入照片。
2. 把 iPhone 架在紙的上方。
3. 調整縮放、透明度和旋轉，讓參考圖對齊紙面。
4. 沿著線條描，最後憑眼睛補充細節。

AR TRACING
• 即時相機疊加，參考圖與紙面對齊
• 0.5x、1x、2x 縮放
• 透明度滑桿，可讓參考線更明顯或更淡
• 不用離開相機就能旋轉、重設和更換參考圖
• 網格、螢幕鎖定、手電筒和計時器
• 拍下擺放效果，或分享作品

模板
• Anatomy、Cute、Animals、People、Aesthetics
• Cars、Nature、Architecture、Basic、Food、Object
• 搜尋模板庫
• 乾淨的線稿，專門用來描摹

匯入自己的照片
• 從相簿匯入任意照片
• 預覽 Original、Sketch、Watercolor 和 Line Art
• 選線條最清楚的一版，傳送到 AR Tracing

FREE DRAW
• 想直接在螢幕上畫時的空白畫布
• 完整調色盤，可調筆刷大小
• 橡皮擦、復原、清除和分享

適合誰
• 想跟著真實線條學習繪畫的初學者
• 練習比例和人像的業餘畫手
• 想畫寵物、朋友或喜歡角色的人
• 想找一種安靜「從螢幕回到紙上」活動的家長和老師

需要什麼
一部 iPhone、紙、鉛筆，以及一個能把手機架在紙上方的東西。手機支架、三腳架或一疊書都可以。

關於描摹
AR Draw 是描摹輔助工具，不是魔法鉛筆。App 只負責顯示參考線，畫仍然由你的手完成。可以用它建立對比例的自信，再嘗試脫離參考自由畫。

兩種繪製方式
• Draw with Camera — 用相機把參考圖疊在紙上，對著螢幕描。
• Draw with Screen — 全螢幕顯示參考圖，螢幕保持常亮，不使用相機或支架。

隱私：AR Draw 使用相機顯示參考圖背後的即時畫面。匯入的照片只用於產生你要描的參考圖。詳情見隱私政策。

支援：support@mxcode.com`,
    whatsnew: '首個版本。包含 Draw with Camera & Draw with Screen、內建模板、支援 Original / Sketch / Watercolor / Line Art 預覽的照片匯入，以及 Free Draw。',
    captions: [
      ['把任何照片投到紙上', '匯入照片，架好 iPhone，參考圖就會疊在紙面上。'],
      ['用真正的鉛筆描', '跟著螢幕上的線條在紙上畫；縮放、透明度和旋轉都觸手可及。'],
      ['每個題材都有模板', 'Anatomy、動物、人物、汽車、自然、建築等，全部是乾淨的線稿。'],
      ['把照片變成線稿', '描之前先預覽 Original、Sketch、Watercolor 和 Line Art。'],
      ['直接在螢幕上畫', 'Free Draw 提供完整調色盤、筆刷大小、橡皮擦和分享。'],
    ],
  },
  {
    locale: 'ja',
    label: 'Japanese',
    subtitle: '写真を紙に投影してなぞる',
    promo: 'AR Draw: Paint & Sketch は iPhone を AR 描画プロジェクターに変えます。テンプレートを選ぶか写真を読み込み、紙に重ねて、本物の鉛筆でなぞりましょう。',
    keywords: 'ar描画,なぞり,スケッチ,デッサン,投影,鉛筆,写真,アニメ,似顔絵,テンプレート,お絵かき,模写',
    description: `AR Draw: Paint & Sketch は、iPhone を AR 描画プロジェクターに変えるアプリです。

テンプレートを選ぶか写真を読み込み、紙の上に iPhone を置くと、参考画像がカメラ画面に表示され、紙の位置に重なります。本物の鉛筆で線をなぞり、最後に iPhone をどけて、自分の目で仕上げましょう。

トレーシングペーパーもプリンターも不要。iPhone と紙、鉛筆だけで始められます。

使い方
1. テンプレートを選ぶか、ライブラリから写真を読み込みます。
2. 紙の上に iPhone を設置します。
3. ズーム、透明度、回転を調整して、参考画像を紙に合わせます。
4. 線をなぞり、最後に細部を自分の目で仕上げます。

AR TRACING
• カメラに参考画像をリアルタイムで重ね、紙に合わせます
• 0.5x、1x、2x ズーム
• 透明度スライダーで、ガイドを濃くも薄くも調整
• カメラを離れずに回転、リセット、参考画像の変更
• グリッド、画面ロック、ライト、タイマー
• セッティングを撮影したり、作品をシェア

テンプレート
• Anatomy、Cute、Animals、People、Aesthetics
• Cars、Nature、Architecture、Basic、Food、Object
• テンプレートライブラリを検索
• なぞるための、すっきりした線画

自分の写真を使う
• ライブラリから写真を読み込み
• Original、Sketch、Watercolor、Line Art をプレビュー
• 線が最もはっきりしたものを選んで AR Tracing へ

FREE DRAW
• 画面に直接描きたいときの白いキャンバス
• 豊富なカラーパレットと筆サイズ調整
• 消しゴム、取り消し、クリア、シェア

こんな人に
• 本物の線をなぞりながら描き方を学びたい初心者
• 比率や人物画を練習したい趣味の画家
• ペット、友人、好きなキャラクターを描きたい人
• 画面から紙へ戻る静かな時間を探している親や先生

必要なもの
iPhone、紙、鉛筆、そして iPhone を紙の上に固定するもの。スタンド、三脚、本の山でも大丈夫です。

なぞり描きについて
AR Draw は描画の補助ツールであり、魔法の鉛筆ではありません。ガイドを表示するだけで、描くのはあなたの手です。比率に慣れたら、同じモチーフを自由に描いてみてください。

2つの描画モード
• Draw with Camera — カメラで参考画像を紙に重ねてなぞる。
• Draw with Screen — 参考画像を全画面表示。画面は明るいまま、カメラもスタンドも使いません。

プライバシー：AR Draw は、参考画像の背後にある紙を表示するためにカメラを使用します。読み込んだ写真は、なぞるための参考画像の作成にのみ使用されます。詳しくはプライバシーポリシーをご覧ください。

サポート：support@mxcode.com`,
    whatsnew: '初回リリース。Draw with Camera & Draw with Screen、テンプレート、Original / Sketch / Watercolor / Line Art をプレビューできる写真読み込み、Free Draw を搭載。',
    captions: [
      ['写真を紙に投影', '写真を読み込み、iPhone をセットすると参考画像が紙の上に表示されます。'],
      ['本物の鉛筆でなぞる', '画面の線を紙になぞるだけ。ズーム、透明度、回転もすぐに調整できます。'],
      ['あらゆる題材のテンプレート', 'Anatomy、動物、人物、車、自然、建築など、すべてきれいな線画です。'],
      ['写真を線画に', 'なぞる前に Original、Sketch、Watercolor、Line Art をプレビュー。'],
      ['画面に自由に描く', 'Free Draw にはカラーパレット、筆サイズ、消しゴム、シェアがあります。'],
    ],
  },
  {
    locale: 'ko',
    label: 'Korean',
    subtitle: '사진을 종이에 비추고 따라 그리기',
    promo: 'AR Draw: Paint & Sketch는 iPhone을 AR 드로잉 프로젝터로 바꿔 줍니다. 템플릿을 고르거나 사진을 불러와 종이 위에 겹치고, 실제 연필로 따라 그려 보세요.',
    keywords: 'ar드로잉,따라그리기,스케치,데생,투사,연필,사진,애니,인물,템플릿,그림,낙서,그리기,스케치북',
    description: `AR Draw: Paint & Sketch는 iPhone을 AR 드로잉 프로젝터로 바꿔 주는 앱입니다.

템플릿을 고르거나 사진을 불러온 뒤, 종이 위에 iPhone을 세워 두면 참고 이미지가 카메라 화면에 나타나 종이 위치에 맞춰집니다. 실제 연필로 선을 따라 그린 다음, iPhone을 치우고 눈으로 마무리하세요.

트레이싱 페이퍼도, 프린터도 필요 없습니다. iPhone과 종이, 연필만 있으면 됩니다.

사용 방법
1. 템플릿을 고르거나 라이브러리에서 사진을 불러옵니다.
2. 종이 위에 iPhone을 세웁니다.
3. 확대/축소, 투명도, 회전을 조정해 참고 이미지를 종이에 맞춥니다.
4. 선을 따라 그린 뒤, 마지막 디테일은 눈으로 마무리합니다.

AR TRACING
• 카메라에 참고 이미지를 실시간으로 겹쳐 종이에 맞춤
• 0.5x, 1x, 2x 확대/축소
• 투명도 슬라이더로 가이드를 진하게 또는 연하게
• 카메라를 벗어나지 않고 회전, 초기화, 참고 이미지 변경
• 그리드, 화면 잠금, 손전등, 타이머
• 세팅을 촬영하거나 작품 공유

템플릿
• Anatomy, Cute, Animals, People, Aesthetics
• Cars, Nature, Architecture, Basic, Food, Object
• 템플릿 라이브러리 검색
• 따라 그리기 좋은 깔끔한 선화

내 사진 사용
• 라이브러리에서 사진 불러오기
• Original, Sketch, Watercolor, Line Art 미리보기
• 선이 가장 선명한 버전을 골라 AR Tracing으로 보내기

FREE DRAW
• 화면에 바로 그리고 싶을 때 쓰는 빈 캔버스
• 다양한 색상 팔레트와 브러시 크기 조절
• 지우개, 실행 취소, 전체 지우기, 공유

이런 분께
• 실제 선을 따라 그리며 그림을 배우고 싶은 초보자
• 비율과 인물화를 연습하는 취미 화가
• 반려동물, 친구, 좋아하는 캐릭터를 그리고 싶은 분
• 화면에서 종이로 돌아가는 조용한 활동을 찾는 부모와 선생님

필요한 것
iPhone, 종이, 연필, 그리고 iPhone을 종이 위에 고정할 무언가. 스탠드, 삼각대, 책더미 모두 괜찮습니다.

따라 그리기에 대해
AR Draw는 따라 그리기를 돕는 도구이지 마법 연필이 아닙니다. 앱은 가이드를 보여 주고, 그림은 여전히 손으로 그립니다. 비율에 익숙해지면 같은 대상을 자유롭게 그려 보세요.

두 가지 그리기 모드
• Draw with Camera — 카메라로 참고 이미지를 종이에 겹쳐 따라 그립니다.
• Draw with Screen — 참고 이미지를 전체 화면으로 표시하며, 화면은 밝게 유지되고 카메라나 스탠드가 필요 없습니다.

개인정보: AR Draw는 참고 이미지 뒤의 종이를 보여 주기 위해 카메라를 사용합니다. 불러온 사진은 따라 그릴 참고 이미지를 만드는 데만 사용됩니다. 자세한 내용은 개인정보 처리방침을 참고하세요.

지원: support@mxcode.com`,
    whatsnew: '첫 출시. Draw with Camera & Draw with Screen, 기본 템플릿, Original / Sketch / Watercolor / Line Art 미리보기가 있는 사진 불러오기, Free Draw를 포함합니다.',
    captions: [
      ['사진을 종이 위로', '사진을 불러오고 iPhone을 세우면 참고 이미지가 종이 위에 나타납니다.'],
      ['실제 연필로 따라 그리기', '화면의 선을 종이에 따라 그리세요. 확대, 투명도, 회전은 한 번의 터치로 조정됩니다.'],
      ['모든 주제의 템플릿', 'Anatomy, 동물, 인물, 자동차, 자연, 건축 등 모두 깔끔한 선화입니다.'],
      ['사진을 선화로', '따라 그리기 전에 Original, Sketch, Watercolor, Line Art를 미리 보세요.'],
      ['화면에 자유롭게 그리기', 'Free Draw에는 색상 팔레트, 브러시 크기, 지우개, 공유가 있습니다.'],
    ],
  },
  {
    locale: 'fr',
    label: 'French',
    subtitle: 'Tracez vos photos sur papier',
    promo: 'AR Draw: Paint & Sketch transforme votre iPhone en projecteur de dessin AR. Choisissez un modèle ou importez une photo, superposez-la au papier et tracez au crayon.',
    keywords: 'ar,dessin,calque,croquis,projecteur,crayon,photo,anime,portrait,modèle,gabarit,esquisse',
    description: `AR Draw: Paint & Sketch transforme votre iPhone en projecteur de dessin AR.

Choisissez un modèle ou importez une photo, posez votre papier sous le téléphone : l'image de référence apparaît à l'écran, alignée avec la feuille. Suivez les lignes avec un vrai crayon, puis retirez le téléphone et terminez le dessin à l'œil.

Ni papier calque, ni imprimante. Juste un iPhone, une feuille et un crayon.

COMMENT ÇA MARCHE
1. Choisissez un modèle ou importez une photo depuis votre bibliothèque.
2. Placez votre iPhone au-dessus du papier.
3. Ajustez le zoom, l'opacité et la rotation pour aligner la référence.
4. Suivez les lignes, puis terminez les détails à l'œil.

AR TRACING
• Superposition en direct sur la caméra, alignée avec le papier
• Zoom 0,5x, 1x et 2x
• Curseur d'opacité pour rendre le guide plus ou moins visible
• Rotation, réinitialisation et changement de référence sans quitter la caméra
• Grille, verrouillage de l'écran, lampe et minuteur
• Capturez votre installation ou partagez votre travail

MODÈLES
• Anatomy, Cute, Animals, People, Aesthetics
• Cars, Nature, Architecture, Basic, Food, Object
• Recherchez dans la bibliothèque de modèles
• Des traits nets, pensés pour être suivis

VOS PROPRES PHOTOS
• Importez n'importe quelle photo depuis votre bibliothèque
• Prévisualisez Original, Sketch, Watercolor et Line Art
• Choisissez la version aux lignes les plus nettes et envoyez-la dans AR Tracing

FREE DRAW
• Une toile blanche pour dessiner directement sur l'écran
• Palette de couleurs complète et taille de pinceau réglable
• Gomme, annulation, effacement et partage

POUR QUI
• Les débutants qui veulent apprendre en suivant de vraies lignes
• Les artistes amateurs qui travaillent les proportions et les portraits
• Tous ceux qui veulent dessiner un animal, un ami ou un personnage
• Les parents et enseignants qui cherchent une activité calme, de l'écran au papier

CE QU'IL FAUT
Un iPhone, du papier, un crayon et de quoi surélever le téléphone. Un support, un trépied ou une pile de livres font l'affaire.

À PROPOS DU CALQUE
AR Draw est une aide au tracé, pas un crayon magique. L'app affiche le guide ; le dessin reste fait à la main. Servez-vous-en pour prendre confiance dans les proportions, puis essayez le même sujet sans référence.

DEUX FAÇONS DE DESSINER
• Draw with Camera — superposez la référence sur votre papier avec la caméra et tracez.
• Draw with Screen — référence plein écran ; l'écran reste allumé et ni la caméra ni le support ne sont nécessaires.

Confidentialité : AR Draw utilise la caméra pour afficher la vue du papier derrière la référence. Les photos importées servent uniquement à créer la référence à tracer. Voir la politique de confidentialité pour plus de détails.

Support : support@mxcode.com`,
    whatsnew: 'Première version. Draw with Camera & Draw with Screen, modèles intégrés, import de photos avec aperçu Original / Sketch / Watercolor / Line Art, et Free Draw.',
    captions: [
      ['Projetez une photo sur le papier', "Importez une photo, placez l'iPhone au-dessus de la feuille et la référence s'affiche sur la page."],
      ['Tracez avec un vrai crayon', "Suivez les lignes à l'écran et dessinez sur le papier. Zoom, opacité et rotation à portée de main."],
      ['Des modèles pour chaque sujet', 'Anatomy, animaux, portraits, voitures, nature, architecture et plus — des traits nets.'],
      ['Transformez vos photos en line art', 'Prévisualisez Original, Sketch, Watercolor et Line Art avant de tracer.'],
      ["Dessinez librement sur l'écran", 'Free Draw offre une palette complète, une taille de pinceau, une gomme et le partage.'],
    ],
  },
  {
    locale: 'de',
    label: 'German',
    subtitle: 'Fotos auf Papier nachzeichnen',
    promo: 'AR Draw: Paint & Sketch macht dein iPhone zum AR-Zeichenprojektor. Wähle eine Vorlage oder ein Foto, lege es über das Papier und zeichne jede Linie mit einem Stift nach.',
    keywords: 'ar,zeichnen,vorlage,nachzeichnen,skizze,projektor,stift,foto,anime,porträt,schablone,malen,kunst',
    description: `AR Draw: Paint & Sketch macht dein iPhone zum AR-Zeichenprojektor.

Wähle eine Vorlage oder importiere ein Foto, lege dein Papier unter das Telefon – die Vorlage erscheint im Kamerabild und liegt passgenau auf dem Blatt. Folge den Linien mit einem echten Stift, nimm das Telefon weg und arbeite die Details frei aus.

Kein Transparentpapier, kein Drucker. Nur dein iPhone, ein Blatt Papier und ein Stift.

SO FUNKTIONIERT'S
1. Wähle eine Vorlage oder importiere ein Foto aus deiner Mediathek.
2. Stelle dein iPhone über das Papier.
3. Passe Zoom, Deckkraft und Drehung an, bis die Vorlage sitzt.
4. Zeichne die Linien nach und arbeite die Details anschließend frei aus.

AR TRACING
• Live-Overlay auf dem Kamerabild, passgenau zum Papier
• 0,5x-, 1x- und 2x-Zoom
• Deckkraft-Regler für kräftigere oder weichere Linien
• Drehen, zurücksetzen und Vorlage wechseln, ohne die Kamera zu verlassen
• Raster, Bildschirmsperre, Lampe und Timer
• Setup fotografieren oder Arbeit teilen

VORLAGEN
• Anatomy, Cute, Animals, People, Aesthetics
• Cars, Nature, Architecture, Basic, Food, Object
• Vorlagenbibliothek durchsuchen
• Klare Linienzeichnungen, gemacht zum Nachzeichnen

EIGENE FOTOS
• Beliebiges Foto aus der Mediathek importieren
• Original, Sketch, Watercolor und Line Art Vorschau ansehen
• Die Version mit den klarsten Linien wählen und an AR Tracing senden

FREE DRAW
• Eine leere Leinwand, wenn du direkt auf dem Bildschirm zeichnen willst
• Volle Farbpalette und verstellbare Pinselgröße
• Radierer, Rückgängig, Löschen und Teilen

FÜR WEN
• Anfänger, die beim Nachzeichnen echter Linien lernen wollen
• Hobbykünstler, die Proportionen und Porträts üben
• Alle, die ein Haustier, einen Freund oder eine Lieblingsfigur zeichnen möchten
• Eltern und Lehrkräfte, die eine ruhige Aktivität vom Bildschirm zum Papier suchen

WAS DU BRAUCHST
Ein iPhone, Papier, einen Stift und etwas, das das Telefon über dem Papier hält. Ein Ständer, Stativ oder Bücherstapel funktioniert.

ZUM NACHZEICHNEN
AR Draw ist eine Zeichenhilfe, kein Zauberstift. Die App zeigt die Vorlage, gezeichnet wird trotzdem mit der Hand. Nutze sie, um Sicherheit bei Proportionen zu gewinnen, und versuche dasselbe Motiv danach frei.

ZWEI ZEICHENMODI
• Draw with Camera — Referenz mit der Kamera über das Papier legen und nachzeichnen.
• Draw with Screen — Referenz im Vollbild; das Display bleibt hell und wach, Kamera und Ständer werden nicht benötigt.

Datenschutz: AR Draw nutzt die Kamera, um das Papier hinter der Vorlage zu zeigen. Importierte Fotos dienen nur dazu, die Vorlage zum Nachzeichnen zu erstellen. Details in der Datenschutzerklärung.

Support: support@mxcode.com`,
    whatsnew: 'Erste Version. Draw with Camera & Draw with Screen, fertige Vorlagen, Fotoimport mit Vorschau für Original / Sketch / Watercolor / Line Art und Free Draw.',
    captions: [
      ['Jedes Foto auf Papier projizieren', 'Foto importieren, iPhone aufstellen, schon liegt die Vorlage über deinem Blatt.'],
      ['Mit einem echten Stift nachzeichnen', 'Folge den Linien auf dem Bildschirm und zeichne auf Papier. Zoom, Deckkraft und Drehung sind nur einen Tipp entfernt.'],
      ['Vorlagen für jedes Motiv', 'Anatomy, Tiere, Menschen, Autos, Natur, Architektur und mehr — alles klare Linienzeichnungen.'],
      ['Fotos in Line Art verwandeln', 'Vorschau von Original, Sketch, Watercolor und Line Art, bevor du loszeichnest.'],
      ['Frei auf dem Bildschirm zeichnen', 'Free Draw bietet Farbpalette, Pinselgröße, Radierer und Teilen.'],
    ],
  },
  {
    locale: 'it',
    label: 'Italian',
    subtitle: 'Ricalca le foto sulla carta',
    promo: 'AR Draw: Paint & Sketch trasforma il tuo iPhone in un proiettore da disegno AR. Scegli un modello o una foto, sovrapponila alla carta e ricalca ogni linea con una matita.',
    keywords: 'ar,disegno,ricalco,schizzo,proiettore,matita,foto,anime,ritratto,modello,sagoma,arte',
    description: `AR Draw: Paint & Sketch trasforma il tuo iPhone in un proiettore da disegno AR.

Scegli un modello o importa una foto, metti il foglio sotto il telefono: l'immagine di riferimento appare sullo schermo, allineata alla pagina. Segui le linee con una matita vera, poi togli il telefono e rifinisci a occhio.

Niente carta da lucido, niente stampante. Bastano iPhone, un foglio e una matita.

COME FUNZIONA
1. Scegli un modello o importa una foto dalla libreria.
2. Metti l'iPhone sopra il foglio.
3. Regola zoom, opacità e rotazione finché il riferimento non è allineato.
4. Segui le linee, poi rifinisci i dettagli a occhio.

AR TRACING
• Sovrapposizione live sulla fotocamera, allineata al foglio
• Zoom 0,5x, 1x e 2x
• Cursore dell'opacità per rendere la guida più o meno visibile
• Ruota, reimposta e cambia riferimento senza uscire dalla fotocamera
• Griglia, blocco schermo, torcia e timer
• Fotografa il setup o condividi il lavoro

MODELLI
• Anatomy, Cute, Animals, People, Aesthetics
• Cars, Nature, Architecture, Basic, Food, Object
• Cerca nella libreria dei modelli
• Linee pulite, pensate per essere ricalcate

LE TUE FOTO
• Importa qualsiasi foto dalla libreria
• Anteprima di Original, Sketch, Watercolor e Line Art
• Scegli la versione con i contorni più chiari e inviala ad AR Tracing

FREE DRAW
• Una tela bianca per disegnare direttamente sullo schermo
• Palette completa e dimensione del pennello regolabile
• Gomma, annulla, cancella e condividi

PER CHI È
• Principianti che vogliono imparare seguendo linee reali
• Artisti dilettanti che esercitano proporzioni e ritratti
• Chi vuole disegnare un animale, un amico o un personaggio
• Genitori e insegnanti in cerca di un'attività tranquilla, dallo schermo alla carta

COSA SERVE
Un iPhone, carta, una matita e qualcosa per tenere il telefono sopra il foglio. Un supporto, un treppiede o una pila di libri vanno bene.

NOTA SUL RICALCO
AR Draw è un aiuto al disegno, non una matita magica. L'app mostra la guida; il disegno resta fatto a mano. Usala per prendere confidenza con le proporzioni, poi prova lo stesso soggetto senza riferimento.

DUE MODI DI DISEGNO
• Draw with Camera — sovrapponi il riferimento alla carta con la fotocamera e ricalca.
• Draw with Screen — riferimento a schermo intero; il display resta luminoso e sveglio, senza fotocamera né supporto.

Privacy: AR Draw usa la fotocamera per mostrare la vista del foglio dietro il riferimento. Le foto importate servono solo a creare il riferimento da ricalcare. Dettagli nell'informativa sulla privacy.

Supporto: support@mxcode.com`,
    whatsnew: 'Prima versione. Draw with Camera & Draw with Screen, modelli pronti, importazione foto con anteprima Original / Sketch / Watercolor / Line Art e Free Draw.',
    captions: [
      ['Proietta qualsiasi foto sulla carta', "Importa una foto, metti l'iPhone sopra il foglio e il riferimento appare sulla pagina."],
      ['Ricalca con una matita vera', 'Segui le linee sullo schermo e disegna sulla carta. Zoom, opacità e rotazione a portata di mano.'],
      ['Modelli per ogni soggetto', 'Anatomy, animali, persone, auto, natura, architettura e altro — tutti contorni puliti.'],
      ['Trasforma le foto in line art', 'Anteprima di Original, Sketch, Watercolor e Line Art prima di iniziare.'],
      ['Disegna liberamente sullo schermo', 'Free Draw offre palette completa, dimensione del pennello, gomma e condivisione.'],
    ],
  },
  {
    locale: 'es',
    label: 'Spanish (Spain)',
    subtitle: 'Calca tus fotos en papel',
    promo: 'AR Draw: Paint & Sketch convierte tu iPhone en un proyector de dibujo AR. Elige una plantilla o importa una foto, superponla al papel y calca cada línea con un lápiz.',
    keywords: 'ar,dibujo,calcar,calco,boceto,proyector,lápiz,foto,anime,retrato,plantilla,arte,dibujar',
    description: `AR Draw: Paint & Sketch convierte tu iPhone en un proyector de dibujo AR.

Elige una plantilla o importa una foto, coloca el papel debajo del teléfono y la referencia aparecerá en la pantalla, alineada con la hoja. Sigue las líneas con un lápiz de verdad, retira el teléfono y termina el dibujo a ojo.

Sin papel de calco ni impresora. Solo tu iPhone, una hoja de papel y un lápiz.

CÓMO FUNCIONA
1. Elige una plantilla o importa una foto de tu biblioteca.
2. Coloca el iPhone encima del papel.
3. Ajusta el zoom, la opacidad y la rotación hasta que la referencia encaje.
4. Sigue las líneas y termina los detalles a ojo.

AR TRACING
• Superposición en directo sobre la cámara, alineada con el papel
• Zoom 0,5x, 1x y 2x
• Control de opacidad para que la guía sea más fuerte o más suave
• Gira, restablece y cambia la referencia sin salir de la cámara
• Cuadrícula, bloqueo de pantalla, linterna y temporizador
• Captura el montaje o comparte tu trabajo

PLANTILLAS
• Anatomy, Cute, Animals, People, Aesthetics
• Cars, Nature, Architecture, Basic, Food, Object
• Busca en la biblioteca de plantillas
• Líneas limpias, pensadas para calcar

TUS PROPIAS FOTOS
• Importa cualquier foto de tu biblioteca
• Previsualiza Original, Sketch, Watercolor y Line Art
• Elige la versión con las líneas más claras y envíala a AR Tracing

FREE DRAW
• Un lienzo en blanco para dibujar directamente en la pantalla
• Paleta de colores completa y tamaño de pincel ajustable
• Goma, deshacer, borrar y compartir

PARA QUIÉN ES
• Principiantes que quieren aprender siguiendo líneas reales
• Artistas aficionados que practican proporciones y retratos
• Quien quiera dibujar una mascota, un amigo o un personaje favorito
• Padres y profesores que buscan una actividad tranquila, de la pantalla al papel

QUÉ NECESITAS
Un iPhone, papel, un lápiz y algo para sujetar el teléfono sobre la hoja. Un soporte, un trípode o una pila de libros sirven.

SOBRE EL CALCO
AR Draw es una ayuda para dibujar, no un lápiz mágico. La app muestra la guía; el dibujo lo sigue haciendo tu mano. Úsala para ganar confianza con las proporciones y luego prueba el mismo motivo sin referencia.

DOS FORMAS DE DIBUJAR
• Draw with Camera — superpone la referencia al papel con la cámara y calca.
• Draw with Screen — referencia a pantalla completa; la pantalla permanece encendida y no necesitas cámara ni soporte.

Privacidad: AR Draw usa la cámara para mostrar la vista del papel detrás de la referencia. Las fotos importadas solo se usan para crear la referencia que vas a calcar. Consulta la política de privacidad para más detalles.

Soporte: support@mxcode.com`,
    whatsnew: 'Primera versión. Draw with Camera & Draw with Screen, plantillas incluidas, importación de fotos con vista previa Original / Sketch / Watercolor / Line Art y Free Draw.',
    captions: [
      ['Proyecta cualquier foto sobre el papel', 'Importa una foto, coloca el iPhone sobre la hoja y la referencia aparece en la página.'],
      ['Calca con un lápiz de verdad', 'Sigue las líneas en pantalla y dibuja sobre el papel. Zoom, opacidad y rotación a un toque.'],
      ['Plantillas para cada tema', 'Anatomy, animales, personas, coches, naturaleza, arquitectura y más — líneas limpias.'],
      ['Convierte fotos en line art', 'Previsualiza Original, Sketch, Watercolor y Line Art antes de calcar.'],
      ['Dibuja libremente en pantalla', 'Free Draw incluye paleta completa, tamaño de pincel, goma y compartir.'],
    ],
  },
  {
    locale: 'pt-PT',
    label: 'Portuguese (Portugal)',
    subtitle: 'Traça fotos no papel',
    promo: 'O AR Draw: Paint & Sketch transforma o teu iPhone num projetor de desenho AR. Escolhe um modelo ou importa uma foto, sobrepõe-na ao papel e traça cada linha com um lápis.',
    keywords: 'ar,desenho,traço,esboço,projetor,lápis,foto,anime,retrato,modelo,gabarito,arte,desenhar',
    description: `O AR Draw: Paint & Sketch transforma o teu iPhone num projetor de desenho AR.

Escolhe um modelo ou importa uma foto, coloca o papel por baixo do telemóvel e a referência aparece no ecrã, alinhada com a folha. Segue as linhas com um lápis real, retira o telemóvel e termina o desenho a olho.

Sem papel de decalque nem impressora. Só o iPhone, uma folha de papel e um lápis.

COMO FUNCIONA
1. Escolhe um modelo ou importa uma foto da biblioteca.
2. Coloca o iPhone por cima do papel.
3. Ajusta o zoom, a opacidade e a rotação até a referência ficar alinhada.
4. Segue as linhas e termina os detalhes a olho.

AR TRACING
• Sobreposição em direto na câmara, alinhada com o papel
• Zoom 0,5x, 1x e 2x
• Controlo de opacidade para tornar o guia mais forte ou mais suave
• Roda, repõe e muda a referência sem sair da câmara
• Grelha, bloqueio do ecrã, lanterna e temporizador
• Fotografa a montagem ou partilha o trabalho

MODELOS
• Anatomy, Cute, Animals, People, Aesthetics
• Cars, Nature, Architecture, Basic, Food, Object
• Pesquisa na biblioteca de modelos
• Linhas limpas, feitas para traçar

AS TUAS FOTOS
• Importa qualquer foto da biblioteca
• Pré-visualiza Original, Sketch, Watercolor e Line Art
• Escolhe a versão com as linhas mais nítidas e envia para AR Tracing

FREE DRAW
• Uma tela em branco para desenhar diretamente no ecrã
• Paleta de cores completa e tamanho do pincel ajustável
• Borracha, anular, limpar e partilhar

PARA QUEM É
• Principiantes que querem aprender seguindo linhas reais
• Artistas amadores que praticam proporções e retratos
• Quem quer desenhar um animal, um amigo ou uma personagem favorita
• Pais e professores à procura de uma atividade calma, do ecrã para o papel

DO QUE PRECISAS
Um iPhone, papel, um lápis e algo para segurar o telemóvel sobre a folha. Um suporte, tripé ou pilha de livros serve.

SOBRE O DECALQUE
O AR Draw é uma ajuda ao desenho, não um lápis mágico. A app mostra o guia; o desenho continua a ser feito à mão. Usa-a para ganhar confiança nas proporções e depois tenta o mesmo motivo sem referência.

DUAS FORMAS DE DESENHAR
• Draw with Camera — sobreponha a referência ao papel com a câmara e trace.
• Draw with Screen — referência em ecrã inteiro; o ecrã mantém-se aceso e não precisa de câmara nem suporte.

Privacidade: O AR Draw usa a câmara para mostrar a vista do papel por trás da referência. As fotos importadas são usadas apenas para criar a referência a traçar. Consulta a política de privacidade para mais detalhes.

Suporte: support@mxcode.com`,
    whatsnew: 'Primeira versão. Draw with Camera & Draw with Screen, modelos incluídos, importação de fotos com pré-visualização Original / Sketch / Watercolor / Line Art e Free Draw.',
    captions: [
      ['Projeta qualquer foto no papel', 'Importa uma foto, coloca o iPhone sobre a folha e a referência aparece na página.'],
      ['Traça com um lápis real', 'Segue as linhas no ecrã e desenha no papel. Zoom, opacidade e rotação a um toque.'],
      ['Modelos para todos os temas', 'Anatomy, animais, pessoas, carros, natureza, arquitetura e mais — linhas limpas.'],
      ['Transforma fotos em line art', 'Pré-visualiza Original, Sketch, Watercolor e Line Art antes de começar.'],
      ['Desenha livremente no ecrã', 'Free Draw inclui paleta completa, tamanho do pincel, borracha e partilha.'],
    ],
  },
  {
    locale: 'pt-BR',
    label: 'Portuguese (Brazil)',
    subtitle: 'Trace fotos no papel',
    promo: 'AR Draw: Paint & Sketch transforma seu iPhone em um projetor de desenho AR. Escolha um modelo ou importe uma foto, sobreponha-a ao papel e trace cada linha com um lápis.',
    keywords: 'ar,desenho,traço,esboço,projetor,lápis,foto,anime,retrato,modelo,gabarito,arte,desenhar',
    description: `O AR Draw: Paint & Sketch transforma seu iPhone em um projetor de desenho AR.

Escolha um modelo ou importe uma foto, coloque o papel embaixo do celular e a referência aparece na tela, alinhada com a folha. Siga as linhas com um lápis de verdade, retire o celular e termine o desenho a olho.

Sem papel de decalque nem impressora. Só o iPhone, uma folha de papel e um lápis.

COMO FUNCIONA
1. Escolha um modelo ou importe uma foto da biblioteca.
2. Coloque o iPhone em cima do papel.
3. Ajuste o zoom, a opacidade e a rotação até a referência ficar alinhada.
4. Siga as linhas e termine os detalhes a olho.

AR TRACING
• Sobreposição ao vivo na câmera, alinhada com o papel
• Zoom 0,5x, 1x e 2x
• Controle de opacidade para deixar o guia mais forte ou mais suave
• Gire, redefina e troque a referência sem sair da câmera
• Grade, bloqueio da tela, lanterna e cronômetro
• Fotografe a montagem ou compartilhe o trabalho

MODELOS
• Anatomy, Cute, Animals, People, Aesthetics
• Cars, Nature, Architecture, Basic, Food, Object
• Pesquise na biblioteca de modelos
• Linhas limpas, feitas para traçar

SUAS FOTOS
• Importe qualquer foto da biblioteca
• Pré-visualize Original, Sketch, Watercolor e Line Art
• Escolha a versão com as linhas mais nítidas e envie para AR Tracing

FREE DRAW
• Uma tela em branco para desenhar diretamente no celular
• Paleta de cores completa e tamanho do pincel ajustável
• Borracha, desfazer, limpar e compartilhar

PARA QUEM É
• Iniciantes que querem aprender seguindo linhas reais
• Artistas amadores que praticam proporções e retratos
• Quem quer desenhar um animal, um amigo ou um personagem favorito
• Pais e professores que buscam uma atividade calma, da tela para o papel

DO QUE VOCÊ PRECISA
Um iPhone, papel, um lápis e algo para segurar o celular sobre a folha. Um suporte, tripé ou pilha de livros serve.

SOBRE O DECALQUE
O AR Draw é uma ajuda para desenhar, não um lápis mágico. O app mostra o guia; o desenho continua sendo feito à mão. Use-o para ganhar confiança nas proporções e depois tente o mesmo motivo sem referência.

DUAS FORMAS DE DESENHAR
• Draw with Camera — sobreponha a referência ao papel com a câmera e trace.
• Draw with Screen — referência em tela cheia; a tela fica acesa e você não precisa de câmera nem suporte.

Privacidade: O AR Draw usa a câmera para mostrar a vista do papel atrás da referência. As fotos importadas são usadas apenas para criar a referência que você vai traçar. Consulte a política de privacidade para mais detalhes.

Suporte: support@mxcode.com`,
    whatsnew: 'Primeira versão. Draw with Camera & Draw with Screen, modelos incluídos, importação de fotos com pré-visualização Original / Sketch / Watercolor / Line Art e Free Draw.',
    captions: [
      ['Projete qualquer foto no papel', 'Importe uma foto, coloque o iPhone sobre a folha e a referência aparece na página.'],
      ['Trace com um lápis de verdade', 'Siga as linhas na tela e desenhe no papel. Zoom, opacidade e rotação a um toque.'],
      ['Modelos para todos os temas', 'Anatomy, animais, pessoas, carros, natureza, arquitetura e mais — linhas limpas.'],
      ['Transforme fotos em line art', 'Pré-visualize Original, Sketch, Watercolor e Line Art antes de começar.'],
      ['Desenhe livremente na tela', 'Free Draw inclui paleta completa, tamanho do pincel, borracha e compartilhamento.'],
    ],
  },
];

const LIMITS = { name: 30, subtitle: 30, promo: 170, keywords: 100, description: 4000 };

function render(l) {
  const lines = [];
  lines.push(`# ${NAME} — App Store copy (${l.label})`);
  lines.push('');
  lines.push(`Locale: \`${l.locale}\`. Source of truth: [\`../app-store-listing.md\`](../app-store-listing.md). Character limits: Name 30 · Subtitle 30 · Promotional Text 170 · Keywords 100 · Description 4000. Keywords are comma-separated with **no spaces**.`);
  lines.push('');
  lines.push('The product name, `AR Tracing`, `Free Draw`, `Original`, `Sketch`, `Watercolor`, `Line Art` and the template category names stay in English to match the app UI.');
  lines.push('');
  lines.push('## Fields');
  lines.push('');
  lines.push('| Field | Value | Count |');
  lines.push('| --- | --- | --- |');
  lines.push(`| App Name (30) | \`${NAME}\` | ${NAME.length} |`);
  lines.push(`| Subtitle (30) | \`${l.subtitle}\` | ${l.subtitle.length} |`);
  lines.push(`| Promotional Text (170) | \`${l.promo}\` | ${l.promo.length} |`);
  lines.push(`| Keywords (100) | \`${l.keywords}\` | ${l.keywords.length} |`);
  lines.push('');
  lines.push('## Description');
  lines.push('');
  lines.push('```text');
  lines.push(l.description);
  lines.push('```');
  lines.push('');
  lines.push(`Count: ${l.description.length} / 4,000.`);
  lines.push('');
  lines.push('## What’s New');
  lines.push('');
  lines.push('```text');
  lines.push(l.whatsnew);
  lines.push('```');
  lines.push('');
  lines.push(`Count: ${l.whatsnew.length} / 4,000.`);
  lines.push('');
  lines.push('## Screenshot captions');
  lines.push('');
  l.captions.forEach(([title, body], i) => {
    lines.push(`${i + 1}. **${title}**`);
    lines.push(`   \`${body}\``);
  });
  lines.push('');
  lines.push('## URLs');
  lines.push('');
  lines.push('| Field | Value |');
  lines.push('| --- | --- |');
  lines.push('| App Store URL | `https://apps.apple.com/us/app/ar-draw-paint-sketch/id6839998495` |');
  lines.push('| Support URL | `https://elaine202309.github.io/ardraw-website/support.html` |');
  lines.push('| Marketing URL | `https://elaine202309.github.io/ardraw-website/` |');
  lines.push('| Privacy Policy URL | `https://elaine202309.github.io/ardraw-website/privacy.html` |');
  lines.push('');
  return lines.join('\n');
}

const rows = [];
for (const l of languages) {
  const md = render(l);
  fs.writeFileSync(path.join(OUT, `${l.locale}.md`), md);
  const status = [];
  if (NAME.length > LIMITS.name) status.push('NAME OVER');
  if (l.subtitle.length > LIMITS.subtitle) status.push('SUBTITLE OVER');
  if (l.promo.length > LIMITS.promo) status.push('PROMO OVER');
  if (l.keywords.length > LIMITS.keywords) status.push('KEYWORDS OVER');
  if (l.description.length > LIMITS.description) status.push('DESCRIPTION OVER');
  rows.push({
    locale: l.locale,
    name: NAME.length,
    subtitle: l.subtitle.length,
    promo: l.promo.length,
    keywords: l.keywords.length,
    description: l.description.length,
    status: status.join(', ') || 'ok',
  });
}
fs.writeFileSync(path.join(OUT, 'README.md'), `# App Store localizations

English master: [\`../app-store-listing.md\`](../app-store-listing.md).

Localized files: ${languages.map((l) => `[\`${l.locale}.md\`](${l.locale}.md)`).join(', ')}.

All localized files use the product name **${NAME}** and keep the in-app feature names in English. Character counts are computed by \`node tools/build-store-copy.js\`. Edit translations in that script and rerun it to regenerate every file.

Screenshots are English-only: [\`screenshots/en/\`](screenshots/en/) — seven slides at 1179×2556 and 1206×2622.
`);
console.table(rows);
