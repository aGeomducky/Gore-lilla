// GORE-LILLLA lobby computer: everything that is drawn on the screen, and what every key does.
// No libraries. Works on a normal 2D canvas (1280 x 800) that you put on the mesh called "Screen".
//   const ui = new LobbyScreen({ onAction, onSound, saved, wallet });   ui.press('Q')   ui.setLobbies([...])   ui.canvas
// The game listens to onAction(name, data). The screen never talks to the network by itself.

import { C, Pen } from './look.js';
import { SHELVES, Wallet, xpFor, MAX_LEVEL } from './shop.js';          // from the folder Level_And_Shop, put all js files in one folder
const W = 1280, H = 800, X0 = 292, X1 = 1244;
const MENU = ['LOBBIES', 'HOST', 'COLOR', 'SETTINGS', 'SHOP'];

export const MODES = ['SURVIVE', 'BE THE MONSTER'];
export const MAPS = ['THE BASE', 'THE SEWERS'];
const TYPES = ['PUBLIC', 'PASSWORD', 'PRIVATE'];

// what each player can change for themselves
export const SETTINGS = [
  { id: 'monsterHand', name: 'MONSTER SPECIAL ARM', values: ['RIGHT', 'LEFT'], info: 'WHICH ARM IS THE CHAINSAW, OR ANY OTHER SPECIAL ARM' },
  { id: 'turning', name: 'TURNING', values: ['SNAP', 'SMOOTH', 'OFF'], info: 'OFF MEANS YOU TURN WITH YOUR REAL BODY ONLY' },
  { id: 'snapAngle', name: 'SNAP ANGLE', values: ['30', '45', '60', '90'], start: 1, info: 'HOW FAR ONE SNAP TURNS YOU, IN DEGREES' },
  { id: 'turnSpeed', name: 'SMOOTH TURN SPEED', values: ['SLOW', 'NORMAL', 'FAST'], start: 1, info: 'ONLY FOR SMOOTH TURNING' },
  { id: 'fps', name: 'SHOW FPS', values: ['OFF', 'ON'], info: 'WHITE NUMBER THAT STAYS IN THE CORNER OF YOUR VIEW' },
  { id: 'picture', name: 'PICTURE', values: ['FAST', 'NORMAL', 'SHARP'], start: 1, info: 'FAST RUNS SMOOTHER. WORKS THE NEXT TIME YOU START VR' },
  { id: 'voice', name: 'MY VOICE', values: ['ON', 'OFF'], info: 'OTHERS CAN HEAR YOU' },
  { id: 'volume', name: 'GAME VOLUME', values: ['20', '40', '60', '80', '100'], start: 3, info: 'PERCENT' },
];
// what the host can change for the whole lobby
export const RULES = [
  { id: 'knots', name: 'ROPES AND TYING', values: ['TIE BY HAND', 'NO TYING, JUST ROPES', 'NO ROPES'], info: 'JUST ROPES = PUT IT ON SOMEBODY, NO KNOT NEEDED' },
  { id: 'numb', name: 'ROPE ON AN ARM', values: ['CAN NOT HAPPEN', 'NUMB IN 30', 'NUMB IN 60', 'NUMB IN 90'], start: 2, info: 'SECONDS UNTIL A TIED ARM STOPS WORKING. UNTIE IT!' },
  { id: 'eatHeal', name: 'EATING HEALS YOU', values: ['OFF', 'A LITTLE', 'A LOT'], start: 1, info: 'BIG BODY PARTS TAKE MORE BITES. MONSTERS DO NOT HEAL' },
  { id: 'eatWait', name: 'SECONDS BETWEEN BITES', values: ['0', '3', '5', '10', '20'], start: 2, info: 'YOU HAVE TO CHEW' },
  { id: 'bagWait', name: 'SECONDS BETWEEN BLOOD BAGS', values: ['0', '15', '30', '60', '120'], start: 2, info: 'AFTER YOU PULL THE NEEDLE OUT' },
  { id: 'bleeding', name: 'BLEEDING OUT', values: ['ON', 'OFF'], info: 'LOSE AN ARM AND YOU NEED A ROPE OR A BLOOD BAG' },
  { id: 'bleedTime', name: 'BLEED OUT TIME', values: ['60', '90', '120', '180', '300'], start: 2, info: 'SECONDS UNTIL YOU ARE DEAD' },
  { id: 'arms', name: 'ARMS CAN COME OFF', values: ['ON', 'OFF'], info: 'OFF MEANS HITS ONLY MAKE WOUNDS' },
  { id: 'eyes', name: 'LOSING YOUR EYES', values: ['CAN NOT HAPPEN', 'BLURRY', 'BAD', 'TERRIBLE', 'TOTALLY BLIND'], start: 3, info: 'HOW MUCH YOU STILL SEE. THIS IS WHAT IT LOOKS LIKE', pics: ['', 'Eyes_1.jpg', 'Eyes_2.jpg', 'Eyes_3.jpg', 'Eyes_4.jpg'] },
  { id: 'blood', name: 'AMOUNT OF BLOOD', values: ['LOW', 'NORMAL', 'HIGH'], start: 1, info: 'LOW ALSO HELPS SLOW HEADSETS' },
  { id: 'monsterSpeed', name: 'MONSTER SPEED', values: ['SLOW', 'NORMAL', 'FAST'], start: 1, info: 'ALL MONSTERS' },
  { id: 'hearing', name: 'MONSTER HEARING', values: ['WEAK', 'NORMAL', 'STRONG'], start: 1, info: 'HOW FAR AWAY THE BLIND ONE HEARS YOU' },
  { id: 'aiMonsters', name: 'COMPUTER MONSTERS', values: ['0', '1', '2', '3'], start: 1, info: 'HOW MANY WALK AROUND BY THEMSELVES' },
  { id: 'aiKind', name: 'WHICH COMPUTER MONSTER', values: ['MIXED', 'BLIND ONE', 'BUTCHER', 'ROPE MONSTER', 'SCOOPER', 'ROPE SCOOPER', 'SMASHER'], info: 'MIXED PICKS FROM THE ONES YOU ALLOW BELOW' },
  { id: 'who', name: 'WHO IS THE MONSTER', values: ['VOTE', 'TAKE TURNS', 'RANDOM', 'HOST'], info: 'IN BE THE MONSTER' },
  { id: 'what', name: 'WHAT MONSTER', values: ['PLAYERS PICK', 'RANDOM', 'BUTCHER', 'ROPE MONSTER', 'SCOOPER', 'ROPE SCOOPER', 'SMASHER'], info: 'BE THE MONSTER. PICK = THE HALL WITH THE HOLOGRAMS' },
  { id: 'mButcher', name: 'THE BUTCHER', values: ['ALLOWED', 'NOT ALLOWED'], info: 'CHAINSAW ARM' },
  { id: 'mRope', name: 'ROPE MONSTER', values: ['ALLOWED', 'NOT ALLOWED'], info: 'CATCHES YOU AND HANGS YOU UPSIDE DOWN' },
  { id: 'mScooper', name: 'THE SCOOPER', values: ['ALLOWED', 'NOT ALLOWED'], info: 'TAKES EYES, IF THE EYES RULE LETS IT' },
  { id: 'mRopeScooper', name: 'ROPE SCOOPER', values: ['ALLOWED', 'NOT ALLOWED'], info: 'ROPE AND SPOON' },
  { id: 'mSmasher', name: 'THE SMASHER', values: ['ALLOWED', 'NOT ALLOWED'], info: 'HAMMER ARM' },
  { id: 'mBlind', name: 'THE BLIND ONE', values: ['ALLOWED', 'NOT ALLOWED'], info: 'ONLY THE COMPUTER. IT HEARS YOU' },
  { id: 'dev', name: 'DEVELOPER MODE', values: ['OFF', 'ON'], info: 'ONLY REAL PLAYERS, NO COMPUTER APES OR MONSTERS. EVERY MONSTER IS UNLOCKED' },
  { id: 'ropes', name: 'ROPES FOR EACH PLAYER', values: ['0', '1', '2', '3', '5', 'NO LIMIT'], start: 2, info: 'YOU GET NEW ONES WHEN YOU START AGAIN' },
  { id: 'bags', name: 'BLOOD BAGS FOR EACH PLAYER', values: ['0', '1', '2', '3', '5'], start: 1, info: 'YOU GET NEW ONES WHEN YOU START AGAIN' },
  { id: 'lamps', name: 'HEADLAMPS', values: ['ON', 'STRING ONLY', 'BUTTON ONLY', 'OFF'], info: 'PULL THE STRING OR PRESS A BUTTON. OFF IS VERY DARK' },
  { id: 'npcs', name: 'COMPUTER APES', values: ['0', '1', '2', '3', '4', '5', '6'], start: 6, info: 'IN BE THE MONSTER THEY FILL THE EMPTY PLACES' },
  { id: 'bagSpeed', name: 'BLOOD BAG SPEED', values: ['SLOW', 'NORMAL', 'FAST'], start: 1, info: 'HOW FAST SQUEEZING GIVES BLOOD' },
  { id: 'jump', name: 'JUMP POWER', values: ['LOW', 'NORMAL', 'HIGH'], start: 1, info: 'FOR EVERYBODY' },
  { id: 'roars', name: 'RANDOM ROARS', values: ['ON', 'OFF'], info: 'THEY TELL YOU HOW NEAR THE BUTCHER IS' },
  { id: 'hideTime', name: 'TIME TO HIDE', values: ['10', '20', '30', '45', '60'], start: 1, info: 'BE THE MONSTER, SECONDS' },
  { id: 'huntTime', name: 'TIME TO HUNT', values: ['60', '120', '180', '300', '600'], start: 1, info: 'BE THE MONSTER, SECONDS' },
  { id: 'ping', name: 'SONAR FOR THE MONSTER', values: ['OFF', '20', '45', '90'], start: 2, info: 'SHOWS THE APES EVERY SO MANY SECONDS' },
  { id: 'cam', name: 'MONSTER CAMERA', values: ['ON', 'OFF'], info: 'THE BIG SCREEN IN THE LOBBY, FOR PLAYERS WHO ARE OUT' },
];
const PICS = {}; // little pictures next to a rule
const pic = (f, redraw) => { if (!f) return null; let i = PICS[f]; if (!i) { i = PICS[f] = new Image(); i.onload = redraw; i.src = f; } return i.complete && i.naturalWidth ? i : null; };
const defaults = list => Object.fromEntries(list.map(s => [s.id, s.values[s.start || 0]]));

export class LobbyScreen {
  constructor({ canvas, onAction = () => {}, onSound = () => {}, saved = {}, wallet } = {}) {
    this.canvas = canvas || document.createElement('canvas'); this.p = new Pen(this.canvas, W, H); this.g = this.p.g; this.wallet = wallet || new Wallet(saved.wallet); this.shelf = 0; this.onAction = onAction; this.onSound = onSound;
    this.lobbies = []; this.page = 'LOBBIES'; this.row = 0; this.text = ''; this.note = ''; this.changed = true;
    this.settings = { ...defaults(SETTINGS), ...saved.settings }; this.rules = { ...defaults(RULES), ...saved.rules };
    this.host = { name: 'MY LOBBY', type: 'PUBLIC', password: '', mode: MODES[0], map: MAPS[0], max: 6, ...saved.host };
    this.color = { fur: '321', skin: '543', ...saved.color }; this.part = 'fur'; this.digit = 0; this.combos = []; this.combo = -1;
    this.draw();
  }
  // ------------------------------------------------------------------ called by the game
  // [{ id, name, mode, map, players, max, locked }]    never send private lobbies or passwords to other players
  setLobbies(list) { const id = this.lobbies[this.row]?.id; this.lobbies = list; if (this.page === 'LOBBIES') { const i = list.findIndex(l => l.id === id); this.row = i >= 0 ? i : Math.max(0, Math.min(this.row, list.length - 1)); } this.draw(); }
  setCombos(list) { this.combos = list; }                       // "combos" out of color_codes.json
  message(text) { this.page = 'MESSAGE'; this.note = String(text).toUpperCase(); this.draw(); }       // e.g. WRONG PASSWORD
  askPassword(id) { this.joinId = id; this.page = 'PASSWORD'; this.text = ''; this.draw(); }           // the code was right, but this lobby has a password
  hosting(code) { this.page = 'HOSTING'; this.code = code; this.draw(); }                             // after the lobby is open
  save() { return { settings: this.settings, rules: this.rules, host: { ...this.host, password: '' }, color: this.color, wallet: this.wallet.save() }; }

  // key = 'A'..'Z', '0'..'9', 'SPACE', 'DELETE', 'ENTER', 'BACK', 'UP', 'DOWN', 'BIG_1'..'BIG_3', 'MENU_LOBBIES', 'MENU_HOST', 'MENU_COLOR', 'MENU_SETTINGS', 'MENU_SHOP'
  press(key) {
    let sound = 'key';
    if (key.startsWith('MENU_')) this.open(key.slice(5));
    else sound = this['on' + this.page](key) || 'key';
    this.onSound(sound); this.draw();
  }
  open(page) { this.page = page; this.row = 0; this.note = ''; this.text = ''; this.digit = 0; if (page === 'LOBBIES') this.onAction('refresh'); }
  move(key, n) { if (key === 'UP') this.row = (this.row + n - 1) % n; else if (key === 'DOWN') this.row = (this.row + 1) % n; else return false; return true; }
  type(key, max) {
    if (key === 'DELETE') this.text = this.text.slice(0, -1);
    else if (this.text.length < max && /^[A-Z0-9]$/.test(key)) this.text += key;
    else if (this.text.length < max && key === 'SPACE' && this.text && !this.text.endsWith(' ')) this.text += ' ';
    else return false;
    return true;
  }
  step(list, store, dir, action) {
    const s = list[this.row], i = s.values.indexOf(store[s.id]); store[s.id] = s.values[(i + dir + s.values.length) % s.values.length];
    this.onAction(action, { id: s.id, value: store[s.id], all: { ...store } });
  }

  onLOBBIES(k) {
    const n = this.lobbies.length, l = this.lobbies[this.row];
    if (n && this.move(k, n)) return;
    if (k === 'BIG_1' || k === 'ENTER') {
      if (!l) return 'error';
      if (l.players >= l.max) { this.message('THIS LOBBY IS FULL'); return 'error'; }
      if (l.locked) { this.joinId = l.id; this.page = 'PASSWORD'; this.text = ''; return; }
      this.page = 'JOINING'; this.note = l.name; this.onAction('join', { id: l.id }); return 'confirm';
    }
    if (k === 'BIG_2') { this.onAction('refresh'); return; }
    if (k === 'BIG_3') { this.page = 'CODE'; this.text = ''; return; }
    return 'error';
  }
  onPASSWORD(k) {
    if (this.type(k, 12)) return;
    if (k === 'BACK' || k === 'BIG_2') { this.page = 'LOBBIES'; return; }
    if ((k === 'ENTER' || k === 'BIG_1') && this.text) { const id = this.joinId; this.page = 'JOINING'; this.note = this.lobbies.find(l => l.id === id)?.name || ''; this.onAction('join', { id, password: this.text.trim() }); this.text = ''; return 'confirm'; }
    return 'error';
  }
  onCODE(k) {
    if (k !== 'SPACE' && this.type(k, 6)) return;
    if (k === 'BACK' || k === 'BIG_2') { this.open('LOBBIES'); return; }
    if ((k === 'ENTER' || k === 'BIG_1') && this.text.length === 6) { this.page = 'JOINING'; this.note = 'CODE ' + this.text; this.onAction('joinCode', { code: this.text }); return 'confirm'; }
    return 'error';
  }
  onHOST(k) {
    const h = this.host, rows = this.hostRows(); this.row = Math.min(this.row, rows.length - 1); const r = rows[this.row];
    if (this.move(k, rows.length)) return;
    if (k === 'BIG_1' || (k === 'ENTER' && !r.typed)) {
      if (h.type === 'PASSWORD' && !h.password.trim()) { this.row = 2; return 'error'; }
      if (!h.name.trim()) { this.row = 0; return 'error'; }
      this.page = 'JOINING'; this.note = 'OPENING ' + h.name.trim(); this.onAction('host', { ...h, name: h.name.trim(), password: h.type === 'PASSWORD' ? h.password.trim() : '', rules: { ...this.rules } }); return 'confirm';
    }
    if (k === 'BIG_3') { this.page = 'RULES'; this.row = 0; return; }
    if (k === 'BIG_2' && !r.typed) { r.next(); return; }
    if (r.typed) { this.text = h[r.id] || ''; const ok = this.type(k, r.max); h[r.id] = this.text; this.text = ''; if (ok) { if (r.id === 'me') this.onAction('name', { name: h.me }); return; } if (k === 'ENTER') { this.row++; return; } }
    return 'error';
  }
  hostRows() {
    const h = this.host, cyc = (id, list) => ({ id, value: String(h[id]), next: () => { h[id] = list[(list.indexOf(h[id]) + 1) % list.length]; } });
    return [{ id: 'name', name: 'NAME', typed: true, max: 16, value: h.name }, { ...cyc('type', TYPES), name: 'WHO CAN JOIN' },
      ...(h.type === 'PASSWORD' ? [{ id: 'password', name: 'PASSWORD', typed: true, max: 12, value: h.password }] : []),
      { ...cyc('mode', MODES), name: 'GAME' }, { ...cyc('map', MAPS), name: 'MAP' }, { ...cyc('max', [2, 3, 4, 5, 6, 7, 8, 9, 10]), name: 'MOST PLAYERS' },
      { id: 'me', name: 'YOUR NAME', typed: true, max: 14, value: h.me || '' }];
  }
  onRULES(k) { if (this.move(k, RULES.length)) return; if (k === 'BIG_1' || k === 'BIG_2') { this.step(RULES, this.rules, k === 'BIG_1' ? -1 : 1, 'rule'); return; } if (k === 'BACK' || k === 'BIG_3' || k === 'ENTER') { this.page = this.code ? 'HOSTING' : 'HOST'; this.row = 0; return; } return 'error'; }
  onSETTINGS(k) { if (this.move(k, SETTINGS.length)) return; if (k === 'BIG_1' || k === 'BIG_2') { this.step(SETTINGS, this.settings, k === 'BIG_1' ? -1 : 1, 'setting'); return; } if (k === 'BIG_3') { this.settings = defaults(SETTINGS); this.onAction('setting', { id: 'all', all: { ...this.settings } }); return; } return 'error'; }
  onCOLOR(k) {
    const c = this.color, done = () => this.onAction('color', { ...c });
    if (k === 'BIG_1' || k === 'BIG_2') { this.part = k === 'BIG_1' ? 'fur' : 'skin'; this.digit = 0; return; }      // 1 and 2 pick WHICH code you type
    if (/^[0-9]$/.test(k)) { const a = [...c[this.part]]; a[this.digit] = k; c[this.part] = a.join(''); this.digit = (this.digit + 1) % 3; this.combo = -1; done(); return; }
    const n = this.combos.length;
    if (n && (k === 'UP' || k === 'DOWN' || k === 'BIG_3')) { this.combo = k === 'BIG_3' ? Math.floor(Math.random() * n) : k === 'UP' ? (this.combo + n - (this.combo < 0 ? 0 : 1)) % n : (this.combo + 1) % n; const q = this.combos[this.combo]; c.fur = q.fur; c.skin = q.skin; this.digit = 0; done(); return; }
    if (k === 'DELETE') { this.digit = (this.digit + 2) % 3; return; }
    return 'error';
  }
  onJOINING(k) { if (k === 'BACK' || k === 'BIG_2') { this.onAction('cancel'); this.open('LOBBIES'); return; } return 'error'; }
  onMESSAGE() { this.open('LOBBIES'); }
  onHOSTING(k) { if (k === 'BIG_1' || k === 'ENTER') { this.onAction('start'); return 'confirm'; } if (k === 'BIG_2') { this.code = ''; this.onAction('close'); this.open('HOST'); return; } if (k === 'BIG_3') { this.page = 'RULES'; this.row = 0; return; } return 'error'; }

  onSHOP(k) {
    const S = SHELVES[this.shelf], it = S.items[this.row], w = this.wallet; if (this.move(k, S.items.length)) { this.note = ''; return; }
    if (k === 'BIG_2') { this.shelf = (this.shelf + 1) % SHELVES.length; this.row = 0; this.note = ''; return; }
    if (k === 'BIG_1' || k === 'ENTER') {
      if (w.owned.has(it.id) && w.use(it.id)) { this.note = 'NOW IN USE'; this.onAction('use', { id: it.id, wallet: w.save() }); return 'confirm'; }
      const no = w.blocked(it.id); if (no) { this.note = no; return 'error'; } w.buy(it.id); this.note = 'BOUGHT ' + it.name; this.onAction('buy', { id: it.id, wallet: w.save() }); return 'confirm';
    }
    return 'error';
  }

  // ------------------------------------------------------------------ drawing
  buttons(a, b, c) { let x = X0; [a, b, c].forEach((s, i) => { if (!s) return; this.p.key(i + 1, x, 728); this.p.t(s, x + 60, 752, 27); x += 60 + this.p.wide(s, 27) + 46; }); }
  frame(title, right = '') {      // the menu stands on the left, in the same order as the five menu keys on the keyboard
    const p = this.p, on = { LOBBIES: 0, PASSWORD: 0, CODE: 0, JOINING: 0, MESSAGE: 0, HOST: 1, RULES: 1, HOSTING: 1, COLOR: 2, SETTINGS: 3, SHOP: 4 }[this.page], w = this.wallet; p.back(); p.rect(0, 0, 256, H, C.deep, 0);
    p.t('GORE-', 34, 58, 44); p.t('LILLLA', 34, 102, 44, '#d2503f'); MENU.forEach((m, i) => { const y = 168 + i * 72; if (i === on) p.tape(16, y, 252, 56); p.t(m, 34, y + 30, 30, i === on ? C.ink : C.text); });
    p.t('LEVEL ' + w.level, 34, 616, 30); p.tube(34, 642, 188, 26, w.level >= MAX_LEVEL ? 1 : w.xp / xpFor(w.level)); p.bolt(48, 710, 15); p.t(String(w.bolts), 74, 712, 32, C.brass, 'left', 150);
    p.t(title, X0, 62, 50, C.text, 'left', right ? 640 : 940); if (right) p.t(right, X1, 66, 28, C.dim, 'right');
  }
  rows(list, y0, rh, picked, size = 31) { const p = this.p; list.forEach((r, i) => { const y = y0 + i * rh, on = i === picked; if (on) p.tape(X0 - 8, y, X1 - X0 + 16, rh - 5); else if (i) { p.g.fillStyle = C.line; if (i - 1 !== picked) p.g.fillRect(X0, y - 3, X1 - X0, 2); } p.t(r[0], X0 + 14, y + rh / 2 - 1, size, on ? C.ink : C.text, 'left', 560); p.t(r[1], X1 - 14, y + rh / 2 - 1, size, on ? C.ink : C.text, 'right', 370); }); }
  draw() {
    const p = this.p, P = this.page, M = (X0 + X1) / 2;
    if (P === 'LOBBIES') {
      const L = this.lobbies; this.frame('HOSTED LOBBIES', L.length ? `${L.length} OPEN` : ''); const X = [X0 + 14, 588, 820, 1010, X1 - 14], top = Math.max(0, Math.min(this.row - 3, L.length - 5));
      L.slice(top, top + 5).forEach((l, i) => {
        const y = 124 + i * 114, on = top + i === this.row, full = l.players >= l.max, c = on ? C.ink : full ? C.dim : C.text, d = on ? '#5d5333' : C.dim; if (on) p.tape(X0 - 8, y, X1 - X0 + 16, 100); else p.rect(X0, y, X1 - X0, 100, 'rgba(15,26,22,.45)', 6);
        p.t(String(l.name).toUpperCase(), X0 + 22, y + 34, 38, c, 'left', 560); p.t(l.mode + '   ' + l.map, X0 + 22, y + 74, 24, d, 'left', 560); p.t(full ? 'FULL' : l.locked ? 'PASSWORD' : 'PUBLIC', X1 - 22, y + 74, 24, d, 'right'); p.t(`${l.players} OF ${l.max}`, X1 - 22, y + 34, 34, c, 'right');
        const n = Math.min(l.max, 10); for (let k = 0; k < n; k++) p.rect(X1 - 200 - (n - k) * 17, y + 24, 12, 20, k < l.players ? (on ? C.red : '#c2503f') : on ? '#c9bb92' : '#33473f', 3);
      });
      if (!L.length) { p.t('NOBODY IS HOSTING RIGHT NOW', M, 370, 42, C.text, 'center'); p.t('PRESS HOST TO OPEN YOUR OWN LOBBY', M, 428, 28, C.dim, 'center'); }
      this.buttons(L.length ? 'JOIN' : '', 'REFRESH', 'JOIN WITH CODE');
    } else if (P === 'PASSWORD' || P === 'CODE') {
      this.frame(P === 'CODE' ? 'JOIN A PRIVATE LOBBY' : this.lobbies.find(l => l.id === this.joinId)?.name || 'PASSWORD'); p.t(P === 'CODE' ? 'TYPE THE 6 LETTERS YOUR FRIEND GAVE YOU' : 'THIS LOBBY NEEDS A PASSWORD', M, 280, 30, C.dim, 'center'); p.tape(X0 + 120, 330, X1 - X0 - 240, 130); p.t(this.text, M, 398, 70, C.ink, 'center'); p.rect(M + (this.text ? p.wide(this.text, 70) / 2 : 0) + 8, 360, 6, 72, C.red, 0); this.buttons('JOIN', 'BACK');
    } else if (P === 'HOST') {
      const R = this.hostRows(), r = R[Math.min(this.row, R.length - 1)]; this.frame('HOST A LOBBY'); this.rows(R.map((q, i) => [q.name, q.value + (q.typed && i === this.row ? ' _' : '')]), 118, 76, this.row, 34); p.t(r.typed ? 'TYPE ON THE KEYBOARD' : r.id === 'type' ? { PUBLIC: 'EVERYBODY SEES IT AND CAN JOIN', PASSWORD: 'EVERYBODY SEES IT BUT NEEDS THE PASSWORD', PRIVATE: 'NOBODY SEES IT. FRIENDS JOIN WITH YOUR CODE' }[this.host.type] : 'PRESS 2 TO CHANGE IT', X0, 672, 27, C.dim); this.buttons('OPEN LOBBY', r.typed ? '' : 'CHANGE', 'HOST RULES');
    } else if (P === 'RULES' || P === 'SETTINGS') {
      const all = P === 'RULES' ? RULES : SETTINGS, S = P === 'RULES' ? this.rules : this.settings, n = P === 'RULES' ? 10 : 8, rh = P === 'RULES' ? 52 : 66, n0 = Math.max(0, Math.min(this.row - (n >> 1), all.length - n)), L = all.slice(n0, n0 + n), r = all[this.row]; this.frame(P === 'RULES' ? 'HOST RULES' : 'SETTINGS', P === 'RULES' ? `${this.row + 1} OF ${all.length}` : ''); this.rows(L.map(s => [s.name, S[s.id]]), 114, rh, this.row - n0);
      const f = r.pics?.[r.values.indexOf(S[r.id])], im = pic(f, () => this.draw()); if (f) { const y = Math.min(440, 114 + (this.row - n0) * rh + 58); p.rect(M - 176, y - 6, 352, 204, C.tape); if (im) this.g.drawImage(im, M - 170, y, 340, 192); }       // what bad eyes look like
      p.t(r.info, X0, 676, 26, C.dim, 'left', 950); this.buttons('PREVIOUS', 'NEXT', P === 'RULES' ? 'DONE' : 'RESET ALL');
    } else if (P === 'COLOR') {
      this.frame('YOUR COLOR', this.combo >= 0 ? this.combos[this.combo].name.toUpperCase() : 'YOUR OWN MIX');
      ['fur', 'skin'].forEach((q, k) => { const x = X0 + k * 486, on = this.part === q, v = this.color[q]; p.rect(x, 124, 466, 460, on ? 'rgba(15,26,22,.75)' : 'rgba(15,26,22,.35)', 6); if (on) p.tape(x + 16, 142, 200, 52); p.t(q === 'fur' ? 'FUR' : 'SKIN', x + 38, 170, 34, on ? C.ink : C.dim); p.rect(x + 236, 142, 212, 90, `rgb(${[...v].map(d => Math.round(d / 9 * 255)).join(',')})`, 6); [...v].forEach((d, i) => { const X = x + 18 + i * 147, me = on && this.digit === i; me ? p.tape(X, 262, 136, 210) : p.rect(X, 262, 136, 210, C.deep, 6); p.t(d, X + 68, 374, 130, me ? C.ink : on ? C.text : C.dim, 'center'); p.t(['RED', 'GREEN', 'BLUE'][i], X + 68, 520, 26, C.dim, 'center'); }); });
      p.t('TYPE 0 TO 9. UP AND DOWN SHOW THE READY COLORS', X0, 648, 27, C.dim); this.buttons('FUR', 'SKIN', this.combos.length ? 'SURPRISE ME' : '');
    } else if (P === 'SHOP') {
      const S = SHELVES[this.shelf], w = this.wallet, it = S.items[this.row], full = w.level >= MAX_LEVEL; this.frame('SHOP'); let x = X1; [...SHELVES].reverse().forEach(q => { const n = p.wide(q.name, 26) + 32; x -= n; if (q === S) p.tape(x, 40, n - 6, 46); p.t(q.name, x + 13, 64, 26, q === S ? C.ink : C.dim); });
      p.t('LEVEL ' + w.level, X0, 144, 44); p.tube(X0 + 220, 122, 520, 46, full ? 1 : w.xp / xpFor(w.level)); p.t(full ? 'HIGHEST LEVEL' : `${w.xp} OF ${xpFor(w.level)} XP`, X1, 146, 27, C.dim, 'right');
      S.items.forEach((q, i) => { const y = 206 + i * 82, on = i === this.row, have = w.owned.has(q.id), used = Object.values(w.using).includes(q.id), lock = q.level > w.level && !have, c = on ? C.ink : lock ? C.dim : C.text; if (on) p.tape(X0 - 8, y, X1 - X0 + 16, 74); else p.rect(X0, y, X1 - X0, 74, 'rgba(15,26,22,.45)', 6); p.t(q.name, X0 + 22, y + 39, 35, c, 'left', 520); if (q.stack) p.t(`YOU HAVE ${w.stack[q.id]}`, X0 + 560, y + 39, 24, on ? '#5d5333' : C.dim); if (used) p.t('IN USE', X1 - 22, y + 39, 30, on ? C.red : '#d2705f', 'right'); else if (have) p.t('YOU HAVE IT', X1 - 22, y + 39, 28, on ? '#5d5333' : C.dim, 'right'); else { if (lock) p.t('LEVEL ' + q.level, X1 - 200, y + 39, 28, on ? C.red : '#d2705f', 'right'); p.price(w.price(q), X1 - 22, y + 39, 35, c); } });
      p.t(this.note || it.info || `ADDS ${it.xp} XP TO YOUR LEVEL`, X0, 668, 28, this.note ? C.tape : C.dim, 'left', 950); this.buttons(w.owned.has(it.id) && this.shelf < 3 && this.shelf > 0 ? 'USE IT' : 'BUY', 'NEXT SHELF');
    } else if (P === 'JOINING') { this.frame(''); p.t(this.note, M, 350, 48, C.text, 'center', 900); p.t('PLEASE WAIT', M, 420, 30, C.dim, 'center'); this.buttons('', 'CANCEL');
    } else if (P === 'MESSAGE') { this.frame(''); p.t(this.note, M, 350, 48, C.text, 'center', 900); p.t('PRESS ANY KEY', M, 420, 28, C.dim, 'center');
    } else if (P === 'HOSTING') { const h = this.host; this.frame(h.name, 'YOUR LOBBY IS OPEN'); p.t('YOUR FRIENDS TYPE THIS CODE', M, 240, 28, C.dim, 'center'); p.tape(X0 + 90, 280, X1 - X0 - 180, 190); p.t(this.code || '', M, 380, 130, C.ink, 'center'); p.t(h.mode + '   ' + h.map, M, 526, 32, C.text, 'center'); p.t(h.type === 'PASSWORD' ? 'PASSWORD  ' + h.password : h.type, M, 578, 32, C.dim, 'center'); this.buttons('START GAME', 'CLOSE LOBBY', 'HOST RULES'); }
    this.changed = true;                                          // the game then sets texture.needsUpdate = true (see lobby_computer.js)
  }
}
