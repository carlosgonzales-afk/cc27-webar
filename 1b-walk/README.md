# 1b. Walk around the shoe (marker plus room tracking, test)

The colourway switcher from `1-show/`, with the same CC27 marker and better tracking. The marker sets where the shoe goes. Room tracking then holds it there, so you can walk round it, get close and look away from the marker.

- Runs in the normal browser. The start screen says which tracking the phone gets:
  - **Google AR** (WebXR and ARCore), on Androids that have it. The same tracking as the guide in `3b-walk/`.
  - **8th Wall engine**, for iPhone and other Androids. Weaker: on a Samsung the shoe did not stay put. `?tracking=browser` forces it.
- Marker standing up (laptop screen): the shoe sits on the table in front of it. Marker lying flat: the shoe stands on top of it, best for walking all the way round.
- The marker has to be seen fairly straight on the first time. If it lies flat, look down at it from above.
- Smaller and Bigger step through `SIZES`, as multiples of the marker's width. Find marker starts again.
- When the marker is back in view, the shoe eases to the right spot, which removes any drift.

## How Google AR mode finds the marker

Google AR shares its camera picture with the page (WebXR `camera-access`). `marker-reader.js` searches it with MindAR, using `../1-show/targets.mind`. It then fits one spot and one marker size to all the views together. The size is measured from how far the phone moved, so any screen size works. Moving the marker makes it start again at the new place.

If the marker isn't found within 8 seconds, a small "Test info" readout shows the picture being searched. A screenshot of it says what is wrong. Remove it (`showCheck` in `index.html`) before showing this to guests.

After using WebGL outside three.js, call `giveBackToThree()`, not just `resetState()`. Otherwise the shoe is drawn on the page's own canvas and never shows in Google AR.

## If the marker changes

- Google AR mode: replace `../1-show/targets.mind`, as for `1-show/`.
- 8th Wall mode: `target/marker_luminance.png` is a grey, slightly blurred 480 x 640 crop of `../1-show/marker.png`. The blur matters, the engine did not recognise the sharp version. Make it again and update `TARGET` in `index.html`.

The 8th Wall engine is in `../3b-walk/lib/8thwall/` (see its LICENSE), MindAR in `../1-show/lib/mindar/`, three.js in `../3-floor/`.

Google AR mode is checked in a WebXR emulator only. **Not yet tried on a real phone.**
