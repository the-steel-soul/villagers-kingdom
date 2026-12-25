// Sons do mod: tocador, ligação com as animações e aba para ouvir. Os arquivos ficam em sons/
{
const LISTA = self.SONS.grupos, POR = Object.fromEntries(LISTA.flatMap((g) => g.sons.map((s) => [s.id, s]))), Tt = (s) => self.I18N ? I18N.T(s) : s, RZ = self.RAIZ || '';
let on = 0, vol = .8; try { on = +localStorage.getItem('vk-som') || 0; vol = +(localStorage.getItem('vk-vol') ?? .8); } catch {}
let ctx, saida, vivos = 0; const buf = new Map(), ultimo = {}, quando = {}, lacos = new Map();
function motor() { if (!ctx) { ctx = new (self.AudioContext || self.webkitAudioContext)(); saida = ctx.createGain(); saida.gain.value = vol; const c = ctx.createDynamicsCompressor(); c.threshold.value = -10; c.ratio.value = 6; saida.connect(c); c.connect(ctx.destination); } if (ctx.state !== 'running') ctx.resume(); return ctx; }
const pac = new Map(), pacote = (g) => { if (!pac.has(g)) pac.set(g, fetch(RZ + 'sons/' + g + '.mp3').then((r) => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).catch((e) => { pac.delete(g); throw e; })); return pac.get(g); };
const pega = (a) => { const k = a.join(); if (!buf.has(k)) buf.set(k, pacote(a[0]).then((b) => new Promise((ok, no) => motor().decodeAudioData(b.slice(a[1], a[1] + a[2]), ok, no))).catch(() => { buf.delete(k); return null; })); return buf.get(k); };
const escolher = (s) => { let i = Math.random() * s.arq.length | 0; if (s.arq.length > 1 && i === ultimo[s.id]) i = (i + 1) % s.arq.length; ultimo[s.id] = i; return s.arq[i]; };
async function toca(id, g = 1, o = {}) { // o.forca toca mesmo desligado, o.dur corta com saída suave
  const s = POR[id]; if (!s || (!on && !o.forca)) return; const t0 = performance.now(); if (!o.forca && (t0 - (quando[id] || -99) < 45 || vivos > 18)) return; quando[id] = t0; motor(); const b = await pega(escolher(s)); if (!b || (!o.forca && performance.now() - t0 > 260 && !o.espera)) return;
  const n = ctx.createBufferSource(), v = ctx.createGain(); n.buffer = b; n.loop = !!s.laco; v.gain.value = g; n.connect(v); v.connect(saida); n.start(); vivos++; n.onended = () => { vivos--; o.fim?.(); };
  if (o.dur) { v.gain.setValueAtTime(g, ctx.currentTime + o.dur - .6); v.gain.linearRampToValueAtTime(0, ctx.currentTime + o.dur); n.stop(ctx.currentTime + o.dur); }
  return { parar() { v.gain.setTargetAtTime(0, ctx.currentTime, .05); n.stop(ctx.currentTime + .25); }, d: b.duration };
}
// ---- que som toca em cada tick de cada animação
const ARMA = { escudo: 'espada', duas: 'duas', espada: 'espada', clava: 'clava', dupla: 'machado', lanca: 'lanca', zumbi: 'mao' }, CHAO = { deserto: 'areia', neve: 'neve', pantano: 'lama' }, COURACA = { couro: 'couro', malha: 'malha', ferro: 'placa', ouro: 'placa', diamante: 'placa', netherite: 'placa' };
const FEITICO = { circulo: 'prepara', carga: 'prepara', aura: 'prepara', onda: 'solta', orbe: 'solta', lancaGelo: 'solta', vortice: 'solta', brasas: '', faisca: '', risco: '', lamina: '', subir: '', cortes: 'acerta', explosao: 'acerta', choque: 'acerta', pilar: 'acerta', raio: 'acerta', espinhos: 'acerta', nuvem: 'acerta', chuva: 'acerta', domo: '' };
const OFICIO = { farmer: [[12, 'farmer.enxada']], rancher: [[10, 'rancher.tesoura']], fisherman: [[8, 'fisherman.lanca'], [46, 'fisherman.fisga']], miner: [[12, 'miner.picareta']], lumberjack: [[12, 'lumberjack.machado']], courier: [[12, 'bau.abre'], [24, 'courier.entrega']], merchant: [[24, 'merchant.negocio']] };
const povoDe = (n, id) => id === 'esqueleto' ? 'esqueleto' : n.k === 'zumbi' ? 'zumbi' : n.g === 'm' ? 'mercenario' : n.g === 'p' ? 'pillager' : 'villager', FALA = { zumbi: { esforco: 'gemido', vitoria: 'gemido' }, esqueleto: { esforco: 'ossos', vitoria: 'ossos' } };
function eventos(n, nome, c, x) { // x: id, alvo, vila, arm, monta
  const C = c[2], E = [], p = (t, s, v = 1) => { if (POR[s]) E.push([Math.max(0, t), s, v]); }, pv = povoDe(n, x.id), fala = (t, q, v = 1) => p(t, `voz.${pv}.${FALA[pv]?.[q] || q}`, v), w = ARMA[n.k], passo = 'passo.' + (CHAO[x.vila] || 'grama'), couraca = COURACA[x.arm];
  if (n.g === 't') { if (nome === 'trabalhar') { (OFICIO[x.id] || []).forEach(([t, s]) => p(t, s)); return E; } if (nome === 'abrigar') { fala(3, 'medo'); return E; } }
  const anda = (T) => T.forEach((t) => { p(t, passo); if (couraca) p(t + .6, 'armadura.' + couraca, .8); });
  if (n.k === 'fera') {
    if (nome === 'andar' || nome === 'galope') { const d = C.d; [0, .5].forEach((f) => p(1 + d * f, 'ravager.passo')); if (nome === 'galope') p(3, 'ravager.bufo', .6); return E; }
    if (nome === 'investida') { p(2, 'ravager.bufo'); [6, 11, 18, 22, 26, 30, 33].forEach((t) => p(t, 'ravager.passo')); p(33, 'ravager.chifrada'); if (x.alvo) p(36, 'acerto.pesado'); }
    else if (nome === 'mordida') p(12, 'ravager.mordida'); else if (nome === 'chifrada') p(13, 'ravager.chifrada'); else if (nome === 'rugido') p(17, 'ravager.rugido'); else if (nome === 'empinar') { p(8, 'ravager.rugido', .7); p(34, 'pouso'); } else if (nome === 'dano') p(0, 'ravager.dor'); else if (nome === 'derrota') p(1, 'ravager.queda'); else if (nome === 'vitoria') p(2, 'ravager.rugido', .8); else if (nome === 'parado') p(10, 'ravager.bufo', .7);
    return E;
  }
  if (nome === 'andar' && !x.monta) { anda([4, 12]); return E; } if (C.correr) { anda([2, 8]); return E; }
  if (x.monta && (nome === 'andar' || nome === 'galope')) { const m = x.monta; if (nome === 'galope') { if (m === 'ravager') [2, 9, 15, 21].forEach((t) => p(t, 'ravager.passo')); else if (m === 'camelo') [2, 8, 15, 21].forEach((t) => p(t, 'camelo.passo')); else [2, 15].forEach((t) => p(t, m === 'osso' ? 'cavalo.ossos' : 'cavalo.galope')); } else [2, 8, 14, 20].forEach((t) => p(t, m === 'ravager' ? 'ravager.passo' : m === 'camelo' ? 'camelo.passo' : 'cavalo.passo', .8)); return E; }
  if (nome === 'empinar') { const m = x.monta; p(8, m === 'ravager' ? 'ravager.rugido' : m === 'camelo' ? 'camelo.voz' : m === 'zumbi' || m === 'osso' ? 'cavalo.morto' : 'cavalo.relincho'); p(36, m === 'ravager' ? 'ravager.passo' : 'cavalo.passo'); return E; }
  if (nome === 'dano') { p(0, 'acerto.mao'); fala(1, 'dor'); return E; } if (nome === 'queda') { p(0, 'acerto.pesado'); fala(1, 'dor'); p(11, 'corpo.cai'); if (couraca) p(12, 'armadura.' + couraca); return E; }
  if (nome === 'derrota') { fala(1, 'queda'); p(16, 'corpo.cai'); return E; } if (nome === 'vitoria') { fala(4, 'vitoria'); return E; } if (nome === 'parado') return E;
  const H = C.h || [], fo = C.fo || [], magia = c[0] === 'e';
  if (w) { const L = C.l || H; L.forEach((h, i) => { if (!i || h - L[i - 1] > 2) p(h - 3, 'golpe.' + w); }); } else if (C.l && H.length && !magia) p(H[0] - 3, 'golpe.mao');
  if (x.alvo && !C.t) H.forEach((h) => { p(h, w ? 'acerto.' + w : n.k === 'besta' ? 'acerto.clava' : 'acerto.mao', magia ? .7 : 1); if (fo.includes(h) && !magia) p(h, 'acerto.pesado', .8); });
  if (n.k === 'escudo' && C.l && !magia) H.filter((h) => !C.l.includes(h)).forEach((h) => p(h - 2, 'escudo.batida'));
  if (fo.length) fala(Math.max(1, fo[0] - 7), 'esforco', .9);
  (C.t || []).forEach((t, i) => { const v = x.alvo ? (x.alvo - 12) / 7 : 0;
    if (n.k === 'arco') { if (!i || t - C.t[i - 1] > 16) p(t - 12, 'arco.puxar'); p(t, 'arco.solta'); if (v > 5) p(t + 1, 'flecha.voo', .7); if (v && !magia) p(t + v, 'flecha.acerta'); } else if (n.k === 'besta') { p(t, 'besta.dispara'); if (v && !magia) p(t + v, 'virote.acerta'); if (i === C.t.length - 1 && C.d - t > 34) p(t + 18, 'besta.arma'); } else if (n.k === 'pocao') { p(t - 2, 'pocao.arremesso'); p(t + (C.perto ? 5 : 11), 'pocao.quebra'); } });
  if (magia && n.k === 'besta') H.forEach((h) => p(h - 7, 'besta.dispara')); if (nome === 'chuva') H.forEach((h) => p(h, 'flecha.acerta', .7));
  (C.i || []).forEach((t) => { if (/bloquear/.test(nome)) p(t, n.k === 'escudo' ? 'escudo.bloqueio' : 'aparar.haste'); else if (nome === 'domo') { p(t, 'magia.luz.solta', .8); p(t, 'escudo.metal', .5); } else if (/haste|firmar/.test(nome)) p(t, 'aparar.haste'); else if (C.ap) p(t, n.k === 'escudo' ? 'escudo.metal' : 'aparar'); else if (nome === 'cambalear') { p(t, 'acerto.mao'); fala(t + 1, 'dor'); } else p(t - 1, 'desvio'); });
  if (nome === 'esquivar' || (n.k === 'besta' && nome === 'ajoelhado')) p(6, 'rolar'); if (nome === 'domo') p(15, 'magia.luz.acerta', .7); if (nome === 'investida' && n.k === 'escudo') p(8, passo); if (nome === 'furia') { fala(22, 'vitoria'); if (n.g === 'm') p(23, 'voz.mercenario.grito'); }
  const ja = {}; [...(C.fx || [])].sort((a, b) => a.t - b.t).forEach((f) => { if (f.f === 'poeira') { p(f.t, f.r > 13 ? 'pouso' : 'pulo', f.r > 13 ? .8 : .6); return; } if (f.fixo) { if (!ja.fixo) p(f.t, 'magia.terra.acerta', .55); ja.fixo = 1; return; } const q = FEITICO[f.f]; if (!q || !f.el) return; const k = f.el + q; if (q === 'prepara' && ja[k] !== undefined) return; if (ja[k] !== undefined && f.t - ja[k] < 6) return; ja[k] = f.t; p(f.t, `magia.${f.el}.${q}`); });
  return E;
}
const memo = new Map();
function quadro(n, nome, t, x) { // chamado a cada quadro com o tick atual
  if (!on) { n.sq = null; return; } const c = clipesDe(n.k)[nome]; if (!c) return; const k = [n.k, n.g, nome, x.id, x.alvo | 0, x.vila, x.arm, x.monta, c[2].d].join(); let E = memo.get(k);
  if (!E) { E = eventos(n, nome, c, x); memo.set(k, E); for (const [, s] of E) POR[s].arq.forEach(pega); }
  const u = n.sq, a = u && u[0] === k && t >= u[1] ? u[1] : t < 8 ? -1 : t; n.sq = [k, t]; if (t - a > 9) return; for (const [q, s, v] of E) if (q > a && q <= t) toca(s, v);
}
// ---- botão que liga, sempre à vista
const bt = document.createElement('button'); bt.type = 'button'; bt.id = 'somb'; document.body.append(bt);
function rotulo() { bt.textContent = Tt(on ? 'Som ligado' : 'Ligar o som'); bt.setAttribute('aria-pressed', !!on); const b = document.getElementById('som-chave'); if (b) { b.textContent = bt.textContent; b.setAttribute('aria-pressed', !!on); } }
function ligar(v) { on = v; try { localStorage.setItem('vk-som', v); } catch {} if (v) { motor(); ['ui.clique', 'ui.aba', 'ui.abre'].forEach((i) => POR[i].arq.forEach(pega)); toca('ui.clique', 1, { espera: 1 }); } else for (const l of lacos.values()) l.parar(); rotulo(); }
bt.onclick = () => ligar(on ? 0 : 1);
if (on) addEventListener('pointerdown', () => motor(), { once: true });
document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : ctx.resume(); });
// ---- cliques das telas
const ORD = ['seguir', 'ficar', 'patrulhar', 'defender', 'atacar', 'recuar', 'montar', 'desmontar'], LUGAR = { vila: 'ambiente.vila', quartel: 'ambiente.quartel', castelo: 'ambiente.castelo', portao: 'portao', militar: 'fogueira', bando: 'fogueira', posto: 'ambiente.mercenario', deserto: 'camelo.voz', senhor: 'trompa.mercenario', guerra: 'tambor.guerra', fortaleza: 'ambiente.mercenario', torre: 'estandarte.vento' };
let fundo; const curto = (id, d = 4) => { fundo?.then((f) => f?.parar?.()).catch?.(() => {}); fundo = toca(id, 1, { dur: POR[id]?.laco ? d : 0, espera: 1 }); };
document.addEventListener('click', (e) => { // antes da tela mudar
  const b = e.target.closest('button'); if (!on || !b || b === bt || b.closest('#sons') && !b.dataset.a?.startsWith('aba')) return; const a = (b.dataset.a || '').split('|'), [f, k, v] = a, tx = b.dataset.a ? b.textContent.trim() : '', T = (s) => toca(s, 1, { espera: 1 });
  if (b.disabled) return; if (b.getAttribute('role') === 'tab' || f === 'aba') return T('ui.aba'); if (tx === '+') return T('ui.mais'); if (tx === '-') return T('ui.menos');
  if (f === 'tela') { if (k === 'alerta') { T('alerta.sino'); return setTimeout(() => T('trompa.mercenario'), 1700); } return T('ui.abre'); } if (f === 'recr') return T('ui.abre');
  if (f === 'rec' && k === 'ok') { T(ST.rec.nv > 1 ? 'ui.elite' : ST.rec.nv ? 'ui.nivel' : 'ui.contrato'); return T('esmeralda'); }
  if (f === 'con' && k === 'p') { if (v === '2') { T('esmeralda'); return T('ui.contrato'); } return T({ 1: 'voz.villager.sim', 9: 'voz.villager.nao', 3: 'cama' }[v] || 'ui.fecha'); } if (f === 'con') return T('voz.villager.oi'); if (f === 'evo' && k !== 't') { T('esmeralda'); return T('ui.nivel'); }
  if (f === 'eq') return T(k === 'q' ? 'ui.clique' : k === 'p' || k === 'arm' ? 'vestir' : 'ui.slot'); if (f === 'ord' && k === 'o') return T('ordem.' + ORD[+v]); if (f === 'ale') return T('ordem.' + ['seguir', 'ficar', 'defender', 'atacar', 'recuar'][+v]); if (f === 'ord' && k === 'f') return T('formacao');
  if (f === 'est') return T(k === 'pronto' ? 'estandarte.finca' : 'ui.camada'); if (f === 'mer' && k !== 'nv') return T('merchant.negocio'); if ((f === 'mer' || f === 'ent') && k === 'nv') return T(['ui.clique', 'cavalo.bufo', 'cavalo.relincho'][+v]);
  if (f === 'ter') { if (k === 'est') return T('reino.nivel'); if (k === 'rel') return T(/Guerra/.test(v) ? 'territorio.guerra' : /Aliado/.test(v) ? 'territorio.alianca' : 'ui.clique'); if (k === 'm' || k === 'novo') return T('ui.clique'); const antes = TR.d.join(), es = JSON.stringify(TR.cerco); return setTimeout(() => T(TR.d.join() !== antes ? (TR.m === 'soltar' ? 'territorio.perde' : 'estandarte.finca') : JSON.stringify(TR.cerco) !== es ? 'aparar' : 'ui.erro'), 0) && 0; }
  if (f === 'ce') return k === 'a' ? (T('balista.gira'), v === 'movel' && curto('balista.rodas', 3)) : T('ui.clique'); if (f === 'cer') return T(k === 'a' ? 'balista.gira' : 'ui.slot'); if (f === 'es') { if (k === 'ponte') return T(VISTA.ponte ? 'ponte.sobe' : 'ponte.desce'); if (k === 'e' && LUGAR[v]) return curto(LUGAR[v]); }
  T('ui.clique');
}, true);
// ---- balista 3D
let tc = 0; function balista(t, movel, imp) { if (!on) { tc = t; return; } const a = t >= tc ? tc : -1; if (t - a < 12) for (const [q, s] of [[1, 'balista.gira'], [9, 'balista.tensiona'], [41, 'balista.carrega'], [58, 'balista.dispara'], [59, 'balista.voo'], [imp, 'balista.acerta']]) if (q > a && q <= t) toca(s); tc = t; }
// ---- aba para ouvir
let fila = 0; const marca = (id, v) => document.querySelectorAll(`#sons [data-som="${id}"]`).forEach((b) => { b.classList.toggle('toca', v); b.setAttribute('aria-pressed', v); });
async function ouvir(id) { if (lacos.has(id)) { lacos.get(id).parar(); lacos.delete(id); marca(id, false); return; } const s = POR[id]; if (s.laco) for (const [k, l] of lacos) { l.parar(); lacos.delete(k); marca(k, false); } marca(id, true); const h = await toca(id, 1, { forca: 1, fim: () => { if (!s.laco || !lacos.has(id)) marca(id, false); } }); if (!h) return marca(id, false); if (s.laco) lacos.set(id, h); return h; }
async function grupoTodo(g, b) { const meu = ++fila; if (b.getAttribute('aria-pressed') === 'true') { b.setAttribute('aria-pressed', false); b.textContent = Tt('Ouvir o grupo'); return; } document.querySelectorAll('#sons [data-grupo]').forEach((x) => { x.setAttribute('aria-pressed', x === b); x.textContent = Tt(x === b ? 'Parar' : 'Ouvir o grupo'); });
  for (const s of LISTA.find((x) => x.id === g).sons) { if (meu !== fila) return; const h = await ouvir(s.id); await new Promise((r) => setTimeout(r, Math.min(3200, (h?.d || .2) * 1000) + 220)); if (s.laco && lacos.has(s.id)) await ouvir(s.id); } if (meu === fila) { b.setAttribute('aria-pressed', false); b.textContent = Tt('Ouvir o grupo'); } }
self.sonsHTML = () => `<section class="pn"><h2>Sons do mod</h2><p>${Object.keys(POR).length} sons. No jogo, o mod usa os sons do próprio Minecraft, com o nome em cada botão.</p><p>Aqui no navegador toca uma prévia nossa, parecida.</p><div class="fila"><button type="button" id="som-chave" aria-pressed="${!!on}">${on ? 'Som ligado' : 'Ligar o som'}</button><label class="vol"><span>Volume</span><input type="range" id="som-vol" min="0" max="100" value="${Math.round(vol * 100)}"></label></div><p class="nota">Com o som ligado, as animações, as telas e a balista também tocam.</p></section>` + LISTA.map((g) => `<section class="pn"><h2>${g.nome}</h2><p>${g.quando}</p><div class="fila"><button type="button" data-grupo="${g.id}" aria-pressed="false">Ouvir o grupo</button></div><div class="sons">${g.sons.map((s) => `<button type="button" data-som="${s.id}" aria-pressed="${lacos.has(s.id)}"${lacos.has(s.id) ? ' class="toca"' : ''}><i aria-hidden="true"></i><span>${s.nome}<small translate="no">${s.mc}</small></span></button>`).join('')}</div></section>`).join('');
document.addEventListener('click', (e) => { const b = e.target.closest('#sons button'); if (!b) return; if (b.id === 'som-chave') ligar(on ? 0 : 1); else if (b.dataset.som) { ouvir(b.dataset.som); } else if (b.dataset.grupo) grupoTodo(b.dataset.grupo, b); });
document.addEventListener('input', (e) => { if (e.target.id !== 'som-vol') return; vol = e.target.value / 100; if (saida) saida.gain.value = vol; try { localStorage.setItem('vk-vol', vol); } catch {} });
const sair = () => { fila++; for (const l of lacos.values()) l.parar(); lacos.clear(); };
self.SOM = { quadro, toca, balista, ligar, eventos, POR, rotulo, sair, get on() { return on; }, get vivos() { return vivos; }, pega }; rotulo();
}
