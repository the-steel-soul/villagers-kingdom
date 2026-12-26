// Bancadas de contrato: bloco 3D com 16 pixels por bloco e a tela de cada uma, pintada pixel a pixel
const METB = [['Cobre', '#c0714f'], ['Ferro', '#b3b5ba'], ['Ouro', '#f0c040'], ['Diamante', '#56d6c9'], ['Netherite', '#5a5358']];
const BANC = {
  farmer: { n: 'Contract Composter', t: 'Farmer', nome: 'Rosa', w: 2, h: 1, d: 'A composteira do jogo, com um balcão da mesma madeira ao lado.', tela: 'fazenda', usa: [['enxada', 'Enxada de ferro'], ['pao', 'Pão'], ['semente', 'Sementes']], sai: [['trigo', 'Trigo', 48], ['cenoura', 'Cenoura', 23], ['beterraba', 'Beterraba', 17], ['pao', 'Pão', 12], ['feno', 'Fardo de feno', 3], ['farinha', 'Farinha de osso', 9]] },
  rancher: { n: 'Contract Smoker', t: 'Rancher', nome: 'Nilo', w: 1, h: 2, d: 'O defumador do jogo, com uma câmara para pendurar carne em cima.', tela: 'rancho', usa: [['espada', 'Espada de ferro'], ['pao', 'Pão'], ['carvao', 'Carvão']], sai: [['carne', 'Carne', 34], ['couro', 'Couro', 12], ['la', 'Lã', 16], ['pena', 'Pena', 21], ['ovo', 'Ovo', 14], null] },
  fisherman: { n: 'Contract Barrel', t: 'Fisherman', nome: 'Jonas', w: 1, h: 1, d: 'O barril do jogo aberto, com água, peixe e vara.', tela: 'pesca', usa: [['vara', 'Vara de pesca'], ['pao', 'Pão'], ['carvao', 'Carvão']], sai: [['peixe', 'Peixe', 41], ['amuleto', 'Tesouro', 1], ['arco', 'Arco', 1], null, null, null] },
  miner: { n: 'Miner Smithing Table', t: 'Miner', nome: 'Caio', w: 2, h: 1, d: 'A mesa de ferraria do jogo, com uma forja acesa ao lado.', tela: 'mina', usa: [['picareta', 'Picareta de ferro'], ['pao', 'Pão'], ['tocha', 'Tocha']], sai: [['carvao', 'Carvão', 57], ['ferro', 'Barra de ferro', 22], ['ouro', 'Barra de ouro', 6], ['esmeralda', 'Esmeralda', 2], ['diamante', 'Diamante', 1], null] },
  lumberjack: { n: 'Lumberjack Smithing Table', t: 'Lumberjack', nome: 'Davi', w: 3, h: 1, d: 'A mesa de ferraria do jogo, com um cavalete de serrar tora.', tela: 'bosque', usa: [['machado', 'Machado de ferro'], ['pao', 'Pão'], ['muda', 'Muda']], sai: [['madeira', 'Tronco', 64], ['muda', 'Muda', 18], ['maca', 'Maçã', 5], null, null, null] }
};
{
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
// ---- materiais. Cor chapada em degraus, luz em cima e à esquerda, junta escura
const borda = (x, y, w, h) => x === 0 || y === 0 ? 1.1 : x === w - 1 || y === h - 1 ? .66 : 0;
const M = {
  tab: (c, v = 0) => mk('bt' + c + v, (x, y, w, h, n) => { const a = v ? x : y, b = v ? y : x, l = a >> 2, r = R1(b >> 2, l, 3), j = (l % 2 ? 5 : 12); return a % 4 === 3 ? S(c, .55) : (b % 16 === j) ? S(c, .66) : S(c, (a % 4 === 0 ? 1.1 : r < .3 ? .88 : R1(b >> 1, a, 4) < .16 ? .77 : 1) * (n === 'bottom' ? .7 : 1)); }),
  viga: (c) => mk('bv' + c, (x, y, w, h) => { const lg = w >= h, a = lg ? y : x, b = lg ? x : y, t = lg ? h : w; return S(c, a === 0 ? 1.1 : a === t - 1 ? .66 : R1(b >> 2, a, 7) < .3 ? .77 : R1(b >> 1, a, 2) < .2 ? .88 : 1); }),
  tronco: (c, m) => mk('bl' + c + m, (x, y, w, h, n) => { if (!lado(n)) { const D = Math.max(Math.abs(x - (w - 1) / 2), Math.abs(y - (h - 1) / 2)), d = D | 0; return D > (w - 1) / 2 - .6 ? S(c, .88) : S(m, d % 2 ? .77 : 1.1); } return S(c, [.66, 1, .88, 1.1, .77][R1(x, (y + x * 3) >> 2, 4) * 5 | 0]); }),
  metal: (c) => mk('bm' + c, (x, y, w, h) => { const b = borda(x, y, w, h), q = w > 4 && h > 2 && (x === 1 || x === w - 2) && (y === 1 || y === h - 2); return S(c, q ? .55 : b || (R1(x >> 1, y, 5) < .18 ? .88 : (x + y) % 9 === 3 ? 1.1 : 1)); }),
  pedra: (c = '#7f7d7b') => mk('bp' + c, (x, y, w, h, n) => { const l = y >> 2, q = (x + (l % 2 ? 3 : 0)) % 7; return y % 4 === 3 || q === 6 ? S(c, .55) : S(c, y % 4 === 0 ? 1.1 : R1((x + (l % 2 ? 3 : 0)) / 7 | 0, l, 8) < .35 ? .88 : R1(x, y, 2) < .14 ? .77 : 1); }),
  chapa: (c, k = 1) => mk('bc' + c + k, (x, y, w, h) => { const r = R1(x, y, k); return S(c, r < .16 ? .77 : r < .42 ? .88 : r > .9 ? 1.1 : 1); }),
  pano: (c, o) => mk('bn' + c + o, (x, y, w, h, n) => lado(n) && y === h - 1 ? (x % 3 === 2 ? null : S(o, 1)) : lado(n) && y === h - 2 ? S(o, .88) : S(c, (x + y) % 4 === 0 ? .88 : R1(x >> 1, y >> 1, 5) < .25 ? .88 : 1)),
  // desenho à mão na frente, material atrás
  arte: (k, g, p, base) => { const L = g.split('/'); return mk('ba' + k + base.k, (x, y, w, h, n) => { const c = n === 'front' && L[y]?.[x]; return c && p[c] ? hx(p[c]) : base(x, y, w, h, n); }); }
};
const EB = '#4a3018', AB = '#7a5633', CA = '#b08d57', CL = '#c9ab72', CO = '#c9b37e', PAPEL = '#efe6cc', FE = '#c9c9cc', AC = '#5e5d64';
const bx = (a, b, c, d, e, f, p) => at(gb(d - a, e - b, f - c, p), (a + d) / 2, (b + e) / 2, (c + f) / 2);
const luz = (a, b, c, d, e, f, cor) => at(glow(d - a, e - b, f - c, cor), (a + d) / 2, (b + e) / 2, (c + f) / 2);
const des = (g, p, dep = 1) => { const L = g.split('/'); return extr(L[0].length, L.length, (x, y) => p[L[y][x]] || 0, dep); };
const K = { p: PAPEL, q: '#cdbf98', k: '#5b4630', v: '#1fae5c', V: '#8df5b4', d: '#0f6b38', r: '#b8302a', b: EB, B: AB, c: CA, C: CL, g: '#8d929a', G: '#e2e5e9', h: '#5b6068', y: '#e2b93b', Y: '#fbe58a', o: '#e58a3c', w: '#f2f1ea', n: '#6b4423', N: '#8f6138', e: '#4f8f35', E: '#7dbb4a', x: '#2f5d22', t: '#3a2c1e', j: '#d9622b', O: '#f6c08a', z: '#a9b4ba', Z: '#eef2f2', a: '#3b78b8', A: '#8fc4e8', s: '#e28a75', S: '#f3b8a4', m: '#a53f38', M: '#d9695b' };
const CONTR = () => des('pppppp./pkkkpq./pppppq./pkkppq./ppppVvd/pqqqvvd/....dd.', K, .8);
const FERR = {
  enxada: 'GGGGG.../hhhGGG../....Nh../....N.../....n.../....N.../....n.../....N.../....n.../....N.../....n...', picareta: '..GGGGGGG../.GGhhNhhGG./GGh..n..hGG/Gh...N...hG/h....n....h/.....N...../.....n...../.....N...../.....n...../.....N...../.....n.....',
  machado: '..GGG../.GGGGN./GGGhhn./GGh..N./Gh...n./.....N./.....n./.....N./.....n./.....N./.....n.', foice: '..GGGG../.GGhhGG./.Gh...GG/.h.....G/......GG/.....NG./....nN../....N.../....n...', cutelo: 'GGGGG/GGGGG/GGGgG/hhhhG/...N./...n./...N.', tesoura: 'G...G/GG.GG/.GGG./..h../.mmm./m.m.m/mm.mm', martelo: 'hGGGGh/hGGGGh/hgGGgh/..NN../..nN../..Nn../..nN../..Nn..', serra: 'GGGGGGGGNN/hGGGGGGNnN/.h.h.h.NNN',
  peixe: 'f...f/ff.ff/.fff./.fof./fooof/.fOo./.oOo./.oOoo/.oOo./.owk./..o..'.replaceAll('f', 'j'), bacalhau: 'z.z/zzz/.z./zZz/zZZ/zZz/zkz/.z.', presunto: '..w../..w../.MMM./MMsMm/MsMMm/MMMMm/.MMm./..m..', linguica: '.t./.M./.M./.m./.M./.M./.m.', trigo: 'y.Y.y.Y/YyYyYyY/yYyYyYy/.yYyYy./..rrr../..yoy../.y.o.y.', boia: '.rrr./rrwww/rrwww/wwwrr/wwwrr/.rrr.', osso: 'w...w/.www./..w../..w../.www./w...w'
};
const fer = (n, dep = 1) => des(FERR[n], K, dep);
// folha que cruza em X, como planta do jogo
const planta = (g, x, y, z) => { const a = des(g, K, .3), b = des(g, K, .3), h = g.split('/').length / 2; return grp(at(a, x, y + h, z, 0, Math.PI / 4), at(b, x, y + h, z, 0, -Math.PI / 4)); };
const BROTO = '..E.E../.EeEeE./..eEe../...x.../...x...', TRIGO3 = 'Y.y.Y.y/yYyYyYy/.yYyYy./.eyeye./..eEe../..e.e../..x.x..';
// cantoneiras no metal do nível, nas 4 quinas da frente e de trás
const quinas = (x0, x1, y0, y1, z0, z1, m) => [x0 - .3, x1 - 1.7].flatMap((x) => [y0, y1 - 2].flatMap((y) => [bx(x, y, z1 - 1.7, x + 2, y + 2, z1 + .3, m), bx(x, y, z0 - .3, x + 2, y + 2, z0 + 1.7, m)]));
const gaveta = (x, y, w, h, z, m, k = CA) => [bx(x, y, z, x + w, y + h, z + .8, mk('gv' + w + h + k, (a, b) => S(k, borda(a, b, w, h) || (R1(a >> 1, b, 3) < .3 ? .88 : 1)))), bx(x + w / 2 - 1, y + h / 2 - .5, z + .8, x + w / 2 + 1, y + h / 2 + .5, z + 1.8, m)];
const FOGO = ['y', 'Y', 'o'];
// ---- peças medievais: ferro batido, enxaimel, brasão de ofício, pergaminho com lacre
const FN = '#46454c', RE = '#cbb890', PE = '#77736e', TE = '#5d4a35';
const enx = (d = 1, m = EB, r = RE) => mk('enx' + d + m, (x, y, w, h, n) => { if (!lado(n)) return S(m, .88); const e = x < 2 || y < 2 || x > w - 3 || y > h - 3, k = (x - 2) / Math.max(1, w - 5), q = (y - 2) / Math.max(1, h - 5), di = d && (Math.abs(k - q) < .16 || (d > 1 && Math.abs(1 - k - q) < .16)); return e || di ? S(m, R1(x >> 1, y >> 1, 4) < .3 ? .77 : x === 0 || y === 0 ? 1.2 : 1) : S(r, R1(x, y, 6) < .2 ? .88 : R1(x >> 1, y >> 1, 2) < .15 ? .77 : 1); });
const cinta = (x0, x1, y, z0, z1) => [bx(x0 - .3, y, z0 - .3, x1 + .3, y + 1.4, z1 + .3, mk('cinta', (x, y, w) => S(FN, x % 5 === 2 ? 1.2 : y === 0 ? 1.1 : R1(x, 3) < .3 ? .77 : 1)))];
const cravo = (L, z, m) => L.map(([x, y]) => bx(x, y, z, x + 1, y + 1, z + .6, m));
const CARGA = { trigo: '..y../.yYy./yYyYy/.yYy./..y../..y..', boi: 'w...w/wwwww/.wNw./.www./..n..', peixe: '.w..w/wwww./wkwww/wwww./.w..w', picareta: '.www./w.N.w/..N../..N../..N..', arvore: '..E../.EEE./EEEEE/.EEE./..n../..n..' };
const brasao = (k, c, m) => { const L = CARGA[k].split('/'); return extr(9, 11, (x, y) => { const a = Math.abs(x - 4), lim = y < 6 ? 4 : y < 8 ? 3 : y < 9 ? 2 : y < 10 ? 1 : 0; if (a > lim) return 0; const b = a === lim || y === 0 || (y > 5 && a === lim); if (b) return S(m, x < 4 ? 1.1 : .77); const g = L[y - 2]?.[x - 2]; return g && K[g] ? K[g] : S(c, x < 4 ? 1.1 : .88); }, 1.2); };
const ROLO = () => des('kPPPPPk/.pppppp/.pkkkpp/.pppppp/.pkkppp/.ppprr./.pprmmr/kPPrrrk', { ...K, P: '#f7f0da', m: '#e0584a', r: '#a02420', k: '#6b4423' }, .8);
const vela = (x, y, z) => grp(bx(x - 1.6, y, z - 1.6, x + 1.6, y + .7, z + 1.6, M.metal(FN)), bx(x - .8, y + .7, z - .8, x + .8, y + 3.4, z + .8, M.chapa('#e9dfc0', 3)), luz(x - .35, y + 3.6, z - .35, x + .35, y + 5, z + .35, '#ffc04a'));
const roda5 = (r) => extr(r, r, (x, y) => { const c = (r - 1) / 2, a = x - c, b = y - c, d = Math.hypot(a, b); return d > c + .3 ? 0 : d > c - .8 ? S(FN, 1) : d > c - 2 ? S(EB, 1.1) : d < 1.6 ? S(FN, 1.2) : Math.abs(a) < .7 || Math.abs(b) < .7 || Math.abs(Math.abs(a) - Math.abs(b)) < .6 ? S(AB, .88) : 0; }, 1.6);
const teia = (c, k = 1) => mk('telha' + c, (x, y, w, h, n) => S(c, n === 'top' ? ((x + (y >> 1) * 2) % 4 === 0 ? .55 : y % 2 ? .77 : R1(x >> 2, y >> 1, 3) < .3 ? .88 : 1) : x % 4 === 0 ? .44 : y === 0 ? 1.1 : .77));
const placa = (g, x, y, z, k, c, m) => { g.add(bx(x - .5, y, z, x + .5, y + 1, z + 7, M.metal(FN)), bx(x - .4, y - 2.4, z, x + .4, y, z + 1, M.metal(FN))); const p = piv(g, x, y, z + 4.4, bx(-.25, -1.6, -2.4, .25, 0, -1.9, M.metal(FN)), bx(-.25, -1.6, 1.9, .25, 0, 2.4, M.metal(FN)), at(brasao(k, c, m), 0, -7, 0, 0, Math.PI / 2)); return p; };
const chapinha = (k, c, m, x, y, z) => { const b = at(brasao(k, c, m), x, y, z); b.scale.z = .5; return b; };
// ferramenta deitada no tampo
const deita = (o, x, y, z) => { const p = grp(o); o.rotation.x = -Math.PI / 2; p.position.set(x, y, z); p.rotation.y = .5; return p; };
// ---- bloco comum do jogo: é dele que cada bancada nasce
const RP = '#8c5c31', ES = '#7a5a35', FR = '#6a4436', TP = '#45464f';
const ripa = mk('ripae', (x, y, w, h, n) => !lado(n) ? S(RP, (x + y) % 5 === 0 ? .88 : 1) : x % 4 === 3 ? S(RP, .44) : S(RP, y === 0 ? 1.2 : y > h - 3 ? .77 : R1(x >> 2, y >> 2, 3) < .35 ? .77 : R1(x, y >> 1, 5) < .2 ? .88 : 1));
const terra = mk('adubo', (x, y) => { const r = R1(x, y, 6); return S(r < .12 ? '#7dbb4a' : '#4d3720', r > .8 ? 1.1 : r < .4 ? .77 : 1); });
const PEF = (x, y) => S('#8b8a88', y % 5 === 4 || (x + (y / 5 | 0) * 4) % 8 === 7 ? .66 : R1(x, y, 2) < .2 ? .88 : 1), TOR = (x, y) => S('#5b452a', [.66, 1, .88, 1.1, .77][R1(x, (y + x * 3) >> 2, 4) * 5 | 0]);
const defum = mk('defum', (x, y, w, h, n) => { const q = x < 3 || x > w - 4; if (n === 'top') return x < 2 || y < 2 || x > 13 || y > 13 ? TOR(y, x) : x > 4 && x < 11 && y > 4 && y < 11 ? S('#3b3937', (x + y) % 3 ? 1 : 1.2) : PEF(x, y); if (n === 'bottom') return PEF(x, y); if (q) return TOR(x, y); if (n === 'front' && y > 5 && y < 14) return y === 6 || y === 13 || x === 3 || x === 12 ? S('#4b4947', 1) : y > 10 ? hx(['#ff9a2e', '#ffd05a', '#e8651f'][R1(x, y, 4) * 3 | 0]) : hx('#17100e'); return y < 1 || y > 14 ? TOR(y, x) : PEF(x, y); });
const aduela = (ab) => mk('barr' + ab, (x, y, w, h, n) => { if (!lado(n)) { const d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5)); return d > 6.6 ? S(ES, .66) : d < 2.6 ? hx('#2c1e0f') : y % 4 === 3 ? S(ES, .66) : S(ES, R1(x >> 2, y, 3) < .3 ? .88 : 1); } if (y === 2 || y === 3 || y === 12 || y === 13) return S('#9a7a4d', y % 10 === 2 ? 1.1 : .77); return x % 4 === 3 ? S(ES, .55) : S(ES, R1(x >> 2, y >> 1, 3) < .3 ? .77 : R1(x, y, 5) < .2 ? .88 : 1); });
const tampo = mk('tampf', (x, y, w, h, n) => n === 'top' ? S(TP, x < 1 || y < 1 ? 1.2 : x > w - 2 || y > h - 2 ? .66 : x === 2 || x === w - 3 || y === 2 || y === h - 3 ? .77 : R1(x, y, 3) < .2 ? .88 : 1) : S(TP, y === 0 ? 1.2 : y === h - 1 ? .66 : 1));
const madf = mk('madf', (x, y, w, h, n) => S(FR, y % 4 === 3 ? .55 : x === 0 || x === w - 1 ? .66 : R1(x >> 2, y >> 2, 3) < .35 ? .77 : R1(x >> 1, y, 4) < .2 ? .88 : 1)), FER2 = ['.gGGg...G..G', '.gGGg...h..h', '..nn.....hh.', '..nn.....hh.', '..nn....h..h', '..nn....h..h'];
const madft = mk('madft', (x, y, w, h, n) => { const c = n === 'front' && FER2[y - 3]?.[x - 2]; return c && K[c] ? hx(K[c]) : madf(x, y, w, h, n); });
const mesaF = () => [bx(0, 0, 0, 16, 12, 16, madft), bx(0, 12, 0, 16, 16, 16, tampo)];
const BASE = {
  farmer: () => grp(bx(0, 0, 0, 16, 2, 16, ripa), bx(0, 2, 0, 2, 16, 16, ripa), bx(14, 2, 0, 16, 16, 16, ripa), bx(2, 2, 0, 14, 16, 2, ripa), bx(2, 2, 14, 14, 16, 16, ripa), bx(2, 2, 2, 14, 12, 14, terra)),
  rancher: () => grp(bx(0, 0, 0, 16, 16, 16, defum)), fisherman: () => grp(bx(0, 0, 0, 16, 16, 16, aduela(0))), miner: () => grp(...mesaF()), lumberjack: () => grp(...mesaF())
};
const MOD = {
  farmer(m) {
    const MT = M.metal(m), g = BASE.farmer(); g.add(bx(16, 0, 0, 32, 14, 16, ripa), bx(16, 14, 0, 32, 16, 16, M.tab(RP)), bx(-.2, 5, -.2, 32.2, 7, 16.2, MT), planta(TRIGO3, 5.4, 12, 8), planta(TRIGO3, 10.6, 12, 8), chapinha('trigo', '#3f6b33', m, 24, 6.4, 16.4));
    const fe = mk('fenov', (x, y, w, h, n) => lado(n) && (x === 2 || x === w - 3) ? S('#9b3b26', 1) : S('#c9a52a', [.66, .88, 1, 1.1][R1(x, y >> 1, 7) * 4 | 0])); g.add(bx(18, 16, 2, 26, 21, 8, fe), deita(fer('foice'), 25.5, 16.6, 11.4));
    return [g, () => {}];
  },
  rancher(m) {
    const MT = M.metal(m), g = BASE.rancher(), pos = mk('posts', (x, y) => TOR(x, y)); g.add(bx(-.2, 14, -.2, 16.2, 15.6, 16.2, MT));
    const F = [0, 1, 2].map((i) => { const f = luz(-.7, 0, -.2, .7, 2.6, .2, i % 2 ? '#ffd05a' : '#ff8a22'), p = grp(f); p.position.set(6 + i * 2, 2.6, 16.2); g.add(p); return f; });
    for (const [x, z] of [[0, 0], [13, 0], [0, 13], [13, 13]]) g.add(bx(x, 16, z, x + 3, 28, z + 3, pos)); const cap = mk('capd', (x, y, w, h, n) => n === 'top' ? defum(x, y, 16, 16, 'top') : y === 0 || y === h - 1 ? TOR(y, x) : PEF(x, y));
    g.add(bx(3, 16, 3, 13, 16.4, 13, mk('grelhv', (x, y, w, h, n) => n !== 'top' || x % 2 ? S(FN, 1) : hx('#e8742a'))), bx(3, 25, 7.4, 13, 26.2, 8.6, M.metal(FN)), bx(0, 28, 0, 16, 32, 16, cap));
    const C = [5.4, 10.6].map((x) => piv(g, x, 25, 8, at(fer('presunto', 2), 0, -4, 0)));
    const fum = [0, 1].map(() => { const q = new T.Mesh(new T.BoxGeometry(2, 2, 2), new T.MeshBasicMaterial({ color: '#c9c5be', transparent: true, opacity: .6 })); g.add(q); return q; });
    return [g, (t) => { F.forEach((f, i) => { f.scale.y = .7 + .5 * Math.abs(Math.sin(t * .33 + i * 1.9)); }); C.forEach((p, i) => { p.rotation.z = Math.sin(t * .07 + i) * .05; }); fum.forEach((q, i) => { const k = (t / 44 + i / 2) % 1; q.position.set(8 + Math.sin(i * 2 + k * 3), 33 + k * 8, 8); q.scale.setScalar(.6 + k); q.material.opacity = .6 * (1 - k); }); }];
  },
  fisherman(m) {
    const MT = M.metal(m), a = aduela(0), agua = mk('aguab', (x, y) => S('#2f6fa8', (x + y * 2) % 7 === 0 ? 1.2 : R1(x >> 1, y, 3) < .3 ? .88 : 1)), lad = mk('barl', (x, y, w, h, n) => lado(n) ? a(x, y, w, h, n) : S(ES, x % 4 === 3 ? .66 : 1));
    const g = grp(bx(0, 0, 0, 16, 16, 2, lad), bx(0, 0, 14, 16, 16, 16, lad), bx(0, 0, 2, 2, 16, 14, lad), bx(14, 0, 2, 16, 16, 14, lad), bx(2, 0, 2, 14, 14, 14, agua), bx(-.2, 1.8, -.2, 16.2, 4.2, 16.2, MT), bx(-.2, 11.6, -.2, 16.2, 13.8, 16.2, MT)), p1 = piv(g, 7, 13, 7, at(fer('peixe', 2), 0, 1.6, 0, 0, .3, .2));
    g.add(chapinha('peixe', '#28507a', m, 8, 7.8, 16.5)); const va = piv(g, 14.4, 15, 14.4, bx(-.5, 0, -.5, .5, 12, .5, M.viga('#8f6138')), bx(-.4, 1.4, -1, .4, 3.4, -.5, M.metal(FN))); va.rotation.z = .22; g.add(bx(11.6, 17, 14.2, 11.8, 26.4, 14.4, M.chapa('#e9e9e4', 2)));
    return [g, (t) => { p1.position.y = 13.6 + Math.sin(t * .12); p1.rotation.y = Math.sin(t * .1) * .25; }];
  },
  miner(m) {
    const MT = M.metal(m), P = M.pedra('#7a7774'), brasa = mk('brasa', (x, y) => hx(['#ff9a2e', '#ffd05a', '#c8431a', '#3a2622', '#e8651f'][R1(x, y, 4) * 5 | 0])), g = BASE.miner();
    const forno = mk('fornm', (x, y, w, h, n) => n === 'front' && x > 3 && x < 12 && y > 3 && y < 10 ? (x === 4 || x === 11 || y === 4 ? S('#3a3634', 1) : y > 7 ? brasa(x, y) : hx('#17100e')) : P(x, y, w, h, n));
    g.add(bx(16, 0, 0, 32, 12, 16, forno), bx(16, 12, 0, 32, 16, 2, tampo), bx(16, 12, 14, 32, 16, 16, tampo), bx(30, 12, 2, 32, 16, 14, tampo), bx(16, 12, 2, 18, 16, 14, tampo), bx(18, 12, 2, 30, 13.6, 14, brasa), bx(-.2, 11, -.2, 32.2, 12.6, 16.2, MT));
    const F = [0, 1, 2].map((i) => { const f = grp(luz(-.8, 0, -.8, .8, 3, .8, '#ff8a22'), luz(-.4, 0, -.9, .4, 1.8, .9, '#ffd05a')); f.position.set(21 + i * 3, 13.4, 6 + i % 2 * 3); g.add(f); return f; });
    g.add(deita(fer('picareta'), 6.4, 16.6, 8), bx(10.6, 16, 3, 14.6, 20, 7, mk('mincv', (x, y) => { const r = R1(x, y, 3, 5); return r < .36 ? S('#d8a37a', r < .15 ? 1.2 : .88) : S('#7d7c7a', r > .7 ? .77 : 1); })));
    return [g, (t) => { F.forEach((f, i) => { f.scale.y = .7 + .5 * Math.abs(Math.sin(t * .3 + i * 2)); }); }];
  },
  lumberjack(m) {
    const CASC = '#5a4427', MI = '#b8925a', MT = M.metal(m), g = BASE.lumberjack(); g.add(bx(-.2, 11, -.2, 16.2, 12.6, 16.2, MT), deita(fer('machado', 1.4), 8, 16.7, 8));
    for (const x of [20, 41]) g.add(bx(x, 0, 1, x + 4, 2, 15, madf), bx(x, 2, 5, x + 4, 5, 11, madf), bx(x, 5, 2, x + 4, 7, 14, tampo), bx(x, 7, 1.6, x + 4, 10, 3.6, tampo), bx(x, 7, 12.4, x + 4, 10, 14.4, tampo), bx(x - .2, 8, 1.4, x + 4.2, 9, 3.8, MT), bx(x - .2, 8, 12.2, x + 4.2, 9, 14.6, MT));
    g.add(bx(16, 2, 7, 45, 4, 9, madf), at(gb(8.4, 30, 8.4, M.tronco(CASC, MI)), 32.4, 11.2, 8, 0, 0, Math.PI / 2));
    const ser = piv(g, 32.4, 17, 8, at(extr(17, 9, (x, y) => y === 7 ? S('#c4c6cc', x % 2 ? .88 : 1.1) : y === 8 ? x % 2 && x > 1 && x < 15 ? S('#8d8f96', 1) : 0 : y === 3 ? x > 1 && x < 15 ? S(AB, 1) : 0 : x < 2 || x > 14 ? S(FR, y % 3 ? 1.1 : .77) : 0, 1), 0, 0, 0, 0, Math.PI / 2));
    return [g, (t) => { ser.position.z = 8 + Math.sin(t * .28) * 3; }];
  }
};
// ---- palco: uma cena, foto parada para cada bancada e a escolhida ao vivo
let R, cena, cam, vivo = null, giro = -.5, tempo = 6, ult = 0, visto = true, suj = true, ro; const cv = document.createElement('canvas'), FT3 = {}; cv.className = 'cv3'; cv.setAttribute('role', 'img');
const EB1 = self.BST = { b: 'farmer', nv: 1, s: 'u0' };
const novo = (id, nv) => { const [g, q] = nv < 0 ? [BASE[id](), () => {}] : MOD[id](METB[nv][1]), p = grp(g), B = BANC[id]; g.position.set(nv < 0 ? -8 : -B.w * 8, 0, -8); p.q = q; return p; };
const solta = (o) => { o.removeFromParent(); o.traverse((x) => { if (x.geometry && x.geometry !== CUBO) x.geometry.dispose(); }); };
function ligar() { R = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true }); R.outputColorSpace = T.LinearSRGBColorSpace; cena = new T.Scene(); cena.add(new T.AmbientLight(0xffffff, 1.75)); const l = new T.DirectionalLight(0xffffff, 1.7); l.position.set(-.45, 1, .85); cena.add(l); cam = new T.PerspectiveCamera(18, 1, 10, 2000);
  let px = null; cv.onpointerdown = (e) => { px = e.clientX; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = (e) => { if (px === null) return; giro += (e.clientX - px) * .01; px = e.clientX; suj = true; }; cv.onpointerup = cv.onpointercancel = () => { px = null; };
  ro = new ResizeObserver(medir); new IntersectionObserver((e) => { visto = e[0].isIntersecting; }).observe(cv); requestAnimationFrame(laco); }
function mira(B, asp) { const H = B.h === 2 ? 44 : 30, W = [0, 32, 44, 58][B.w], tn = Math.tan(9 * Math.PI / 180), d = Math.max(H * 1.12 / 2 / tn, W / 2 / tn / asp) + 16, cy = H / 2 - 5; cam.aspect = asp; cam.position.set(0, cy + Math.sin(.42) * d, Math.cos(.42) * d); cam.lookAt(0, cy, 0); cam.updateProjectionMatrix(); }
const tinta = () => { for (const m of MATS) m.color.setRGB(1, 1, 1); };
self.fotoBanc = (id, nv = 1) => { const k = id + nv; if (FT3[k]) return FT3[k]; try { if (!R) ligar(); const o = novo(id, nv); o.rotation.y = -.5; o.q(6); if (vivo) vivo.visible = false; cena.add(o); R.setPixelRatio(1); R.setSize(256, 256, false); mira(BANC[id], 1); tinta(); R.render(cena, cam); FT3[k] = cv.toDataURL(); solta(o); if (vivo) vivo.visible = true; medir(); } catch (e) { console.error(e); FT3[k] = ''; } return FT3[k]; };
function medir() { const b = cv.parentNode?.getBoundingClientRect(); if (!b?.width) return; R.setPixelRatio(Math.min(2, devicePixelRatio || 1)); R.setSize(b.width | 0, b.height | 0, false); suj = true; }
function quadro3() { const b = cv.parentNode.getBoundingClientRect(); mira(BANC[EB1.b], b.width / b.height); vivo.rotation.y = giro; vivo.q(tempo); tinta(); R.render(cena, cam); }
function laco(a) { requestAnimationFrame(laco); const dt = Math.min(80, a - ult); ult = a; if (!vivo || !visto || !cv.isConnected || document.hidden || !cv.offsetParent) return; if (!calmo) { tempo += dt / 50; suj = true; } if (suj) { suj = false; quadro3(); } }
let ch3 = '';
self.pousarBanc = () => { const v = document.querySelector('#bancadas .visb'); if (!v) return; try { if (!R) ligar(); const k = EB1.b + EB1.nv; if (k !== ch3) { if (vivo) solta(vivo); vivo = novo(EB1.b, EB1.nv); cena.add(vivo); ch3 = k; } v.replaceChildren(cv); cv.setAttribute('aria-label', 'Modelo 3D: ' + BANC[EB1.b].n); ro.disconnect(); ro.observe(v); medir(); quadro3(); } catch (e) { console.error(e); v.textContent = 'Seu navegador não abriu o 3D aqui.'; } };
self.bancEm = (t, g) => { tempo = t; giro = g ?? giro; quadro3(); };
self.bancadasHTML = () => { const id = EB1.b, B = BANC[id];
  return `<section class="pn"><h2>Bancadas</h2><div class="lbn">${Object.entries(BANC).map(([k, b]) => `<button type="button" data-a="banc|b|${k}" aria-pressed="${k === id}"><img alt="" src="${fotoBanc(k, 1)}"><span>${b.t}</span><small>${b.w} x ${b.h}</small></button>`).join('')}</div>
  <div class="banq"><div><div class="visb"></div><h3 translate="no">${B.n}</h3><p>${B.d}</p><p class="nota">${EB1.nv < 0 ? 'É daqui que ela nasce. Arraste para girar.' : `Blocos: ${B.w} de largura, ${B.h} de altura. Arraste para girar.`}</p><p>Do bloco do jogo até o nível 5</p><div class="fila">${btn('Bloco comum', 'banc|nv|-1', EB1.nv < 0)}${METB.map(([n, c], i) => btn(`<i class="cor" style="background:${c}"></i>${n}`, 'banc|nv|' + i, EB1.nv === i)).join('')}</div></div>
  <div>${invHTML(id, B.t, `Nível ${Math.max(0, EB1.nv) + 1}`)}<div class="fila">${btn('Configurar trabalho', 'tela|' + B.tela)}${btn('Inventário do soldado', 'tela|equipamento')}</div></div></div></section>`; };
ACAO.banc = (k, v) => { EB1[k] = k === 'nv' ? +v : v; };
}
