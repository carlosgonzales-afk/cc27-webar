# 1. Show: Colourway switcher (CC27 WebAR test)

Open the page on a phone, allow the camera and point it at the CC27 marker. A 3D shoe stands on the marker, slowly turning. Tap the colour swatches to restyle it live. It works the same on iPhone and Android, because the tracking runs inside the web page and doesn't hand over to Apple's or Google's AR viewer.

## Marker upright or flat

The switch above the colours picks how the marker is placed:
- **Upright** (default): the marker stands up, e.g. on an open laptop screen, a table card or a poster. The shoe stands on the table in front of it, so looking straight at the marker shows the shoe from the side. Tracking works best when you look at the marker straight on, so this gives the best side view.
- **Flat**: the marker lies on the table and the shoe stands on top of it. Best seen from above. At low side angles the marker gets too squashed to track.

## Testing without printing

Open `marker.html` (or `marker.png`) full-screen on a laptop, tablet or second phone. Turn the brightness up, avoid reflections, and keep the marker at least about 10 cm across. At the event the marker would be printed, for example on a placemat, coaster, table card or shoebox lid.

## How it works

1. **QR code**: just a link to this page.
2. **Camera**: the browser shows the live camera feed (needs HTTPS and permission).
3. **Tracking**: MindAR (free, open source) finds the marker in each frame and works out its position and angle. `targets.mind` is the marker's compiled "fingerprint".
4. **3D**: three.js draws `models/shoe.glb` locked onto the marker.
5. **Colours**: each swatch recolours the shoe's materials by name (upper, band, midsole, sole, collar, laces).

## Files

| File | What it is |
|---|---|
| `index.html` | The experience. Colourways and settings are at the top of the script. |
| `marker.html`, `marker.png` | The marker, to show on a screen or print |
| `targets.mind` | Compiled marker used for tracking |
| `models/shoe.glb` | Placeholder shoe (generic, no logos) |
| `lib/` | three.js 0.160 and MindAR 1.2.5, bundled so no CDN is needed |
| `preview.png` | Simulated test: before and after a colour change |

## Swap in a real shoe

1. Export a GLB from Blender (File > Export > glTF 2.0, "glTF Binary").
2. Give the materials you want to recolour clear names, e.g. `upper`, `sole`.
3. Replace `models/shoe.glb` and edit the `COLOURWAYS` list so its `parts` use your material names.
4. Keep it under about 5 MB.

## Use a different marker

Choose a detailed, high-contrast image (no plain areas, no repeating pattern), compile it with the MindAR image compiler (linked from the MindAR docs), and replace `targets.mind` and `marker.png`.

## Hosting

Upload the whole folder to an HTTPS host (e.g. GitHub Pages), then point a QR code at the address.

## Known limits

- Hold-in-place tested with a simulated camera and simulated motion sensor; the marker version itself was confirmed working on a real phone.
- When the marker is lost, the shoe is held at its last position and counter-rotated using the phone's motion sensors, so it stays put when you turn or tilt the phone. It cannot follow you walking around (that needs world tracking, which free browser libraries do not offer on iPhone), so it drifts if you move a lot. Seeing the marker again re-locks it. On iPhone, allow "Motion & Orientation" access when asked.
- Placeholder model is deliberately simple.
