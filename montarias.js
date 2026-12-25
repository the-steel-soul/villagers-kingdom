// Corpos de zumbi e esqueleto, e montarias. Texturas pintadas aqui, proporção do jogo
const ruido = (c, a = .3, k = 6) => mk('ru' + c + a + k, (x, y, w, h, n) => S(c, (R1(x, y, k) < a ? .88 : 1) * (n === 'bottom' ? .77 : n === 'top' ? 1.1 : 1)));
const pelagem = (c, m, k = 3) => mk('pg' + c + m + k, (x, y, w, h, n) => { const r = R1(x >> 1, y >> 1, k), f = n === 'top' ? 1.1 : n === 'bottom' ? .66 : y > h * .7 ? .77 : 1; return m && r < .16 ? S(m, f) : S(c, f - (R1(x, y, k + 2) < .2 ? .11 : 0)); });
const osso = (c = '#c9c8c0') => mk('os' + c, (x, y, w, h, n) => S(c, n === 'bottom' ? .66 : x === 0 || x === w - 1 ? .77 : R1(x, y, 4) < .2 ? .88 : 1));
function rosto(c, tipo) {
  return mk('ro' + c + tipo, (x, y, w, h, n) => {
    if (n === 'front') {
      if (tipo === 'osso') { if ((y === 4 || y === 3) && (x === 1 || x === 2 || x === 5 || x === 6)) return [28, 28, 30]; if (y === 5 && (x === 3 || x === 4)) return [70, 70, 70]; if (y === 6 && x > 0 && x < 7) return x % 2 ? [60, 60, 60] : S(c, .88); }
      else { if (y === 4 && (x === 1 || x === 2 || x === 5 || x === 6)) return x === 1 || x === 6 ? [16, 18, 16] : [46, 14, 14]; if (y === 3 && x > 0 && x < 7 && x !== 3 && x !== 4) return S(c, .55); if (y === 5 && (x === 3 || x === 4)) return S(c, .66); if (y === 6 && x > 1 && x < 6) return R1(x, 3) < .5 ? [58, 26, 24] : S(c, .55); }
    }
    return S(c, (n === 'bottom' ? .77 : y > 5 && lado(n) ? .88 : 1) - (R1(x, y, 9) < .26 ? .11 : 0));
  });
}
function humano(v) { // o: pele, camisa, calça, tipo (zumbi ou osso)
  const o = v.mob, r = grp(), b = piv(r, 0, 0, 0), os = o.tipo === 'osso', P = os ? osso(o.pele) : ruido(o.pele, .28, 11);
  const trapo = (c, k, corte) => mk('tr' + c + k + corte + o.pele, (x, y, w, h, n) => { if (!lado(n)) return S(c, .88); if (y > corte || (y === corte && R1(x, n.length, k) < .5) || R1(x, y, k) < .07) return os ? null : S(o.pele, R1(x, y, 2) < .3 ? .77 : .88); return S(c, FT[tone(x, y, w, h, n, k)]); });
  let up, perna, braco;
  if (os) {
    up = piv(b, 0, 12, 0, at(gb(2, 12, 2, P), 0, 6, 0), at(gb(7, 2, 3, P), 0, 1, 0), at(gb(8, 2, 3, P), 0, 11, 0), ...[3.4, 5.6, 7.8].map((y) => at(gb(7, 1.2, 4, P), 0, y, 0)));
    if (o.manto) up.add(at(gb(8, 12, 5, mk('mt' + o.manto, (x, y, w, h, n) => !lado(n) ? S(o.manto, .77) : y > 8 && R1(x, y, 5) < .5 || R1(x, y, 6) < .14 ? null : S(o.manto, FT[tone(x, y, w, h, n, 4)])), .3), 0, 6, 0));
    perna = () => at(gb(2, 12, 2, P), 0, -6, 0); braco = () => [at(gb(2, 12, 2, P), 0, -4, 0), ...(o.manto ? [at(gb(3, 7, 3, trapo(o.manto, 8, 5)), 0, -1.5, 0)] : [])];
  } else {
    up = piv(b, 0, 12, 0, at(gb(8, 12, 4, trapo(o.camisa, 7, 10)), 0, 6, 0)); perna = () => at(gb(4, 12, 4, trapo(o.calca, 5, 9)), 0, -6, 0); braco = () => [at(gb(4, 12, 4, trapo(o.camisa, 8, 5)), 0, -4, 0)];
  }
  const lr = piv(b, -2, 12, 0, perna()), ll = piv(b, 2, 12, 0, perna()), nariz = grp(), head = piv(up, 0, 12, 0, at(gb(8, 8, 8, rosto(o.pele, o.tipo)), 0, 4, 0), nariz), ax = os ? 5 : 6, ar = piv(up, -ax, 10, 0, ...braco()), al = piv(up, ax, 10, 0, ...braco());
  if (o.musgo) head.add(...[[-2, 8.6, 1, '#a8402a'], [2.4, 8.4, -2, '#8f6a48'], [-3, 8.3, -3, '#5b7a3a']].map(([x, y, z, c]) => at(gb(2.4, 1.6, 2.4, PL(c)), x, y, z)));
  ar.rotation.order = al.rotation.order = 'YXZ'; return { r, b, up, head, nariz, ar, al, lr, ll, humano: 1, hr: piv(ar, 0, -9, 0), hl: piv(al, 0, -9, 0), panos: [] };
}
// ---- montarias. y e z = onde o cavaleiro senta; ph = pata de trás, eixo de empinar
const pata = (b, x, z, h, w, fn, casco) => { const p = piv(b, x, h, z, at(gb(w, h, w, mk('pa' + fn.k + casco, (X, y, W, H, n) => y > H - 4 && lado(n) || n === 'bottom' ? S(casco, y === H - 1 ? .77 : 1) : fn(X, y, W, H, n))), 0, -h / 2, 0)); dobrar(p, -h / 2); return p; };
const sela = (b, w, y, z, c = '#7a4a2c', pano) => b.add(...[pano && at(gb(w + 1.2, 6, 13, PT.pano(pano, '#b08f45', { s: 12, rasga: 0 })), 0, y - 2.4, z), at(gb(w * .8, 2, 9, PT.couro(c)), 0, y + .8, z), at(gb(w * .7, 3, 2, PT.couro(c)), 0, y + 2, z - 4.4), at(gb(3, 2.6, 2, PT.couro(c)), 0, y + 2, z + 4), ...par((s) => at(gb(1, 7, 2, PT.couro('#4b2f22')), s * (w / 2 + .8), y - 5, z + 1)), ...par((s) => at(gb(1.4, 2, 3, PL('#8d9294')), s * (w / 2 + .9), y - 9, z + 1))].filter(Boolean));
const chapa = (M, k) => mk('ch' + M.c + M.p + k, (x, y, w, h, n) => n === 'bottom' ? null : y === h - 1 && lado(n) ? S(M.c, .66) : tom(M, x, y, w, h, n, 5));
const MONT = {
  cavalo(o) {
    const r = grp(), b = piv(r, 0, 0, 0), os = o.tipo === 'osso', p = os ? osso(o.c) : pelagem(o.c, o.m), cr = os ? null : PT.pelo(o.crina || '#2a211f'), casco = os ? '#8d8c84' : '#2f2723';
    if (os) b.add(at(gb(3, 3, 22, p), 0, 20.5, 0), at(gb(8, 3, 5, p), 0, 19, -8.5), at(gb(8, 4, 4, p), 0, 18.6, 8.5), ...[-4, -1, 2, 5].flatMap((z) => [...par((s) => at(gb(1, 8, 1.4, p), s * 4.2, 16.6, z)), at(gb(8, 1, 1.4, p), 0, 20.2, z), at(gb(8, 1, 1.4, p), 0, 13, z)]));
    else b.add(at(gb(10, 10, 22, p), 0, 17.5, 0));
    const ps = [[-3, 8.6], [3, 8.6], [-3, -8.6], [3, -8.6]].map(([x, z]) => pata(b, x, z, 13, os ? 2.6 : 4, p, casco));
    const pe = piv(b, 0, 19.5, 9.4, at(gb(os ? 3 : 4.6, 14, os ? 3.4 : 7, p), 0, 5, 1)); pe.rotation.x = .5; if (cr) pe.add(at(gb(2, 15, 2.4, cr), 0, 6, -3.4));
    const ca = piv(pe, 0, 11, 1.6, at(gb(5.4, 6, 7, p), 0, 1, 1.6), at(gb(4.2, 4.4, 6, p), 0, .2, 7.4), ...par((s) => at(gb(1.4, 3, 1, p), s * 1.8, 5, -.6)), ...par((s) => at(gb(.4, 1.4, 1.4, PL(os ? '#1c1c1e' : o.tipo === 'zumbi' ? '#8a1f1f' : '#16120f')), s * 2.7, 1.8, 3))); if (cr) ca.add(at(gb(1.8, 3, 3, cr), 0, 4.4, .4));
    const cd = piv(b, 0, 21, -11, at(os ? gb(1.2, 11, 1.2, p) : gb(3, 13, 3, cr), 0, -6, 0));
    if (!os || o.sela) { sela(b, os ? 8 : 10, 22.6, -.5, '#7a4a2c', o.pano); ca.add(at(gb(5, 1, 6.4, PT.couro('#4b2f22')), 0, .6, 7.2), at(gb(6, 7, 1, PT.couro('#4b2f22')), 0, 1, 3.6)); }
    if (o.arm) { b.add(at(gb(11.6, 9, 8, chapa(o.arm, 1)), 0, 18.4, 7.8), at(gb(11.6, 8, 7, chapa(o.arm, 2)), 0, 18.8, -8)); ca.add(at(gb(6, 3, 9, chapa(o.arm, 3)), 0, 3.6, 4.4)); pe.add(at(gb(5.6, 8, 8, chapa(o.arm, 4)), 0, 4, 1)); }
    return { r, b, ps, pe, ca, cd, y: 23.4, z: -.6, ph: -8.6, pe0: .5, ca0: .3, comp: 40 };
  },
  camelo(o) {
    const r = grp(), b = piv(r, 0, 0, 0), p = pelagem(o.c, o.m), ps = [[-3.6, 8.4], [3.6, 8.4], [-3.6, -8.4], [3.6, -8.4]].map(([x, z]) => pata(b, x, z, 20, 4, p, '#6b4a2f'));
    b.add(at(gb(12, 11, 25, p), 0, 24.5, 0), at(gb(8, 5, 9, PT.pelo(o.pelo)), 0, 32, -6.6));
    const pe = piv(b, 0, 26, 11.5, at(gb(6, 7, 9, p), 0, -1, 3), at(gb(5, 17, 5.4, p), 0, 8, 7), at(gb(5.6, 6, 6, PT.pelo(o.pelo)), 0, 0, 7.4));
    const ca = piv(pe, 0, 15, 7, at(gb(6, 6, 7, p), 0, 2, .6), at(gb(4.6, 4, 6, p), 0, 1, 6), ...par((s) => at(gb(2, 1.4, 1.4, p), s * 3.4, 5, -1.4)), ...par((s) => at(gb(.4, 1.4, 1.6, PL('#1a1410')), s * 3, 3, 1.6)));
    const cd = piv(b, 0, 28, -12.4, at(gb(1.6, 11, 1.6, p), 0, -5, 0)); sela(b, 12, 30.4, 3.4, '#8a5a34', o.pano); ca.add(at(gb(5.2, 1, 6, PT.couro('#4b2f22')), 0, 1.4, 5.6));
    if (o.arm) { b.add(at(gb(13.4, 9, 8, chapa(o.arm, 1)), 0, 25.6, 8.6)); ca.add(at(gb(6.8, 3, 7.6, chapa(o.arm, 3)), 0, 4.6, 1)); }
    return { r, b, ps, pe, ca, cd, y: 31.4, z: 3.2, ph: -8.4, pe0: 0, ca0: 0, comp: 46 };
  },
  ravager(o) {
    const r = grp(), b = piv(r, 0, 0, 0), p = pelagem(o.c, o.m, 5), pc = pelagem(o.cab, o.m, 8), ps = [[-6, 9.4], [6, 9.4], [-5, -10], [5, -10]].map(([x, z], i) => pata(b, x, z, 17, i < 2 ? 7 : 6, p, '#2b2624'));
    b.add(at(gb(17, 17, 14, p), 0, 23.5, 7), at(gb(14, 14, 17, p), 0, 22.5, -7.5), at(gb(12, 3, 12, PT.pelo('#3a3230')), 0, 32.6, 8));
    const pe = piv(b, 0, 24, 14, at(gb(10, 11, 6, p), 0, 0, 1.6)), ca = piv(pe, 0, 1, 5, at(gb(13, 12, 11, pc), 0, 2, 4.6), at(gb(3.4, 7, 3.4, pc), 0, 0, 11), ...par((s) => at(grp(at(gb(5, 3, 3, PL('#b8ae98')), s * 2, 0, 0), at(gb(3, 7, 3, PL('#cfc6b0')), s * 5, 2.6, .4), at(gb(2, 3, 2, PL('#e6dfcc')), s * 5, 7, .8)), s * 5.6, 5.4, 3)), ...par((s) => at(gb(2.4, 1.6, .5, PL('#d8d4c8')), s * 3.6, 3, 10.3)), ...par((s) => at(gb(1, 1.4, .7, PL('#5a1616')), s * 3.2, 3, 10.5)), at(gb(12, 1.6, 1, PL('#2b2624')), 0, 4.8, 10.4));
    const bo = piv(ca, 0, -4, 1, at(gb(12, 3, 10, pc), 0, -1.4, 4.4), ...par((s) => at(gb(1.4, 2.4, 1.4, PL('#e6dfcc')), s * 4.6, 1, 8.4))), cd = piv(b, 0, 26, -16, at(gb(2, 9, 2, p), 0, -4, 0));
    if (o.sela) { sela(b, 14, 30.2, -6.4, '#4b2f22', o.pano); b.add(at(gb(12, 8, 2, PT.pau('#4b3422')), 0, 34, -13), ...par((s) => at(gb(2, 4, 12, PT.pau('#4b3422')), s * 6.4, 32, -7))); }
    if (o.arm) { b.add(at(gb(18.4, 11, 13, chapa(o.arm, 1)), 0, 27, 7.4)); ca.add(at(gb(13.8, 5, 9, chapa(o.arm, 3)), 0, 6.6, 4)); }
    return { r, b, ps, pe, ca, cd, bo, y: 31.4, z: -6.4, ph: -10, pe0: 0, ca0: 0, comp: 50, pesado: 1 };
  }
};
const NMONT = { cavalo: 'Cavalo', zumbi: 'Cavalo zumbi', osso: 'Cavalo esqueleto', camelo: 'Camelo', ravager: 'Ravager' };
function montariaDe(c, i, vila) { // tipo de montaria por personagem
  if (c.k === 'fera') return ['ravager', { c: '#6a6460', m: '#57504c', cab: '#7a736d', sela: i > 0, pano: i > 1 ? '#6e2326' : 0 }];
  if (c.g === 'p') return ['ravager', { c: '#6a6460', m: '#57504c', cab: '#7a736d', sela: 1, pano: '#4a5254' }];
  if (c.id === 'zumbi') return i === 1 ? ['camelo', { c: '#c08a4e', m: '#a8743c', pelo: '#8f5f30', pano: '#7d5a34' }] : ['cavalo', { tipo: 'zumbi', c: '#5f8050', m: '#4a6440', crina: '#2c3a28', pano: i ? '#4a2424' : 0 }, 'zumbi'];
  if (c.id === 'esqueleto') return ['cavalo', { tipo: 'osso', c: i === 1 ? '#b9c6c8' : i === 2 ? '#b4bb98' : '#cfcec6', sela: 1 }, 'osso'];
  if (c.g === 'm') return ['cavalo', { c: ['#4b3527', '#33291f', '#241f1d'][i], m: 0, crina: '#141110', pano: ['', '#6e2326', '#7d1f24'][i] }];
  return ['cavalo', { c: ['#8a5e38', '#5f422c', '#cfc8ba'][i], m: i === 0 ? '#a87a4e' : 0, crina: i === 2 ? '#8d8678' : '#2f211a', pano: corB() }];
}
const nomeMont = (c, i) => { const m = montariaDe(c, i, 'planicie'); return NMONT[m[2] || m[0]]; };
function vestirMontaria(n, c, i, vila, arm) { const [t, o] = montariaDe(c, i, vila); n.mt = MONT[t]({ ...o, arm: arm ? METAIS[arm] : 0 }); n.r.add(n.mt.r); }
// ---- movimento do bicho. o: f fase, amp, gal, emp empina, cab cabeça, boca, tilt
function animaBicho(m, o, T0) {
  const p2 = Math.PI * 2, A = o.amp || 0, res = Math.sin(T0 / 46 * p2), fs = o.gal ? [0, .13, .52, .64] : [0, .5, .5, 0], e = o.emp || 0, cor = m.pesado ? .7 : 1;
  m.ps.forEach((p, i) => { const a = (o.f + fs[i]) * p2, fr = i < 2; let q = Math.sin(a) * A * .72 * cor, k = Math.max(0, -Math.cos(a)) * A * 1.15 * cor; if (fr && e) { q += (-1.05 - (i ? .25 : 0)) * e; k += 1.5 * e; } if (!fr && e) q += .62 * e; p.rotation.x = q; p.cot.rotation.x = k; p.par.rotation.x = k / 2; });
  const tl = (o.tilt || 0) - e * .72 + (o.gal ? Math.sin(o.f * p2 + 1) * .09 * A : 0), c = Math.cos(tl), s = Math.sin(tl), h = m.pesado ? 8 : 6;
  m.b.rotation.x = tl; m.b.position.set(0, (e ? 13 * (1 - c) * .4 : 0) + -m.ph * -s * -1 * 0 + (Math.abs(Math.sin(o.f * p2 * (o.gal ? .5 : 1))) * A * (o.gal ? 2.2 : .8)) + (o.y || 0), 0);
  m.b.position.y += m.ph * s; m.b.position.z = m.ph * (1 - c) + (e ? 2 * e : 0); // gira no eixo das patas de trás
  m.pe.rotation.x = m.pe0 + .03 * res + (o.cab || 0) * .5 - e * .25 + (o.gal ? Math.sin(o.f * p2) * .12 * A : Math.sin(o.f * p2 * 2) * .05 * A); m.ca.rotation.x = m.ca0 + (o.cab || 0) * .6 + .02 * res; m.ca.rotation.y = o.olha || 0;
  m.cd.rotation.x = .25 + .05 * res + A * .5 + e * .3; m.cd.rotation.z = Math.sin(T0 / 30 * p2) * .12; if (m.bo) m.bo.rotation.x = .05 + (o.boca || 0) * .55;
}
const vS = new T.Vector3();
function mover(n, nome, t, T0, C) { // montaria acompanha o golpe do cavaleiro
  const tr = trilhas(n.k, C), v = tr.bz ? Math.abs(valor(tr.bz, t) - valor(tr.bz, t - 1)) : 0, o = { f: t / 15, amp: Math.min(.9, v * .5), gal: 1 };
  if (nome === 'andar') { o.f = t / 24; o.amp = .55; o.gal = 0; } else if (nome === 'galope') { o.f = t / 13; o.amp = 1; } else if (nome === 'investida') { o.f = t / 13; o.amp = 1; o.cab = .25; }
  else if (nome === 'empinar') { o.emp = Math.sin(lim((t - 6) / 34) * Math.PI) ** .7; o.amp = 0; o.boca = 1; o.patada = 1; } else if (nome === 'vitoria') { o.emp = Math.abs(Math.sin(t / 40 * Math.PI)) * .9; o.amp = 0; } else if (nome === 'dano' && t >= 0) { o.tilt = -.1 * Math.max(0, 1 - t / 10); o.cab = -.5 * Math.max(0, 1 - t / 14); } else if (nome === 'derrota') { o.cab = -.4 * lim(1 - t / 20); o.amp = lim((t - 8) / 8) * .4; o.gal = 0; }
  else if (!v) o.amp = 0;
  animaBicho(n.mt, o, T0);
}
function sentar(n, P) { // põe o cavaleiro na sela
  const m = n.mt; m.r.position.z = P.bz; m.b.updateMatrix(); vS.set(0, m.y, m.z).applyMatrix4(m.b.matrix); n.b.position.set(0, vS.y - 12 + 1.2, vS.z + P.bz); n.b.rotation.set(m.b.rotation.x * .55, 0, 0);
  const ab = m.pesado ? .62 : .5; [[n.lr, -1], [n.ll, 1]].forEach(([l, s]) => { l.rotation.set(-1.02, 0, s * ab, 'ZXY'); l.cot.rotation.x = 1.12; l.par.rotation.x = .56; });
}
// ---- fera solta
function animarFera(n, nome, t, T0) {
  const C = (clipesDe('fera')[nome] || COMUNS.parado)[2], tr = trilhas('fera', C), g = (c) => tr[c] ? valor(tr[c], t) : 0; n.vs.count = n.vl.count = 0; for (const L of [n.fag, n.fumo]) for (const m of L) m.visible = false;
  const o = { f: t / 24, amp: g('pa'), gal: g('ga') > .5, cab: g('ct'), boca: g('bo'), tilt: g('tt'), emp: g('em'), olha: g('ol') }; let verm = 0, z = g('bz');
  if (nome === 'andar') { o.f = t / 26; o.amp = .6; } if (nome === 'galope') { o.f = t / 14; o.amp = 1; o.gal = 1; } if (o.gal) o.f = t / 13;
  if (nome === 'dano' && t >= 0) { const e = Math.max(0, 1 - t / 14); o.cab = -.5 * e; o.tilt = -.12 * e; o.boca = e; verm = t < 10; z -= 4 * e; }
  let cai = 0; if (nome === 'derrota') { cai = Math.min(1, Math.sqrt(Math.max(0, t - 2) / 18)); verm = t < 24; } if (nome === 'vitoria') { o.cab = -.6; o.boca = Math.abs(Math.sin(t / 10)); }
  animaBicho(n.mt, o, T0); const r = n.mt.r; r.position.set(cai * 14, cai * 7, z); r.rotation.z = cai * Math.PI / 2; r.visible = !(nome === 'derrota' && t > 26);
  n.pB.set(0, 0, z); n.pMao.set(0, 22, z + 26); n.pLam.copy(n.pMao); n.pEsq.copy(n.pMao); if (t >= 0 && t <= C.d) { magia(n, C, t); (C.h || []).forEach((q, i) => { const f = t - q; if (n.alvo && f >= 0 && f < 14) FX.faisca(n, f, { Z: n.alvo - 7, y: 20, x: 0, t: q, r: 14 }, EL.aco); }); }
  if (nome === 'derrota' && t > 26) espalhar(n.fumo, t - 26, 14, 8, 0, 1.4, 2, -.01);
  for (const m of [n.vs, n.vl]) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } return verm ? 1 : 0;
}
