// Pintura das texturas, pixel a pixel, com a regra de sombra do Minecraft Java
const T = THREE;
T.ColorManagement.enabled = false;
const hx = (s) => typeof s === 'string' ? [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)) : s;
const FT = [.34, .44, .55, .66, .77, .88, 1, 1.1, 1.2];
// escada fixa de tons: escuro esfria, claro esquenta
function S(c, f) {
  c = hx(c); f = FT.reduce((a, q) => Math.abs(q - f) < Math.abs(a - f) ? q : a);
  const k = 1 - f, m = (c[0] + c[1] + c[2]) / 3, q = c.map((v) => v + (m - v) * Math.max(0, k) * .18);
  const r = f < 1 ? [q[0] * f + k * 8, q[1] * f, q[2] * f + k * 10] : [c[0] * f, c[1] * f, c[2] * (1 + (f - 1) * .7)];
  return r.map((v) => Math.max(10, Math.min(248, v | 0)));
}
function R1(...k) { let h = 2166136261; for (const v of k) { h ^= (v + 101) * 374761393; h = Math.imul(h ^ (h >>> 13), 1274126177); } return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
// miolo claro, borda escura, dobras verticais
function tone(x, y, w, h, n, s) {
  if (n === 'top') return 6 - (R1(x, y, s) < .25);
  if (n === 'bottom') return 3;
  let t = 6 - (x === 0 || x === w - 1 ? 1 : 0) - 1.6 * Math.max(0, y / h - .55);
  const k = (y + (R1(x, s) * 4 | 0)) >> 2, r = R1(x, k, s + 3);
  t += r < .2 ? -1.3 : r < .42 ? -.6 : 0;
  return Math.max(1, Math.min(6, Math.round(t)));
}
const lado = (n) => n !== 'top' && n !== 'bottom';
const mk = (k, f) => (f.k = k, f);
// ---- pintores de material
const PT = {
  pano: (c, tr, o = {}) => mk('p' + c + tr + JSON.stringify(o), (x, y, w, h, n) => {
    if (o.rasga && lado(n) && y >= h - 3 && R1(x, y, 9) < .25 + (y - h + 3) * .22) return null;
    if (tr && lado(n) && (y === h - 1 - (o.rasga ? 3 : 0) || (o.moldura && (x === 0 || x === w - 1)))) return S(tr, R1(x, y) < .35 ? .88 : 1);
    return S(c, FT[Math.max(1, tone(x, y, w, h, n, o.s || 7) - (o.esc || 0))]);
  }),
  metal: (m, tr) => mk('m' + m.c + m.p + tr, (x, y, w, h, n) => {
    if (m.p === 'malha') return S(m.c, (x + y) % 2 ? .88 : .6);
    if (tr && lado(n) && y === h - 1) return S(tr, x % 3 ? 1 : .88);
    if (tr && n === 'top' && (x === 0 || x === w - 1 || y === 0 || y === h - 1)) return S(tr, .88);
    if (n === 'bottom') return S(m.c, .55);
    if (m.p === 'couro') return S(m.c, FT[tone(x, y, w, h, n, 5)]);
    return S(m.c, (n === 'top' ? 1.1 : x === 0 || y === 0 ? 1.1 : x === w - 1 ? .77 : 1) - (R1(x, y, 2) < .18 ? .11 : 0));
  }),
  pelo: (c, r) => mk('f' + c + r, (x, y, w, h, n) => r && lado(n) && y >= h - 2 && R1(x, y, 4) < .4 ? null : S(c, [.66, .77, .88, 1, 1, 1.1][R1(x, y, 6) * 6 | 0])),
  couro: (c, tr) => mk('l' + c + tr, (x, y, w, h, n) => tr && lado(n) && (y === 0 || y === h - 1) ? S(tr, .88) : S(c, FT[Math.max(3, tone(x, y, w, h, n, 3))])),
  pau: (c) => mk('w' + c, (x, y) => S(c, [.77, 1, .88, 1.1][(x + (R1(y >> 2) * 3 | 0)) % 4])),
  palha: (c) => mk('s' + c, (x, y, w, h, n) => S(c, n === 'bottom' ? .66 : (x + y * 2) % 4 === 0 ? .88 : (x * 2 + y) % 7 === 0 ? 1.1 : 1)),
  liso: (c, f = 1) => mk('c' + c + f, (x, y, w) => S(c, x === w - 1 ? f * .85 : f))
};
const MATS = [];
function matDe(cv) {
  const t = new T.CanvasTexture(cv); t.magFilter = t.minFilter = T.NearestFilter; t.generateMipmaps = false; t.colorSpace = T.NoColorSpace;
  const m = new T.MeshLambertMaterial({ map: t, alphaTest: .5, side: T.DoubleSide }); MATS.push(m); return m;
}
const faces = (u, v, w, h, d) => ({ top: [u + d, v, w, d], bottom: [u + d + w, v, w, d], right: [u, v + d, d, h], front: [u + d, v + d, w, h], left: [u + d + w, v + d, d, h], back: [u + 2 * d + w, v + d, w, h] });
class Tela {
  constructor(w, h) { this.w = w; this.h = h; this.d = new ImageData(w, h); }
  p(x, y, c) { const o = (y * this.w + x) * 4; if (c) { this.d.data[o] = c[0]; this.d.data[o + 1] = c[1]; this.d.data[o + 2] = c[2]; this.d.data[o + 3] = 255; } else this.d.data[o + 3] = 0; }
  // fn devolve cor, null (transparente) ou undefined (não mexe)
  f(b, ns, fn) { for (const n of ns.split(' ')) { const [u, v, w, h] = b[n]; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = fn(x, y, w, h, n); if (c !== undefined) this.p(u + x, v + y, c && hx(c)); } } return this; }
  cv() { const k = document.createElement('canvas'); k.width = this.w; k.height = this.h; k.getContext('2d').putImageData(this.d, 0, 0); return k; }
}
const TODAS = 'top bottom right front left back', LADOS = 'right front left back';
function uvBox(g, u, v, w, h, d, tw, th) {
  const uv = g.attributes.uv, e = .03;
  [[u + d + w, v + d, d, h], [u, v + d, d, h], [u + d, v, w, d], [u + d + w, v, w, d], [u + d, v + d, w, h], [u + 2 * d + w, v + d, w, h]].forEach(([a, b, W, H], i) => {
    const x0 = (a + e) / tw, x1 = (a + W - e) / tw, y1 = 1 - (b + e) / th, y0 = 1 - (b + H - e) / th;
    [[x0, y1], [x1, y1], [x0, y0], [x1, y0]].forEach((p, k) => uv.setXY(i * 4 + k, p[0], p[1]));
  });
  return g;
}
const CX = {};
// caixa com textura própria, 1 pixel por unidade
function gb(w, h, d, fn, inf = 0) {
  const W = Math.max(1, Math.round(w)), H = Math.max(1, Math.round(h)), D = Math.max(1, Math.round(d)), k = [W, H, D, fn.k].join('|');
  const tw = 2 * (W + D), th = H + D;
  if (!CX[k]) CX[k] = matDe(new Tela(tw, th).f(faces(0, 0, W, H, D), TODAS, fn).cv());
  return new T.Mesh(uvBox(new T.BoxGeometry(w + inf * 2, h + inf * 2, d + inf * 2), 0, 0, W, H, D, tw, th), CX[k]);
}
const GL = {};
const glow = (w, h, d, c) => new T.Mesh(new T.BoxGeometry(w, h, d), GL[c] ??= new T.MeshBasicMaterial({ color: c }));
const at = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const piv = (p, x, y, z, ...k) => { const g = new T.Group(); g.position.set(x, y, z); if (k.length) g.add(...k); p.add(g); return g; };
const grp = (...k) => { const g = new T.Group(); if (k.length) g.add(...k); return g; };
// desenho em grade vira peça com espessura, como item na mão; {g:cor} acende
function extr(W, H, fn, dep = 1) {
  const C = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) C.push(fn(x, y) || null);
  const A = { l: [[], [], []], g: [[], [], []] }, has = (x, y) => x >= 0 && y >= 0 && x < W && y < H && C[y * W + x];
  const Q = [[[1, 0, 0], [1, 0, 1], [1, 1, 1], [1, 1, 0], 1, 0], [[0, 0, 1], [0, 0, 0], [0, 1, 0], [0, 1, 1], -1, 0], [[0, 1, 1], [0, 1, 0], [1, 1, 0], [1, 1, 1], 0, -1], [[0, 0, 0], [0, 0, 1], [1, 0, 1], [1, 0, 0], 0, 1], [[0, 0, 1], [0, 1, 1], [1, 1, 1], [1, 0, 1], 9, 9], [[1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 0], 9, 9]];
  C.forEach((c, i) => {
    if (!c) return; const x = i % W, y = i / W | 0, b = c.g ? A.g : A.l, col = hx(c.g || c).map((v) => v / 255), z = c.g ? .15 : 0;
    Q.forEach(([p, q, r, s, dx, dy], f) => {
      if (dx !== 9 && has(x + dx, y + dy)) return;
      const n = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]][f], v = [p, q, r, s].map((o) => [x + o[0] - W / 2, H / 2 - 1 - y + o[1], (o[2] - .5) * (dep + z * 2)]);
      for (const j of f === 4 ? [0, 2, 1, 0, 3, 2] : f < 2 || f === 5 ? [0, 2, 1, 0, 3, 2] : [0, 2, 1, 0, 3, 2]) { b[0].push(...v[j]); b[1].push(...n); b[2].push(...col); }
    });
  });
  const g = grp();
  for (const k of ['l', 'g']) if (A[k][0].length) {
    const q = new T.BufferGeometry(); ['position', 'normal', 'color'].forEach((n, i) => q.setAttribute(n, new T.Float32BufferAttribute(A[k][i], 3)));
    g.add(new T.Mesh(q, k === 'l' ? VC : VG));
  }
  return g;
}
const VC = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), VG = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }); MATS.push(VC);

// ---- corpo do villager (mesmo mapa de textura do illager, 64x64)
// ---- mercenários: mosaico de tons, pano em degraus e correia. tv = nível (1 pano cru, 2 oliva com aço, 3 carmim com ouro)
const mosaico = (c, x, y, k = 1, f = 1) => { const r = R1(x, y, k, 77); return S(c, f * (r < .1 ? .77 : r < .36 ? .88 : r < .86 ? 1 : 1.1)); };
const degrau = (x, h, k, m = 4) => h - [0, 2, 1, 3, 0, 1, 3, 2, 0, 2, 3, 1][((x >> 1) + k * 5) % 12] * m / 4 - (R1(x, k, 9) < .15 ? 1 : 0) | 0;
const PM = {
  pano: (c, k = 1, m = 4) => mk('mp' + c + k + m, (x, y, w, h, n) => lado(n) && y >= degrau(x + n.length * 3, h, k, m) ? null : mosaico(c, x + n.length, y, k, lado(n) && y > h * .6 ? .88 : n === 'bottom' ? .66 : 1)),
  trim: (c, o, k = 1, m = 3) => mk('mt' + c + o + k + m, (x, y, w, h, n) => { if (!lado(n)) return mosaico(c, x, y, k, .88); const q = x + n.length * 3, d = degrau(q, h, k, m); if (y >= d) return null; if (y >= d - 1 || y >= degrau(q - 1, h, k, m) - 1 && y < d || y >= degrau(q + 1, h, k, m) - 1 && y < d) return mosaico(o, x, y, 5); return mosaico(c, x + n.length, y, k, y > h * .6 ? .88 : 1); }),
  aco: (c = '#77757c', b = '#a29fa5') => mk('ma' + c + b, (x, y, w, h, n) => n === 'bottom' ? S(c, .55) : lado(n) && (y === h - 1 || (w > 3 && (x === 0 || x === w - 1))) ? mosaico(b, x, y, 3, y === h - 1 ? 1 : .88) : mosaico(c, x, y, 4)),
  liso: (c, k = 2) => mk('ml' + c + k, (x, y, w, h, n) => mosaico(c, x, y, k, n === 'bottom' ? .66 : n === 'top' ? 1.1 : 1))
};
const BX = { head: faces(0, 0, 8, 10, 8), nose: faces(24, 0, 2, 4, 2), body: faces(16, 20, 8, 12, 6), jac: faces(0, 38, 8, 20, 6), arm: faces(40, 46, 4, 12, 4), leg: faces(0, 22, 4, 12, 4) };
const PELE = '#be886c';
function corpo(o) { // o: m,s,tr,ca,bo cores; torso,braco; metal; barba; pintura; olho
  const k = 'B' + JSON.stringify(o); if (CX[k]) return CX[k];
  const t = new Tela(64, 64), { m, s, tr, ca, bo } = o, M = o.metal, pele = o.pele || PELE, pa = (c, sd) => (x, y, w, h, n) => S(c, FT[tone(x, y, w, h, n, sd)]);
  // cabeça
  t.f(BX.head, TODAS, (x, y, w, h, n) => { const q = R1(x, y, 41); let f = q > .26 ? 1 : .94; if (lado(n) && y >= 7) f = q > .3 ? .9 : .8; if (n === 'bottom') f = .8; return hx(pele).map((v) => v * f | 0); });
  if (o.cabelo) t.f(BX.head, 'top right left back', (x, y, w, h, n) => n === 'top' || y < (n === 'back' ? 7 : 4) ? S(o.cabelo, R1(x, y >> 1, 5) < .4 ? .77 : 1) : undefined);
  t.f(BX.head, 'front', (x, y) => {
    if (o.cabelo && y < 1) return S(o.cabelo, .88);
    if (y === 5 && x > 0 && x < 7) return hx(o.barba || '#332411');
    if (y === 6) return { 1: '#f4f4f0', 2: o.olho || '#1c8a2a', 5: o.olho || '#1c8a2a', 6: '#f4f4f0' }[x];
    if (o.pintura && ((x === 1 || x === 6) && y > 6 || y === 4 && x > 1 && x < 6)) return hx(o.pintura);
    if (o.cicatriz && ['5,4', '6,7', '6,8', '5,3'].includes(x + ',' + y)) return hx('#8a4c40');
    if (o.barba && (y === 9 || (y === 8 && (x < 2 || x > 5)) || (y === 7 && (x === 0 || x === 7 || x === 3 || x === 4)))) return S(o.barba, R1(x, y) < .4 ? .77 : 1);
    if (y === 8 && x > 1 && x < 6) return hx('#774235');
  });
  if (o.barba) t.f(BX.head, 'right left', (x, y, w, h, n) => y > 6 && (n === 'right' ? x > 4 : x < 3) ? S(o.barba, R1(x, y) < .4 ? .77 : 1) : undefined);
  t.f(BX.nose, TODAS, (x, y, w, h, n) => hx(pele).map((v) => v * (n === 'front' || n === 'top' ? .96 : .86) * (y < 3 ? 1 : .9) | 0));
  // pernas
  t.f(BX.leg, TODAS, pa(ca, 5)).f(BX.leg, LADOS, (x, y, w, h, n) => {
    if (o.greva && y > 5) return y === 6 ? S(o.fio, .88) : PT.metal(M, null)(x, y, w, h, n);
    if (o.faixa && y > 4 && y < 10) return S(tr, (y + x) % 3 ? .88 : .66);
    if (y > 7) return S(bo, y === 8 ? 1.1 : y === 11 ? .77 : R1(x, y >> 1, 6) < .3 ? .88 : 1);
  });
  // braços
  const nu = o.braco === 'nu';
  t.f(BX.arm, TODAS, nu ? (x, y, w, h, n) => hx(pele).map((v) => v * (R1(x, y, 3) < .25 ? .92 : 1) * (x === 3 ? .88 : 1) | 0) : pa(o.manga || m, 8));
  t.f(BX.arm, 'bottom', () => S(pele, .88));
  t.f(BX.arm, LADOS, (x, y, w, h, n) => {
    if (o.braco === 'placa' && y > 7) return y === 8 ? S(o.fio, .88) : PT.metal(M, null)(x, y, w, h, n);
    if ((o.braco === 'couro' || nu) && y > 5 && y < 10) return y === 6 || y === 9 ? S('#4b2f22', 1) : x === 1 && n === 'front' ? S(o.fio, 1) : S('#6e4a30', R1(x, y) < .3 ? .88 : 1);
    if (o.braco === 'luva' && y > 7) return S('#6e4a30', y === 8 ? 1.1 : R1(x, y) < .3 ? .77 : 1);
    if (y > 9) return hx(pele).map((v) => v * (R1(x, y, 4) < .3 ? .9 : 1) | 0);
    if (y === 9 && !nu) return S(tr, 1);
  });
  // tronco
  t.f(BX.body, TODAS, pa(s, 7)).f(BX.jac, TODAS, pa(m, 9)).f(BX.jac, 'bottom', () => null);
  const cinto = (y0, c = '#4b2f22', f = '#c1a137') => t.f(BX.jac, LADOS, (x, y, w, h, n) => y === y0 || y === y0 + 1 ? (n === 'front' && (x === 3 || x === 4) ? S(f, 1) : S(c, y === y0 ? 1.1 : .88)) : undefined);
  const barra = (H) => t.f(BX.jac, LADOS, (x, y, w, h, n) => y > H || (y === H && R1(x, n.length, 5) < .45) ? null : y >= H - 1 ? S(tr, R1(x, y, 8) < .35 ? .88 : 1) : undefined);
  const painel = (c, a = 2, b = 5) => t.f(BX.jac, 'front', (x, y, w, h) => x >= a && x <= b ? S(c, FT[Math.max(2, tone(x - a, y, b - a + 1, h, 'x', 11))]) : undefined);
  const chama = (c) => t.f(BX.jac, 'front', (x, y) => ['3,2', '4,3', '3,4', '4,4', '2,5', '5,5', '3,5', '4,5', '2,6', '5,6', '3,7', '4,7'].includes(x + ',' + y) ? ((x === 3 || x === 4) && y === 5 ? hx(o.brilho || '#7fb0b0') : hx(c)) : undefined);
  const X = {
    tabardo() { painel(s); t.f(BX.jac, 'front', (x, y, w, h, n) => (x === 1 || x === 6) && y < 10 ? PT.metal(M, null)(x, y, w, h, n) : undefined); chama('#d9d9d2'); cinto(10); barra(17); },
    acolchoado() { t.f(BX.jac, LADOS, (x, y, w, h, n) => y < 16 ? S(m, x % 2 ? (y % 4 === 3 ? .66 : .88) : y % 4 === 3 ? .77 : 1) : undefined); t.f(BX.jac, 'front', (x, y) => y < 10 && (x === ((9 - y) * 7 / 9 | 0) || x === ((9 - y) * 7 / 9 | 0) + 1) ? S(s, 1) : undefined); cinto(10); t.f(BX.jac, 'front', (x, y) => (x === 5 || x === 6) && y > 11 && y < 16 ? S(s, x === 5 ? 1 : .77) : undefined); barra(15); },
    peito() { t.f(BX.jac, LADOS + ' top', (x, y, w, h, n) => n === 'top' || y < 9 ? hx(pele).map((v) => v * (R1(x, y, 3) < .2 ? .92 : 1) * (n === 'front' && ((y === 4 && x !== 3 && x !== 4) || ((x === 3 || x === 4) && y > 4 && y < 8)) ? .84 : 1) | 0) : undefined); t.f(BX.jac, 'front back', (x, y) => y < 9 && (x === y - 1 || x === 8 - y) ? S('#4b2f22', 1) : undefined); if (o.pintura) t.f(BX.jac, 'front', (x, y) => (y === 2 || y === 6) && (x < 3 || x > 4) ? hx(o.pintura) : undefined); cinto(9, '#4b2f22', o.fio); t.f(BX.jac, LADOS, (x, y, w, h, n) => y > 10 && y < 14 ? S('#8d7355', [.66, .88, 1][R1(x, y, 6) * 3 | 0]) : undefined); barra(15); },
    colete() { t.f(BX.jac, LADOS, (x, y, w, h, n) => y > 0 && y < 10 && (n !== 'front' || x < 2 || x > 5) ? S('#6e4a30', FT[Math.max(3, tone(x, y, w, 12, n, 2))]) : undefined); painel(s); t.f(BX.jac, 'front back', (x, y) => y < 10 && x === ((9 - y) * 7 / 9 | 0) ? S('#4b2f22', 1) : undefined); cinto(10, '#4b2f22', '#a3a8a8'); barra(17); },
    brigantina() { t.f(BX.jac, LADOS, (x, y, w, h, n) => y < 10 ? (y % 3 === 1 && x % 2 ? S(M.c, 1.1) : S(s, y % 3 === 0 ? .77 : x === 0 || x === w - 1 ? .88 : 1)) : undefined); cinto(10); barra(15); },
    escamas() { t.f(BX.jac, LADOS, (x, y, w, h, n) => y < 10 ? S(M.c, (x + (y >> 1)) % 2 ? (y % 2 ? .77 : 1) : y % 2 ? 1 : .88) : undefined); painel(s, 3, 4); cinto(10); barra(16); },
    robe() { painel(s, 3, 4); t.f(BX.jac, 'front', (x, y) => (x === 2 || x === 5) ? S(tr, y % 3 ? 1 : .77) : undefined); cinto(9, '#4b2f22', o.fio); if (o.frascos) t.f(BX.jac, 'front', (x, y) => y > 10 && y < 14 && (x < 2 || x > 5) ? (y === 11 ? S('#6e4a30', 1) : hx(x < 1 || x === 7 ? '#e0474c' : o.brilho || '#5fdfe6')) : undefined); barra(19); },
    avental() { t.f(BX.jac, 'front', (x, y) => x > 0 && x < 7 && y > 2 && y < 18 ? S(s, FT[Math.max(3, tone(x - 1, y - 3, 6, 16, 'x', 3))]) : x === 1 || x === 6 ? S(s, .77) : undefined); if (o.mancha) t.f(BX.jac, 'front', (x, y) => ['2,12', '3,13', '3,12', '5,9', '4,14'].includes(x + ',' + y) ? hx(o.mancha) : undefined); cinto(8, '#5e3d2a', o.fio); t.f(BX.jac, LADOS, (x, y, w, h, n) => y > 17 || (y === 17 && R1(x, 4) < .4) ? null : undefined); },
    macacao() { t.f(BX.jac, LADOS, (x, y, w, h, n) => y > 13 ? null : y > 5 || ((n === 'front' || n === 'back') && (x === 1 || x === 6)) ? S(s, FT[Math.max(3, tone(x, y, w, 15, n, 6))]) : undefined); t.f(BX.jac, 'front', (x, y) => y === 5 && (x === 1 || x === 6) ? S('#c1a137', 1) : y > 6 && y < 9 && x > 2 && x < 5 ? S(s, .66) : undefined); cinto(11); },
    xadrez() { const q = (x, y) => S(m, x % 4 < 2 && y % 4 < 2 ? .44 : x % 4 > 1 && y % 4 > 1 ? 1 : .66); t.f(BX.jac, LADOS, (x, y) => y > 14 ? null : y < 10 ? q(x, y) : S(ca, .88)); t.f(BX.arm, LADOS, (x, y) => y < 8 ? q(x, y) : undefined); t.f(BX.jac, 'front back', (x, y) => (x === 1 || x === 6) && y < 10 ? S('#5e4030', 1) : undefined); cinto(10); },
    suspensorio() { t.f(BX.jac, 'front back', (x, y) => (x === 1 || x === 6) && y < 10 ? S('#6e4a30', 1) : undefined); t.f(BX.jac, 'front', (x, y) => y < 2 && x > 1 && x < 6 ? S(s, 1) : undefined); cinto(10); barra(14); },
    remendo() { t.f(BX.jac, 'front', (x, y, w, h, n) => x > 0 && x < 5 && y > 1 && y < 8 ? PT.metal(M, null)(x, y, w, h, n) : y < 2 ? S(s, 1) : undefined); t.f(BX.jac, 'right left back', (x, y) => y < 2 ? S(s, 1) : undefined); cinto(9, '#241a16', '#7d6a45'); t.f(BX.jac, LADOS, (x, y) => y > 14 || (y > 11 && (x * 3 + y) % 5 === 0) ? null : undefined); }
  };
  X.merc = () => {
    const tv = o.tv, co = o.couro, nuM = o.grade === 'bruto', av = '#77757c', cl = '#a29fa5', ou = '#b98a4a', pl = (x, y, k = 3) => mosaico(pele, x, y, k);
    t.f(BX.head, TODAS, (x, y, w, h, n) => mosaico(pele, x >> (n === 'front' ? 0 : 1), y >> 1, 41, n === 'bottom' ? .77 : lado(n) && y > 7 ? .88 : 1));
    t.f(BX.head, 'front', (x, y) => y === 6 ? { 1: [236, 230, 218], 2: [44, 32, 34], 5: [44, 32, 34], 6: [236, 230, 218] }[x] : y === 7 && (x === 1 || x === 2 || x === 5 || x === 6) ? S('#7a5a6c', x === 1 || x === 6 ? 1 : .88) : y === 9 && (x === 2 || x === 5) ? S(pele, .55) : o.cicatriz && ['6,3', '6,4', '5,5', '5,4', '7,2', '5,7'].includes(x + ',' + y) ? hx('#8f3b40') : undefined);
    t.f(BX.nose, TODAS, (x, y, w, h, n) => mosaico(pele, x, y, 8, n === 'left' ? .77 : n === 'front' ? 1 : .88));
    t.f(BX.leg, TODAS, (x, y, w, h, n) => y > 6 && lado(n) || n === 'bottom' ? mosaico('#6b4a3a', x, y, 6, y === 11 ? .77 : 1) : mosaico(ca, x, y, 5, x === w - 1 ? .88 : 1));
    t.f(BX.arm, TODAS, (x, y, w, h, n) => n === 'top' ? mosaico(nuM ? pele : tv > 2 ? s : m, x, y, 3) : n === 'bottom' ? pl(x, y) : nuM ? pl(x, y) : tv > 2 ? (y < 3 + (x + n.length) % 2 ? mosaico(s, x, y, 3) : y < 5 ? mosaico(ou, x, y, 4) : pl(x, y)) : y < 5 - (R1(x, n.length, 6) < .4) ? mosaico(m, x, y, 3) : pl(x, y));
    const correia = (x, y, n) => { const q = n === 'front' ? 7 - x : x, d = q - (y * .74 - .2); return (n === 'front' || n === 'back') && y < 10 && d >= -1 && d < 1.2; };
    t.f(BX.jac, LADOS, (x, y, w, h, n) => {
      if (y > 14 || (y > 12 && R1(x, n.length, 7) < .5)) return null; if (y === 10 || y === 11) return mosaico(co, x, y, 5);
      if (correia(x, y, n)) return tv > 2 ? mosaico(cl, x, y, 5, .88) : mosaico(co, x, y, 6, 1.1);
      if (nuM && y < 9) return pl(x, y, 12); if (tv > 2 && y === 9) return mosaico(ou, x, y, 3, .77); if (tv > 2 && y < 9) return mosaico(R1(x >> 1, y >> 1, 15) < .24 ? av : m, x, y, 9);
      return mosaico(y > 11 ? ca : m, x, y, 9, x === w - 1 && lado(n) ? .88 : 1);
    });
    t.f(BX.jac, 'top', (x, y) => mosaico(nuM ? pele : m, x, y, 2));
  };
  X.mil = () => { // túnica clara com a cor do estandarte (s); a vila de origem muda o pano claro (m)
    const g = o.grade, co = o.couro, aco = '#8b898f', pl = (x, y, k = 3) => mosaico(pele, x, y, k), rb = '#a8622f';
    t.f(BX.head, TODAS, (x, y, w, h, n) => mosaico(pele, n === 'front' ? x : x >> 1, y >> 1, 43, n === 'bottom' ? .77 : lado(n) && y > 7 ? .88 : 1));
    t.f(BX.head, 'front', (x, y) => y === 6 ? { 1: [240, 238, 230], 2: [28, 128, 36], 5: [28, 128, 36], 6: [240, 238, 230] }[x] : y === 8 && x > 1 && x < 6 ? S(pele, .66) : o.cicatriz && ['6,4', '6,7', '6,8'].includes(x + ',' + y) ? hx('#8a4c40') : undefined);
    if (o.barba) t.f(BX.head, 'front right left', (x, y, w, h, n) => y > 6 && (n === 'front' ? y > 8 || x < 1 || x > 6 || (y > 7 && (x < 3 || x > 4)) : n === 'right' ? x > 4 : x < 3) ? mosaico(o.barba, x, y, 5) : undefined);
    t.f(BX.nose, TODAS, (x, y, w, h, n) => mosaico(rb, x, y, 8, n === 'left' ? .77 : 1));
    t.f(BX.leg, TODAS, (x, y, w, h, n) => y > 6 && lado(n) || n === 'bottom' ? mosaico('#6e4730', x, y, 6, y === 11 ? .77 : 1) : mosaico(ca, x, y, 5, x === w - 1 ? .88 : 1));
    t.f(BX.arm, TODAS, (x, y, w, h, n) => n === 'bottom' ? pl(x, y) : n === 'top' ? mosaico(s, x, y, 3) : y > 9 ? pl(x, y) : y > 6 ? mosaico(co, x, y, 5) : g === 'arqueiro' ? mosaico(y < 3 ? s : y === 6 ? s : m, x, y, 3) : g === 'lanceiro' ? mosaico(y > 2 && y < 5 ? s : m, x, y, 3) : g === 'alquimista' ? mosaico(y > 4 ? m : s, x, y, 3) : mosaico(y < 1 || y === 5 ? s : m, x, y, 3));
    const correia = (x, y, n) => { const q = n === 'front' ? 7 - x : x, d = q - (y * .74 - .2); return g !== 'lanceiro' && g !== 'alquimista' && (n === 'front' || n === 'back') && y < 10 && d >= -1 && d < 1; };
    t.f(BX.jac, LADOS, (x, y, w, h, n) => {
      if (y > 13) return null; if (y === 10 || y === 11) return mosaico(co, x, y, 5); if (correia(x, y, n)) return mosaico(co, x, y, 6, 1.1);
      const fr = n === 'front', cs = (c, f = 1) => mosaico(c, x, y, 9, f * (x === w - 1 ? .88 : 1)); if (y > 11) return cs(ca);
      if (g === 'lanceiro') return y < 2 && fr && x > 1 && x < 6 ? cs(m) : y === 2 && fr && (x === 3 || x === 4) ? cs(m) : fr && x === 4 ? cs(aco, .77) : y === 9 ? cs(aco, .77) : cs(aco);
      if (g === 'besteiro') return x > 1 && x < w - 2 && fr && y > 0 ? (x === 3 || x === 4) && y % 3 === 1 ? S('#a8a39e', 1) : cs(co, .88) : y === 5 && !fr ? cs(co) : cs(m);
      if (g === 'arqueiro') return fr && (x === 3 || x === 4) ? cs(m) : cs(s); if (g === 'alquimista') return fr && x > 1 && x < 6 ? cs(m) : cs(s);
      if (g === 'espadachim') return x > (w >> 1) - 1 && (n === 'front') || n === 'left' ? (R1(x, y >> 1, 4) < .16 ? cs(m) : cs(s)) : R1(x, y >> 1, 4) < .1 ? cs(s) : cs(m);
      return fr || n === 'back' ? (x === 2 || x === 5 ? cs(s) : cs(m)) : cs(m);
    });
    t.f(BX.jac, 'top', (x, y) => mosaico(s, x, y, 2));
  };
  X[o.torso]();
  if (o.curta) t.f(BX.jac, LADOS, (x, y) => y > 11 ? null : undefined);
  if (o.placa) { // couraça por cima do uniforme
    const pm = PT.metal(M, null);
    t.f(BX.jac, LADOS + ' top', (x, y, w, h, n) => n === 'top' ? pm(x, y, w, h, n) : y < 9 ? (y === 8 ? S(o.fio, .88) : n === 'front' && (x === 3 || x === 4) && y < 7 ? S(M.c, x === 3 ? 1.1 : .77) : pm(x, y, w, h, n)) : undefined);
    if (o.torso === 'tabardo') chama('#e4e4dc');
  }
  return CX[k] = matDe(t.cv());
}
function peca(mat, u, v, w, h, d, inf = 0) { return new T.Mesh(uvBox(new T.BoxGeometry(w + inf * 2, h + inf * 2, d + inf * 2), u, v, w, h, d, 64, 64), mat); }
// ---- armadura no molde do Minecraft: caixas infladas por cima da roupa
function tom(M, x, y, w, h, n, k) { // metal liso com luz em cima e à esquerda
  let f = n === 'top' ? 1.1 : n === 'bottom' ? .55 : 1 - .24 * Math.max(0, y / h - .35) + (y === 0 ? .1 : 0) + (x === 0 ? .06 : x === w - 1 ? -.2 : 0);
  if (n === 'back') f -= .08; if (R1(x, y, k) < .16) f -= .11; return S(M.c, f);
}
function armadura(n, M, sl) {
  const K = M.c + M.p, furo = M.p === 'malha', nova = (nome, fn) => mk('A' + nome + K, (x, y, w, h, f) => { const v = fn(x, y, w, h, f); if (!v) return null; if (furo && lado(f) && (x + y) % 2 && y % 3) return S(M.c, .5); return v; });
  const T0 = (x, y, w, h, f) => tom(M, x, y, w, h, f, 3), fr = (c) => S(M.c, c);
  if (sl.c) n.head.add(at(gb(8, 10, 8, nova('cap', (x, y, w, h, f) => { if (f === 'bottom') return null; if (f === 'front') { if (y > 3 && x > 0 && x < 7) return null; if (y === 3) return fr(x > 2 && x < 5 ? 1.2 : .77); return T0(x, y, w, h, f); } if (y > 8) return null; if (y === 3 || y === 8) return fr(.77); return T0(x, y, w, h, f); }), 1), 0, n.humano ? 3.4 : 5, 0));
  if (sl.p) {
    n.up.add(at(gb(8, 12, 6, nova('pei', (x, y, w, h, f) => { if (f === 'bottom') return null; if (f === 'top') return x > 1 && x < 6 && y > 0 ? null : fr(1.1); if (f === 'front') { if (y === 0 && x > 1 && x < 6) return null; if (y === 5 && x > 0 && x < 7) return fr(.66); if ((x === 3 || x === 4) && y > 0 && y < 5) return fr(x === 3 ? .77 : 1.1); if (y > 7 && (x === 2 || x === 5)) return fr(.77); } if (y === 11) return fr(.66); if (f === 'back' && (x === 3 || x === 4)) return fr(.77); return T0(x, y, w, h, f); }), 1), 0, 6, 0));
    for (const a of [n.ar, n.al]) a.add(at(gb(4, 12, 4, nova('omb', (x, y, w, h, f) => { if (f === 'bottom' || y > 6) return null; if (f !== 'top' && (y === 3 || y === 6)) return fr(.66); return T0(x, y, w, 7, f); }), 1), 0, -4, 0));
  }
  if (sl.l) {
    n.up.add(at(gb(8, 12, 6, nova('cin', (x, y, w, h, f) => { if (!lado(f) || y < 8) return null; if (y === 8 || y === 9) return fr(f === 'front' && (x === 3 || x === 4) ? 1.2 : .66); return T0(x, y - 8, w, 4, f); }), .7), 0, 6, 0));
    for (const p of [n.lr, n.ll]) p.add(at(gb(4, 12, 4, nova('cal', (x, y, w, h, f) => { if (!lado(f) || y > 9) return null; if (y === 6 && f === 'front') return fr(1.1); if (y === 7 && f === 'front') return fr(.66); return T0(x, y, w, h, f); }), .5), 0, -6, 0));
  }
  if (sl.b) for (const p of [n.lr, n.ll]) p.add(at(gb(4, 12, 4, nova('bot', (x, y, w, h, f) => { if (f === 'top' || y < 7) return null; if (y === 7 && lado(f)) return fr(1.1); if (y === 11) return fr(.55); return T0(x, y - 7, w, 5, f); }), 1), 0, -6, 0));
}
// corta a caixa na altura do cotovelo ou do joelho e cobre a dobra com uma faixa da mesma textura
function fatia(m, lo, hi, inf = 1) {
  const { width: w, height: h, depth: d } = m.geometry.parameters, y0 = m.position.y - h / 2, a = Math.max(lo, y0), b = Math.min(hi, y0 + h); if (b - a < .05) return null;
  const g = new T.BoxGeometry(w * inf, b - a, d * inf), S0 = m.geometry.attributes.uv, U = g.attributes.uv, u1 = (b - y0) / h, u0 = (a - y0) / h;
  for (let f = 0; f < 6; f++) { const o = f * 4, sai = (f === 2 && b < y0 + h - .01) || (f === 3 && a > y0 + .01), s = sai ? 16 : o, yb = S0.getY(s + 2), yt = S0.getY(s), v = (k) => yb + (yt - yb) * k; for (let k = 0; k < 4; k++) U.setXY(o + k, S0.getX(s + k), f === 2 || f === 3 ? (sai ? v(f === 2 ? u1 - .03 : u0 + .03) : S0.getY(o + k)) : v(k < 2 ? u1 : u0)); }
  const q = new T.Mesh(g, m.material); q.position.set(m.position.x, (a + b) / 2, m.position.z); return q;
}
function dobrar(mb, J, mao) { // cria a junta e separa as peças de cima e de baixo
  const c = piv(mb, 0, J, 0), f = piv(mb, 0, J, 0); mb.cot = c; const L = mb.children.filter((x) => x.isMesh);
  for (const m of L) { const a = fatia(m, J, 99), b = fatia(m, -99, J), k = fatia(m, J - 1.7, J + 1.7, .97); mb.remove(m); m.geometry.dispose(); if (a) mb.add(a); if (b) { b.position.y -= J; c.add(b); } if (a && b && k) { k.position.y -= J; f.add(k); } }
  if (mao) { mb.remove(mao); mao.position.y -= J; c.add(mao); } f.onda = c; c.par = f; mb.par = f; return c;
}
function boneco(o) {
  const mt = corpo(o), r = grp(), b = piv(r, 0, 0, 0), L = () => at(peca(mt, 0, 22, 4, 12, 4), 0, -6, 0), A = () => at(peca(mt, 40, 46, 4, 12, 4), 0, -4, 0);
  const lr = piv(b, -2, 12, 0, L()), ll = piv(b, 2, 12, 0, L()), up = piv(b, 0, 12, 0, at(peca(mt, 16, 20, 8, 12, 6), 0, 6, 0), at(peca(mt, 0, 38, 8, 20, 6, .5), 0, 2, 0));
  const nariz = at(peca(mt, 24, 0, 2, 4, 2), 0, 1, 5), head = piv(up, 0, 12, 0, at(peca(mt, 0, 0, 8, 10, 8), 0, 5, 0), nariz), ar = piv(up, -6, 10, 0, A()), al = piv(up, 6, 10, 0, A());
  ar.rotation.order = al.rotation.order = 'YXZ';
  return { r, b, up, head, nariz, ar, al, lr, ll, hr: piv(ar, 0, -9, 0), hl: piv(al, 0, -9, 0), panos: [] };
}
