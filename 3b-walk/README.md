# 3b. Walk around the guide (tracking test)

The same life-size guide as `3-floor/`, but with **world tracking**: the page works out where the phone is in the room, so she stays where you put her while you walk up to her and all the way round.

## Try it

1. Open the page on a phone. On Android with Google's AR support you can choose between two kinds of tracking. On iPhone there is only A.
2. Tap Start and allow what it asks for.
3. Point at the floor until it is found, then tap. She appears there, facing you, and never turns or follows.
4. Walk up to her, then round her. "Smaller" and "Bigger" adjust her size in steps of 4%.

| | A: any phone | B: Google AR |
|---|---|---|
| Runs on | iPhone and Android browsers | Chrome on Android phones that support ARCore |
| Tracking | 8th Wall engine, in the web page | Built into the phone (WebXR and ARCore) |
| Size | Estimated: assumes the phone is 1.40 m above the floor (`PHONE_HEIGHT`) | Real metres |
| Floor | The height where most tracked points line up (`findFloor`) | Detected by the phone, tables are ignored |

The earlier "measured size" mode of the 8th Wall engine was removed: on a Samsung it put her on the ceiling.

## What has been checked

- First version of A: tried on a Samsung. Usable, with drift.
- Current A: simulated room only. It found the floor to within about 1 cm, also with a plain floor. Drift was **not** measurably better than the first version (up to about 20 cm over a partial walk).
- B: emulated headset only, to check placing, staying put, facing and size. **Tracking quality needs a real phone.**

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
