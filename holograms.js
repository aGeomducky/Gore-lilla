// The hall of holograms in the Be the Monster lobby: six stands, a see-through monster on each, a sign and a red button.
// needs shop.js and level_screens.js + look.js (folder Level_And_Shop) in the same folder
import { MONSTERS } from './shop.js';
import { HoloSign } from './level_screens.js';

export const VERT = `
attribute vec3 color; uniform float time; uniform float seed; varying vec3 vN; varying vec3 vV; varying float vY; varying float vC;
void main() {
  vec3 p = position; float g = step(.988, sin(time * 1.7 + seed * 9.) * sin(time * 5.3 + seed));      // now and then a short jump to the side
  p.x += g * .035 * step(.55, sin(position.y * 23. + time * 40.));
  vec4 w = modelMatrix * vec4(p, 1.), v = viewMatrix * w; vN = normalize(normalMatrix * normal); vV = -v.xyz; vY = w.y; vC = color.r; gl_Position = projectionMatrix * v;
}`;
export const FRAG = `
precision highp float; uniform float time; uniform float seed; uniform float bright; uniform vec3 tint; varying vec3 vN; varying vec3 vV; varying float vY; varying float vC;
void main() {
  vec3 n = normalize(vN), v = normalize(vV); float f = pow(1. - abs(dot(n, v)), 2.2), up = .5 + .5 * n.y;
  float line = .80 + .20 * sin(vY * 420. - time * 5.), band = smoothstep(.90, 1., sin(vY * 2.1 - time * 1.3 + seed)), hum = .95 + .05 * sin(time * 31. + seed * 5.);
  float key = max(dot(n, normalize(vec3(-.45, .65, .60))), 0.);                    // a soft lamp from the upper left, so the shape is easy to read
  float a = (.05 + .75 * vC * vC * key * key + .12 * up + .70 * f + .30 * band) * line * hum; vec3 c = mix(tint, vec3(1.), clamp(f * .35 + band * .2, 0., .5)) * a * bright * 1.5;
  gl_FragColor = vec4(c, 1.);
}`;

export class HologramHall {
  // gltf = Monster_Holograms.glb, points = points of Lobby_Data.json, wallet = the Wallet of THIS player, onPick(id) when they picked a monster to play
  constructor(THREE, gltf, points, wallet, { onPick = () => {}, onBuy = () => {}, onSound = () => {} } = {}) {
    this.T = THREE; this.group = new THREE.Group(); this.group.name = 'Hologram_Hall'; this.time = 0; this.stands = []; this.v = new THREE.Vector3(); this.held = [null, null]; this.wallet = wallet; this.on = { onPick, onBuy, onSound };
    const get = n => gltf.scene.getObjectByName(n);
    MONSTERS.forEach((m, i) => {
      const at = points['Place_Hologram_' + (i + 1)], src = get(m.model); if (!at || !src) return;
      const g = new THREE.Group(); g.position.set(at[0], at[1], at[2]); this.group.add(g);
      const uni = { time: { value: 0 }, seed: { value: i * 1.7 }, bright: { value: 1 }, tint: { value: new THREE.Color(.16, .95, .78) } };
      const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: uni, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
      const first = new THREE.ShaderMaterial({ vertexShader: mat.vertexShader, fragmentShader: 'void main(){gl_FragColor=vec4(0.);}', uniforms: uni, colorWrite: false });      // hides the inside and the back
      const body = new THREE.Group(), a = new THREE.Mesh(src.geometry, first), b = new THREE.Mesh(src.geometry, mat); a.renderOrder = 10; b.renderOrder = 11; body.add(a, b); body.position.y = .13; body.scale.setScalar(.80); g.add(body);
      const sign = new HoloSign(m, wallet), tex = new THREE.CanvasTexture(sign.canvas); tex.flipY = false; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
      const s = new THREE.Mesh(get('Holo_Sign').geometry, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); g.add(s);
      const btn = get('Holo_Button').clone(), ring = get('Holo_Button_Ring').clone(); if (!m.computer) g.add(btn, ring);
      this.stands.push({ m, g, body, uni, sign, tex, btn, rest: btn.position.clone(), down: 0, turn: i * .9 });
    });
    this.refresh();
  }
  refresh() { for (const s of this.stands) { s.sign.draw(); s.uni.bright.value = s.m.computer ? .75 : this.wallet.monster === s.m.id ? 1.25 : this.wallet.hasMonster(s.m.id) ? .95 : .55; } }      // call it after a level up or when bolts change
  // every frame. head = where the player's eyes are, tips = [left finger tip, right finger tip], all in world space, null = no hand
  update(dt, head, tips) {
    this.time = (this.time + dt) % 1000; const e = this.group.worldToLocal(this.v.copy(head)), ex = e.x, ez = e.z;
    for (const s of this.stands) {                                            // only the ones you can see through the opening in the wall are drawn
      const p = s.g.position, k = (4.6 - ez) / (p.z - ez); s.g.visible = ez > 4.4 || (ex + (p.x + .65 - ex) * k > 1.15 && ex + (p.x - .65 - ex) * k < 5.05);
    }
    const want = new Set();
    tips.forEach((tip, h) => {
      let hit = null;
      if (tip) for (const s of this.stands) {
        if (s.m.computer) continue; const v = s.g.worldToLocal(this.v.copy(tip)).sub(s.rest), k = this.held[h] === s ? .012 : 0;      // -z is out of the stand, to the player
        if (Math.hypot(v.x, v.y) < .055 + k && v.z > -.040 - k && v.z < .06) { hit = s; break; }
      }
      if (hit) { want.add(hit); if (!this.held[h] && hit.down < .3) this.press(hit); }
      this.held[h] = hit;
    });
    for (const s of this.stands) {
      s.uni.time.value = this.time; s.body.rotation.y = Math.PI + Math.sin(this.time * .45 + s.turn) * .55; s.down += ((want.has(s) ? 1 : 0) - s.down) * Math.min(1, dt * 25); s.btn.position.z = s.rest.z + .014 * s.down;
      if (s.sign.changed) { s.tex.needsUpdate = true; s.sign.changed = false; }
    }
  }
  press(s) {
    const had = this.wallet.hasMonster(s.m.id), ok = s.sign.press(); this.on.onSound(ok ? 'confirm' : 'error'); if (!ok) return;
    if (!had) this.on.onBuy(s.m.id); this.on.onPick(s.m.id); this.refresh();
  }
}
