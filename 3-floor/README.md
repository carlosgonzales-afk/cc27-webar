# 3. Floor: Life-size guide (CC27 WebAR test)

> **Replaced (22 Dec 2026):** game 3 is now the walk-around version in `../3b-walk/`, which uses Google AR on Android. `index.html` here only redirects there, so old links and QR codes still work. This motion-sensor version is kept as `gyro.html`. The model, voice clips and three.js in this folder are still used by `3b-walk/`.

Open the page on a phone and tap Start. Point the phone at the floor and tap: a life-size guide appears about 2 m in front of you. She says "Hello, and welcome to the Coach Conference 2027", then question buttons appear. Tap a question and she answers out loud through the phone speaker, with the words shown at the top.

## How it works

1. **Camera**: the live camera feed is shown behind her (needs HTTPS and permission).
2. **Floor**: there is no floor tracking. The page guesses where the floor is from how far down you tilt the phone, assuming you hold it about 1.35 m above the floor (`PHONE_HEIGHT`). If she looks like she is floating or sinking, change that number.
3. **Motion**: the phone's motion sensors keep her in place when you turn and tilt (same as 2. Play). She always turns to face you.
4. **Follow**: the phone can't tell when you walk, so if you look away from her (more than `FOLLOW_ANGLE`, 35°) for almost a second, she glides back in front of you. That way she never gets lost.
5. **Voice**: each answer is a pre-recorded MP3 in `audio/`, made with an AI voice (Higgsfield, ElevenLabs engine, female preset voice "Imogen"), so she sounds the same on every phone.
6. **Animations**: "Idle_12" while waiting, "Talk_with_Left_Hand_on_Hip" while talking.

It works the same on iPhone and Android. iPhone asks for "motion and orientation" access when you tap Start.

## Limits

- You can't walk round her: she stays put when you **turn**, but moves with you if you **walk**. Walking round her needs world tracking (SLAM): see the test in `3b-walk/`.
- Her mouth does not move when she talks (the model has no face shapes for lip sync).
- The floor is a guess, so she can look slightly too high or low on some people's phones.
- On iPhone, check the sound with the silent switch both on and off (not tested yet).
- On a laptop (no motion sensor) you can drag to look around, for testing only.

## Changing what she says

The questions and answers are at the top of the script in `index.html` (`GREETING` and `QUESTIONS`). The answers are made-up placeholders. To change one, edit the text there and record a new MP3 with the same name in `audio/` (e.g. `audio/lunch.mp3`), then add 1 to `AUDIO_VERSION` so phones fetch the new clip instead of a cached one.

## The model

`models/guide.glb` (1 MB) is the Meshy athlete from the Zero Hit game, slimmed down from the 47 MB Meshy export: 1K textures (the darker skin tone and black and red shoes from the game version), only the two animations used here, and compressed with meshopt. Logos on the clothes were painted out of the texture because this repository is public.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole experience |
| `models/guide.glb` | The guide (Meshy, made on a paid plan) |
| `audio/*.mp3` | Her voice lines |
| `lib/three/` | three.js 0.160 and the add-ons it needs, copied so the folder works on its own |
| `preview.png` | Screenshots from a laptop browser |
