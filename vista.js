// Palco 3D das abas Cerco e Estruturas. Um só, muda de aba junto com a página
{
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, cv = document.createElement('canvas'); cv.className = 'cv3'; cv.setAttribute('role', 'img');
let R, cena, cam, obj, chave = '', aba = '', giro = -.55, tempo = 0, ult = 0, suj = true, ro, visto = true, chao;
const VS = self.VISTA = { f: 'v', e: 'castelo', b: 'planicie', ponte: 0, a: 'balista', m: 0, alto: 0, para: calmo };
function abrir3() {
  R = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }); R.outputColorSpace = T.LinearSRGBColorSpace; cena = new T.Scene(); cena.add(new T.AmbientLight(0xffffff, 1.75)); const l = new T.DirectionalLight(0xffffff, 1.7); l.position.set(-.5, 1, .8); cena.add(l); cam = new T.PerspectiveCamera(20, 1, 10, 9000);
  let px = null; cv.onpointerdown = (e) => { px = e.clientX; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = (e) => { if (px === null) return; giro += (e.clientX - px) * .01; px = e.clientX; suj = true; }; cv.onpointerup = cv.onpointercancel = () => { px = null; };
  ro = new ResizeObserver(() => { medir(); }); new IntersectionObserver((e) => { visto = e[0].isIntersecting; }).observe(cv); requestAnimationFrame(laco);
}
function trocar() {
  const k = aba === 'cerco' ? 'c' + VS.a + VS.m + bandH() : aba === 'inicio' ? 'ecasteloplanicie0' + bandH() : 'e' + VS.e + VS.b + VS.ponte + bandH(); if (k === chave) return; const nova = k[0] !== chave[0]; chave = k; if (obj) { obj.removeFromParent(); obj.gente?.forEach((n) => { n.vs.dispose(); n.vl.dispose(); }); obj.traverse((m) => m.geometry && m.geometry !== CUBO && m.geometry.dispose()); } if (chao) { chao.removeFromParent(); chao = null; }
  if (aba === 'cerco') { obj = armarCerco(VS.a, ARMC[VS.a].mun[VS.m][0]); obj.position.x = -obj.D / 2 + 12; const q = matDe(gramado()); MATS.pop(); q.map.wrapS = q.map.wrapT = T.RepeatWrapping; q.map.repeat.set(14, 6); chao = grp(at(new T.Mesh(new T.BoxGeometry(224, 16, 96), q), 0, -8, 0)); cena.add(chao); tempo = calmo ? 44 : 0; if (nova) giro = -.32; } else { obj = aba === 'inicio' ? erguer('castelo', 'planicie', 0) : erguer(VS.e, VS.b, VS.ponte); if (nova) giro = -.55; for (const n of obj.gente) { CAVALGA = n.sela ? 1 : 0; animar(n, 'parado', 0, 0, cam); CAVALGA = VK.E.mon ? 1 : 0; } }
  cena.add(obj);
}
let gr; const gramado = () => { if (gr) return gr; const t = new Tela(16, 16); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) t.p(x, y, S('#7ba750', [.77, .88, .88, 1, 1, 1, 1.1][R1(x, y, 1) * 7 | 0])); return gr = t.cv(); };
function medir() { const b = cv.parentNode?.getBoundingClientRect(); if (!b || !b.width) return; R.setPixelRatio(Math.min(2, devicePixelRatio || 1)); R.setSize(b.width | 0, b.height | 0, false); cam.aspect = b.width / b.height; cam.updateProjectionMatrix(); suj = true; }
function pintar3() {
  const c = aba === 'cerco', tn = Math.tan(10 * Math.PI / 180); let alt, cy, d;
  if (c) { d = Math.max((obj.W + 34) / 2 / tn, 100 / tn / cam.aspect); cy = obj.W * .36; alt = VS.alto ? .9 : .2; } else { const r = obj.R * 16 * 1.2; alt = VS.alto && aba !== 'inicio' ? 1.05 : .46; const s = Math.sin(alt) * r, a = Math.max(obj.H * 16 * Math.cos(alt), s); d = Math.max((a + s) / 2 / tn * 1.1 + r * .6, r * 1.12 / tn / cam.aspect + r * .4) * (aba === 'inicio' ? .92 : VS.alto ? 1.14 : 1.04); cy = (a - s) / 2 / Math.cos(alt); }
  cam.position.set(0, cy + Math.sin(alt) * d, Math.cos(alt) * d); cam.lookAt(0, cy, 0); cam.updateMatrixWorld(); const g = c ? palcoG() : obj; g.rotation.y = giro; g.updateMatrixWorld(true);
  for (const m of MATS) m.color.setRGB(1, 1, 1); if (c) { const t = tempo % CICLO, k = t - TIRO; obj.quadro(t, tempo, cam); if (!calmo && k >= 0 && k < 7 && VS.a === 'canhao') cam.position.y += Math.sin(k * 3) * 1.6 * Math.exp(-k / 2.4); } R.render(cena, cam);
}
let pg; const palcoG = () => { if (!pg) { pg = grp(); cena.add(pg); } if (obj.parent !== pg) { pg.clear(); pg.add(obj, chao); } return pg; };
let ultR = 0;
function laco(a) { requestAnimationFrame(laco); const dt = Math.min(80, a - ult); ult = a; if (!aba || !visto || !cv.isConnected || document.hidden) return; if (aba === 'cerco' && !VS.para) { tempo += dt / 50; suj = true; if (VS.a === 'balista' || VS.a === 'movel') self.SOM?.balista(tempo % CICLO, VS.a === 'movel', TIRO + 9); if (VS.uma && tempo >= CICLO - 1) { VS.para = VS.uma = 0; VS.para = 1; tempo = 44; } } if (aba === 'inicio' && !calmo && a - ultR > 33) { giro += Math.min(100, a - ultR) * .00012; ultR = a; suj = true; } if (suj) { suj = false; pintar3(); } }
VS.pousar = (a) => { // chamado sempre que a aba é redesenhada
  aba = ['cerco', 'estruturas', 'inicio'].includes(a) ? a : ''; if (!aba) return; const vao = document.querySelector('#' + a + ' .vis3'); if (!vao) return;
  try { if (!R) abrir3(); if (pg && aba !== 'cerco') { pg.clear(); } vao.replaceChildren(cv); cv.setAttribute('aria-label', aba === 'cerco' ? ARMC[VS.a].n + ' disparando num alvo de treino' : aba === 'inicio' ? 'Castelo do reino em 3D' : 'Modelo 3D: ' + VS.e); ro.disconnect(); ro.observe(vao); trocar(); medir(); vao.style.setProperty('--sky', aba === 'cerco' ? '#a8cbea' : BIO[aba === 'inicio' ? 'planicie' : VS.b][5]); } catch (e) { console.error(e); vao.textContent = I18N.T('Seu navegador não abriu o 3D aqui.'); }
};
VS.em = (t, g) => { VS.para = 1; tempo = t; if (g !== undefined) giro = g; pintar3(); };
ACAO.ce = (k, v) => { if (k === 'a') { VS.a = v; VS.m = 0; } else if (k === 'm') VS.m = +v; else if (k === 'alto') VS.alto = VS.alto ? 0 : 1; else if (k === 'para') VS.para = VS.para ? 0 : 1; else if (k === 'tiro') { tempo = 40; if (VS.para) { VS.para = 0; VS.uma = 1; } } suj = true; };
ACAO.es = (k, v) => { if (k === 'f') { VS.f = v; VS.e = v === 'v' ? 'castelo' : 'fortaleza'; } else if (k === 'ponte') VS.ponte = VS.ponte ? 0 : 1; else if (k === 'alto') VS.alto = VS.alto ? 0 : 1; else VS[k] = v; if (VS.e === 'deserto' && !['deserto', 'ermo'].includes(VS.b)) VS.b = 'deserto'; suj = true; };
}
