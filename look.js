// The shared look of every GORE-LILLLA screen: green lab paint, strips of tape for what is picked, a tube of blood for the level.
export const C = { paint: '#22362f', deep: '#172621', line: '#3b5349', text: '#ece4cd', dim: '#9fb0a2', tape: '#e6d9b4', ink: '#1c1a14', red: '#a23226', blood: '#8c1c16', brass: '#d3a94e' };
export const FONT = 'Arial, Roboto, "Liberation Sans", Helvetica, sans-serif';
export class Pen {
  constructor(canvas, w, h) { this.canvas = canvas; canvas.width = w; canvas.height = h; this.w = w; this.h = h; this.g = canvas.getContext('2d'); }
  back() {                                                                // painted metal: a soft light from the top left, a few scratches that never move
    const g = this.g, { w, h } = this, l = g.createLinearGradient(0, 0, w * .5, h); l.addColorStop(0, '#294238'); l.addColorStop(1, '#1b2c26'); g.fillStyle = l; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(236,228,205,.035)'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < 9; i++) { const x = (i * 977) % w, y = (i * 613) % h; g.moveTo(x, y); g.lineTo(x + 60 + (i * 37) % 120, y + 14 - (i * 11) % 28); } g.stroke();
  }
  t(s, x, y, size, color = C.text, align = 'left', max) { const g = this.g; g.font = `bold ${size}px ${FONT}`; g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle'; max ? g.fillText(s, x, y, max) : g.fillText(s, x, y); }
  wide(s, size) { this.g.font = `bold ${size}px ${FONT}`; return this.g.measureText(s).width; }
  rect(x, y, w, h, c, r = 4) { const g = this.g; g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }
  tape(x, y, w, h, c = C.tape) {                                          // torn ends, a little shadow
    const g = this.g, n = 7, p = k => ((k * 7919) % 13) / 13 * 7, path = (o) => { g.beginPath(); g.moveTo(x + p(1) + o, y + o); g.lineTo(x + w - p(2) + o, y + o); for (let i = 1; i <= n; i++) g.lineTo(x + w - p(i * 3 + 2) + o, y + h * i / n + o); g.lineTo(x + p(5) + o, y + h + o); for (let i = n - 1; i >= 0; i--) g.lineTo(x + p(i * 5 + 1) + o, y + h * i / n + o); g.closePath(); };
    g.fillStyle = 'rgba(0,0,0,.30)'; path(4); g.fill(); g.fillStyle = c; path(0); g.fill(); g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(x + 9, y + 3, w - 18, 3);
  }
  key(n, x, y, s = 46) { this.rect(x, y + 4, s, s, '#5e1a13', 9); this.rect(x, y, s, s - 2, C.red, 9); this.t(String(n), x + s / 2, y + s / 2, s * .66, '#fff1e0', 'center'); }
  bolt(x, y, r) { const g = this.g; g.fillStyle = C.brass; g.beginPath(); for (let i = 0; i < 6; i++) g.lineTo(x + r * Math.cos(i * Math.PI / 3), y + r * Math.sin(i * Math.PI / 3)); g.closePath(); g.fill(); g.fillStyle = '#6b4d17'; g.beginPath(); g.arc(x, y, r * .46, 0, 7); g.fill(); g.fillStyle = '#e8cc86'; g.beginPath(); g.arc(x - r * .1, y - r * .12, r * .30, 0, 7); g.fill(); }
  price(n, xr, y, size, color = C.text) { const s = String(n), w = this.wide(s, size); this.t(s, xr, y, size, color, 'right'); this.bolt(xr - w - size * .55, y - 1, size * .40); }
  tube(x, y, w, h, f) {                                                   // glass tube with blood in it, 0..1
    const g = this.g, r = h / 2; f = Math.max(0, Math.min(1, f)); g.save(); g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = '#0f1a16'; g.fill(); g.clip(); const l = g.createLinearGradient(0, y, 0, y + h); l.addColorStop(0, '#c23a2c'); l.addColorStop(.45, C.blood); l.addColorStop(1, '#4e0b08'); g.fillStyle = l; const e = x + w * f; g.beginPath(); g.moveTo(x, y); g.lineTo(e - 4, y); g.quadraticCurveTo(e + 7, y + h * .5, e - 4, y + h); g.lineTo(x, y + h); g.closePath(); if (f > 0) g.fill(); g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x + r * .6, y + h * .17, w - r * 1.2, h * .13); g.restore(); g.strokeStyle = '#6f857a'; g.lineWidth = 3; g.beginPath(); g.roundRect(x, y, w, h, r); g.stroke();
  }
}
