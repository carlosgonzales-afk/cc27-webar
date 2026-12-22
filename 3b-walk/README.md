# 3. Floor: life-size guide (final version)

This is the version of game 3 that the menu opens. The old `3-floor/` link and QR code redirect here. The earlier motion-sensor version is kept as `3-floor/gyro.html`, and this page still loads its model, voice clips and three.js from `3-floor/`, so don't delete that folder.

The same life-size guide as `3-floor/`, but with **world tracking**: the page works out where the phone is in the room, so she stays where you put her while you walk up to her and all the way round.

## Try it

1. Open the page on a phone. It picks the best tracking the phone offers. Add `?tracking=browser` to force the fallback.
2. Tap Start and allow what it asks for.
3. Point at the floor until it is found, then tap. She appears there, facing you, and never turns or follows.
4. Walk up to her, then round her. "Smaller" and "Bigger" adjust her size in steps of 4%.

| | Fallback | Google AR (preferred) |
|---|---|---|
| Used on | iPhone, and Androids without Google AR | Chrome on Android phones that support ARCore |
| Tracking | 8th Wall engine, in the web page | Built into the phone (WebXR and ARCore) |
| Size | Estimated: assumes the phone is 1.40 m above the floor (`PHONE_HEIGHT`) | Real metres |
| Floor | The height where most tracked points line up (`findFloor`) | Detected by the phone, tables are ignored |

The earlier "measured size" mode of the 8th Wall engine was removed: on a Samsung it put her on the ceiling.

## What has been checked

- **Google AR: tested on a real Samsung, held really well.** Chosen as the default for that reason.
- Fallback: tested on the same Samsung, clearly weaker. In a simulated room she drifted up to about 25 cm over a circle.
- **iPhone: not tested yet.**

Expect worse results on plain or shiny floors, in dim light, or with people moving through the picture.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole test. It borrows the model, voice clips and three.js from `../3-floor/` |
| `lib/8thwall/` | 8th Wall XR Engine 1.0.0 (`@8thwall/engine-binary`), unmodified |
| `lib/xrextras/` | 8th Wall XRExtras 1.0.0 (MIT), used to size the camera picture |
| `preview.png` | Screenshots from the simulated walk |

## Engine licence

The 8th Wall XR Engine is © 2026 Niantic Spatial, Inc. and is not open source. It is used under the XR Engine License Agreement in `lib/8thwall/LICENSE`, which includes the disclaimer of warranties. Keep the notice on the start screen, and do not modify the engine files. Read the licence before any commercial use.
