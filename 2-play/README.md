# 2. Play: Catch the balls (CC27 WebAR test)

Open the page on a phone and tap Play. Balls fall from the sky all around you. An orange ring floats in front of your phone, and you turn and tilt the phone to get the balls inside the ring. Each ball is 1 point, gold balls are 3. You have 20 seconds. No marker is needed.

## How it works

1. **Camera**: the browser shows the live camera feed behind the game (needs HTTPS and permission).
2. **Motion**: the phone's motion sensors (the same ones used in 1. Show when the marker is lost) tell the game which way the phone points. The game world turns the other way, so the balls stay put around you.
3. **Ring**: fixed in front of the phone. A ball counts as caught when it appears inside the ring.
4. **Arrows**: the orange edges show that balls are falling to your left or right, off screen.

It is designed to work the same on iPhone and Android, but hasn't been tried on an iPhone yet. iPhone asks for "motion and orientation" access when you tap Play.

## Limits

- It follows you **turning and tilting**, not **walking**. Stepping sideways does not move the ring past the balls. Following walking needs world tracking (SLAM), which free tools only offer on Android, or a paid platform such as Zappar.
- The balls aren't fixed to anything real (floor, table), they just float in the space around you.
- Without motion sensors (a laptop, or a phone where they were refused) you drag the screen to look around. The game says so at the bottom.

## Settings

The numbers at the top of the script in `index.html` control the game: length (`GAME_SECONDS`), ring size, how often balls fall, how far left and right they spread, and how often gold balls appear.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole game |
| `lib/three/` | three.js 0.160 (3D drawing), copied so the folder works on its own |

Placeholder shapes and colours only, no client assets.
