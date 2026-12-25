{
const $ = (i) => document.getElementById(i), calmo = matchMedia('(prefers-reduced-motion: reduce)');
const CH = 'vk-site-1'; let E = { c: 'paladino', vila: 'planicie', arm: 'ferro', sl: { c: 0, p: 1, l: 1, b: 1 }, acao: 'combo', um: -1, mao: 0, mon: 0, pano: 0, lento: 0, pick: {} };
try { E = { ...E, ...JSON.parse(localStorage.getItem(CH) || '{}') }; } catch {}
const doHash = () => { const h = location.hash.slice(1); if (ELENCO.some((c) => c.id === h)) E.c = h; }; doHash();
if (!ELENCO.some((c) => c.id === E.c)) E.c = 'paladino';
const podeMontar = (c) => c.g !== 't' && c.k !== 'fera', mont = () => E.mon && podeMontar(ch());
const ajeitar = () => { for (const q of ELENCO) { q.mao = E.mao; q.pano = E.pano; } CAVALGA = mont() ? 1 : 0; if (CAVALGA && E.acao === 'duelo') E.acao = 'galope'; const k = ELENCO.find((c) => c.id === E.c), v = tipo(k, Math.max(0, E.um)); if (E.acao === 'duelo' ? k.g === 't' || k.k === 'fera' : !clipesDe(v)[E.acao]) E.acao = Object.keys(CLIPES[v])[0]; if (E.um !== 2 && clipesDe(v)[E.acao]?.[0] === 'e') E.acao = Object.keys(CLIPES[v])[0]; };
const magico = () => clipesDe(tipo(ch(), 2))[E.acao]?.[0] === 'e', manter = (f) => { const m = magico(); f(); for (const q of ELENCO) q.mao = E.mao; E.um = m && ch().g !== 't' ? 2 : -1; if (m && E.um === 2 && !magico()) E.acao = (CAVALGA = mont() ? 1 : 0, Object.entries(clipesDe(tipo(ch(), 2))).find(([, c]) => c[0] === 'e')?.[0] || 'parado'); }; // magia é só da versão C
ajeitar(); if (!VILAS[E.vila]) E.vila = 'planicie';
const salvar = () => { try { localStorage.setItem(CH, JSON.stringify(E)); } catch {} };
const ch = () => ELENCO.find((c) => c.id === E.c);
let R, cena, cam, palco3, mods = [], chao, giro = -.6, dist = 36, tempo = 0, parou = calmo.matches, ultimo = 0, suj = true;
if (parou) tempo = 24;

function iniciar3D() {
  R = new T.WebGLRenderer({ canvas: $('c'), alpha: true, antialias: true }); R.outputColorSpace = T.LinearSRGBColorSpace;
  cena = new T.Scene(); const am = new T.AmbientLight(0xffffff, 1.8); cena.add(am); const s = new T.DirectionalLight(0xffffff, 1.6); luzes = [am, s]; s.position.set(-.45, 1, .85); cena.add(s);
  palco3 = grp(); cena.add(palco3); R.autoClear = false;
  cam = new T.PerspectiveCamera(16, 1, 10, 2000);
}
function bloco(vila) { // chão da vila, em blocos de 16 pixels
  const V = VILAS[vila], tp = new Tela(16, 16), sd = new Tela(16, 16);
  const g = (c, x, y, k) => S(c, [.77, .88, .88, 1, 1, 1, 1.1][R1(x, y, k) * 7 | 0]);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { tp.p(x, y, vila === 'neve' || vila === 'deserto' ? S(V[7], R1(x, y, 1) < .16 ? .94 : 1).map((v, i) => R1(x, y, 1) < .16 ? v - 8 : v) : g(V[7], x, y, 1)); sd.p(x, y, y < 3 + (R1(x, 3) > .5) ? g(V[7], x, y, 1) : g(V[8], x, y, 2)); }
  const m = (t, a, b) => { const q = matDe(t.cv()); MATS.pop(); q.map.wrapS = q.map.wrapT = T.RepeatWrapping; q.map.repeat.set(a, b); return q; };
  const tr = new Tela(16, 16); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) tr.p(x, y, g(V[8], x, y, 5));
  const W = 13, D = 2, fu = m(tr, W, 12), l = m(sd, D, 1), f = m(sd, W, 1), c = m(tp, W, D);
  return grp(at(new T.Mesh(new T.BoxGeometry(16 * W, 16, 16 * D), [l, l, c, c, f, f]), 0, -8, 0), at(new T.Mesh(new T.BoxGeometry(16 * W, 192, 16 * D), fu), 0, -112, 0));
}
const soltar = (o) => o.traverse((m) => m.geometry?.dispose());
let vilaChao = '', alvoG = null;
const grande = () => mont() || ch().k === 'fera'; // bicho grande aparece sozinho no palco
const longe = (k) => ['arco', 'besta', 'pocao'].includes(k), cl0 = () => clipesDe(tipo(ch(), Math.max(0, E.um)))[E.acao];
const alvoOn = () => { const c = cl0(); return E.acao !== 'duelo' && ch().g !== 't' && !!c && (c[0] === 'e' || (E.um >= 0 && c[0] === 'a' && !mont())); }; // especial e versão única batem no espantalho
function refazer() {
  for (const n of mods) { palco3.remove(n.r); n.vs.dispose(); n.vl.dispose(); soltar(n.r); } mods = []; ajeitar();
  if (vilaChao !== E.vila) { if (chao) { cena.remove(chao); soltar(chao); } chao = bloco(E.vila); cena.add(chao); vilaChao = E.vila; document.documentElement.style.setProperty('--sky', VILAS[E.vila][6]); }
  const L = E.um < 0 ? [0, 1, 2] : [E.um]; if (alvoG) { palco3.remove(alvoG.r); soltar(alvoG.r); alvoG = null; }
  if (alvoOn()) {
    const n = montar(ch(), Math.max(0, E.um), E.vila, E.arm, E.sl, mont()); dist = n.mt ? n.fera ? 58 : 72 : longe(n.k) ? 62 : cl0()[0] === 'e' ? 44 : n.k === 'lanca' ? 42 : 36; n.alvo = dist; n.r.position.x = -dist / 2; n.r.rotation.y = PI / 2; palco3.add(n.r); mods.push(n); alvoG = espantalho(); alvoG.r.position.x = dist / 2; alvoG.r.rotation.y = -PI / 2; palco3.add(alvoG.r);
  } else if (E.acao === 'duelo') {
    const c = ch(), op = ELENCO.find((x) => x.id === (mau(c.g) ? 'paladino' : 'bruto')), i = E.um < 0 ? 2 : E.um; dist = ['arco', 'besta', 'pocao'].includes(tipo(c, i)) ? 66 : tipo(c, i) === 'lanca' || op.k === 'lanca' ? 46 : 38;
    [montar(c, i, E.vila, E.arm, E.sl), montar(op, mau(c.g) ? 1 : 0, E.vila, E.arm, E.sl)].forEach((n, k) => { n.r.position.x = (k ? 1 : -1) * dist / 2; n.r.rotation.y = k ? -PI / 2 : PI / 2; n.alvo = dist; n.elite = !k && i === 2; palco3.add(n.r); mods.push(n); });
  } else (grande() ? [Math.max(0, E.um)] : L).forEach((i, k, L) => { const n = montar(ch(), i, E.vila, E.arm, E.sl, mont()); n.r.position.x = (k - (L.length - 1) / 2) * 30 + 4; palco3.add(n.r); mods.push(n); });
  medir(); suj = true;
}
let camB = [18, 300];
function mirarCam(x, y) { cam.position.set(x, camB[0] + camB[1] * .2 + y, camB[1]); cam.lookAt(x, camB[0] + y, 0); cam.updateMatrixWorld(); }
const tremor = (f, k) => { if (calmo.matches || f < 0 || f > 9) return mirarCam(0, 0); const e = k * Math.exp(-f / 2.6); mirarCam(Math.sin(f * 2.3) * e, Math.cos(f * 2.9) * e); };
function medir() {
  const b = $('palco').getBoundingClientRect(), w = b.width | 0, h = b.height | 0; if (!w || !h) return;
  R.setPixelRatio(Math.min(2, devicePixelRatio || 1)); R.setSize(w, h, false); cam.aspect = w / h;
  const topo = 64, pe = 66, util = Math.max(.4, (h - topo - pe) / h), duo = E.acao === 'duelo' || alvoOn(), altura = Math.max((alvoOn() && cl0()[0] === 'e' ? 66 : grande() ? (ch().g === 'p' && mont() ? 72 : 62) : 48) / util, (duo ? dist + 56 : grande() ? 78 : E.um < 0 ? 104 : 64) / cam.aspect), d = altura / 2 / Math.tan(8 * Math.PI / 180);
  const cy = (grande() && !duo ? 25 : grande() ? 24 : 18) + (topo - pe) / h * altura * .5; camB = [cy, d]; mirarCam(0, 0); cam.updateProjectionMatrix(); suj = true;
}
let ultInfo = ''; let eNoite = false, luzes;
const soar = (n, nome, t, alvo, id) => { if (parou || !self.SOM) return; const m = n.mt && !n.fera ? montariaDe(ELENCO.find((x) => x.id === id), Math.max(0, E.um), E.vila) : 0; SOM.quadro(n, nome, t, { id, alvo, vila: E.vila, arm: E.arm, monta: m ? m[2] || m[0] : '' }); };
function desenhar() {
  const V = []; let info = '', noite = false;
  if (E.acao === 'duelo') { palco3.rotation.y = giro + .72; palco3.updateMatrixWorld(true); const [a, ta, b, tb, x] = duelo(mods[0], mods[1], tempo, dist); noite = x.a[1][0] === 'e'; tremor(mods[0].batida, noite ? 1.6 : .7); V.push(animar(mods[0], a, ta, tempo, cam), animar(mods[1], b, tb, tempo, cam)); soar(mods[0], a, ta, 0, ch().id); soar(mods[1], b, tb, 0, mau(ch().g) ? 'paladino' : 'bruto'); info = noite ? x.a[1][1] : x.a[1][1] + ' contra ' + x.d[1][1].toLowerCase(); }
  else if (alvoG) { palco3.rotation.y = giro + .72; palco3.updateMatrixWorld(true); const n = mods[0], c = cl0(), C = c[2], t = relogio(C, tempo, 1), H = impactos(n, C); noite = c[0] === 'e'; n.solto = 0; const u = H.filter((h) => h <= t).pop() ?? -99; tremor(t - u, C.fo?.includes(u) ? (noite ? 2.2 : 1.1) : .4); V.push(animar(n, E.acao, t, tempo, cam)); soar(n, E.acao, t, dist, ch().id); baterEspantalho(alvoG, H, t, noite); }
  else { palco3.rotation.y = 0; mirarCam(0, 0); for (const n of mods) { n.solto = 0; const c = clipesDe(n.k)[E.acao] || Object.values(CLIPES[n.k])[0], nm = clipesDe(n.k)[E.acao] ? E.acao : Object.keys(CLIPES[n.k])[0]; n.r.rotation.y = giro; V.push(animar(n, nm, relogio(c[2], tempo, 0), tempo, cam)); if (n === mods[0]) soar(n, nm, relogio(c[2], tempo, 0), 0, ch().id); } }
  if (noite !== eNoite) { eNoite = noite; $('palco').classList.toggle('noite', noite); luzes[0].intensity = noite ? 1.35 : 1.8; luzes[0].color.set(noite ? '#c8d0f4' : '#ffffff'); luzes[1].intensity = noite ? 1.2 : 1.6; }
  if (E.acao === 'duelo' && ultInfo !== info) { ultInfo = info; $('sobre').textContent = I18N.T(info); }
  R.clear(); mods.forEach((n) => n.r.visible = false); if (alvoG) alvoG.r.visible = true; for (const m of MATS) m.color.setRGB(1, 1, 1); chao.visible = true; R.render(cena, cam); chao.visible = false; if (alvoG) alvoG.r.visible = false;
  mods.forEach((n, i) => { const f = V[i] ? .5 : 1; for (const m of MATS) m.color.setRGB(1, f, f); n.r.visible = true; R.render(cena, cam); n.r.visible = false; });
}
function laco(a) { if ($('animacoes').hidden) { ultimo = a; return requestAnimationFrame(laco); } const dt = Math.min(80, a - ultimo); ultimo = a; if (!parou) tempo += dt / 50 * (E.lento ? .3 : 1); if (!parou || suj) { suj = false; desenhar(); } requestAnimationFrame(laco); }

// ---- interface
const bt = (txt, on, f, k) => { const b = document.createElement('button'); b.type = 'button'; if (on !== null) b.setAttribute('aria-pressed', on); b.append(...[].concat(txt)); b.onclick = f; if (k) b.dataset.k = k; return b; };
const quad = (c) => { const s = document.createElement('span'); s.className = 'cor'; s.style.background = c; return s; };
const faces3 = {};
let grupo = ch().g;
function por(id, bs) { const el = $(id), f = el.contains(document.activeElement) ? document.activeElement.dataset.k : null; el.replaceChildren(...bs); if (f) el.querySelector(`[data-k="${f}"]`)?.focus({ preventScroll: true }); }
function ui() {
  const c = ch(); $('quem').textContent = c.n; const kk = tipo(c, Math.max(0, E.um)), cl = clipesDe(kk)[E.acao]; const q = cl && (cl[2].h || cl[2].t || cl[2].i); if (E.acao !== 'duelo') $('sobre').textContent = cl && cl[0] !== 'o' && q?.length ? cl[1] + ': ' + cl[2].d + ' ticks' + (q ? ', ' + (cl[2].h ? 'acerta' : cl[2].t ? 'solta' : 'recebe') + ' no ' + q.join(', ').replace(/, (\d+)$/, ' e $1') : '') : c.d;
  const ac = (tipo) => Object.entries(clipesDe(kk)).filter(([, x]) => x[0] === tipo).map(([k, x]) => bt(x[1], E.acao === k, () => { E.acao = k; tempo = calmo.matches && parou ? 12 : 0; tudo(1); }, k));
  por('defesas', ac('d')); por('ataques', ac('a')); por('magias', c.g === 't' ? [] : Object.entries(clipesDe(tipo(c, 2))).filter(([, x]) => x[0] === 'e').map(([k, x]) => bt(x[1], E.acao === k, () => { E.acao = k; E.um = 2; tempo = calmo.matches && parou ? 12 : 0; tudo(1); }, k))); $('te').textContent = 'Especial, só ' + nomeV(c, 2); $('cxm').hidden = !$('magias').children.length; $('cxd').hidden = !$('defesas').children.length; $('cxo').hidden = !podeMontar(c); por('monta', [bt('A pé', !mont(), () => { E.mon = 0; tempo = 0; tudo(1); }, 'pe'), bt('Montado: ' + nomeMont(c, Math.max(0, E.um)), !!mont(), () => { E.mon = 1; tempo = 0; tudo(1); }, 'mon')]); $('cxa').hidden = !c.alt; $('cxb').hidden = c.g !== 's'; $('cxp').hidden = c.g !== 'm';
  if (c.g === 's') por('bandas', [...Object.entries(PRONTOS).map(([n, b]) => bt([Object.assign(new Image(), { src: bandURL(b), alt: '', className: 'mb' }), n], JSON.stringify(b) === bandH(), () => { BAND = JSON.parse(JSON.stringify(b)); guardarBand(); tudo(1); }, 'b' + n)), bt('Criar o meu', null, () => irTela('estandarte'), 'criar')]);
  if (c.g === 'm') por('panos', ['Vermelho', 'Preto'].map((n, i) => bt([quad(PANO[i][0]), n], (E.pano || 0) === i, () => { E.pano = i; tudo(1); }, 'p' + i))); if (c.alt) por('maos', c.alt.map((x, i) => bt(x.n, E.mao === i, () => { const u = E.um; manter(() => { E.mao = i; }); if (E.um < 0) E.um = u; tempo = 0; tudo(1); }, 'm' + i)));  $('ta').textContent = c.g === 't' ? 'Trabalho' : 'Ataque';
  por('outros', [...(c.g === 't' || c.k === 'fera' || mont() ? [] : [bt('Duelo', E.acao === 'duelo', () => { E.acao = 'duelo'; tempo = 0; tudo(1); }, 'duelo')]), ...ac('o')]);
  por('pecas', [['c', 'Capacete'], ['p', 'Peitoral'], ['l', 'Calça'], ['b', 'Botas']].map(([k, n]) => { const b = bt(n, !!E.arm && !!E.sl[k], () => { E.sl[k] = E.sl[k] ? 0 : 1; tudo(1); }, k); b.disabled = !E.arm; return b; }));
  por('grupos', [['s', 'Soldados'], ['t', 'Trabalhadores'], ['m', 'Mercenários'], ['z', 'Mortos-vivos'], ['p', 'Pillagers']].map(([k, n]) => bt(n, grupo === k, () => { grupo = k; ui(); }, k)));
  por('elenco', ELENCO.filter((x) => x.g === grupo).map((x) => { const i = document.createElement('img'); i.alt = ''; if (faces3[x.id]) i.src = faces3[x.id]; const p = document.createElement('i'); p.textContent = E.pick[x.id] === undefined ? '' : 'ABC'[E.pick[x.id]]; return bt([i, p, x.n], x.id === E.c, () => { manter(() => { const f = (g) => mau(g); if (f(x.g) !== f(ch().g)) E.arm = f(x.g) ? '' : 'ferro'; E.c = x.id; }); history.replaceState(null, '', '#' + x.id); tudo(1); }, x.id); }));
  por('armas', ARMADURAS.map(([k, n, q]) => bt([quad(q), n], E.arm === k, () => { E.arm = k; tudo(1); }, k || 'x')));
  por('vilas', Object.entries(VILAS).map(([k, v]) => bt([quad(v[1]), v[0]], E.vila === k, () => { E.vila = k; tudo(1); }, k)));
  $('nomes').hidden = E.acao === 'duelo'; const L = E.um < 0 ? [0, 1, 2] : [E.um]; $('nomes').className = E.um < 0 || grande() ? '' : 'um';
  por('nomes', E.um < 0 || grande() ? [0, 1, 2].map((i) => bt('ABC'[i] + '. ' + nomeV(c, i) , grande() ? Math.max(0, E.um) === i : false, () => { E.um = i; tudo(1); }, 'v' + i))
    : [(() => { const d = document.createElement('div'); d.className = 'fila'; d.style.justifyContent = 'center'; const i = E.um, ok = E.pick[c.id] === i; const a = bt('Ver as 3', null, () => { E.um = -1; tudo(1); }, 'volta'), b = bt(ok ? 'Escolhida: ' + nomeV(c, i) : 'Escolher ' + nomeV(c, i), ok, () => { if (ok) delete E.pick[c.id]; else E.pick[c.id] = i; tudo(0); }, 'pega'); a.style.width = b.style.width = 'auto'; a.style.padding = b.style.padding = '4px 14px'; d.append(a); return d; })()]);
  const P = ELENCO.filter((x) => E.pick[x.id] !== undefined);
  $('lista').replaceChildren(...(P.length ? P : [null]).map((x) => { const l = document.createElement('li'); if (!x) l.textContent = 'Nenhuma ainda. Toque numa versão no palco e depois em Escolher.'; else { const b = document.createElement('b'); b.textContent = 'ABC'[E.pick[x.id]] + ', ' + nomeV(x, E.pick[x.id]); l.append(x.n + ': ', b); } return l; }));
  $('copiar').disabled = $('limpar').disabled = !P.length; $('pausa').textContent = parou ? 'Animar' : 'Pausar'; $('lento').setAttribute('aria-pressed', !!E.lento);
  ultInfo = ''; I18N.traduz($('animacoes'));
}
function tudo(m) { ajeitar(); salvar(); ui(); if (m) refazer(); suj = true; }
$('lento').onclick = () => { E.lento = E.lento ? 0 : 1; tudo(0); };
$('pausa').onclick = () => { parou = !parou; ui(); };
self.APPUI = ui;
$('limpar').onclick = () => { E.pick = {}; tudo(0); };
$('copiar').onclick = async () => {
  const t = 'Escolhas do Villager\'s Kingdom:\n' + ELENCO.filter((x) => E.pick[x.id] !== undefined).map((x) => `${x.n}: ${'ABC'[E.pick[x.id]]} (${nomeV(x, E.pick[x.id])})`).join('\n');
  let ok = 1; try { await navigator.clipboard.writeText(t); } catch { ok = 0; } $('copiar').textContent = ok ? 'Copiado' : 'Não copiou'; setTimeout(() => $('copiar').textContent = 'Copiar escolhas', 1600);
};
let px = null; const cv = $('c');
cv.onpointerdown = (e) => { px = e.clientX; cv.setPointerCapture(e.pointerId); };
cv.onpointermove = (e) => { if (px === null) return; giro += (e.clientX - px) * .012; px = e.clientX; suj = true; };
cv.onpointerup = cv.onpointercancel = () => { px = null; };
addEventListener('hashchange', () => { const a = E.c; doHash(); if (a !== E.c) { grupo = ch().g; E.um = -1; tudo(1); } });
calmo.addEventListener?.('change', () => { parou = calmo.matches; ui(); });

function retratos() { // rosto de cada um para os botões
  const r = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); r.outputColorSpace = T.LinearSRGBColorSpace; r.setSize(128, 128, false);
  const s = new T.Scene(); s.add(new T.AmbientLight(0xffffff, 1.8)); const l = new T.DirectionalLight(0xffffff, 1.6); l.position.set(-.45, 1, .85); s.add(l);
  const k = new T.PerspectiveCamera(12, 1, 10, 900); k.position.set(0, 48, 125); k.lookAt(0, 29, 0); k.updateMatrixWorld();
  let i = 0; const um = () => { const c = ELENCO[i++]; if (!c) { r.dispose(); r.forceContextLoss(); return; } const n = montar(c, 0, 'planicie', ''); n.r.rotation.y = -.45; for (const m of MATS) m.color.setRGB(1, 1, 1); s.add(n.r); if (n.fera) { k.position.set(0, 62, 260); k.lookAt(0, 22, 0); } else { k.position.set(0, 48, 125); k.lookAt(0, 29, 0); } k.updateMatrixWorld(); animar(n, 'parado', 0, 0, k); r.render(s, k); faces3[c.id] = r.domElement.toDataURL(); s.remove(n.r); soltar(n.r); if (c.g === grupo) { const im = $('elenco').querySelector(`[data-k="${c.id}"] img`); if (im) im.src = faces3[c.id]; } setTimeout(um, 10); }; um();
}
ui();
try { iniciar3D(); refazer(); $('aviso').remove(); const ro = new ResizeObserver(medir); ro.observe($('palco')); requestAnimationFrame((a) => { ultimo = a; laco(a); }); setTimeout(retratos, 200); }
catch (e) { console.error(e); if ($('aviso')) $('aviso').textContent = I18N.T('Seu navegador não abriu o 3D aqui.'); }
self.VK = { E, tudo, renovar() { if (ch().g === 's') refazer(); else suj = true; }, ir(o) { Object.assign(E, { mon: 0 }, o); grupo = ch().g; tudo(1); }, em(t) { parou = true; tempo = t; desenhar(); }, girar(g) { giro = g; suj = true; } };
}
