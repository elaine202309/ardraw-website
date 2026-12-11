const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'build-store-copy.js');
let s = fs.readFileSync(file, 'utf8');

const modes = [
  ['隐私：AR Draw 使用相机', '两种绘制方式\n• Draw with Camera — 用相机把参考图叠在纸上，对着屏幕描。\n• Draw with Screen — 全屏显示参考图，屏幕保持常亮，不使用相机或支架。'],
  ['隱私：AR Draw 使用相機', '兩種繪製方式\n• Draw with Camera — 用相機把參考圖疊在紙上，對著螢幕描。\n• Draw with Screen — 全螢幕顯示參考圖，螢幕保持常亮，不使用相機或支架。'],
  ['プライバシー：AR Draw', '2つの描画モード\n• Draw with Camera — カメラで参考画像を紙に重ねてなぞる。\n• Draw with Screen — 参考画像を全画面表示。画面は明るいまま、カメラもスタンドも使いません。'],
  ['개인정보: AR Draw', '두 가지 그리기 모드\n• Draw with Camera — 카메라로 참고 이미지를 종이에 겹쳐 따라 그립니다.\n• Draw with Screen — 참고 이미지를 전체 화면으로 표시하며, 화면은 밝게 유지되고 카메라나 스탠드가 필요 없습니다.'],
  ['Confidentialité : AR Draw', "DEUX FAÇONS DE DESSINER\n• Draw with Camera — superposez la référence sur votre papier avec la caméra et tracez.\n• Draw with Screen — référence plein écran ; l'écran reste allumé et ni la caméra ni le support ne sont nécessaires."],
  ['Datenschutz: AR Draw', 'ZWEI ZEICHENMODI\n• Draw with Camera — Referenz mit der Kamera über das Papier legen und nachzeichnen.\n• Draw with Screen — Referenz im Vollbild; das Display bleibt hell und wach, Kamera und Ständer werden nicht benötigt.'],
  ['Privacy: AR Draw usa', 'DUE MODI DI DISEGNO\n• Draw with Camera — sovrapponi il riferimento alla carta con la fotocamera e ricalca.\n• Draw with Screen — riferimento a schermo intero; il display resta luminoso e sveglio, senza fotocamera né supporto.'],
  ['Privacidad: AR Draw usa', 'DOS FORMAS DE DIBUJAR\n• Draw with Camera — superpone la referencia al papel con la cámara y calca.\n• Draw with Screen — referencia a pantalla completa; la pantalla permanece encendida y no necesitas cámara ni soporte.'],
  ['Privacidade: O AR Draw usa a câmera', 'DUAS FORMAS DE DESENHAR\n• Draw with Camera — sobreponha a referência ao papel com a câmera e trace.\n• Draw with Screen — referência em tela cheia; a tela fica acesa e você não precisa de câmera nem suporte.'],
  ['Privacidade: O AR Draw usa a câmara', 'DUAS FORMAS DE DESENHAR\n• Draw with Camera — sobreponha a referência ao papel com a câmara e trace.\n• Draw with Screen — referência em ecrã inteiro; o ecrã mantém-se aceso e não precisa de câmara nem suporte.'],
];

for (const [prefix, mode] of modes) {
  if (!s.includes(prefix)) throw new Error('privacy prefix not found: ' + prefix);
  s = s.replace(prefix, mode + '\n\n' + prefix);
}

s = s.replace(/whatsnew: '([^']*)AR Tracing([^']*)'/g, "whatsnew: '$1Draw with Camera & Draw with Screen$2'");

fs.writeFileSync(file, s);
console.log('localized modes added');
