# 1b. Walk around the shoe (marker plus room tracking, test)

The colourway switcher from `1-show/`, with the same CC27 marker and better tracking. The marker sets where the shoe goes. Room tracking then holds it there, so you can walk round it, get close and look away from the marker.

- Made for iPhone and Android, in the normal browser.
- Marker standing up (laptop screen): the shoe sits on the table in front of it. Marker lying flat: the shoe stands on top of it, best for walking all the way round.
- The marker has to be seen fairly straight on the first time. If it lies flat, look down at it from above.
- Smaller and Bigger step through `SIZES`, as multiples of the marker's width. Find marker starts again.
- When the marker is back in view, the shoe eases to the right spot, which removes any drift.

`target/marker_luminance.png` is what the engine looks for: a grey, slightly blurred 480 x 640 crop of `../1-show/marker.png`. The blur matters, the engine did not recognise the sharp version. If the marker changes, make this file again and update `TARGET` in `index.html`.

Tracking is the 8th Wall engine in `../3b-walk/lib/8thwall/` (see its LICENSE). The shoe and marker come from `../1-show/`, three.js from `../3-floor/`.

Checked in a simulated room only. **Not yet tried on a real phone.**
