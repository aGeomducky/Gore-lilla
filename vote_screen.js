// GORE-LILLLA voting screen: draws on a 2D canvas (960 x 640) for the mesh "Vote_Screen". No libraries.
//   const v = new VoteScreen({ title: 'VOTE FOR THE MAP', options: [{ id: 'base', name: 'THE BASE' }, ...], onVote: id => send(id), onSound });
//   v.press(1 | 2 | 3)   v.setVotes({ base: 3, sewers: 1 })   v.setTime(20)   v.finish('base')   v.reset()
// Up to 3 options: buttons 1, 2, 3 ARE the options. More than 3 (like a list of players): 1 = UP, 2 = DOWN, 3 = VOTE.
import { C, Pen } from './look.js';      // look.js has to be in the same folder
const W = 960, H = 640;
const clean = s => String(s).toUpperCase().replace(/[^A-Z0-9 ]/g, '').slice(0, 18);

export class VoteScreen {
  constructor({ canvas, title = 'VOTE', options = [], onVote = () => {}, onSound = () => {} } = {}) {
    this.canvas = canvas || document.createElement('canvas'); this.p = new Pen(this.canvas, W, H);
    this.title = title; this.onVote = onVote; this.onSound = onSound; this.options = options; this.reset();
  }
  reset() { this.mine = null; this.votes = {}; this.row = 0; this.time = null; this.winner = null; this.draw(); }
  setOptions(list) {                                                      // players come and go: keep the line that was picked
    const id = this.options[this.row]?.id; this.options = list; this.row = Math.max(0, list.findIndex(o => o.id === id));
    if (this.mine !== null && !list.some(o => o.id === this.mine)) this.mine = null; this.draw();
  }
  setVotes(v) { this.votes = v; this.draw(); }                            // { optionId: number }, counted by the host
  setTime(s) { const n = s == null ? null : Math.max(0, Math.ceil(s)); if (n !== this.time) { this.time = n; this.draw(); } }
  finish(id) { this.winner = id; this.draw(); }
  press(n) {
    const o = this.options, N = o.length; let pick = null;
    if (this.winner !== null || !N || this.time === 0) return this.onSound('error');
    if (N <= 3) { if (!o[n - 1]) return this.onSound('error'); this.row = n - 1; pick = o[n - 1]; }
    else if (n === 1) this.row = (this.row + N - 1) % N; else if (n === 2) this.row = (this.row + 1) % N; else pick = o[this.row];
    if (pick && pick.id !== this.mine) { this.mine = pick.id; this.onVote(pick.id); this.onSound('confirm'); } else this.onSound('key');
    this.draw();
  }
  draw() {
    const p = this.p, o = this.options, N = o.length, few = N <= 3, sum = o.reduce((a, q) => a + (this.votes[q.id] || 0), 0); p.back();
    if (this.winner !== null) { const w = o.find(q => q.id === this.winner); p.t(this.title, W / 2, 130, 36, C.dim, 'center', 880); p.tape(60, 210, W - 120, 210); p.t(w ? clean(w.name) : '', W / 2, 320, 96, C.ink, 'center', W - 200); p.t('WINS THE VOTE', W / 2, 500, 40, C.text, 'center'); this.changed = true; return; }
    p.t(this.title, 40, 58, 46, C.text, 'left', 740); if (this.time !== null) { const hot = this.time <= 5; p.rect(W - 130, 22, 94, 72, hot ? C.red : C.deep, 8); p.t(String(this.time), W - 83, 60, 48, hot ? '#fff1e0' : C.text, 'center'); }
    if (!N) { p.t('WAITING FOR PLAYERS', W / 2, 350, 42, C.dim, 'center'); this.changed = true; return; }
    const show = few ? N : Math.min(5, N), rh = few ? 168 : 86, top = few ? 0 : Math.max(0, Math.min(this.row - 2, N - 5)), best = Math.max(1, ...o.map(q => this.votes[q.id] || 0));
    for (let i = 0; i < show; i++) {
      const q = o[top + i], y = 118 + i * rh, h = rh - 12, n = this.votes[q.id] || 0, mine = q.id === this.mine, on = !few && top + i === this.row, x = few ? 142 : 40, w = W - 40 - x, c = mine ? C.ink : C.text;
      if (few) p.key(i + 1, 40, y + (h - 82) / 2, 82); if (mine) p.tape(x - 6, y, w + 12, h); else p.rect(x, y, w, h, 'rgba(15,26,22,.5)', 6); if (on) { p.g.strokeStyle = mine ? C.red : C.tape; p.g.lineWidth = 5; p.g.strokeRect(x + 5, y + 5, w - 10, h - 10); }
      p.t(clean(q.name), x + 28, y + (few ? 52 : h / 2 + 2), few ? 48 : 36, c, 'left', few ? 540 : 380); p.t(String(n), W - 72, y + h / 2 + 2, few ? 66 : 44, c, 'right'); if (few) { if (n) p.tube(x + 28, y + 96, Math.max(34, 500 * n / best), 30, 1); p.t(mine ? 'YOUR VOTE' : '', W - 150, y + 52, 24, C.red, 'right'); } else { if (mine) p.t('YOUR VOTE', W - 150, y + h / 2 + 2, 24, C.red, 'right'); else if (n) p.tube(470, y + h / 2 - 11, Math.max(24, 300 * n / best), 22, 1); }
    }
    if (!few) { let x = 40; ['UP', 'DOWN', 'VOTE'].forEach((s, i) => { p.key(i + 1, x, 566, 50); p.t(s, x + 66, 592, 30); x += 120 + p.wide(s, 30); }); }
    this.changed = true;
  }
}
