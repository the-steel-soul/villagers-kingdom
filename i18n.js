// Idiomas do site. Abre sempre em inglês; só muda quando a pessoa escolhe. O texto nasce em português e é trocado na tela pelo dicionário de lang/*.json
{
const NOMES = { en: 'English', 'pt-BR': 'Português', es: 'Español', zh: '中文', de: 'Deutsch', fr: 'Français', ja: '日本語', hi: 'हिन्दी' };
const PREF = { // começo da frase + termo
  'Ver ': ['See {}', 'Ver {}', '查看{}', '{} ansehen', 'Voir {}', '{}を見る', '{} देखें'], 'Subir ': ['Move {} up', 'Subir {}', '上移{}', '{} nach oben', 'Monter {}', '{}を上へ', '{} ऊपर करें'], 'Aumentar ': ['Increase {}', 'Aumentar {}', '增加{}', '{} erhöhen', 'Augmenter {}', '{}を増やす', '{} बढ़ाएँ'], 'Diminuir ': ['Decrease {}', 'Disminuir {}', '减少{}', '{} senken', 'Diminuer {}', '{}を減らす', '{} घटाएँ'], 'Mais ': ['More {}', 'Más {}', '增加{}', 'Mehr {}', 'Plus de {}', '{}を増やす', 'ज़्यादा {}'], 'Menos ': ['Less {}', 'Menos {}', '减少{}', 'Weniger {}', 'Moins de {}', '{}を減らす', 'कम {}'],
  'Tirar ': ['Remove {}', 'Quitar {}', '移除{}', '{} entfernen', 'Retirer {}', '{}を外す', '{} हटाएँ'], 'Vestir ': ['Put on {}', 'Poner {}', '穿上{}', '{} anlegen', 'Mettre {}', '{}を着ける', '{} पहनाएँ'], 'Pôr ': ['Add {}', 'Poner {}', '添加{}', '{} hinzufügen', 'Ajouter {}', '{}を加える', '{} लगाएँ'], 'Contratar ': ['Hire {}', 'Contratar {}', '雇佣{}', '{} anheuern', 'Engager {}', '{}を雇う', '{} को भर्ती करें'], 'Evoluir ': ['Level up {}', 'Subir de nivel a {}', '升级{}', '{} aufwerten', 'Améliorer {}', '{}を強化', '{} का स्तर बढ़ाएँ'],
  'Especial, só ': ['Special, {} only', 'Especial, solo {}', '绝技，仅限{}', 'Spezial, nur {}', 'Spécial, {} seulement', '必殺技、{}のみ', 'विशेष, सिर्फ़ {}'], 'Montado: ': ['Mounted: {}', 'Montado: {}', '骑乘：{}', 'Beritten: {}', 'Monté : {}', '騎乗：{}', 'सवार: {}'], 'Magia: ': ['Magic: {}', 'Magia: {}', '魔法：{}', 'Magie: {}', 'Magie : {}', '魔法：{}', 'जादू: {}'], 'Modelo 3D: ': ['3D model: {}', 'Modelo 3D: {}', '3D模型：{}', '3D-Modell: {}', 'Modèle 3D : {}', '3Dモデル：{}', '3D मॉडल: {}'], 'A. ': Array(7).fill('A. {}'), 'B. ': Array(7).fill('B. {}'), 'C. ': Array(7).fill('C. {}')
};
const SUFI = { ' Recruta': ['Recruit {}', '{} Recluta', '新兵{}', '{} (Rekrut)', '{} (Recrue)', '新兵{}', 'रंगरूट {}'], ' Veterano': ['Veteran {}', '{} Veterano', '老兵{}', '{} (Veteran)', '{} (Vétéran)', 'ベテラン{}', 'अनुभवी {}'], ' Elite': ['Elite {}', '{} Élite', '精英{}', '{} (Elite)', "{} d'Élite", 'エリート{}', 'एलीट {}'], ' mercenário': ['Mercenary {}', '{} mercenario', '雇佣{}', 'Söldner-{}', '{} mercenaire', '傭兵{}', 'भाड़े का {}'], ' montado': ['{}, mounted', '{} montado', '骑乘{}', '{}, beritten', '{} monté', '騎乗した{}', 'सवार {}'], ' vai inteira para o baú.': ['{} all goes to the chest.', '{} va entera al cofre.', '{}全部放入箱子。', '{} kommt ganz in die Truhe.', '{} va entièrement au coffre.', '{}は全部チェストへ。', '{} पूरा संदूक में जाता है।'], ' vai inteiro para o baú.': ['{} all goes to the chest.', '{} va entero al cofre.', '{}全部放入箱子。', '{} kommt ganz in die Truhe.', '{} va entièrement au coffre.', '{}は全部チェストへ。', '{} पूरा संदूक में जाता है।'] };
const JUNTA = { ', ': [', ', ', ', '，', ', ', ', ', '、', ', '], ': ': [': ', ': ', '：', ': ', ' : ', '：', ': '], '. ': ['. ', '. ', '。', '. ', '. ', '。', '। '], ' e ': [' and ', ' y ', '和', ' und ', ' et ', 'と', ' और '], ' contra ': [' vs. ', ' contra ', '对', ' gegen ', ' contre ', '対', ' बनाम '] };
const ORD = ['en', 'es', 'zh', 'de', 'fr', 'ja', 'hi']; const FIXO = new Set("Farmer|Courier|Rancher|Fisherman|Miner|Lumberjack|Merchant|Epic Fight|Lia|Tomé|Oto|Iara|Nina|Rosa|Davi|Caio|Bento|Jonas|II|III|IV|Fortified Village|Offline|Hamlet|Town|Fortress|Kingdom|Fixed Ballista|Mobile Ballista|Watchtower|Barracks|Castle|Gatehouse|Military Camp|Archery|Shields|Combat|Mount|Forge|Fabric|NeoForge|Bandit Camp|Mercenary Outpost|Desert Raider Camp|Warlord Tent|War Camp|Mercenary Stronghold|Curios".split('|')); let L = 'pt-BR', D = null, DL = null, K = -1; const memo = new Map(), falta = new Set();
const normal = (s) => s.replace(/\d+/g, '#'), enche = (t, s) => { const n = s.match(/\d+/g) || []; let i = 0; return t.replace(/#/g, () => n[i++] ?? '#'); };
const letra = /[A-Za-zÀ-ú]{2}/, cap = (t, f) => t.charAt(0)[f]() + t.slice(1);
function achar(s, d = 0) { // null = não sei traduzir
  if (!letra.test(s)) return s.replace(/(\d) e (?=\d)/g, (m, n) => n + JUNTA[' e '][K]); if (FIXO.has(s)) return s; const k = normal(s); if (D[k] !== undefined) return enche(D[k], s);
  const m = DL[k.toLowerCase()]; if (m !== undefined) { const a = s.charAt(0), t = enche(m, s); return K === 3 ? t : a === a.toLowerCase() ? cap(t, 'toLowerCase') : cap(t, 'toUpperCase'); }
  if (d > 4) return null;
  for (const p in PREF) if (s.startsWith(p) && s.length > p.length) { const r = achar(s.slice(p.length), d + 1); if (r !== null) return PREF[p][K].replace('{}', () => r); }
  for (const p in SUFI) if (s.endsWith(p)) { const r = achar(s.slice(0, -p.length), d + 1); if (r !== null) return SUFI[p][K].replace('{}', () => r); }
  if (s.endsWith('.')) { const r = achar(s.slice(0, -1), d + 1); if (r !== null) return r + (K === 2 || K === 5 ? '。' : K === 6 ? '।' : '.'); }
  for (const j of ['. ', ': ', ', ', ' contra ', ' e ']) { const P = s.split(j); if (P.length < 2) continue; const R = P.map((p) => achar(p, d + 1)); if (R.every((r) => r !== null)) return R.join(JUNTA[j][K]); }
  return null;
}
const T1 = (s) => { if (!D || !letra.test(s)) return s; if (memo.has(s)) return memo.get(s); const [, a, m, z] = s.match(/^(\s*)([\s\S]*?)(\s*)$/), c = m.replace(/\s+/g, ' '); let r = achar(c); if (r === null) { falta.add(normal(c)); r = c; } r = a + r + z; memo.set(s, r); return r; };
const orig = new WeakMap(), atrs = new WeakMap();
function traduz(raiz = document.body) {
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.parentElement?.closest('script,style,[translate=no]') ? 2 : 1 });
  while (w.nextNode()) { const n = w.currentNode, o = orig.get(n), pt = o && o[1] === n.data ? o[0] : n.data, t = T1(pt); if (n.data !== t) n.data = t; orig.set(n, [pt, t]); }
  for (const e of raiz.querySelectorAll('[aria-label],img[alt]')) { if (e.closest('[translate=no]')) continue; const g = atrs.get(e) || {}; for (const a of ['aria-label', 'alt']) { const v = e.getAttribute(a); if (!v) continue; const pt = g[a] && g[a][1] === v ? g[a][0] : v, t = T1(pt); if (t !== v) e.setAttribute(a, t); g[a] = [pt, t]; } atrs.set(e, g); }
}
async function mudar(l, salva = 1) {
  if (!NOMES[l]) l = 'en'; if (l !== 'pt-BR') { let d; try { d = await (await fetch('lang/' + l + '.json')).json(); } catch { document.documentElement.classList.remove('espera'); return; } D = d; DL = {}; for (const k in D) DL[k.toLowerCase()] ??= D[k]; K = ORD.indexOf(l); } else D = null;
  L = l; memo.clear(); document.documentElement.lang = l === 'zh' ? 'zh-Hans' : l; if (salva) { try { localStorage.setItem('vk-idioma', l); } catch {} const u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(null, '', u); }
  const s = document.getElementById('idioma'); if (s) s.value = l; document.title = "Steel Soul: Villager's Kingdom" + ' | ' + T1('Um mod de Minecraft feito no Brasil.').replace(/[.。।]$/, ''); traduz(); document.documentElement.classList.remove('espera');
}
const primeiro = () => { const q = new URLSearchParams(location.search).get('lang'); if (NOMES[q]) return q; try { const g = localStorage.getItem('vk-idioma'); if (NOMES[g]) return g; } catch {} return 'en'; };
self.I18N = { T: T1, traduz, mudar, primeiro, NOMES, falta, get lang() { return L; } };
}
