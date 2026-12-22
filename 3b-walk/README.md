# 3b. Walk around the guide (tracking test)

The same life-size guide as `3-floor/`, but with **world tracking**: the page works out where the phone is in the room, so she stays where you put her while you walk up to her and all the way round.

## Try it

1. Open the page on a phone, tap Start and allow camera and motion.
2. Point at the floor and tap. She appears there, facing you, and never turns or follows.
3. Walk up to her, then round her. The label on the right shows how far away she is.

**A: quick start** begins straight away. Her size depends on a guess that the phone starts 1.40 m above the floor (`PHONE_HEIGHT`). **B: measured size** tries to measure the room in real metres, and first asks you to move the phone forwards and back.

## What has been checked

- Checked in desktop Chromium with a simulated room, camera path and motion sensors, **not yet on a real phone**.
- Mode A: over a full circle round her she stayed within about 25 cm of her spot. In one run the tracking lost her after the test machine stalled, and did not report it. If that happens, tap "Move her" and place her again.
- Mode B: the tracking followed the circle, but never finished measuring the room in the simulation, so she could not be placed.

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
