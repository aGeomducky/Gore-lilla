// Small pictures for the level: a popup, a bar on the wrist, and the signs of the monster holograms. All are normal 2D canvases.
import { C, Pen } from './look.js';
import { SHELVES, MONSTERS, xpFor, MAX_LEVEL } from './shop.js';

// what is new on this level, for the popup
export const unlocks = level => [...SHELVES.flatMap(s => s.items).filter(i => i.level === level && level > 1).map(i => i.name), ...MONSTERS.filter(m => m.level === level && level > 1).map(m => m.name), ...(level === 20 ? ['THE DEEP WATER CAVES'] : [])];

// popup, 768 x 432. Show it 1.6 m in front of the head for 4 seconds. Not while somebody is being chased.
export class LevelUp {
  constructor() { this.canvas = document.createElement('canvas'); this.p = new Pen(this.canvas, 768, 432); }
  show(level, wallet) {
    const p = this.p, u = unlocks(level); p.g.clearRect(0, 0, 768, 432); p.g.save(); p.g.beginPath(); p.g.roundRect(0, 0, 768, 432, 26); p.g.clip(); p.back(); p.g.restore(); p.tape(44, 40, 680, 150); p.t('LEVEL ' + level, 384, 120, 104, C.ink, 'center', 620);
    p.tube(84, 222, 600, 42, level >= MAX_LEVEL ? 1 : wallet.xp / xpFor(level)); p.t(u.length ? 'NEW FOR YOU' : `NEXT LEVEL IN ${xpFor(level) - wallet.xp} XP`, 384, 306, 28, C.dim, 'center'); p.t(u.slice(0, 2).join('   '), 384, 360, 34, C.text, 'center', 700); this.changed = true;
  }
}
// bar for the inside of the wrist, 512 x 128. Real size about 12 x 3 cm. Visible when the player turns the palm to the face.
export class LevelBar {
  constructor(wallet) { this.w = wallet; this.canvas = document.createElement('canvas'); this.p = new Pen(this.canvas, 512, 128); this.note = ''; this.draw(); }
  gain(rock, bolts, xp) { this.note = `${rock}   ${xp} XP`; this.got = bolts; this.draw(); }          // after every rock; call clear() 2 seconds later
  clear() { this.note = ''; this.draw(); }
  draw() { const p = this.p, w = this.w; p.back(); p.t('LEVEL ' + w.level, 20, 36, 34); p.price(w.bolts, 492, 36, 34, C.brass); p.tube(20, 62, 472, 24, w.level >= MAX_LEVEL ? 1 : w.xp / xpFor(w.level)); if (this.note) { p.t(this.note, 20, 108, 24, C.dim); p.price(this.got, 492, 108, 26, C.text); } this.changed = true; }
}
// sign on the stand of a hologram, 640 x 320. State: yours, can be bought, too expensive, or only for the computer.
export class HoloSign {
  constructor(monster, wallet) { this.m = monster; this.w = wallet; this.canvas = document.createElement('canvas'); this.p = new Pen(this.canvas, 640, 320); this.draw(); }
  press() { const ok = this.w.pickMonster(this.m.id) || (this.w.buyMonster(this.m.id) && this.w.pickMonster(this.m.id)); this.draw(); return ok; }                         // the red button on the stand: buys it, or picks it when it is yours. Draw the other signs again after it
  draw() {
    const p = this.p, m = this.m, w = this.w; p.back(); p.t(m.name, 320, 54, 52, C.text, 'center', 600); p.t(m.info, 320, 104, 23, C.dim, 'center', 600);
    if (m.computer) { p.rect(40, 150, 560, 130, C.deep, 8); p.t('NOT A PLAYER', 320, 218, 48, C.dim, 'center'); }
    else if (w.monster === m.id) { p.tape(40, 150, 560, 130); p.t('PICKED', 320, 220, 72, C.ink, 'center'); }
    else if (w.hasMonster(m.id)) { p.rect(40, 150, 560, 130, C.deep, 8); p.t('YOURS', 320, 194, 48, C.text, 'center'); p.t('PRESS TO PICK', 320, 246, 28, C.dim, 'center'); }
    else { p.rect(40, 150, 235, 130, C.deep, 8); p.t('LEVEL', 157, 184, 28, C.dim, 'center'); p.t(String(m.level), 157, 238, 66, C.text, 'center'); p.t('OR', 320, 216, 34, C.dim, 'center'); const can = w.bolts >= m.price; p.rect(365, 150, 235, 130, can ? C.red : C.deep, 8); const s = String(m.price), x = p.wide(s, 58); p.bolt(482 - x / 2 - 8, 216, 22); p.t(s, 482 + 24, 218, 58, can ? '#fff1e0' : C.text, 'center'); }
    this.changed = true;
  }
}
