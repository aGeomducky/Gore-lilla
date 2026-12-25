// Puts the screen on the model and lets fingers press the keys. Needs three.js, Lobby_Computer.glb and lobby_screen.js.
//   const pc = new LobbyComputer(THREE, gltf.scene, ui);   every frame:  pc.update(dt, [leftFingerTip, rightFingerTip])
// leftFingerTip / rightFingerTip: THREE.Vector3 in WORLD space (tip of the index finger). Leave a hand out (null) if there is none.
export class LobbyComputer {
  constructor(THREE, model, ui) {
    this.T = THREE; this.model = model; this.ui = ui; this.keys = []; this.held = [null, null];
    const tex = this.tex = new THREE.CanvasTexture(ui.canvas); tex.flipY = false; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
    const scr = model.getObjectByName('Screen'); scr.material = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
    this.ready = false; this.v = new THREE.Vector3();
  }
  // data = keyboard.json
  setKeys(data) {
    const { Vector3 } = this.T; this.up = new Vector3(...data.press_axis); this.right = new Vector3(1, 0, 0); this.fwd = new Vector3().crossVectors(this.right, this.up); this.depth = data.press_depth;
    this.keys = data.keys.map(k => { const bone = this.model.getObjectByName(k.node); return { name: k.node.slice(4), bone, rest: bone.position.clone(), top: new Vector3(...k.top), w: k.size[0] / 2, h: k.size[1] / 2, down: 0 }; });
    this.ready = true;
  }
  update(dt, tips) {
    if (this.ui.changed) { this.tex.needsUpdate = true; this.ui.changed = false; }
    if (!this.ready) return;
    const want = new Set(), v = this.v;
    tips.forEach((tip, hand) => {
      if (!tip) { this.held[hand] = null; return; }
      let hit = null;
      for (const k of this.keys) {
        this.model.worldToLocal(v.copy(tip)).sub(k.top); const x = v.dot(this.right), y = v.dot(this.fwd), z = v.dot(this.up);
        const g = this.held[hand] === k ? .006 : 0;                                     // a held key lets go a little later, so it does not stutter
        if (Math.abs(x) < k.w + g && Math.abs(y) < k.h + g && z < (g ? .012 : .002) && z > -.05) { hit = k; break; }
      }
      if (hit) want.add(hit);
      if (hit && !this.held[hand] && hit.down < .2) { this.ui.press(hit.name); this.onPress?.(hand, hit.name); }     // one press per touch; sliding over other keys does nothing
      this.held[hand] = hit || (this.held[hand] && this.above(tip) ? this.held[hand] : null);
    });
    for (const k of this.keys) { k.down += ((want.has(k) ? 1 : 0) - k.down) * Math.min(1, dt * 30); k.bone.position.copy(k.rest).addScaledVector(this.up, -this.depth * k.down); }
  }
  above(tip) { const v = this.model.worldToLocal(this.v.copy(tip)).sub(this.keys[0].top); return v.dot(this.up) < .012 && v.dot(this.up) > -.05; }       // finger still down among the keys
}

// White FPS number that stays in the corner of the view. Make it once, add it to the camera, call tick(dt) every frame.
//   const fps = new FpsOverlay(THREE); camera.add(fps.mesh); scene.add(camera); fps.mesh.visible = settings.fps === 'ON'
export class FpsOverlay {
  constructor(THREE) {
    const c = this.c = document.createElement('canvas'); c.width = 256; c.height = 64; this.g = c.getContext('2d'); this.tex = new THREE.CanvasTexture(c); this.tex.colorSpace = THREE.SRGBColorSpace;
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(.12, .03), new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false }));
    this.mesh.position.set(-.16, .15, -.6); this.mesh.renderOrder = 9999; this.mesh.frustumCulled = false; this.n = 0; this.t = 0;
  }
  tick(dt) {
    if (!this.mesh.visible) return; this.n++; this.t += dt; if (this.t < .5) return;
    const g = this.g; g.clearRect(0, 0, 256, 64); g.font = 'bold 44px Arial, sans-serif'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.fillText(Math.round(this.n / this.t) + ' FPS', 6, 34); this.tex.needsUpdate = true; this.n = this.t = 0;
  }
}
