// Peças 3D: cabeça, ombro, costas, armas e ferramentas. q = {M metal, fio, br brilho, m, s, tr}
const PL = PT.liso, par = (f) => [f(-1), f(1)];
const elmo = (n, q, tr = q.fio) => { const p = PT.metal(q.M, tr), l = PT.metal(q.M, null); n.head.add(at(gb(9, 4, 9, p), 0, 8.4, 0), ...par((s) => at(gb(1, 7, 7, l), s * 4.6, 3, -.8)), at(gb(9, 7, 1, l), 0, 3, -4.6)); };
const gema = (q, s = 1.5) => at(glow(s, s, .9, q.br), 0, 0, 0);
const capuz = (n, q, c = q.m) => { const p = PT.pano(c, null, { s: 14, esc: 1 }), t = PT.pano(c, null, { s: 15 }); n.head.add(at(gb(9.2, 3.4, 9.2, t), 0, 9.2, 0), ...par((s) => at(gb(1, 11, 9, p), s * 4.6, 3.2, 0)), at(gb(9, 11, 1, p), 0, 3.2, -4.6), at(gb(5, 4, 3, p), 0, 7.8, -6), at(gb(3, 3, 3, p), 0, 6.4, -8)); };
const aba = (r, p, y = 7.4) => at(gb(r, 1, r, p), 0, y, 0);
const CAB = {
  penacho(n, q) { elmo(n, q); n.head.add(at(gb(2, 5, 9, PT.pelo(q.s)), 0, 12.6, -1.6)); },
  penachoLado(n, q) { elmo(n, q); n.head.add(at(gb(11, 4, 2, PT.pelo(q.s)), 0, 12.2, -.5)); },
  asas(n, q) { elmo(n, q); n.head.add(...par((s) => { const g = grp(at(gb(1, 3, 5, PL('#e9e6da')), 0, 0, -1), at(gb(1, 3, 6, PL('#d8d4c4')), 0, 2.6, -3), at(gb(1, 3, 4, PL('#e9e6da')), 0, 5.2, -5), at(gb(1.4, 1.4, 1.4, PL(q.fio)), 0, -.4, 1.6)); return at(g, s * 5.6, 7.6, 0, 0, s * .25, 0); }), at(gema(q), 0, 8.6, 4.7)); },
  grande(n, q) { n.nariz.visible = false; const M = q.M; n.head.add(at(gb(9, 12, 9, mk('gh' + M.c + M.p + q.fio + q.br, (x, y, w, h, f) => f === 'front' ? (y === 6 && x !== 4 ? (x === 2 || x === 6 ? hx(q.br) : [14, 14, 18]) : x === 4 || y === 5 ? S(q.fio, 1) : y > 7 && x % 2 && y % 2 ? S(M.c, .44) : PT.metal(M, null)(x, y, w, h, f)) : y === 5 ? S(q.fio, .88) : PT.metal(M, null)(x, y, w, h, f)), .2), 0, 5, 0), at(gb(1.4, 3, 9.6, PL(q.fio)), 0, 11.6, 0)); },
  chapel(n, q) { n.head.add(aba(13, PT.metal(q.M, q.fio), 7), at(gb(9, 4, 9, PT.metal(q.M, null)), 0, 9.2, 0), at(gb(3, 1, 9, PL(q.fio)), 0, 11.4, 0), ...par((s) => at(gb(.8, 7, 1.4, PT.couro('#5e4030')), s * 4.4, 3.4, 1))); },
  salada(n, q) { elmo(n, q); n.head.add(at(gb(10, 1, 5, PT.metal(q.M, null)), 0, 6.6, 3.4), at(gb(10, 1.4, 4, PT.metal(q.M, q.fio)), 0, 2, -5.6, -.35, 0, 0), at(gema(q, 1.3), 0, 8.4, 4.7)); },
  chifres(n, q) { elmo(n, q); n.head.add(...par((s) => at(grp(at(gb(4, 2.4, 2.4, PL('#d8cdb0')), s * 2, 0, 0), at(gb(2, 4, 2, PL('#c9bb96')), s * 4, 2, 0), at(gb(1.4, 3, 1.4, PL('#efe8d4')), s * 4, 5, 0)), s * 4.4, 8.6, 0)), at(gb(1.6, 5, 1.2, PT.metal(q.M, null)), 0, 5.4, 4.8)); },
  urso(n, q) { const p = PT.pelo('#5b4030'), e = PT.pelo('#5b4030', 1); n.head.add(at(gb(10, 5, 10, p), 0, 9.2, -.4), at(gb(5, 3, 4, PT.pelo('#7a5a42')), 0, 8.4, 5.6), at(gb(2.4, 1.4, 1, PL('#1c1614')), 0, 9.6, 7.8), ...par((s) => at(gb(3, 3, 1.4, p), s * 3.8, 12.6, -.5)), ...par((s) => at(gb(1, 1, .6, PL('#1c1614')), s * 2.4, 10.4, 4.8)), ...par((s) => at(gb(1.4, 12, 8, e), s * 4.9, 1.5, -.6)), at(gb(10, 14, 1.6, e), 0, .6, -5), ...par((s) => at(gb(.8, 1.6, .8, PL('#efe8d4')), s * 1.8, 6.4, 6.8))); },
  caveira(n, q) { n.nariz.visible = false; const O = '#ddd6c0'; n.head.add(at(gb(9.6, 10, 9.6, mk('cv' + q.br, (x, y, w, h, f) => f === 'front' ? ((y > 3 && y < 7 && (x === 1 || x === 2 || x === 3 || x === 6 || x === 7 || x === 8)) ? (y === 5 && (x === 2 || x === 7) ? hx(q.br) : [20, 16, 18]) : (x === 4 || x === 5) && y === 7 ? [30, 24, 24] : y > 8 && x % 2 ? [50, 42, 38] : S(O, R1(x, y) < .2 ? .77 : 1)) : S(O, R1(x, y) < .25 ? .77 : .88)), .1), 0, 5.4, 0), ...par((s) => at(grp(at(gb(4, 2, 2, PL('#4a3c34')), s * 2, 0, 0), at(gb(2, 5, 2, PL('#5e4c40')), s * 4, 2.6, 0), at(gb(1.2, 3, 1.2, PL('#8a7460')), s * 3.4, 6.4, 0)), s * 4.4, 9, 0))); },
  capuz(n, q) { capuz(n, q); },
  capuzMascara(n, q) { capuz(n, q); n.nariz.visible = false; n.head.add(at(gb(8.6, 4.4, 1.2, PT.pano(q.s, q.fio)), 0, 1.4, 4.5), at(gb(3, 2.4, 1.6, PT.pano(q.s, null)), 0, 2.4, 5)); },
  capuzCoroa(n, q) { capuz(n, q); n.head.add(at(gb(9.8, 1.2, 9.8, PL(q.fio)), 0, 7.9, 0), at(gema(q, 1.8), 0, 8.2, 5), ...[-3, 3].map((x) => at(gb(1, 2, .8, PL(q.fio)), x, 9.2, 4.8))); },
  coroa(n, q) { n.head.add(at(gb(9, 2, 9, PT.metal(q.M, q.fio)), 0, 8, 0), ...[[-4, 4], [0, 4], [4, 4], [-4, -4], [0, -4], [4, -4], [4, 0], [-4, 0]].map(([x, z], i) => at(gb(1.2, i % 2 ? 4 : 3, 1.2, PT.metal(q.M, null)), x, 10.4, z)), at(gema(q, 1.8), 0, 8.2, 4.8)); },
  bandana(n, q) { n.head.add(at(gb(8.8, 3, 8.8, PT.pano(q.s, null)), 0, 8.8, 0), at(gb(9, 1, 9, PT.pano(q.s, q.tr)), 0, 7, 0), at(gb(2, 5, .8, PT.pano(q.s, null, { rasga: 1 })), 1.4, 4.8, -5, .2, 0, .2), at(gb(2, 4, .8, PT.pano(q.s, null, { rasga: 1 })), -1, 5.2, -5, .3, 0, -.15)); },
  pena(n, q) { n.head.add(at(gb(9, 3, 9, PT.pano(q.m, q.tr)), 0, 8.8, 0), at(gb(9, 1, 5, PT.pano(q.m, null)), 0, 7.4, 5, .12, 0, 0), at(gb(1, 7, 2, PL('#e9e6da')), 4.8, 11.4, -2, -.5, 0, -.15), at(gb(1.1, 3, 2.1, PL(q.s)), 4.6, 13.8, -3.4, -.5, 0, -.15)); },
  turbante(n, q) { n.head.add(at(gb(10, 3, 10, PT.pano('#e4d6b4', null, { s: 21 })), 0, 8, 0), at(gb(9, 2, 9, PT.pano('#e4d6b4', null, { s: 22 })), 0, 10.4, 0), at(gb(4, 2, 4, PT.pano(q.s, null)), 0, 12, 0), at(gb(5, 9, 1, PT.pano('#e4d6b4', q.s, { rasga: 1 })), 0, 2.6, -5), at(gema(q), 0, 8.8, 5.2)); },
  palha(n, q) { n.head.add(aba(15, PT.palha('#c6ab42')), at(gb(10, 3, 10, PT.palha('#c6ab42')), 0, 9.4, 0), at(gb(10.4, 1, 10.4, PL(q.s)), 0, 8.4, 0)); },
  palhaMestre(n, q) { n.head.add(aba(18, PT.palha('#d3b84e')), at(gb(10, 3, 10, PT.palha('#d3b84e')), 0, 9.4, 0), at(gb(7, 2, 7, PT.palha('#d3b84e')), 0, 11.8, 0), at(gb(10.5, 1.2, 10.5, PL(q.fio)), 0, 8.5, 0), ...[-3, -1, 1].map((x, i) => at(gb(1, 5, 1, PL('#dcbb65')), x + 4, 11, 5, -.25, 0, -.2 + i * .15))); },
  couroAba(n, q) { const p = PT.couro('#6e4a30'); n.head.add(at(gb(15, 1, 11, p), 0, 7.4, 0), ...par((s) => at(gb(1, 2, 11, p), s * 7.2, 8.4, 0)), at(gb(9, 4, 9, p), 0, 9.6, 0), at(gb(9.4, 1, 9.4, PL(q.fio)), 0, 8.4, 0)); },
  gorro(n, q) { n.head.add(at(gb(9, 4, 9, PT.pano(q.g || '#52623e', q.g2 || '#7d8a5e')), 0, 8.8, 0)); },
  ushanka(n, q) { const p = PT.pelo('#8a7560'); n.head.add(at(gb(9.4, 4, 9.4, PT.couro('#5e4030')), 0, 9.4, 0), at(gb(10.4, 2.4, 2, p), 0, 8.4, 4.8), ...par((s) => at(gb(1.4, 7, 6, p), s * 5, 4.4, 0)), at(gb(10, 5, 1.6, p), 0, 6, -5)); },
  galhada(n, q) { capuz(n, q); const o = PL('#8a6a48'); n.head.add(...par((s) => at(grp(at(gb(1.4, 6, 1.4, o), 0, 3, 0, 0, 0, -s * .5), at(gb(1.2, 5, 1.2, o), s * 3.4, 7, 0, 0, 0, -s * .1), at(gb(4, 1.2, 1.2, o), s * 3.6, 5, 1.4, 0, .5, 0), at(gb(1, 3, 1, o), s * 5.6, 8.2, 1.2)), s * 2.6, 9.6, 0))); },
  mineiro(n, q) { n.head.add(at(gb(9.2, 4, 9.2, PT.metal(q.M, null)), 0, 9, 0), aba(11, PT.metal(q.M, null), 7), at(gb(3, 3, 1.4, PT.metal(q.M, q.fio)), 0, 9, 5.2), at(glow(1.8, 1.8, 1, q.br), 0, 9, 6)); },
  oleado(n, q) { const p = PT.pano('#c99a2e', null, { s: 19 }); n.head.add(at(gb(9.4, 4, 9.4, p), 0, 9, 0), at(gb(12, 1, 12, p), 0, 7, -.6), at(gb(11, 1, 5, p), 0, 6.2, -7, -.5, 0, 0)); },
  capitao(n, q) { n.head.add(at(gb(9, 2, 9, PL('#26303f')), 0, 7.8, 0), at(gb(11, 2.4, 11, PT.pano('#e6e2d4', null)), 0, 9.8, 0), at(gb(8, 1, 4, PL('#16181d')), 0, 6.8, 5.6, .2, 0, 0), at(gb(3, 2.4, .8, PL(q.fio)), 0, 8.6, 5.2)); },
  carteiro(n, q) { n.head.add(at(gb(9, 4, 9, PT.pano('#7a5236', '#cfc4a0')), 0, 8.8, 0), at(gb(7, 1, 3, PT.couro('#4b2f22')), 0, 7, 5.6, .15, 0, 0), at(gb(2, 2, .8, PL('#17b050')), 0, 8.8, 4.9)); },
  mago(n, q) { const p = PT.pano(q.m, null, { s: 25 }); n.head.add(aba(15, p, 7.6), at(gb(9, 4, 9, p), 0, 10, 0), at(gb(9.5, 1.2, 9.5, PL(q.fio)), 0, 8.8, 0), at(gb(6, 4, 6, p), .4, 13.6, -.8, -.12, 0, 0), at(gb(3, 4, 3, p), .8, 16.8, -2.4, -.5, 0, 0), at(gema(q), 0, 9, 5.2)); },
  oculos(n, q) { capuz(n, q, '#5e4030'); n.head.add(...par((s) => at(gb(3.4, 3.4, 1.4, PL(q.fio)), s * 2.1, 3.6, 4.6)), ...par((s) => at(glow(2, 2, 1, q.br), s * 2.1, 3.6, 5))); },
  // chapelaria dos mercenários: formas simples, uma peça grande cada
  // mercenário: sobrancelha em relevo sempre; elmo e capuz por classe
  // militares: elmo simples da referência, o de rebites, capuz com debrum e gorro do recruta
  elmoV(n, q) { const a = PM.aco('#77767c', '#9a989e'), b = PM.liso('#a3a1a7', 4); n.head.add(at(gb(9, 2.4, 9, a), 0, 9.6, 0), at(gb(7.4, 1.6, 7.4, a), 0, 11.4, 0), at(gb(10, 1.8, 10, b), 0, 8, 0), at(gb(1.9, 5, 1, b), 0, 9.4, 4.9), at(gb(1.9, 1.6, 9, b), 0, 12, 0), at(gb(1.9, 4, 1, b), 0, 9.8, -4.7)); if (q.nuca) n.head.add(...par((s) => at(gb(1, 6.4, 6, PM.liso(q.s, 7)), s * 4.5, 4.2, -1)), at(gb(9.6, 6.4, 1, PM.liso(q.s, 7)), 0, 4.2, -4.6)); if (q.tv > 2) { const v = PM.liso(q.s, 6); n.head.add(at(gb(2, 2.6, 3.2, v), 0, 13.8, 1.8), at(gb(2, 2.2, 3, v), 0, 13.5, -1.2), at(gb(2, 1.8, 2.6, v), 0, 13, -3.8)); } },
  elmoR(n, q) { const a = PM.aco('#77767c', '#8d8b91'); n.head.add(at(gb(9, 3, 9, a), 0, 10, 0), at(gb(9.9, 2.2, 9.9, a), 0, 8.2, 0), ...[-3.6, -1.2, 1.2, 3.6].flatMap((x) => [at(gb(1, 1, .5, PL('#c9c6ca')), x, 8.2, 5.1), at(gb(.5, 1, 1, PL('#c9c6ca')), 5.1, 8.2, x), at(gb(.5, 1, 1, PL('#c9c6ca')), -5.1, 8.2, x)])); if (q.tv > 2) n.head.add(at(gb(9.95, .8, 9.95, PM.liso(q.s, 6)), 0, 9.7, 0)); },
  capuzV(n, q) { const p = PM.liso(q.s, 14), e = PM.liso(q.m, 3); n.head.add(at(gb(9.6, 2.6, 9.6, p), 0, 9.9, -.2), at(gb(7.6, 1.2, 7.6, p), 0, 11.6, -.4), ...par((s) => at(gb(1.2, 9, 8.6, p), s * 4.4, 4.8, -.7)), at(gb(9.6, 10, 1.2, p), 0, 4.6, -4.6), at(gb(8.4, 1.2, .8, e), 0, 8.6, 4.6), ...par((s) => at(gb(1.3, 8, 1.2, e), s * 4.4, 4.4, 4.1))); },
  gorroV(n, q) { n.head.add(at(gb(8.9, 2.8, 8.9, PM.liso(q.m, 5)), 0, 9.2, 0), at(gb(9.3, 1.4, 9.3, PM.liso(q.s, 6)), 0, 7.6, 0)); },
  faixaM(n) { const v = PM.liso('#7d2b35', 6); n.head.add(at(gb(8.8, 2.4, 8.8, v), 0, 7.8, 0), at(gb(1.2, 2.6, 2.6, v), 4.6, 7.6, -1.4), at(gb(1, 5, 1.8, PM.pano('#7d2b35', 4, 2)), 5, 4.6, -1.2, 0, 0, .1), at(gb(1, 4, 1.6, PM.pano('#7d2b35', 5, 2)), 4.8, 5, -3, 0, 0, .14)); },
  meioElmo(n) { const a = PM.aco('#5b5960', '#77757c'); n.head.add(at(gb(5.6, 4, 9.2, a), 2, 8.8, 0), at(gb(1, 6, 7, a), 4.5, 5.6, -.6), at(gb(1.1, 1.1, .5, PL('#b5b2b7')), 1.4, 9, 4.8), at(gb(.5, 1.1, 1.1, PL('#b5b2b7')), 5.1, 6.6, 1)); },
  capuzT(n, q) { const p = PM.liso(q.s, 14); n.head.add(at(gb(9.6, 2.4, 9.6, p), 0, 9.8, -.2), ...par((s) => at(gb(1.2, 9, 9, p), s * 4.4, 4.8, -.5)), at(gb(9.6, 10, 1.2, p), 0, 4.6, -4.6), at(gb(6, 3, 2.4, p), 0, 8, -6), at(gb(7.8, 1, .8, PM.liso(q.tv > 2 ? '#b98a4a' : q.s, 3)), 0, 8.9, 4.6), ...[-.8, .8].map((x) => at(gb(1.2, .6, .5, PL('#c9a878')), 1.8 + x, 10.4 + x * .7, 4.8, 0, 0, x)), at(gb(3.2, .5, .5, PL('#8f6f48')), 1.8, 10.4, 4.8, 0, 0, .7)); },
  elmoM(n, q) {
    const a = PM.aco('#5f5d64', '#8d8a90'), b = PM.liso('#a29fa5', 4), v = PM.liso(q.s, 6);
    n.head.add(at(gb(9.4, 3.6, 9.4, a), 0, 9.6, 0), at(gb(10.4, 1.3, 10.4, b), 0, 7.6, 0), at(gb(9.4, 7, 1, a), 0, 4, -4.6), at(gb(2, 6, 1, b), 0, 9.4, 5), at(gb(1, 1, .5, PL('#d0cdd0')), 0, 10, 5.6), ...par((s) => at(gb(1, 7, 5, a), s * 4.7, 3.6, 0)), ...par((s) => at(gb(1.8, 6.4, 1, b), s * 4.2, 3.8, 4.7)), ...par((s) => at(gb(2.6, 1.8, 1.2, b), s * 3.9, .8, 4.8)), at(gb(2.4, 1.4, 8, b), 0, 11.8, 0));
    if (!q.sp) n.head.add(at(gb(2.4, 3.6, 3.4, v), 0, 14, 2.4), at(gb(2.4, 3, 3, v), 0, 13.7, -.6), at(gb(2.4, 2.4, 3, v), 0, 13.2, -3.4), at(gb(2.2, 2.6, 2, v), 0, 11.6, -5.8));
    if (q.cap) n.head.add(at(gb(2.4, 2, 3, v), 0, 16.4, 1.6), at(gb(2.2, 6, 1.6, v), 0, 8.4, -6.4));
  },
  capuzM(n, q) { const p = PT.pano(q.m, null, { s: 14 }), e = PT.pano(q.m, null, { s: 15, esc: 1 }); n.head.add(at(gb(9.4, 2, 9.4, p), 0, 10, 0), ...par((s) => at(gb(1, 10, 9.4, p), s * 4.4, 4.6, 0)), at(gb(9.4, 10, 1, p), 0, 4.6, -4.4), at(gb(7.8, 1.2, 1, e), 0, 8.6, 4.2), at(gb(5.4, 3, 2.4, p), 0, 8.6, -5.8)); n.up.add(at(gb(10, 3, 7.6, p), 0, 11.4, 0)); },
  capuzMM(n, q) { CAB.capuzM(n, q); n.nariz.visible = false; n.head.add(at(gb(8.4, 4.6, 1, PT.pano(q.s, null, { s: 9 })), 0, 1.6, 4.3), at(gb(2.6, 2, 1, PT.pano(q.s, null, { s: 9 })), 0, 2.8, 4.9)); },
  lenco(n, q) { const p = PT.pano(q.s, null, { s: 13 }); n.head.add(at(gb(8.8, 2.4, 8.8, p), 0, 7.6, 0), at(gb(2.4, 2, 1.2, p), 0, 7.4, -4.8), at(gb(1.6, 5, .8, p), 1, 4.6, -5, .18, 0, .16), at(gb(1.6, 4, .8, p), -.9, 5, -5, .26, 0, -.12)); },
  coifa(n, q) { const p = PT.pano(q.g, null, { s: 16 }); n.head.add(at(gb(8.8, 3, 8.8, p), 0, 9, 0), ...par((s) => at(gb(.8, 7, 6, p), s * 4.2, 4.6, -1.2)), at(gb(8.8, 7, .8, p), 0, 4.6, -4.2)); },
  chapeu(n, q) { const p = PT.couro(q.g); n.head.add(at(gb(15, 1, 15, p), 0, 7.6, 0), at(gb(9, 2.6, 9, p), 0, 9.2, 0), at(gb(6, 1.4, 7, p), 0, 11, -.6), at(gb(1, 4.6, 13, p), 7, 9.6, 0, 0, 0, -.14), at(gb(9.3, .9, 9.3, PL('#6b4a34')), 0, 8.4, 0)); }, // aba larga, dobrada de um lado
  chapeuM(n, q) { CAB.chapeu(n, q); n.nariz.visible = false; n.head.add(at(gb(8.4, 4.4, 1, PT.pano(q.s, null, { s: 9 })), 0, 1.6, 4.3), at(gb(2.6, 2, 1, PT.pano(q.s, null, { s: 9 })), 0, 2.8, 4.9)); },
  capuzPelo(n, q) { const p = PT.pelo(q.pl), e = PT.pelo(q.pl, 1); n.head.add(at(gb(10, 3, 10, p), 0, 9.6, 0), ...par((s) => at(gb(1.4, 9, 8.6, e), s * 4.7, 4, -.6)), at(gb(10, 11, 1.4, e), 0, 3, -4.6)); },
  peste(n, q) { n.nariz.visible = false; const p = PT.couro('#3b2f2c'); n.head.add(at(gb(8.8, 10, 8.8, PT.couro('#3b2f2c'), .1), 0, 5, 0), at(gb(3, 4, 5, PL('#c9bb96')), 0, 2.6, 6.6, .15, 0, 0), at(gb(2, 2.4, 4, PL('#b3a27c')), 0, 1.6, 10.4, .35, 0, 0), ...par((s) => at(glow(2, 2, .8, q.br), s * 2.5, 4.4, 4.7)), aba(14, p, 8.4), at(gb(8.6, 4, 8.6, p), 0, 11, 0), at(gb(9, 1, 9, PL(q.s)), 0, 9.6, 0)); },
  chapeuMercador(n, q) { const p = PT.pano(q.m, null, { s: 27 }); n.head.add(at(gb(17, 1, 13, p), 0, 7.6, 0, 0, 0, .08), at(gb(9, 4, 9, p), 0, 10, 0), at(gb(9.5, 1.4, 9.5, PL(q.fio)), 0, 8.8, 0), at(gema(q, 1.8), 0, 9, 5.2), at(gb(1, 8, 2.4, PL(q.s)), 5, 12, -3, -.7, 0, -.2)); }
};
const pivO = (n, s) => s < 0 ? n.ar : n.al;
const OMB = {
  placa(n, q, so) { for (const s of [-1, 1]) { if (so && s !== so) continue; const g = piv(pivO(n, s), s * .6, 1.2, 0, gb(6, 4, 6, PT.metal(q.M, q.fio)), at(gb(5, 2, 5, PT.metal(q.M, q.fio)), s * .3, -2.6, 0)); g.rotation.z = -s * .12; if (q.acende) g.add(at(glow(1.6, 1.4, 1.6, q.br), s, 2, 0)); } },
  camadas(n, q) { for (const s of [-1, 1]) { const g = piv(pivO(n, s), s * .8, 1.6, 0, ...[0, 1, 2].map((i) => at(gb(7 - i, 2.6, 7 - i * .6, PT.metal(q.M, q.fio)), s * (1 - i * .5), 1.8 - i * 2.2, 0)), at(gb(1.4, 4, 5, PT.metal(q.M, q.fio)), s * 3.6, 4.2, 0, 0, 0, -s * .3)); g.rotation.z = -s * .1; g.add(at(glow(1.6, 1.6, 1, q.br), s * 1.4, 1, 3.4)); } },
  pelo(n, q) { n.up.add(at(gb(13, 4, 9, PT.pelo(q.pl || '#8a7560', 1)), 0, 10.8, 0)); },
  espinhos(n, q) { const g = piv(n.ar, -.6, 1.2, 0, gb(6, 4, 6, PT.metal(q.M, null)), at(gb(5, 2, 5, PT.metal(q.M, null)), -.3, -2.6, 0)); g.rotation.z = .12; for (const z of [-1.6, 1.6]) g.add(at(gb(1.2, 3.4, 1.2, PL('#83898c')), -.6, 3, z), at(gb(.8, 1.6, .8, PL('#c4cacb')), -.6, 5.2, z)); },
  // pano rasgado no ombro; aço de um lado no nível 2, dos dois no 3
  trapo(n, q) { const p = PM.pano(q.s, 3, 3), e = PM.liso(q.s, 5); n.up.add(at(gb(15, 5.4, 8.6, p), 0, 9.9, 0), at(gb(11, 2.4, 8.8, e), 0, 11.8, .2), at(gb(7, 4, 1, PM.pano(q.s, 8, 3)), .6, 8.6, 4.4, -.1, 0, .06)); if (q.tv > 1) OMB.aco1(n, q); },
  aco1(n, q, ls = [1]) { const a = PM.aco(); for (const s of ls) { const g = piv(s < 0 ? n.ar : n.al, s * .9, 2, 0, gb(6, 2.6, 6.4, a), at(gb(5.6, 2.4, 6, a), s * .7, -2, 0), at(gb(5, 2.2, 5.4, a), s * 1.1, -4, 0)); g.rotation.z = -s * .2; } },
  espinho(n, q) { OMB.trapo(n, q); if (q.tv < 2) OMB.aco1(n, q); for (const [x, z] of [[1, 0], [2.4, 1.6], [2.6, -1.6]]) { const g = piv(n.al, x + .6, 4, z, gb(1.6, 1.6, 1.6, PL('#8d8a90')), at(gb(.8, 1.8, .8, PL('#c9c6ca')), 0, 1.6, 0)); g.rotation.z = -.3; } },
  // militares: gola na cor do estandarte; aço cresce com o nível
  golaV(n, q) { n.up.add(at(gb(10, 2.8, 8.4, PM.liso(q.s, 5)), 0, 11.6, 0), at(gb(5.4, 2.4, 1, PM.pano(q.s, 8, 2)), 0, 9.8, 4.1)); if (q.tv < 2) return; const a = PM.aco('#7f7d84', '#a3a1a7'), gr = q.tv > 2; for (const s of q.umLado ? [1] : [-1, 1]) { const g = piv(s < 0 ? n.ar : n.al, s * .7, 1.7, 0, gb(5.6, 2.8, 5.8, a), at(gb(5, gr ? 2.2 : 1.4, 5.4, a), s * .4, -2.2, 0), ...(gr ? [at(gb(5.3, .7, 5.6, PM.liso('#c79a55', 3)), s * .4, -3.4, 0)] : [])); g.rotation.z = -s * .14; } if (q.manto) { const p = PM.trim(q.s, q.m, 3, 1); n.up.add(at(gb(6, 5, 9, p), 3.4, 9.9, 0)); const g = piv(n.al, .6, .6, 0, gb(6.4, 7, 6.4, p)); g.rotation.z = -.06; } if (q.bracoA) { n.al.add(at(gb(4.9, 2.6, 4.9, a), 0, -3, 0), at(gb(4.9, 2.6, 4.9, a), 0, -6.4, 0)); } },
  acoD(n, q) { const a = PM.aco('#6b6970', '#a29fa5'); for (const s of [-1, 1]) { const g = piv(s < 0 ? n.ar : n.al, s * .7, 2, 0, gb(6.2, 3, 6.4, a), at(gb(5.4, 1.4, 5.8, PM.liso('#a29fa5', 7)), s * .4, -2, 0)); g.rotation.z = -s * .16; } n.up.add(at(gb(9, 2, 7.8, PM.liso(q.s, 5)), 0, 11.8, 0), ...par((s) => at(gb(4.6, 1.4, .8, PM.liso('#a29fa5', 8)), s * 2.2, 9.8, 4.2, 0, 0, s * .42))); },
  couro1(n, q) { const g = piv(n.ar, -.5, 1, 0, gb(5.4, 3, 5.4, PT.couro(q.co)), at(gb(4.8, 1.6, 5, PT.couro(q.co)), -.2, -2, 0)); g.rotation.z = .08; },
  gola(n, q) { n.up.add(at(gb(9.6, 3, 7.8, PT.pano(q.s, null, { s: 18 })), 0, 11.2, 0), at(gb(5, 2, 1, PT.pano(q.s, null, { s: 19 })), 0, 9.4, 4)); },
  pelerine(n, q) { const p = PT.pano(q.m, q.tr, { s: 17 }); n.up.add(at(gb(10, 5, 7.8, p), 0, 9.8, 0)); for (const a of [n.ar, n.al]) a.add(at(gb(5, 4, 5, p), 0, .6, 0)); n.up.add(at(gb(2, 1.6, .8, PL(q.fio)), 0, 10.6, 4.2)); },
  gola2(n, q) { OMB.pelerine(n, q); OMB.gola(n, q); },
  manto(n, q) { n.up.add(at(gb(10, 5, 8, PT.pano(q.m, q.fio, { s: 17, rasga: 0 }), .3), 0, 10.2, 0), at(gb(2.2, 2.2, .8, PL(q.fio)), 0, 9.6, 4.6), at(glow(1.1, 1.1, .8, q.br), 0, 9.6, 5)); },
  cachecol(n, q) { n.up.add(at(gb(9.4, 2.4, 8, PT.pano(q.s, null)), 0, 11.6, 0), at(gb(2.4, 7, 1, PT.pano(q.s, q.tr, { rasga: 1 })), 2.4, 7.4, 4.2)); }
};
const capa = (n, q, w, h, o = {}) => { const c = piv(n.up, o.x || 0, 11.4, -3.9, at(gb(w, h, 1, o.t || PT.pano(o.c || q.s, q.fio, { s: 31, moldura: 1, rasga: o.r })), 0, -h / 2, 0)); n.panos.push(c); return c; };
const caixaMochila = (c = '#8f6440') => grp(at(gb(8, 9, 5, PT.couro(c)), 0, 0, 0), at(gb(8.4, 3, 5.4, PT.couro('#6e4a30')), 0, 3.4, 0), at(gb(5, 4, 1.6, PT.couro(c, '#4b2f22')), 0, -2, -3), at(gb(1.2, 1.4, .6, PL('#c1a137')), 0, 1.8, -2.9));
// cinto, fivelas, saiote, braçadeira e bota: ficam no corpo, somem debaixo da peça de armadura que cobre
function traje(n, q, on) {
  const co = PM.liso(q.co, 4), fv = q.tv > 2 ? '#c79a55' : '#a8a39e', L = q.longa ? 10 : 7;
  n.head.add(...par((s) => at(gb(3.4, 1.1, .7, PL('#221c1c')), s * 2.5, 4.3, 4.25, 0, 0, s * .24)));
  if (!on.p) { n.up.add(at(gb(9.6, 2.2, 7.6, co), 0, 1, 0), at(gb(3.4, 3, .9, PL(fv)), .4, 1, 4)); if (q.tv > 2) n.up.add(at(gb(4.8, 1.3, .8, PL(fv)), .4, 1, 4), at(gb(1.3, 4.6, .8, PL(fv)), .4, 1, 4), at(gb(1.2, 1.2, 1.1, PL('#5b2a34')), .4, 1, 4.1)); else n.up.add(at(gb(1.6, 1.2, 1, PL('#4a2f24')), .4, 1, 4.1)); n.up.add(at(gb(2, 2, .8, PL(q.tv > 2 ? '#a29fa5' : '#b3a184')), -.6, 6, 3.8, 0, 0, .72)); }
  if (!on.l) {
    if (q.tv > 2) { n.up.add(at(gb(9.8, L + 1, 7.8, PM.trim(q.s, '#b98a4a', 4, 3)), 0, .2 - L / 2, 0), at(gb(3.8, L + 2.4, .9, mk('tb' + q.s, (x, y, w, h) => y === h - 1 && x !== 1 && x !== 2 ? null : x === 0 || x === w - 1 || y >= h - 2 ? mosaico('#b98a4a', x, y, 2) : mosaico(q.s, x, y, 3))), .4, -.6 - L / 2, 4.4)); }
    else n.up.add(at(gb(9.8, L, 7.8, PM.pano(q.s, 5, 5)), 0, .2 - L / 2, 0), at(gb(5, L + 1.6, .8, PM.pano(q.s, 7, 5)), 1.6, -.3 - L / 2, 4.3));
    for (const p of [n.lr, n.ll]) p.add(at(gb(4.7, 1.7, 4.7, q.tv > 1 ? PM.liso(q.tv > 2 ? '#8d8a90' : '#7b665a', 3) : PM.liso('#80573c', 3)), 0, -7, 0));
  }
  if (!on.b) for (const p of [n.lr, n.ll]) p.add(at(gb(4.5, 2.8, 5.6, PM.liso('#6b4a3a', 5)), 0, -10.6, .7));
  if (q.tv > 1) for (const [a, s] of [[n.ar, -1], [n.al, 1]]) a.add(at(gb(4.7, 3.4, 4.7, PM.liso(q.tv > 2 ? '#47454b' : q.co, 6)), 0, -6, 0), at(gb(1.2, 1.2, .6, PL('#a8a5aa')), -.9, -6, 2.4), at(gb(1.2, 1.2, .6, PL('#a8a5aa')), 1, -6, 2.4), at(gb(.6, 1.2, 1.2, PL('#a8a5aa')), s * 2.4, -6, 0));
  if (q.tas && !on.l) n.up.add(at(gb(3.6, 4.4, 1, PM.aco()), 3.2, -3, 4.6), at(gb(1, 4.4, 4, PM.aco()), -5.3, -3, 1), at(gb(1, 1, .5, PL('#c9c6ca')), 3.2, -2, 5.2));
  if (q.bol && !on.p) n.up.add(at(gb(2.6, 3.4, 2, co), -3.6, -1.4, 4.4), at(gb(2.6, 3.4, 2, co), 4, -1.2, 4), ...(q.bol > 1 ? [at(glow(1.4, 2.4, 1.2, '#c0392e'), -3.6, .2, 5.2), at(glow(1.4, 2.4, 1.2, '#7fb04a'), 4, .4, 4.8)] : []));
}
// roupa do militar por cima da textura: cinto, saiote com a cor do reino, bolsa, joelheira e bota
function trajeV(n, q, on) {
  const co = PM.liso(q.co, 4), a = PM.aco('#7f7d84', '#a3a1a7'), g = q.grade, L = g === 'alquimista' ? 10 : 7.4, fv = q.tv > 2 ? '#c79a55' : '#a8a5a2', tab = (w, h, c, b, x = 0, z = 4.5) => at(gb(w, h, .9, mk('tv' + c + b + w + h, (X, y, W, H) => X === 0 || X === W - 1 || y >= H - 1 ? mosaico(b, X, y, 2) : mosaico(c, X, y, 3))), x, .2 - h / 2, z);
  n.head.add(...par((s) => at(gb(3.7, 1.2, .8, PL('#4a2a18')), s * 1.8, 4.5, 4.25, 0, 0, s * .1)));
  if (!on.p) { n.up.add(at(gb(9.6, 2.2, 7.6, co), 0, 1, 0), at(gb(3.2, 3, .9, PL(fv)), 0, 1, 4), at(gb(1.5, 1.2, 1, PL('#6b3a24')), 0, 1, 4.1)); if (!'lanceiro alquimista'.includes(g)) n.up.add(at(gb(1.8, 1.8, .7, PL('#a8a5a2')), -.4, 6, 3.7, 0, 0, .72)); }
  if (!on.l) {
    const D = { paladino: [q.m, q.m], espadachim: [q.m, q.s], barbaro: [q.m, q.m], arqueiro: [q.s, q.m], besteiro: [q.m, q.s], lanceiro: [q.s, q.m], alquimista: [q.s, q.m] }[g]; n.up.add(at(gb(9.8, L, 7.8, PM.trim(D[0], D[1], 4, 1)), 0, .2 - L / 2, 0));
    if (g === 'barbaro') n.up.add(tab(5, L + .4, q.co, '#8a5c3c', 0)); else if (g === 'espadachim') n.up.add(tab(4, L + .8, q.s, q.m, 2.2), tab(2, L + 2, '#5b5560', '#5b5560', -1, 4.7)); else if (g !== 'besteiro') n.up.add(tab(4, L + 1, g === 'alquimista' ? q.m : q.s, q.m));
    if (g === 'lanceiro') n.up.add(...par((s) => at(gb(1.2, 5.4, 5, a), s * 5.2, -2.6, .6)), ...par((s) => at(gb(2.4, 5, 1, a), s * 3.6, -2.4, 4.2)));
    for (const p of [n.lr, n.ll]) p.add(at(gb(4.7, 1.6, 4.7, g === 'paladino' && q.tv > 1 ? a : PM.liso('#85593b', 3)), 0, -7, 0));
  }
  if (!on.b) for (const p of [n.lr, n.ll]) p.add(at(gb(4.5, 2.8, 5.6, PM.liso('#6e4730', 5)), 0, -10.6, .7));
  if (g !== 'espadachim' || q.tv < 2) n.al.add(at(gb(4.7, 2.6, 4.7, co), 0, -6, 0)); n.ar.add(at(gb(4.7, 2.6, 4.7, co), 0, -6, 0));
  if (!on.p && q.bol) n.up.add(at(gb(3, 3.6, 2.2, co), q.bol > 1 ? -3.6 : 3.8, -1.6, 4.2), at(gb(3.2, 1.4, 2.4, PM.liso('#7d5335', 6)), q.bol > 1 ? -3.6 : 3.8, -.4, 4.2), ...(q.bol > 1 ? [at(glow(1.4, 2.4, 1.2, '#c0392e'), 3.4, -.2, 4.8), at(glow(1.4, 2.4, 1.2, '#7fb04a'), 1.6, -.2, 4.9)] : []));
}
const COS = {
  capaB(n, q) { const p = mk('cb' + bandH(), (x, y, w, h, f) => f === 'front' || f === 'back' ? mosaico(bandPx((f === 'back' ? x + .5 : w - x - .5) / w * 20 | 0, (y + .5) / h * 40 | 0), x, y, 3) : mosaico(q.s, x, y, 4, .88)); capa(n, q, 10, 17, { t: p }); }, capaBA(n, q) { COS.capaB(n, q); COS.aljava(n, q); },
  capaT(n, q) { capa(n, q, 11, 17, { t: q.tv > 2 ? PM.trim(q.s, '#b98a4a', 6, 3) : PM.pano(q.s, 6, 5) }); }, capaTA(n, q) { COS.capaT(n, q); COS.aljava(n, q); },
  capaM(n, q) { capa(n, q, 9, 14, { t: PT.pano(q.m, q.tr, { s: 31 }) }); }, capaMG(n, q) { capa(n, q, 10, 18, { t: PT.pano(q.m, q.tr, { s: 31 }) }); }, capaMA(n, q) { COS.capaM(n, q); COS.aljava(n, q); },
  capa(n, q) { capa(n, q, 10, 18); }, capaLonga(n, q) { capa(n, q, 12, 20); }, capaRasgada(n, q) { capa(n, q, 10, 17, { r: 1 }); }, meiaCapa(n, q) { capa(n, q, 6, 15, { x: 3.4 }); }, capaCurta(n, q) { capa(n, q, 9, 12); },
  aljava(n, q) { const g = piv(n.up, 1, 6, -5.2, gb(4, 10, 3, PT.couro('#5e4030', q.fio))); g.rotation.z = -.45; for (const x of [-1, .2, 1.3]) g.add(at(gb(.8, 4, .8, PL('#684e1e')), x, 7, 0), at(gb(1.6, 2, .6, PL(x > 1 ? q.s : '#e9e6da')), x, 8.6, 0)); },
  capaAljava(n, q) { COS.capaCurta(n, q); COS.aljava(n, q); },
  pavise(n, q) { const g = piv(n.up, 0, 4, -5.6, escudo('pavise', q)); g.rotation.y = Math.PI; },
  estandarte(n, q) { capa(n, q, 10, 17); const g = piv(n.up, 0, 9, -5.4, at(gb(1, 26, 1, PT.pau('#684e1e')), 0, 8, 0), at(gb(9, 1, 1, PL(q.fio)), 0, 20, 0), at(gb(2, 3, 1, PL(q.fio)), 0, 22, 0)); const f = piv(g, 0, 19.6, 0, at(gb(8, 11, .8, PT.pano(q.s, q.fio, { s: 33, moldura: 1, rasga: 1 })), 0, -5.5, -.2)); n.panos.push(f); },
  mochila(n, q) { n.mo = piv(n.up, 0, 6, -6.6, caixaMochila(), at(gb(10, 3.6, 3.6, PT.pano('#7d3129', null)), 0, 6.6, 0)); },
  mochilao(n, q) { n.mo = piv(n.up, 0, 7, -7.4, at(gb(10, 13, 7, PT.couro('#7a5236')), 0, 1, 0), at(gb(12, 4, 4, PT.pano('#5d6e3a', null)), 0, 9.4, 0), at(gb(3, 6, 5, PT.couro('#8f6440', '#4b2f22')), 6.2, -1, 0), at(gb(3, 6, 5, PT.couro('#8f6440', '#4b2f22')), -6.2, -1, 0), at(gb(2, 3, 2, PT.metal(METAIS.ferro, null)), 6.4, 4, 0), at(glow(1.2, 1.4, 1.2, '#ffd27a'), -6.4, 3.6, 0)); },
  tapetes(n, q) { n.mo = piv(n.up, 0, 6, -6.4, caixaMochila('#6b5a8a'), ...['#a8402a', '#c79a36', '#3f7a8a'].map((c, i) => at(gb(13, 3, 3, PT.pano(c, null, { s: i })), 0, 6.4 + (i === 2 ? 2.8 : 0), i === 2 ? 0 : i * 3 - 1.5))); },
  bau(n, q) { n.mo = piv(n.up, 0, 5.6, -8, at(gb(11, 9, 8, mk('bau' + q.fio, (x, y, w, h, f) => x === 0 || x === w - 1 || y === 0 || y === h - 1 || (lado(f) && y === 3) ? S(q.fio, .88) : S('#8a5f35', y % 3 ? 1 : .77))), 0, 0, 0), at(gb(2, 3, 1, PL('#d8d8d8')), 0, .8, -4.3), at(gb(12, 3, 3, PT.pano(q.s, q.fio)), 0, 6, 0)); },
  cesto(n, q) { n.mo = piv(n.up, 0, 5, -6.4, at(gb(9, 8, 6, PT.palha('#a8863c')), 0, 0, 0), at(gb(8, 1, 5, PL('#5d6e3a')), 0, 4, 0), ...[-3, -1, 1, 3].map((x, i) => at(gb(1.2, 5, 1.2, PL(i % 2 ? '#dcbb65' : '#c4a653')), x, 6, i % 2 - .5, .1 * (i % 2), 0, x * .06))); },
  barril(n, q) { n.mo = piv(n.up, 0, 5, -6.8, at(gb(8, 10, 7, mk('barril', (x, y, w, h, f) => lado(f) && (y === 1 || y === h - 2) ? S('#6f7276', 1) : S('#7d5230', x % 3 ? 1 : .77))), 0, 0, 0), at(gb(1.4, 5, 2.4, PL('#7f9aa8')), 1.6, 6, 0, 0, 0, -.3), at(gb(1.4, 4, 2.4, PL('#93acb8')), -1.6, 5.6, .6, 0, 0, .3)); },
  toras(n, q) { const p = PT.pau('#6b5232'); n.mo = piv(n.up, 0, 6, -6.2, ...[[-3, 0], [0, 0], [3, 0], [-1.5, 2.8], [1.5, 2.8]].map(([y, z]) => at(gb(12, 3, 3, mk('tora', (x, y2, w, h, f) => f === 'left' || f === 'right' ? S('#b48f56', x === 1 && y2 === 1 ? .77 : 1) : S('#6b5232', (x + y2) % 3 ? 1 : .77))), 0, y, -z))); },
  minerio(n, q) { n.mo = piv(n.up, 0, 5, -6.4, at(gb(9, 8, 6, PT.couro('#5e4030', '#3b2a20')), 0, 0, 0), ...[[-2.6, '#8b8b88'], [0, '#d8a27a'], [2.6, '#8b8b88'], [1, q.br]].map(([x, c], i) => i === 3 ? at(glow(2, 2.4, 2, c), x, 5.6, 1) : at(gb(3, 3, 3, PT.pelo(c)), x, 4.6, i - 1, .3, .4 * i, 0))); },
  frascos(n, q) { n.mo = piv(n.up, 0, 6, -5.6, at(gb(10, 9, 3, PT.pau('#684e1e')), 0, 0, 0), ...[-3, 0, 3].map((x, i) => at(glow(2, 4, 1.6, [q.br, '#ff7a4a', '#7fe07a'][i]), x, .4, -2.2)), ...[-3, 0, 3].map((x) => at(gb(1.2, 1.6, 1.2, PL('#cfe0e6')), x, 3.2, -2.2))); },
  bolsa(n, q) { const g = piv(n.up, -5.4, 1, 1, gb(3, 6, 6, PT.couro('#8f6440', '#4b2f22'))); capa(n, q, 9, 13); g.rotation.z = -.08; }
};
// ---- escudos em grade
function escudo(tipo, q) {
  const F = ['    a     ', '    aa    ', '   aba    ', '   abba   ', '  abcbaa  ', '  abccba  ', ' abccccba ', ' abcddcba ', ' abcddcba ', '  abccba  ', '   abba   '], M = q.M, br = hx(q.br), cl = br.map((v) => Math.min(255, v + 90));
  const ch = (x, y) => { const c = (F[y] || '')[x]; return !c || c === ' ' ? 0 : c === 'a' ? S('#d9d9d2', 1) : q.acende === 0 ? S('#d9d9d2', .88) : { g: c === 'b' ? br.map((v) => v * .8) : c === 'c' ? br : cl }; };
  const campo = (x, y) => S(q.s, (x === 5 || x === 9 ? .77 : x > 9 || y > 13 ? .88 : 1) - (R1(x, y / 3 | 0, 3) < .2 ? .11 : 0));
  if (tipo === 'pipa') return extr(14, 20, (x, y) => { const m = [0, 0, 1, 1, 2, 3, 4, 5][y - 12] || 0; if (x < m || x > 13 - m) return; if (x - m < 1 || 13 - m - x < 1 || !y || y === 19) return S(q.fio, x < 7 ? 1 : .77); if (x - m < 2 || 13 - m - x < 2 || y === 1) return S(M.c, x < 7 ? 1 : .77); return ch(x - 2, y - 3) || campo(x, y); });
  if (tipo === 'torre') return extr(15, 24, (x, y) => { if ((x === 0 || x === 14) && (y === 0 || y === 23)) return; const e = x < 1 || x > 13 || y < 1 || y > 22; if (e) return S(q.fio, x < 7 ? 1 : .77); if (x < 3 || x > 11 || y < 3 || y > 20) return S(M.c, (x + y) % 5 ? 1 : .77); if (x === 3 || x === 11 || y === 3 || y === 20) return S(q.fio, .77); return ch(x - 3, y - 6) || campo(x, y); }, 1.4);
  if (tipo === 'redondo') return extr(15, 15, (x, y) => { const r = Math.hypot(x - 7, y - 7); if (r > 7.4) return; if (r > 6.2) return S(M.c, (x + y) % 4 ? .88 : .66); if (r < 1.6) return S(M.c, 1.1); if (r < 2.4) return S(M.c, .66); return S((Math.atan2(y - 7, x - 7) / Math.PI * 4 + 8 | 0) % 2 ? q.s : '#7d5230', x % 3 ? 1 : .77); }, 1.2);
  if (tipo === 'broquel') return extr(10, 10, (x, y) => { const r = Math.hypot(x - 4.5, y - 4.5); if (r > 5) return; return r > 3.9 ? S(q.fio, 1) : r < 1.3 ? { g: br } : S(M.c, x < 5 ? 1 : .77); });
  if (tipo === 'pavise') return extr(13, 18, (x, y) => { if ((x === 0 || x === 12) && y < 2) return; return x < 1 || x > 11 || y < 1 || y > 16 ? S(M.c, .77) : x === 6 ? S(M.c, 1) : ch(x - 2, y - 4) || campo(x, y); });
}
// ---- armas: cabo no eixo y, mão na origem, ponta para cima
const cabo = (b, a, c = '#684e1e', w = 1.2) => at(gb(w, a - b, w, PT.pau(c)), 0, (a + b) / 2, 0);
const lam = (M, w, h, br, o = {}) => { // lâmina com nervura acesa
  const W = Math.round(w), H = Math.round(h); return extr(W, H, (x, y) => { const p = Math.max(0, (W / 2 | 0) - y); if (x < p - .5 || x > W - 1 - p + .5) return; if (o.serra && (x === 0 || x === W - 1) && y % 3 === 1) return; const mid = W % 2 ? x === (W - 1) / 2 : x === W / 2 - 1 || x === W / 2; if (br && mid && y > 1 && y < H - 1) return { g: br }; return S(M.c, x < W / 2 ? 1.1 : .77); }, .9); };
const fio2 = (M, W, H, fn) => extr(W, H, fn, 1.1);
const ARM = {
  espada(q) { return grp(cabo(-2, 2, '#4b2f22'), at(gb(6, 1.4, 1.6, PL(q.fio)), 0, 2.6, 0), at(gb(1.6, 1.6, 1.6, PL(q.fio)), 0, -2.6, 0), at(lam(q.M, 3, 14, q.liso ? 0 : q.br), 0, 10.2, 0)); },
  machadinha(q) { return grp(cabo(-3, 10), at(extr(5, 6, (x, y) => (x > 3 && (y === 0 || y === 5)) || (x < 1 && (y < 1 || y > 4)) ? 0 : S(q.M.c, x > 3 ? 1.2 : x < 1 ? .66 : .88), 1.2), 2.6, 7.6, 0)); },
  montante(q) { return grp(cabo(-4, 4, '#4b2f22'), at(gb(9, 1.6, 1.8, PL(q.fio)), 0, 4.6, 0), ...par((s) => at(gb(1.6, 2.4, 1.6, PL(q.fio)), s * 4.4, 5.4, 0)), at(gb(2, 2, 2, PL(q.fio)), 0, -4.8, 0), at(lam(q.M, 4, 23, q.br), 0, 17, 0)); },
  claymore(q) { return grp(cabo(-4, 4, '#5e4030'), at(gb(8, 1.4, 1.6, PT.metal(q.M, null)), 0, 4.6, 0, 0, 0, 0), at(lam(q.M, 4, 22, 0, { serra: 1 }), 0, 16.4, 0)); },
  montanteReal(q) { return grp(cabo(-5, 4, '#2a211f'), at(gb(11, 2, 2, PL(q.fio)), 0, 5, 0), ...par((s) => at(gb(2, 4, 1.6, PL(q.fio)), s * 5.4, 6.4, 0, 0, 0, -s * .3)), at(glow(2.2, 2.2, 2.4, q.br), 0, 5, 0), at(gb(2.4, 2.4, 2.4, PL(q.fio)), 0, -5.8, 0), at(lam(q.M, 6, 25, q.br), 0, 18.6, 0)); },
  martelo(q) { return grp(cabo(-4, 14, '#4b2f22'), at(gb(11, 6, 6, PT.metal(q.M, q.fio)), 0, 15.6, 0), ...par((s) => at(glow(.8, 3, 3, q.br), s * 5.8, 15.6, 0)), at(gb(2, 3, 2, PL(q.fio)), 0, 19.6, 0)); },
  machadao(q) { return grp(cabo(-6, 18, '#5e4030', 1.4), at(extr(9, 11, (x, y) => { const d = Math.abs(y - 5); if (x < 2 && d > 2) return; if (d > 2 + x * .5) return; return x > 6 ? (d < 4 && x === 7 && q.br ? { g: q.br } : S(q.M.c, 1.2)) : S(q.M.c, x > 3 ? .88 : .66); }, 1.4), 5, 14.4, 0), at(gb(2.4, 3, 1.8, PL(q.fio)), -.8, 14.4, 0)); },
  machadoDuplo(q) { const h = (s) => { const g = at(extr(8, 13, (x, y) => { const d = Math.abs(y - 6); if (d > 2 + x * .7) return; return x > 5 ? S(q.M.c, 1.2) : x === 5 ? { g: q.br } : S(q.M.c, x > 2 ? .88 : .66); }, 1.4), s * 4.6, 15, 0); if (s < 0) g.rotation.y = Math.PI; return g; }; return grp(cabo(-6, 20, '#3b2a20', 1.6), h(1), h(-1), at(gb(2.4, 4, 2.4, PL(q.fio)), 0, 15, 0), at(gb(1.4, 4, 1.4, PT.metal(q.M, null)), 0, 22, 0)); },
  lanca(q) { return grp(cabo(-14, 16, '#684e1e'), at(lam(q.M, 3, 8, q.br), 0, 20, 0), at(gb(2.4, 1.4, 2.4, PL(q.fio)), 0, 15.8, 0), at(gb(3, 4, .8, PT.pano(q.s, null, { rasga: 1 })), 1.6, 13, 0)); },
  lancaLonga(q) { return grp(cabo(-16, 20, '#896727'), at(lam(q.M, 3, 10, 0), 0, 25, 0), at(gb(2, 3, 2, PT.pelo('#8a2c2b', 1)), 0, 19, 0)); },
  partasana(q) { return grp(cabo(-14, 16, '#2a211f', 1.4), at(lam(q.M, 5, 12, q.br), 0, 22.4, 0), ...par((s) => at(gb(4, 1.6, 1.2, PT.metal(q.M, null)), s * 3, 17.6, 0, 0, 0, s * .7)), at(gb(3, 2, 3, PL(q.fio)), 0, 15.8, 0), at(gb(1.8, 2, 1.8, PL(q.fio)), 0, -14.6, 0)); },
  frasco(q) { return grp(at(gb(1.4, 2.4, 1.4, PL('#cfe0e6')), 0, 3.4, 0), at(gb(1.8, 1, 1.8, PL('#684e1e')), 0, 5, 0), at(gb(4, 1, 4, PL('#cfe0e6')), 0, 2, 0), at(glow(4.4, 3.4, 4.4, q.br), 0, 0, 0), at(gb(4, 1, 4, PL('#a9c4c6')), 0, -2, 0)); },
  cajado(q) { return grp(cabo(-12, 14, '#4b2f22', 1.4), at(gb(5, 1.4, 1.4, PL(q.fio)), 0, 14.6, 0), ...par((s) => at(gb(1.4, 5, 1.4, PL(q.fio)), s * 2.8, 17, 0, 0, 0, s * .15)), at(glow(3.2, 3.6, 3.2, q.br), 0, 17.6, 0)); },
  enxada(q) { return grp(cabo(-5, 13), at(gb(6, 1.6, 2, PT.metal(q.M, null)), 2, 13, 0), at(gb(1.4, 3, 2.4, PT.metal(q.M, null)), 4.8, 11.6, 0)); },
  foice(q) { return grp(cabo(-8, 16), at(extr(13, 6, (x, y) => { const c = 5 - Math.round(Math.sqrt(Math.max(0, 1 - x * x / 170)) * 5); return y >= c && y < c + 2 + (x < 6) ? S(q.M.c, y === c ? .77 : 1.1) : 0; }), 6, 14.6, 0), at(gb(3.4, 1, 1, PT.pau('#684e1e')), 1.8, 4, 0)); },
  forcado(q) { return grp(cabo(-10, 14), at(gb(7, 1.2, 1.2, PL(q.fio)), 0, 14.4, 0), ...[-3, 0, 3].map((x) => at(gb(1, 7, 1, PT.metal(q.M, null)), x, 18, 0))); },
  cutelo(q) { return grp(cabo(-2, 3, '#4b2f22'), at(extr(6, 9, (x, y) => (x === 4 && y === 1) || (x === 0 && y === 8) ? 0 : S(q.M.c, x < 1 ? 1.2 : .88)), 1.4, 7.4, 0)); },
  cajadoPastor(q) { return grp(cabo(-14, 17, '#896727', 1.3), at(gb(5, 1.3, 1.3, PT.pau('#896727')), 2.4, 17.6, 0), at(gb(1.3, 4, 1.3, PT.pau('#896727')), 4.8, 15.4, 0), at(gb(1.3, 1.3, 1.3, PT.pau('#896727')), 3.6, 13.4, 0), at(gb(2.4, 2.6, 2.4, PL(q.fio)), 0, 12, 1.4)); },
  vara(q) { return grp(cabo(-4, 20, '#684e1e', 1), at(gb(2.4, 2.4, 1.6, PT.metal(q.M, null)), 0, 2, 1), at(gb(.3, 15, .3, PL('#e4e4e0')), 0, 12.8, 1.4, .06, 0, 0), at(gb(1.4, 1.4, 1.4, PL('#d8332c')), 0, 5, 1.8)); },
  arpao(q) { return grp(cabo(-12, 15, '#896727'), at(lam(q.M, 3, 7, 0), 0, 18.6, 0), ...par((s) => at(gb(1, 3, 1, PT.metal(q.M, null)), s * 1.8, 15.6, 0, 0, 0, s * .5)), at(gb(2, 3, 2, PL('#cfc4a0')), 0, 4, 0)); },
  tridente(q) { return grp(cabo(-12, 14, '#3f6f6a', 1.3), at(gb(8, 1.4, 1.4, PL(q.fio)), 0, 14.4, 0), ...[-3.4, 0, 3.4].map((x) => at(gb(1.2, x ? 6 : 9, 1.2, PT.metal(q.M, null)), x, x ? 17.8 : 19, 0)), at(glow(1.6, 1.6, 1.6, q.br), 0, 14.4, 0)); },
  picareta(q) { return grp(cabo(-6, 14), at(extr(15, 5, (x, y) => { const c = Math.round(Math.pow(Math.abs(x - 7) / 7, 2) * 3); return y === c || y === c + 1 ? S(q.M.c, y === c ? 1.1 : .77) : 0; }, 1.6), 0, 13, 0)); },
  marreta(q) { return grp(cabo(-5, 13), at(gb(9, 5, 5, PT.metal(q.M, null)), 0, 13.6, 0)); },
  picaretaCristal(q) { return grp(cabo(-6, 14, '#4b2f22', 1.4), at(extr(17, 6, (x, y) => { const c = Math.round(Math.pow(Math.abs(x - 8) / 8, 2) * 4); return y === c || y === c + 1 ? (x < 4 || x > 12 ? { g: q.br } : S(q.M.c, y === c ? 1.1 : .77)) : 0; }, 1.8), 0, 13, 0), at(gb(2.4, 3, 2.4, PL(q.fio)), 0, 14, 0)); },
  machado(q) { return grp(cabo(-6, 14), at(extr(6, 7, (x, y) => (x > 4 && (y < 1 || y > 5)) || (x < 2 && (y < 1 || y > 4)) ? 0 : S(q.M.c, x > 3 ? 1.2 : .77), 1.3), 3, 11.8, 0)); },
  serra(q) { return grp(at(gb(1.4, 5, 1.4, PT.pau('#684e1e')), 0, 0, 0), at(extr(4, 20, (x, y) => x === 3 && y % 2 ? 0 : S(q.M.c, x < 1 ? .66 : 1), .6), .6, 12, 0)); },
  bengala(q) { return grp(cabo(-14, 14, '#896727', 1.2), at(gb(2.4, 2.4, 2.4, PT.pau('#684e1e')), 0, 14.6, 0)); },
  carta() { return grp(at(extr(8, 6, (x, y) => x === y || x === 7 - y ? S('#b3a27c', 1) : y === 2 && (x === 3 || x === 4) ? S('#b0342c', 1) : S('#efe6cc', x === 0 || y === 5 ? .88 : 1), .8), 0, 2, 0)); },
  lanterna(q) { return grp(at(gb(1, 4, 1, PL('#4c5052')), 0, 0, 0), at(gb(5, 1.2, 5, PL(q.fio)), 0, -2.4, 0), at(glow(3.4, 4.4, 3.4, '#ffd27a'), 0, -5.2, 0), at(gb(5, 1.2, 5, PL(q.fio)), 0, -8, 0), ...[[-2, -2], [2, -2], [-2, 2], [2, 2]].map(([x, z]) => at(gb(.8, 5, .8, PL(q.fio)), x, -5.2, z))); },
  moedas(q) { return grp(at(gb(5, 5, 4, PT.couro('#8f6440')), 0, -2.6, 0), at(gb(3, 1.6, 2.6, PT.couro('#6e4a30')), 0, .6, 0), at(gb(1.6, 1.6, .8, PL('#e8c33a')), 0, -2.4, 2.2)); },
  balanca(q) { return grp(cabo(-2, 5, q.fio), at(gb(13, 1, 1, PL(q.fio)), 0, 5.4, 0), ...par((s) => at(gb(.4, 4, .4, PL('#d8d8d8')), s * 6, 3, 0)), ...par((s) => at(gb(4, 1, 4, PL(q.fio)), s * 6, .8, 0)), at(glow(2, 2.4, 2, '#3fe684'), 6, 2.4, 0), at(gb(2, 1.4, 2, PL('#e8c33a')), -6, 2, 0)); }
};
// ---- item do Minecraft: a = ao longo da arma, c = para o lado
function item(N, fn, esc = .85, pega = 6) {
  const C = {}, k = (x, y) => x + ',' + y;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const v = fn(x + N - 1 - y, x - (N - 1 - y)); if (v) C[k(x, y)] = hx(v); }
  const g = extr(N, N, (x, y) => { if (C[k(x, y)]) return C[k(x, y)]; for (const [a, b, f] of [[0, 1, .34], [1, 0, .34], [0, -1, .2], [-1, 0, .2]]) { const v = C[k(x + a, y + b)]; if (v) return v.map((q) => 12 + q * f | 0); } }, 1);
  g.rotation.z = Math.PI / 4; const q = Math.SQRT1_2; g.position.y = (N - 1 - pega) * q; const h = grp(g); h.scale.setScalar(esc); return h;
}
const MAD = ['#896727', '#684e1e', '#493615'], cb = (a, c) => a % 3 === 0 ? MAD[2] : c < 0 ? MAD[0] : MAD[1];
const IT = {
  espada: (M) => item(16, (a, c) => a < 2 ? 0 : a < 8 ? Math.abs(c) < 2 && cb(a, c) : a < 10 ? Math.abs(c) < 6 && S(M.c, c < 0 ? .66 : .55) : a < 29 && Math.abs(c) < Math.min(3, 30 - a) && S(M.c, c < 0 ? 1.2 : c === 0 ? 1 : .77)),
  montante: (M) => item(23, (a, c) => a < 2 ? 0 : a < 4 ? Math.abs(c) < 3 && S(M.c, .66) : a < 13 ? Math.abs(c) < 2 && cb(a, c) : a < 16 ? Math.abs(c) < 9 && S(M.c, c < 0 ? .77 : .55) : a < 43 && Math.abs(c) < Math.min(4, 44 - a) && S(M.c, c < -1 ? 1.2 : c < 2 ? (c === 0 || c === 1 ? .77 : 1) : .88), .9, 9),
  maca: (M) => { const f = PM.aco('#66656c', '#85838b'), p = PL('#a9a7ae'), y0 = 14, e = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, -1]], d = [-1, 1].flatMap((a) => [-1, 1].map((b) => [a, b])); // bola de ferro com espinhos, em volume
    return grp(cabo(-5, 11, '#684e1e', 1.5), at(gb(2.4, 1.4, 2.4, PL('#77757c')), 0, 10, 0), at(gb(2.2, 1.6, 2.2, PL('#77757c')), 0, -5, 0), at(gb(6, 4.4, 4.4, f), 0, y0, 0), at(gb(4.4, 6, 4.4, f), 0, y0, 0), at(gb(4.4, 4.4, 6, f), 0, y0, 0), ...e.flatMap(([x, y, z]) => [at(gb(1.9, 1.9, 1.9, p), x * 3.4, y0 + y * 3.4, z * 3.4), at(gb(.9, .9, .9, PL('#d6d4d8')), x * 4.7, y0 + y * 4.7, z * 4.7)]), ...d.flatMap(([a, b]) => [at(gb(1.5, 1.5, 1.5, p), a * 2.7, y0 + b * 2.7, 0, 0, 0, .785), at(gb(1.5, 1.5, 1.5, p), 0, y0 + a * 2.7, b * 2.7, .785, 0, 0)])); },
  machado: (M) => item(16, (a, c) => a > 15 && a < 27 && c > 0 && c < 8 && Math.abs(a - 21) < 3 + c * .45 ? S(M.c, c > 5 ? 1.2 : c > 2 ? .88 : .66) : a > 16 && a < 25 && c < -1 && c > -5 && Math.abs(a - 21) < 3 ? S(M.c, .77) : a > 1 && a < 27 && Math.abs(c) < 2 && cb(a, c)),
  machadao: (M) => item(22, (a, c) => a > 20 && a < 40 && Math.abs(c) > 1 && Math.abs(c) < (c > 0 ? 11 : 8) && Math.abs(a - 30) < 4 + Math.abs(c) * .55 ? S(M.c, Math.abs(c) > (c > 0 ? 8 : 5) ? 1.2 : Math.abs(c) > 3 ? .88 : .66) : a > 1 && a < 38 && Math.abs(c) < 2 && cb(a, c), .9, 11),
  lanca: (M) => item(28, (a, c) => a > 43 ? a < 54 && Math.abs(c) < Math.min(a - 42, 3, 55 - a) && S(M.c, c < 0 ? 1.2 : c === 0 ? .77 : .88) : a > 40 ? Math.abs(c) < 3 && S(M.c, .55) : a > 1 && Math.abs(c) < 2 && cb(a, c), .95, 17),
  picareta: (M) => item(16, (a, c) => { const r = a - (26 - c * c * .1); return Math.abs(c) < 13 && r > -4 && r <= 0 ? S(M.c, r > -2 ? 1.1 : .77) : a > 1 && a < 24 && Math.abs(c) < 2 && cb(a, c); }),
  enxada: (M) => item(16, (a, c) => a > 21 && a < 26 && c > -3 && c < 8 ? S(M.c, a > 23 ? 1.1 : .77) : a > 18 && a < 24 && c > 5 && c < 9 ? S(M.c, .88) : a > 1 && a < 25 && Math.abs(c) < 2 && cb(a, c)),
  frasco: (c) => { const L = ['     ww', '     gg', '     gg', '    g  g', '   lrrrrr', '  lrrrrrrd', '  lrrrrrrd', '  rrrrrrrd', '  rrrrrrdd', '   rrrrdd'], P = { w: '#684e1e', g: '#c8dce4', l: corHex(S(c, 1.2)), r: c, d: corHex(S(c, .66)) }; const g = extr(12, 11, (x, y) => { const v = P[(L[y] || '')[x]]; if (v) return hx(v); if (y === 3 && (x === 5 || x === 6)) return [220, 235, 240]; for (const [a, b] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) if (P[(L[y + b] || '')[x + a]]) return [46, 58, 66]; }); return grp(at(g, 0, 0, 0)); }
};
// escudo no formato do jogo, com desenho de estandarte
function escudoMc(q, des) {
  const F = ['   aa   ', '   aa   ', '  aaaa  ', '  aaaa  ', ' aa aaa ', ' a   aa ', ' aa  aa ', '  aaaa  '];
  const g = extr(12, 22, (x, y) => {
    if (x < 1 || x > 10 || y < 1 || y > 20) return S('#8d9294', x < 1 || y < 1 ? 1 : .66);
    if (des === 'band') { const e = x > 4 && x < 7 && y > 8 && y < 13; return x === 1 || x === 10 || y === 1 || y === 20 ? S('#8d9294', .88) : mosaico(bandPx((x - 2) * 2.5 | 0, (y - 2) * 2.2 | 0), x, y, 5); }
    if (des === 'chama' && y > 5 && y < 14 && (F[y - 6] || '')[x - 2] === 'a') return S('#e2ddcc', .88 + .12 * (y % 2));
    if (des === 'faixa' && Math.abs(x - 5.5) < 2) return S('#e2ddcc', x < 6 ? 1 : .88);
    if (des === 'cruz' && (Math.abs(x - 5.5) < 1 || (y > 7 && y < 10))) return S('#e2ddcc', 1);
    if (des) return S(q.s, (x % 4 === 3 ? .77 : 1) - (R1(x, y >> 2, 3) < .2 ? .11 : 0));
    return S('#7d5a34', x % 4 === 3 ? .66 : R1(x, y >> 2, 4) < .3 ? .88 : 1);
  }, 1.2);
  g.add(at(gb(2, 6, 5, PT.pau('#684e1e')), 0, 0, -3)); return g;
}
// arco: corpo no eixo y, corda para trás (-z)
function arco(q, o) {
  const g = grp(), R = o.r, p = PT.pau(o.c || '#896727');
  for (let i = -R; i <= R; i++) { const a = Math.abs(i), z = -(i * i) / (R * 2.4) + (a > R - 2 ? .8 : 0); g.add(at(gb(o.e || 1.4, 1.4, o.e || 1.4, a < 2 ? PL('#4b2f22') : a > R - 1 ? PL('#493615') : o.f && (a === 3 || a === R - 3) ? PL(q.fio) : p), 0, i, z)); if (o.asa && a > 3 && a < R - 1) g.add(at(gb(.8, 1.4, 3, PT.metal(q.M, null)), 0, i, z + 2)); }
  if (o.runa) for (const y of [-R / 2, R / 2]) g.add(at(glow(1.7, 1.2, 1.7, q.br), 0, y, -(y * y) / (R * 2.4)));
  const z0 = -R / 2.4 + .8, cs = [1, -1].map(() => { const m = gb(.4, 1, .4, PL('#e4e4e0')); g.add(m); return m; });
  g.corda = (z) => cs.forEach((m, i) => { const s = i ? -1 : 1, dz = z - z0, l = Math.hypot(R, dz); m.scale.y = l; m.position.set(0, s * R / 2, (z + z0) / 2); m.rotation.x = Math.atan2(dz, R) * -s; });
  g.z0 = z0; g.corda(z0); return g;
}
const flecha = (q, k = 14) => grp(at(gb(.8, .8, k, PL('#684e1e')), 0, 0, 0), at(gb(1.6, 1.6, 2, PL('#d8d8d8')), 0, 0, k / 2 + .6), at(gb(2, .6, 3, PL(q.s)), 0, 0, -k / 2 + 1), at(gb(.6, 2, 3, PL(q.s)), 0, 0, -k / 2 + 1));
const BES = {
  normal(q) { return grp(at(gb(2, 14, 2.4, PT.pau('#684e1e')), 0, 5, 0), at(gb(12, 1.8, 1.8, PT.pau('#896727')), 0, 10.6, 0), ...par((s) => at(gb(1.8, 2.6, 1.8, PT.pau('#684e1e')), s * 6, 9.6, 0)), at(gb(3, 2, 3, PL('#8d9294')), 0, 11.4, 0), at(gb(11, .4, .4, PL('#e4e4e0')), 0, 8.2, 1.2), at(gb(1.6, 3, 1, PL('#8d9294')), 0, 1.4, -1.6)); },
  besta(q) { return grp(at(gb(2, 15, 2.4, PT.pau('#684e1e')), 0, 5, 0), at(gb(13, 1.6, 1.6, PT.pau('#896727')), 0, 11, 0), ...par((s) => at(gb(1.6, 2.4, 1.8, PT.metal(q.M, null)), s * 6.6, 10.2, 0)), at(gb(3, 2, 3, PL(q.fio)), 0, 11.6, 0), at(gb(12.4, .4, .4, PL('#e4e4e0')), 0, 8.4, 1), at(gb(.8, 8, .8, PL('#d8d8d8')), 0, 11, 1.8), at(glow(1.4, 1.6, 1.4, q.br), 0, 15.4, 1.8)); },
  bestaRustica(q) { return grp(at(gb(2, 14, 2.4, PT.pau('#5e4030')), 0, 5, 0), at(gb(11, 1.8, 1.8, PL('#d8cdb0')), 0, 11, 0), ...par((s) => at(gb(1.8, 3, 1.6, PL('#c9bb96')), s * 5.6, 9.8, 0)), at(gb(10, .4, .4, PL('#e4e4e0')), 0, 8.4, 1), at(gb(.8, 7, .8, PL('#d8d8d8')), 0, 11, 1.8)); },
  bestaPesada(q) { return grp(at(gb(3, 17, 3, PT.metal(q.M, null)), 0, 5, 0), ...[9.4, 12.6].map((y) => at(gb(15, 1.6, 1.6, PT.metal(q.M, q.fio)), 0, y, 0)), ...par((s) => at(gb(2, 5, 2, PL(q.fio)), s * 7, 10.8, 0)), at(gb(4, 6, 4, PT.metal(q.M, q.fio)), 0, 5, 2.4), ...[-1, 0, 1].map((x) => at(glow(.9, 3, .9, q.br), x * 1.2, 14.6, 1.8))); }
};
