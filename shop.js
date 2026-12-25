// GORE-LILLLA levels, bolts and everything you can buy. No libraries, no drawing. Change prices HERE and nowhere else.
export const MAX_LEVEL = 50;
export const xpFor = level => 100 + 25 * (level - 1);                      // XP from this level to the next: 100, 125, 150 ...
export const levelPrice = level => Math.ceil(xpFor(level) * .75 / 5) * 5;  // one whole level. Costs more per XP than the packs, but it is quick

export const SHELVES = [
  { id: 'xp', name: 'XP', items: [                                         // 5 choices: four packs and one whole level
    { id: 'xp50', name: '50 XP', price: 40, xp: 50 },
    { id: 'xp150', name: '150 XP', price: 110, xp: 150 },
    { id: 'xp400', name: '400 XP', price: 275, xp: 400 },
    { id: 'xp1000', name: '1000 XP', price: 650, xp: 1000 },
    { id: 'level1', name: 'ONE LEVEL', oneLevel: true, info: 'STRAIGHT TO THE NEXT LEVEL. YOU KEEP THE XP YOU HAVE' }] },
  { id: 'pickaxe', name: 'PICKAXES', items: [
    { id: 'pick1', name: 'RUSTY PICKAXE', price: 0, level: 1, power: 1, info: 'EVERYBODY STARTS WITH THIS ONE' },
    { id: 'pick2', name: 'IRON PICKAXE', price: 100, level: 2, power: 1.4, info: '1.4 TIMES AS FAST. FOR THE MINES, THEY COME LATER' },
    { id: 'pick3', name: 'STEEL PICKAXE', price: 400, level: 6, power: 1.9, info: '1.9 TIMES AS FAST. FOR THE MINES, THEY COME LATER' },
    { id: 'pick4', name: 'HARD STEEL PICKAXE', price: 1200, level: 13, power: 2.6, info: '2.6 TIMES AS FAST. FOR THE MINES, THEY COME LATER' },
    { id: 'pick5', name: 'BLACK PICKAXE', price: 3200, level: 22, power: 3.5, info: '3.5 TIMES AS FAST. FOR THE MINES, THEY COME LATER' }] },
  { id: 'backpack', name: 'BACKPACKS', items: [
    { id: 'bag1', name: 'POCKETS', price: 0, level: 1, holds: 10, info: 'HOLDS 10 ROCKS. FOR THE MINES, THEY COME LATER' },
    { id: 'bag2', name: 'SMALL BAG', price: 80, level: 2, holds: 20, info: 'HOLDS 20 ROCKS. FOR THE MINES, THEY COME LATER' },
    { id: 'bag3', name: 'BACKPACK', price: 350, level: 5, holds: 40, info: 'HOLDS 40 ROCKS. FOR THE MINES, THEY COME LATER' },
    { id: 'bag4', name: 'BIG BACKPACK', price: 1000, level: 11, holds: 80, info: 'HOLDS 80 ROCKS. FOR THE MINES, THEY COME LATER' },
    { id: 'bag5', name: 'MINER CRATE', price: 2600, level: 20, holds: 150, info: 'HOLDS 150 ROCKS. FOR THE MINES, THEY COME LATER' }] },
  { id: 'gear', name: 'GEAR', items: [
    { id: 'suit', name: 'SWIMMING SUIT', price: 900, level: 18, info: 'BREATHE 90 SECONDS. FOR THE WATER CAVES, LATER' },
    { id: 'lamp', name: 'BRIGHT HEADLAMP', price: 300, level: 4, info: 'SHINES TWICE AS FAR' },
    { id: 'gloves', name: 'SOFT GLOVES', price: 600, level: 9, info: 'MONSTERS HEAR YOUR HANDS A QUARTER LESS' },
    { id: 'blood', name: 'BLOOD BAG', price: 60, level: 1, stack: 3, info: 'ONE BAG. CARRY 3 AT MOST' },
    { id: 'rope', name: 'ROPE', price: 35, level: 1, stack: 3, info: 'ONE ROPE. CARRY 3 AT MOST' }] },
];
// to PLAY as them in Be the Monster: reach the level OR pay the bolts, whatever comes first
export const MONSTERS = [
  { id: 'butcher', name: 'THE BUTCHER', level: 1, price: 0, model: 'Holo_Butcher', info: 'CHAINSAW ARM' },
  { id: 'rope', name: 'ROPE MONSTER', level: 5, price: 500, model: 'Holo_Rope', info: 'CATCHES YOU AND HANGS YOU UPSIDE DOWN' },
  { id: 'scooper', name: 'THE SCOOPER', level: 10, price: 1200, model: 'Holo_Scooper', info: 'COLLECTS EYES' },
  { id: 'ropescooper', name: 'ROPE SCOOPER', level: 20, price: 3000, model: 'Holo_Rope_Scooper', info: 'ROPE AND SPOON' },
  { id: 'smasher', name: 'THE SMASHER', level: 30, price: 6000, model: 'Holo_Smasher', info: 'HAMMER ARM' },
  { id: 'blind', name: 'THE BLIND ONE', computer: true, model: 'Holo_Blind', info: 'NOBODY CAN PLAY IT. IT HEARS YOU' },
];
// what mining pays. hits = with the rusty pickaxe; divide by the power of the pickaxe and round up
export const ROCKS = [
  { id: 'stone', name: 'STONE', hits: 4, bolts: 3, xp: 4 }, { id: 'copper', name: 'COPPER', hits: 6, bolts: 7, xp: 8 }, { id: 'iron', name: 'IRON', hits: 9, bolts: 12, xp: 14 },
  { id: 'silver', name: 'SILVER', hits: 13, bolts: 22, xp: 25 }, { id: 'gold', name: 'GOLD', hits: 18, bolts: 40, xp: 45 }, { id: 'crystal', name: 'WATER CRYSTAL', hits: 26, bolts: 80, xp: 90, level: 20 }];

const ITEM = Object.fromEntries(SHELVES.flatMap(s => s.items.map(i => [i.id, { ...i, shelf: s.id }])));
const whole = n => Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0;

export class Wallet {
  constructor(saved = {}) {
    this.bolts = whole(saved.bolts); this.level = Math.min(MAX_LEVEL, Math.max(1, whole(saved.level))); this.xp = Math.min(whole(saved.xp), xpFor(this.level) - 1);
    this.owned = new Set(['pick1', 'bag1', 'butcher', ...(Array.isArray(saved.owned) ? saved.owned : [])].filter(id => ITEM[id] && !ITEM[id].stack || MONSTERS.some(m => m.id === id && !m.computer)));
    this.stack = { blood: Math.min(3, whole(saved.stack?.blood)), rope: Math.min(3, whole(saved.stack?.rope)) };
    this.using = { pickaxe: 'pick1', backpack: 'bag1' }; for (const k of ['pickaxe', 'backpack']) if (this.owned.has(saved.using?.[k]) && ITEM[saved.using[k]]?.shelf === k) this.using[k] = saved.using[k];
    this.monster = this.hasMonster(saved.monster) ? saved.monster : 'butcher';          // the one this player turns into in Be the Monster
    this.onLevel = () => {};
  }
  save() { return { bolts: this.bolts, level: this.level, xp: this.xp, owned: [...this.owned], stack: { ...this.stack }, using: { ...this.using }, monster: this.monster }; }
  pickMonster(id) { if (!this.hasMonster(id)) return false; this.monster = id; return true; }
  addBolts(n) { this.bolts += whole(n); }
  addXp(n) { n = whole(n); if (this.level >= MAX_LEVEL) return; this.xp += n; let up = 0; while (this.level < MAX_LEVEL && this.xp >= xpFor(this.level)) { this.xp -= xpFor(this.level); this.level++; up++; } if (this.level >= MAX_LEVEL) this.xp = 0; if (up) this.onLevel(this.level, up); }
  price(item) { return item.oneLevel ? levelPrice(this.level) : item.price; }
  // why it cannot be bought, or '' if it can
  blocked(id) {
    const i = ITEM[id]; if (!i) return 'NOT FOR SALE'; if (!i.stack && this.owned.has(id)) return 'YOU HAVE IT'; if (i.stack && this.stack[id] >= i.stack) return 'YOU CARRY ' + i.stack;
    if ((i.xp || i.oneLevel) && this.level >= MAX_LEVEL) return 'HIGHEST LEVEL'; if (i.level > this.level) return 'NEEDS LEVEL ' + i.level; const p = this.price(i); return p > this.bolts ? 'NEED ' + (p - this.bolts) + ' MORE BOLTS' : '';
  }
  buy(id) {
    if (this.blocked(id)) return false; const i = ITEM[id]; this.bolts -= this.price(i);
    if (i.oneLevel) { this.level++; this.xp = Math.min(this.xp, xpFor(this.level) - 1); if (this.level >= MAX_LEVEL) this.xp = 0; this.onLevel(this.level, 1); } else if (i.xp) this.addXp(i.xp); else if (i.stack) this.stack[id]++; else { this.owned.add(id); this.use(id); } return true;
  }
  use(id) { const s = ITEM[id]?.shelf; if (!this.owned.has(id) || !(s in this.using)) return false; this.using[s] = id; return true; }
  get power() { return ITEM[this.using.pickaxe].power; }
  get holds() { return ITEM[this.using.backpack].holds; }
  hits(rock) { return Math.ceil(rock.hits / this.power); }
  hasMonster(id) { const m = MONSTERS.find(q => q.id === id); return !!m && !m.computer && (this.dev || this.owned.has(id) || this.level >= m.level); }
  buyMonster(id) { const m = MONSTERS.find(q => q.id === id); if (!m || m.computer || this.hasMonster(id) || this.bolts < m.price) return false; this.bolts -= m.price; this.owned.add(id); return true; }
}
