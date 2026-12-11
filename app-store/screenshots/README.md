# App Store screenshots — English

Seven portrait iPhone screenshots, in two supported sizes:

| Folder | Size |
| --- | --- |
| `en/1179x2556/` | 1179×2556 |
| `en/1206x2622/` | 1206×2622 |

Upload order:

1. `01-project-photo.png` — Project any photo onto paper
2. `02-drawing-modes.png` — Two ways to draw
3. `03-trace.png` — Trace with a real pencil
4. `04-templates.png` — Templates for every subject
5. `05-line-art.png` — Turn photos into line art
6. `06-draw-with-screen.png` — Draw with screen
7. `07-free-draw.png` — Sketch freely on screen

`en/preview.png` is a contact sheet of the seven slides.

## How they were made

- Template: [`../../tools/appstore-shots.html`](../../tools/appstore-shots.html)
- Source screenshots: `images/source/` (gitignored; local only)
- Palette crop: [`../assets/palette-crop.png`](../assets/palette-crop.png)
- Rendered at 1320×2868 with Chrome (`/tools/appstore-shots?s=1` … `s=7`), then resized with `sharp` to 1179×2556 and 1206×2622.

## Notes

- **English only.** The marketing copy and the app UI inside the screenshots are both English.
- **Portrait only.** The App Store also accepts 2556×1179 and 2622×1206, but those are landscape sizes. The current layout is portrait — a landscape set needs a separate horizontal composition, not a rotation.
- The old in-app `ArDraw` header is not used. Slide 1 uses the AR Tracing photo-overlay screen, slide 2 the Choose a Drawing Mode screen, slide 3 the line-art tracing screen, slide 5 the Choose Style screen, slide 6 Draw with Screen; slides 4 and 7 are marketing boards built from real templates and the real Free Draw palette.
- The template board uses non-PRO thumbnails; no PRO badges appear.
- All files are RGB PNG, no alpha.
- The `en/` folder is gitignored because the export is large; this README stays tracked.
