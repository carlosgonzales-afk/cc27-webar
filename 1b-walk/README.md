# 1b. Walk around the shoe (tracking test)

The colourway switcher from `1-show/` without the marker. On Android phones with Google AR (WebXR and ARCore in Chrome) you put the shoe on a table or the floor, walk round it and tap the colours.

- The shoe starts at real size, 30 cm (`SHOE_LENGTH`). Bigger goes up to four times that.
- It never spins or follows, so it stays where you put it.
- iPhones, and Androids without Google AR, get a link to the marker version in `1-show/`.
- It borrows the shoe from `../1-show/` and three.js from `../3-floor/`.

Checked in a WebXR emulator with a stubbed table and floor. **Not yet tried on a real phone.** The same method held really well on a Samsung in `3b-walk/`.
