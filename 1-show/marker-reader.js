/* Finds the CC27 marker in the camera picture that Google AR (WebXR "camera-access") hands us.
   MindAR does the recognising. We run its steps ourselves instead of its video loop, because every
   result has to be paired with where the phone was at the moment that picture was taken. */
import * as THREE from 'three';
import { Controller } from './lib/mindar/mindar-image.prod.js';

const W = 480, H = 1040;   // size of the picture we search. Bigger sees further, but is slower
const FLIP = new THREE.Matrix4().makeScale(1, -1, -1);   // MindAR's camera looks down +z with y down, WebXR's down -z with y up

export async function createMarkerReader(targetsUrl) {
  const mind = new Controller({ inputWidth: W, inputHeight: H, maxTrack: 1 });
  const { dimensions: [[mw, mh]], matchingDataList } = await mind.addImageTargets(targetsUrl);
  const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.fillRect(0, 0, W, H);
  mind.dummyRun(canvas);   // the first run is slow, so get it over with before the camera starts

  let gl, binding, program, vao, fbo, scaleLoc, lens = '', busy = false, last = null, turn = 0;
  const report = { looks: 0, points: 0, error: '', width: 0, height: 0, picture: canvas };   // shown on screen when the marker isn't found
  const pixels = new ImageData(W, H), bytes = new Uint8Array(pixels.data.buffer);

  function setup(session, context) {
    gl = context; binding = new XRWebGLBinding(session, gl);
    const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(program, s); };
    program = gl.createProgram();
    // one big triangle. The picture fills the width, and is written top row first
    shader(gl.VERTEX_SHADER, `#version 300 es
      uniform float tall; out vec2 uv;
      void main() { vec2 p = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.); uv = vec2(p.x, -p.y * tall) * .5 + .5; gl_Position = vec4(p, 0, 1); }`);
    shader(gl.FRAGMENT_SHADER, `#version 300 es
      precision highp float; uniform highp sampler2D pic; in vec2 uv; out vec4 col;
      void main() { col = uv.y < 0. || uv.y > 1. ? vec4(0, 0, 0, 1) : vec4(texture(pic, uv).rgb, 1); }`);
    gl.linkProgram(program); scaleLoc = gl.getUniformLocation(program, 'tall'); vao = gl.createVertexArray();
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, W, H);
    fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  }

  function copyPicture(view) {   // the camera texture only exists during this frame
    const { width, height } = Object.assign(report, { width: view.camera.width, height: view.camera.height }), tall = (H / height) * (width / W);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, W, H);
    for (const x of [gl.BLEND, gl.DEPTH_TEST, gl.CULL_FACE, gl.SCISSOR_TEST, gl.STENCIL_TEST]) gl.disable(x);
    gl.colorMask(true, true, true, true); gl.useProgram(program); gl.bindVertexArray(vao); gl.uniform1f(scaleLoc, tall);
    gl.activeTexture(gl.TEXTURE0); gl.bindSampler(0, null); gl.bindTexture(gl.TEXTURE_2D, binding.getCameraImage(view.camera));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
    ctx.putImageData(pixels, 0, 0);

    // tell MindAR about this phone's lens
    const P = view.projectionMatrix, key = [P[0], P[5], P[8], P[9], tall].map(x => x.toFixed(4)).join();
    if (key !== lens) {
      lens = key;
      const h = H / tall;   // height of the whole picture at this width
      const K = [[P[0] * W / 2, 0, (1 - P[8]) * W / 2], [0, P[5] * h / 2, H / 2 + P[9] * h / 2], [0, 0, 1]];
      mind.projectionTransform = mind.tracker.projectionTransform = K;
      mind.worker.postMessage({ type: 'setup', inputWidth: W, inputHeight: H, projectionTransform: K, debugMode: false, matchingDataList });
      last = null;
    }
  }

  async function search(camera, metresPerWidth) {
    const picture = mind.inputLoader.loadInput(canvas);
    try {
      let m = null;
      if (last) {   // start from where the marker should be now, given how the phone moved since
        const move = camera.clone().invert().multiply(last.camera), e = move.elements, k = mw / metresPerWidth;
        e[12] *= k; e[13] *= k; e[14] *= k;
        m = await mind._trackAndUpdate(picture, toRows(move.premultiply(FLIP).multiply(FLIP).multiply(fromRows(last.m))), 0);
      }
      if (!m) {   // look for it from scratch: the middle of the picture every other time, else around it
        const { featurePoints } = turn++ % 2 ? mind.cropDetector.detectMoving(picture) : mind.cropDetector.detect(picture);
        report.points = featurePoints.length;
        const found = await mind._workerMatch(featurePoints, [0]);
        if (found.targetIndex === 0) m = await mind._trackAndUpdate(picture, found.modelViewTransform, 0);
      }
      last = m && { m, camera };
      if (!m) return null;
      // marker in the world: centre direction in marker widths, and which way it faces
      const pose = new THREE.Matrix4().fromArray(mind.getWorldMatrix(m, 0)).multiply(new THREE.Matrix4().makeTranslation(mw / 2, mh / 2, 0)).premultiply(camera.clone().setPosition(0, 0, 0));
      const ray = new THREE.Vector3().setFromMatrixPosition(pose).divideScalar(mw);
      return { from: new THREE.Vector3().setFromMatrixPosition(camera), ray, rotation: new THREE.Quaternion().setFromRotationMatrix(pose) };
    } finally { picture.dispose(); }
  }

  return {
    setup, report, forget() { last = null; },
    /* Call every frame. Starts a search when the last one is done. onResult gets null when there is no marker. */
    read(view, metresPerWidth, onResult) {
      if (busy) return false;
      busy = true; report.looks++;
      const failed = e => { console.error(e); report.error = e.message; last = null; };
      try { copyPicture(view); } catch (e) { failed(e); busy = false; return true; }   // one bad frame must not stop the search
      search(new THREE.Matrix4().fromArray(view.transform.matrix), metresPerWidth)
        .then(onResult).catch(failed).finally(() => { busy = false; });
      return true;   // we used the page's WebGL context, so three.js has to reset its state
    },
  };
}
const fromRows = r => new THREE.Matrix4().set(...r[0], ...r[1], ...r[2], 0, 0, 0, 1);
const toRows = ({ elements: e }) => [0, 1, 2].map(i => [e[i], e[i + 4], e[i + 8], e[i + 12]]);

/* Where is the marker, and how big is it?
   The camera alone can't tell a small marker nearby from a big one far away. Google AR knows how far the
   phone really moved, so comparing the two while people move gives the marker's true size.
   Every sighting says: centre = from + size * ray. We fit the one centre and size that suit all sightings
   from all sides together, so a single slanted view can't drag the shoe about. */
export function createMarkerFit(guess) {
  let views = [], size = guess, trust = 0.02, spread = 0, odd = 0, oddSince = 0;   // trust: how far (m) the phone must move before we believe the fit over the guess
  const centre = new THREE.Vector3(), v = new THREE.Vector3(), oddSpot = new THREE.Vector3(), facing = new THREE.Vector3();
  function fit() {
    const f = new THREE.Vector3(), r = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3();
    let sum = 0, ff = 0, fr = 0;
    for (const s of views) { s.w = s.straight ** 4 / s.ray.lengthSq(); sum += s.w; f.addScaledVector(s.from, s.w); r.addScaledVector(s.ray, s.w); }   // close and straight views count for more
    f.divideScalar(sum); r.divideScalar(sum);
    for (const s of views) { a.subVectors(s.from, f); b.subVectors(s.ray, r); ff += a.lengthSq() * s.w / sum; fr -= a.dot(b) * s.w / sum; }
    size = THREE.MathUtils.clamp((trust ** 2 + ff) / Math.max(trust ** 2 / guess + fr, 1e-6), 0.04, 2);
    centre.copy(f).addScaledVector(r, size); spread = Math.sqrt(ff);
  }
  return {
    centre, get size() { return size; },
    get sure() { return spread > 0.12; },
    /* Returns false for a reading we don't use. The caller should then search from scratch, not build on it. */
    add({ from, ray, rotation }) {
      const straight = Math.abs(facing.set(0, 0, 1).applyQuaternion(rotation).dot(v.copy(ray).normalize()));   // 1 = seen straight on, 0 = edge-on
      if (straight < (this.sure ? 0.5 : 0.35)) return false;   // slanted views are unreliable, and we don't need them once we know the spot
      v.copy(from).addScaledVector(ray, size);
      if (views.length && v.distanceTo(centre) > 0.05 + 0.08 * ray.length() * size) {
        // disagrees with what we know. Believe it only if fresh readings keep pointing to the same new spot
        if (!odd || v.distanceTo(oddSpot) > 0.1) { odd = 0; oddSince = performance.now(); }
        odd++; oddSpot.copy(v);
        if (odd < (this.sure ? 9 : 4) || performance.now() - oddSince < (this.sure ? 1000 : 400)) return false;
        this.restart();   // the marker was moved, or Google AR lost its bearings
      } else odd = 0;
      const near = views.find(s => s.from.distanceTo(from) < 0.03);
      if (!near) { views.push({ from: from.clone(), ray: ray.clone(), straight, n: 1 }); if (views.length > 150) views.shift(); }
      else if (near.n < 10) { near.n++; near.from.lerp(from, 1 / near.n); near.ray.lerp(ray, 1 / near.n); }
      fit(); return true;
    },
    shift(by) { for (const s of views) s.from.add(by); centre.add(by); },   // Google AR corrected its map
    restart() { if (this.sure) { guess = size; trust = 0.15; } views = []; odd = 0; },
  };
}
