// three.js part of the lobby screens: buttons you can push, and the monster camera.
const screenTex = (THREE, canvas) => { const t = new THREE.CanvasTexture(canvas); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

// one per voting screen. model = the "Vote" node (a clone), ui = VoteScreen. Every frame: update(dt, [leftFingerTip, rightFingerTip]) in WORLD space, null = no hand
export class VoteTerminal {
  constructor(THREE, model, ui) {
    this.model = model; this.ui = ui; this.tex = screenTex(THREE, ui.canvas); this.v = new THREE.Vector3();
    const scr = model.getObjectByName('Vote_Screen'); scr.material = new THREE.MeshBasicMaterial({ map: this.tex, toneMapped: false });
    this.btn = [1, 2, 3].map(n => { const o = model.getObjectByName('Vote_Button_' + n); return { n, o, rest: o.position.clone(), out: new THREE.Vector3(0, 0, 1).applyQuaternion(o.quaternion), down: 0 }; }); this.held = [null, null];
  }
  update(dt, tips) {
    if (this.ui.changed) { this.tex.needsUpdate = true; this.ui.changed = false; }
    const want = new Set();
    tips.forEach((tip, hand) => {
      let hit = null;
      if (tip) for (const b of this.btn) {                                    // measured from the rest place, in the button's own directions: z = out of the panel
        const v = this.model.worldToLocal(this.v.copy(tip)).sub(b.rest).applyQuaternion(b.o.quaternion.clone().invert()), g = this.held[hand] === b ? .012 : 0;
        if (Math.abs(v.x) < .080 + g && Math.abs(v.y) < .055 + g && v.z < .030 + g && v.z > -.06) { hit = b; break; }
      }
      if (hit) { want.add(hit); if (!this.held[hand] && hit.down < .3) { this.ui.press(hit.n); this.onPress?.(hand, hit.n); } }
      this.held[hand] = hit;
    });
    for (const b of this.btn) { b.down += ((want.has(b) ? 1 : 0) - b.down) * Math.min(1, dt * 25); b.o.position.copy(b.rest).addScaledVector(b.out, -.012 * b.down); }
  }
}

// the big flat screen: shows what the monster sees. model = the "Monster_Cam" node
export class MonsterCam {
  constructor(THREE, model, { width = 384, height = 216, fps = 12 } = {}) {
    this.T = THREE; this.scr = model.getObjectByName('Monster_Cam_Screen'); this.every = 1 / fps; this.t = 0; this.on = false;
    this.rt = new THREE.WebGLRenderTarget(width, height, { generateMipmaps: false }); this.cam = new THREE.PerspectiveCamera(80, width / height, .05, 35);
    // a picture from the camera is upside down compared with a picture from a glTF file, so turn it once
    this.rt.texture.wrapT = THREE.RepeatWrapping; this.rt.texture.repeat.y = -1; this.rt.texture.offset.y = 1;
    this.live = new THREE.MeshBasicMaterial({ map: this.rt.texture, color: 0xffb3a3, toneMapped: false });      // a little red
    const c = document.createElement('canvas'); c.width = 768; c.height = 432; const g = c.getContext('2d'); g.fillStyle = '#0b0f0d'; g.fillRect(0, 0, 768, 432);
    for (let i = 0; i < 5000; i++) { const q = 14 + Math.random() * 34 | 0; g.fillStyle = `rgb(${q},${q},${q})`; g.fillRect(Math.random() * 768, Math.random() * 432, 4, 2); }
    g.textAlign = 'center'; g.fillStyle = '#d9d6c6'; g.font = 'bold 54px Arial, sans-serif'; g.fillText('MONSTER CAMERA', 384, 210); g.fillStyle = '#8b9187'; g.font = 'bold 32px Arial, sans-serif'; g.fillText('NO SIGNAL', 384, 268);
    this.off = new THREE.MeshBasicMaterial({ map: screenTex(THREE, c), toneMapped: false }); this.scr.material = this.off; this.p = new THREE.Vector3();
  }
  // headPos, headQuat: where the monster PLAYER's eyes are and look, in world space (null = no monster, shows NO SIGNAL)
  // before / after: your functions that show and hide things for this picture (the map, the monster's own body)
  update(dt, renderer, scene, viewerPos, headPos, headQuat, before, after) {
    const on = !!headPos; if (on !== this.on) { this.on = on; this.scr.material = on ? this.live : this.off; this.t = 1; }
    if (!on || this.scr.getWorldPosition(this.p).distanceTo(viewerPos) > 12) return;
    this.t += dt; if (this.t < this.every) return; this.t = 0;
    this.cam.position.copy(headPos); this.cam.quaternion.copy(headQuat); this.cam.updateMatrixWorld();
    const xr = renderer.xr.enabled, rt = renderer.getRenderTarget(), sh = renderer.shadowMap.autoUpdate; this.scr.visible = false;      // never film its own screen
    renderer.xr.enabled = false; renderer.shadowMap.autoUpdate = false; before?.();
    try { renderer.setRenderTarget(this.rt); renderer.clear(); renderer.render(scene, this.cam); }
    finally { after?.(); renderer.setRenderTarget(rt); renderer.xr.enabled = xr; renderer.shadowMap.autoUpdate = sh; this.scr.visible = true; }
  }
}
