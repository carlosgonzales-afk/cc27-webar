# 1. Show: Colourway switcher (CC27 WebAR test)

Open the page on a phone, allow the camera and point it at the CC27 marker. A 3D shoe appears, slowly turning. Tap the colour swatches to restyle it live.

Two versions, picked automatically:

- **`index.html`**: Androids with Google AR (WebXR and ARCore). The marker sets the spot and Google AR holds the shoe there, so people can walk round it, get close and change its size.
- **`basic.html`**: iPhones and other Androids. The shoe follows the marker. It is held with the motion sensors when the marker is out of view, so it drifts if you walk.

## Marker upright or flat

- **Upright**, e.g. on an open laptop screen or a table card: the shoe stands on the table in front of it.
- **Flat**: the shoe stands on top of it. Best for walking all the way round. Look down at the marker from above to start.

`index.html` works out which it is. `basic.html` has a switch for it.

## Testing without printing

Open `marker.html` (or `marker.png`) full-screen on a laptop, tablet or second phone. Turn the brightness up, avoid reflections, and keep the marker at least about 10 cm across. At the event the marker would be printed, for example on a placemat, coaster, table card or shoebox lid.

## How it works

1. **QR code**: just a link to this page.
2. **Camera**: the browser shows the live camera feed (needs HTTPS and permission).
3. **Finding the marker**: MindAR (free, open source) finds it in the camera picture. `targets.mind` is the marker's compiled "fingerprint".
   In `index.html` the picture comes from Google AR (WebXR `camera-access`), see `marker-reader.js`. It fits one spot and one marker size to all the views together. The size is measured from how far the phone moved, so any screen size works. If the marker is moved, the shoe follows.
4. **3D**: three.js draws `models/shoe.glb` locked onto the marker.
5. **Colours**: each swatch recolours the shoe's materials by name (upper, band, midsole, sole, collar, laces).

## Files

| File | What it is |
|---|---|
| `index.html` | The experience on Google AR. Colourways and settings (size, turning speed) are at the top of the script. |
| `marker-reader.js` | Finds the marker in Google AR's camera picture |
| `basic.html` | The version for other phones. It has its own copy of the colourways and settings. |
| `marker.html`, `marker.png` | The marker, to show on a screen or print |
| `targets.mind` | Compiled marker used for tracking |
| `models/shoe.glb` | Placeholder shoe (generic, no logos) |
| `lib/` | three.js 0.160 and MindAR 1.2.5, bundled so no CDN is needed |
| `preview.png` | Simulated test: before and after a colour change |

## Swap in a real shoe

1. Export a GLB from Blender (File > Export > glTF 2.0, "glTF Binary").
2. Give the materials you want to recolour clear names, e.g. `upper`, `sole`.
3. Replace `models/shoe.glb` and edit the `COLOURWAYS` list in both pages so its `parts` use your material names.
4. Keep it under about 5 MB.

## Use a different marker

Choose a detailed, high-contrast image (no plain areas, no repeating pattern), compile it with the MindAR image compiler (linked from the MindAR docs), and replace `targets.mind` and `marker.png`.

## Hosting

Upload the whole folder to an HTTPS host (e.g. GitHub Pages), then point a QR code at the address.

## Good to know

- After using WebGL outside three.js, call `giveBackToThree()`, not just `resetState()`. Otherwise the shoe is drawn on the page's own canvas and never shows in Google AR.
- Add `?info` to the address to debug: if the marker isn't found within 8 seconds, it shows the picture being searched and any error.

## Known limits

- Google AR version: works well on a Samsung. No other phone tried yet.
- Basic version: can't follow you walking. On iPhone, allow "Motion & Orientation" access when asked.
- Placeholder model is deliberately simple.
