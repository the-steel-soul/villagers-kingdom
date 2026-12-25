// Elenco: cada personagem tem 3 versões. Troque aqui para criar outra.
const METAIS = {
  aco: { c: '#a3a8a8', p: '' }, escuro: { c: '#565b62', p: '' }, noite: { c: '#494454', p: '' }, bruto: { c: '#6a6f70', p: '' },
  couro: { c: '#8a5a3a', p: 'couro' }, malha: { c: '#9a9e9e', p: 'malha' }, ferro: { c: '#b2b8b9', p: '' }, ouro: { c: '#e2bd3c', p: '' }, diamante: { c: '#52cfc6', p: '' }, netherite: { c: '#4d464b', p: '' }
};
const ARMADURAS = [['', 'Só roupa', '#a86a4a'], ['couro', 'Couro', '#8a5a3a'], ['malha', 'Malha', '#7d8181'], ['ferro', 'Ferro', '#b2b8b9'], ['ouro', 'Ouro', '#e2bd3c'], ['diamante', 'Diamante', '#52cfc6'], ['netherite', 'Netherite', '#4d464b']];
const FIOARM = { couro: '#c9a468', malha: '#8a9094', ferro: '#c9a03a', ouro: '#fff0a8', diamante: '#d8f7f2', netherite: '#c08a4a' };
const VILAS = { // m principal, s destaque, tr barra, ca calça, bo bota, céu, chão
  planicie: ['Planície', '#71544d', '#6b7440', '#bca07a', '#54423a', '#3c2a23', '#a8cbea', '#7ba750', '#83603f', '#dcc79a'],
  deserto: ['Deserto', '#cf9f66', '#a9531f', '#ecd0a0', '#8f6a45', '#5e4236', '#bcd3e0', '#d9c894', '#c9b67f', '#efd9a6'],
  taiga: ['Taiga', '#5f4034', '#4d5d4a', '#cfc4a0', '#41332d', '#2a211f', '#a9c3cf', '#6f8f5e', '#6b4c33', '#cbb58e'],
  neve: ['Neve', '#54788a', '#33506a', '#d3c9a8', '#3f4d58', '#38302d', '#c3d6e4', '#eef3f4', '#83603f', '#e4e3dc'],
  savana: ['Savana', '#8a2c2b', '#c08a3a', '#d6b877', '#5e4236', '#3c2a23', '#c6d2cf', '#b5a552', '#83603f', '#dfb878'],
  selva: ['Selva', '#5c7440', '#c79a36', '#dfc680', '#4d3a28', '#35251f', '#a5d0dc', '#5b9e3a', '#83603f', '#d0c88a'],
  pantano: ['Pântano', '#4f3a62', '#556b34', '#8f8a5a', '#33293a', '#241d24', '#a9b9ae', '#6b7a45', '#5f4a38', '#b3a888']
};
const ALMA = '#5fdfe6', BRASA = '#ff8a3a', ROXO = '#b678ff', FIO = '#c9a03a';
// roupa é ornamento: pano, couro e pele. A proteção vem da armadura do jogo
const LAT = '#b08f45';
const so = (o) => ({ M: 'couro', fio: LAT, br: LAT, ...o });
const tr1 = (o) => ({ M: 'aco', fio: FIO, br: '#ffd27a', ...o });
const mestre = (o) => ({ M: 'ouro', fio: '#d0a840', br: '#d0a840', barba: '#b9b2a4', ...o });
const me = (o) => ({ M: 'couro', fio: '#6b5a44', br: '#6b5a44', olho: '#b0342c', pele: '#a47c68', ...o });
// pano do Saqueador: vermelho ou preto
const PANO = [['#7d2f39', '#5c232b'], ['#343137', '#232126']];
// mercenário: g a classe, tv o nível. Pele cinza e pano da patente em todos
const mc = (g, tv, o = {}) => ({ M: 'couro', grade: g, tv, torso: 'merc', pele: '#8b878e', m: ['#5b4137', '#3f393b', '#48454a'][tv - 1], s: ['#a08459', '#6b7340', '#7d2236'][tv - 1], tr: ['#80673f', '#565c33', '#b98a4a'][tv - 1], couro: ['#80553a', '#6d4b38', '#5a4034'][tv - 1], co: ['#80553a', '#6d4b38', '#5a4034'][tv - 1], ca: ['#4b3a33', '#39353a', '#3b373d'][tv - 1], bo: '#6b4a3a', fio: tv > 2 ? '#b98a4a' : '#a8a39e', br: '#a8a39e', cicatriz: tv === 2 ? 1 : 0, omb: tv > 2 ? 'acoD' : 'trapo', cab: tv > 2 ? 'elmoM' : '', ...o });
// militar: a cor vem do estandarte do jogador, o pano claro vem da vila de origem
const mi = (g, tv, o = {}) => ({ M: 'couro', grade: g, tv, mil: 1, torso: 'mil', couro: '#6b4630', co: '#6b4630', fio: tv > 2 ? '#c79a55' : '#a8a5a2', br: '#a8a5a2', omb: 'golaV', ...o });
const cor = (m, s, tr, ca, bo) => ({ m, s, tr, ca, bo });
const NV = { s: ['Recruta', 'Veterano', 'Elite'], t: ['Simples', 'Estrada', 'Mestre'], m: ['Saqueador', 'Selvagem', 'Chefe'] };
const ELENCO = [
  { id: 'paladino', n: 'Paladino', g: 's', k: 'escudo', d: 'Segura a linha e protege aliados', v: [
    mi('paladino', 1, { cab: 'gorroV', r: 'espada', esc: 'band' }),
    mi('paladino', 2, { cab: 'elmoV', r: 'machado', esc: 'band', barba: '#4a3020' }),
    mi('paladino', 3, { cab: 'elmoV', r: 'espada', esc: 'band', cos: 'capaB' })] },
  { id: 'espadachim', n: 'Espadachim', g: 's', k: 'duas', alt: [{ n: 'Duas mãos', k: 'duas', r: 'montante' }, { n: 'Uma mão', k: 'espada', r: 'espada' }], d: 'Duas mãos bate amplo, uma mão bate rápido', v: [
    mi('espadachim', 1, { cab: 'gorroV', r: 'montante' }),
    mi('espadachim', 2, { cab: 'elmoR', r: 'montante', bracoA: 1, cicatriz: 1 }),
    mi('espadachim', 3, { cab: 'elmoR', r: 'montante', bracoA: 1, cos: 'capaB' })] },
  { id: 'barbaro', n: 'Bárbaro', g: 's', k: 'duas', alt: [{ n: 'Machado' }, { n: 'Clava', k: 'clava', r: 'maca', l: 0 }], d: 'Avança e bate pesado', v: [
    mi('barbaro', 1, { r: 'machadao', barba: '#6b3a1e', bol: 1 }),
    mi('barbaro', 2, { cab: 'elmoV', r: 'machadao', barba: '#6b3a1e', manto: 1, bol: 1 }),
    mi('barbaro', 3, { cab: 'elmoV', k: 'dupla', r: 'machado', l: 'machado', barba: '#6b3a1e', manto: 1, bol: 1 })] },
  { id: 'arqueiro', n: 'Arqueiro', g: 's', k: 'arco', d: 'Atira de longe e se move muito', v: [
    mi('arqueiro', 1, { cab: 'capuzV', cos: 'aljava', arco: { r: 8 }, bol: 1 }),
    mi('arqueiro', 2, { cab: 'capuzV', cos: 'aljava', arco: { r: 8 }, bol: 1, barba: '#4a3020' }),
    mi('arqueiro', 3, { cab: 'capuzV', cos: 'capaBA', arco: { r: 9 }, bol: 1 })] },
  { id: 'besteiro', n: 'Besteiro', g: 's', k: 'besta', d: 'Um tiro forte, depois recarrega', v: [
    mi('besteiro', 1, { cab: 'gorroV', cos: 'aljava', r: 'normal', bol: 1 }),
    mi('besteiro', 2, { cab: 'elmoR', cos: 'aljava', r: 'normal', bol: 1, barba: '#4a3020' }),
    mi('besteiro', 3, { cab: 'elmoR', cos: 'capaBA', r: 'normal', bol: 1 })] },
  { id: 'lanceiro', n: 'Lanceiro', g: 's', k: 'lanca', d: 'Alcance médio, bom contra montaria', v: [
    mi('lanceiro', 1, { cab: 'gorroV', r: 'lanca' }),
    mi('lanceiro', 2, { cab: 'elmoV', nuca: 1, r: 'lanca' }),
    mi('lanceiro', 3, { cab: 'elmoV', nuca: 1, r: 'lanca', cos: 'capaB' })] },
  { id: 'alquimista', n: 'Alquimista', g: 's', k: 'pocao', d: 'Cura aliados e enfraquece inimigos', v: [
    mi('alquimista', 1, { cab: 'gorroV', r: 'frasco', bol: 2 }),
    mi('alquimista', 2, { cab: 'capuzV', r: 'frasco', bol: 2, barba: '#b9b2a4' }),
    mi('alquimista', 3, { cab: 'capuzV', r: 'frasco', bol: 2, cos: 'capaB' })] },

  { id: 'farmer', n: 'Farmer', g: 't', k: 'ferramenta', d: 'Planta, colhe e processa', po: ['#c4a653', '#6d8a3a'], v: [
    tr1({ ...cor('#71544d', '#b9a67c', '#c9bb96', '#54423a', '#3c2a23'), manga: '#c9bb96', torso: 'avental', cab: 'palha', r: 'enxada' }),
    tr1({ ...cor('#5d6e3a', '#8a6a4a', '#cfc4a0', '#6b5a44', '#3c2a23'), torso: 'macacao', cab: 'bandana', r: 'foice', cos: 'cesto', barba: '#4a3020', faixa: 1 }),
    mestre({ ...cor('#4d5d3a', '#c9b45a', '#e0bb4a', '#54423a', '#35251f'), torso: 'avental', cab: 'palhaMestre', omb: 'manto', r: 'forcado', cos: 'cesto' })] },
  { id: 'rancher', n: 'Rancher', g: 't', k: 'ferramenta', d: 'Cria os animais e guarda a carne', po: ['#d8cdb0', '#a8564a'], v: [
    tr1({ ...cor('#7a4a3c', '#d9d2c2', '#cfc4a0', '#54423a', '#3c2a23'), torso: 'avental', mancha: '#93372a', cab: 'gorro', g: '#d9d2c2', g2: '#b9b2a4', r: 'cutelo', braco: 'luva' }),
    tr1({ ...cor('#8f6a45', '#46505a', '#cfc4a0', '#46505a', '#4b2f22'), torso: 'macacao', cab: 'couroAba', omb: 'cachecol', r: 'forcado', barba: '#6b4a2a', braco: 'luva' }),
    mestre({ ...cor('#5e4030', '#a83a2c', '#e0bb4a', '#41332d', '#2a211f'), torso: 'robe', cab: 'couroAba', omb: 'pelo', pl: '#d8cdb0', r: 'cajadoPastor', cos: 'capaCurta' })] },
  { id: 'fisherman', n: 'Fisherman', g: 't', k: 'vara', d: 'Pesca e separa peixe de tesouro', po: ['#8fc3e0', '#d8f0fa'], v: [
    tr1({ ...cor('#b98a2a', '#8a6420', '#d9b45a', '#46505a', '#2f3a42'), torso: 'suspensorio', cab: 'oleado', r: 'vara' }),
    tr1({ ...cor('#3f5a6b', '#cfc4a0', '#cfc4a0', '#41464c', '#2a2f35'), torso: 'macacao', cab: 'gorro', g: '#8a2c2b', g2: '#b5564a', r: 'arpao', cos: 'barril', barba: '#b9b2a4' }),
    mestre({ ...cor('#26364a', '#e6e2d4', '#e0bb4a', '#e0dccb', '#1e232b'), torso: 'suspensorio', cab: 'capitao', r: 'tridente', M: 'diamante', cos: 'meiaCapa' })] },
  { id: 'miner', n: 'Miner', g: 't', k: 'ferramenta', d: 'Escava a mina de verdade', po: ['#8b8b88', '#5fdfe6'], v: [
    tr1({ ...cor('#7d6a52', '#46505a', '#cfc4a0', '#46505a', '#2f2622'), torso: 'macacao', cab: 'mineiro', r: 'picareta', braco: 'luva' }),
    tr1({ ...cor('#5e4a40', '#6b4a2a', '#8a7560', '#41332d', '#2a211f'), torso: 'macacao', cab: 'bandana', omb: 'cachecol', r: 'marreta', cos: 'minerio', barba: '#2f2622', braco: 'nu' }),
    mestre({ ...cor('#46505a', '#6e4a30', '#e0bb4a', '#33383d', '#211c1a'), torso: 'brigantina', cab: 'mineiro', omb: 'cachecol', r: 'picareta', cos: 'minerio', M: 'diamante', braco: 'luva' })] },
  { id: 'lumberjack', n: 'Lumberjack', g: 't', k: 'ferramenta', d: 'Derruba a árvore inteira', po: ['#b48f56', '#4c7a30'], v: [
    tr1({ ...cor('#8f342c', '#8f342c', '#cfc4a0', '#46505a', '#33241f'), torso: 'xadrez', cab: 'gorro', r: 'machado', barba: '#4a3020', braco: 'luva' }),
    tr1({ ...cor('#3f5f4a', '#3f5f4a', '#cfc4a0', '#54423a', '#33241f'), torso: 'xadrez', cab: 'ushanka', r: 'serra', cos: 'toras', barba: '#8a4a22', braco: 'luva' }),
    mestre({ ...cor('#5e4030', '#4d5d3a', '#e0bb4a', '#41332d', '#2a211f'), torso: 'colete', cab: 'galhada', omb: 'pelo', pl: '#8a7560', r: 'machado', M: 'diamante', cos: 'capaRasgada', braco: 'couro' })] },
  { id: 'courier', n: 'Courier', g: 't', k: 'entrega', d: 'Nitwit que leva tudo a pé', po: ['#cfc4a0', '#17b050'], v: [
    tr1({ ...cor('#607a50', '#cfc4a0', '#4a5f3e', '#54483a', '#4b2f22'), torso: 'suspensorio', cab: 'carteiro', cos: 'mochila', r: 'carta' }),
    tr1({ ...cor('#4a5f3e', '#8a6a4a', '#8a7560', '#46403a', '#33241f'), torso: 'colete', cab: 'capuz', omb: 'cachecol', cos: 'mochilao', r: 'bengala', barba: '#4a3020', faixa: 1 }),
    mestre({ ...cor('#3f6b4a', '#c79a36', '#e0bb4a', '#3c3a30', '#2a211f'), torso: 'suspensorio', cab: 'pena', omb: 'manto', cos: 'bolsa', r: 'carta', l: 'lanterna' })] },
  { id: 'merchant', n: 'Merchant', g: 't', k: 'entrega', d: 'Mercador que faz a rota', po: ['#e8c33a', '#3fe684'], v: [
    tr1({ ...cor('#3f5f8a', '#b5a06a', '#c9a03a', '#33415a', '#2a2f3a'), torso: 'robe', cab: 'capuz', cos: 'mochila', r: 'moedas' }),
    tr1({ ...cor('#6b4a78', '#c79a36', '#dfc680', '#46385a', '#2f2622'), torso: 'robe', cab: 'turbante', omb: 'cachecol', cos: 'tapetes', r: 'lanterna', barba: '#332411' }),
    mestre({ ...cor('#26324f', '#8a2c3b', '#e0bb4a', '#1f2638', '#1b1a20'), torso: 'robe', cab: 'chapeuMercador', omb: 'manto', cos: 'bau', r: 'balanca' })] },

  { id: 'mescudo', n: 'Escudeiro mercenário', g: 'm', k: 'escudo', d: 'Fecha a linha com escudo roubado', v: [
    mc('escudeiro', 1, { r: 'espada', esc: '' }),
    mc('escudeiro', 2, { omb: 'espinho', tas: 1, r: 'machado', esc: 'faixa' }),
    mc('escudeiro', 3, { r: 'espada', esc: 'faixa' })] },
  { id: 'mespada', n: 'Espadachim mercenário', g: 'm', k: 'duas', alt: [{ n: 'Duas mãos', k: 'duas', r: 'montante' }, { n: 'Uma mão', k: 'espada', r: 'espada' }], d: 'Duelista de aluguel', v: [
    mc('espadachim', 1, { tas: 1, r: 'montante' }),
    mc('espadachim', 2, { tas: 1, r: 'montante', cos: 'capaT' }),
    mc('espadachim', 3, { tas: 1, r: 'montante', cos: 'capaT' })] },
  { id: 'bruto', n: 'Bruto mercenário', g: 'm', k: 'duas', alt: [{ n: 'Machado' }, { n: 'Clava', k: 'clava', r: 'maca', l: 0 }], d: 'Peito aberto, bate pesado', v: [
    mc('bruto', 1, { cab: 'faixaM', r: 'machadao' }),
    mc('bruto', 2, { cab: 'faixaM', r: 'machadao' }),
    mc('bruto', 3, { k: 'dupla', r: 'machado', l: 'machado', sp: 1 })] },
  { id: 'saqueador', n: 'Arqueiro mercenário', g: 'm', k: 'arco', d: 'Atira do mato e some', v: [
    mc('arqueiro', 1, { cab: 'capuzT', cos: 'aljava', arco: { r: 8 } }),
    mc('arqueiro', 2, { cab: 'capuzT', cos: 'aljava', arco: { r: 8 } }),
    mc('arqueiro', 3, { cos: 'aljava', arco: { r: 9 } })] },
  { id: 'mbesta', n: 'Besteiro mercenário', g: 'm', k: 'besta', d: 'Emboscada de longe, tiro pesado', v: [
    mc('besteiro', 1, { cos: 'aljava', r: 'normal', bol: 1 }),
    mc('besteiro', 2, { cos: 'aljava', r: 'normal', bol: 1 }),
    mc('besteiro', 3, { cos: 'aljava', r: 'normal', bol: 1, sp: 1 })] },
  { id: 'cavaleiro', n: 'Lanceiro mercenário', g: 'm', k: 'lanca', d: 'Lança comprida, luta montado ou a pé', v: [
    mc('lanceiro', 1, { cab: 'meioElmo', tas: 1, r: 'lanca', longa: 1 }),
    mc('lanceiro', 2, { cab: 'elmoR', tas: 1, r: 'lanca', longa: 1 }),
    mc('lanceiro', 3, { r: 'lanca', longa: 1 })] },
  { id: 'malq', n: 'Alquimista mercenário', g: 'm', k: 'pocao', d: 'Veneno e fogo contra a vila', v: [
    mc('alquimista', 1, { cab: 'capuzT', r: 'frasco', longa: 1, bol: 2 }),
    mc('alquimista', 2, { cab: 'capuzT', r: 'frasco', longa: 1, bol: 2, cos: 'capaT' }),
    mc('alquimista', 3, { cab: 'capuzT', r: 'frasco', longa: 1, bol: 2, cos: 'capaT' })] },
  { id: 'capitao', n: 'Capitão mercenário', g: 'm', k: 'escudo', d: 'Líder do grupo, vem na última onda', v: [
    mc('capitao', 1, { r: 'espada', esc: '', cos: 'capaT' }),
    mc('capitao', 2, { r: 'machado', esc: 'cruz', cos: 'capaT' }),
    mc('capitao', 3, { r: 'espada', esc: 'cruz', cos: 'capaT', cap: 1 })] },

  { id: 'zumbi', n: 'Zumbi', g: 'z', k: 'zumbi', nv: ['Comum', 'Do deserto', 'Líder'], d: 'Ataca à noite, a pé ou montado', v: [
    { mob: { tipo: 'zumbi', pele: '#6b9455', camisa: '#4a7f86', calca: '#474570' } }, { mob: { tipo: 'zumbi', pele: '#a08a64', camisa: '#7a6844', calca: '#5c4d34' } }, { mob: { tipo: 'zumbi', pele: '#577a4a', camisa: '#6e2f2b', calca: '#38332f' }, r: 'espada', cos: 'capaRasgada', s: '#4a2424', fio: '#6b5a44' }] },
  { id: 'esqueleto', n: 'Esqueleto', g: 'z', k: 'arco', nv: ['Comum', 'Da neve', 'Do pântano'], d: 'Arqueiro da noite, no cavalo esqueleto', v: [
    { mob: { tipo: 'osso', pele: '#c9c8c0' }, arco: { r: 8 } }, { mob: { tipo: 'osso', pele: '#b4c0c2', manto: '#5f7c88' }, arco: { r: 8 } }, { mob: { tipo: 'osso', pele: '#aab488', manto: '#5d6a3c', musgo: 1 }, arco: { r: 8 } }] },
  { id: 'pillager', n: 'Pillager', g: 'p', k: 'besta', nv: ['Comum', 'Batedor', 'Capitão'], d: 'Atira de besta, a pé ou no Ravager', v: [
    me({ ...cor('#3f4a4c', '#5b4a3c', '#4c4038', '#33393b', '#22201f'), pele: '#97a09c', olho: '#3a5a4a', torso: 'colete', r: 'normal', cabelo: '#2a2b2c' }), me({ ...cor('#4a5254', '#6b4a2a', '#5b4a3c', '#33393b', '#22201f'), pele: '#8f9894', olho: '#3a5a4a', torso: 'brigantina', cos: 'aljava', cab: 'bandana', r: 'normal', cicatriz: 1 }), me({ ...cor('#2f3638', '#7d1f24', '#8a6a3c', '#2a2f31', '#1a1918'), pele: '#97a09c', olho: '#3a5a4a', torso: 'colete', cos: 'capaCurta', cab: 'capuz', r: 'normal', braco: 'couro' })] },
  { id: 'ravager', n: 'Ravager', g: 'p', k: 'fera', nv: ['Solto', 'Selado', 'De guerra'], d: 'Fera pesada, arranca plantação e portão', v: [{}, {}, {}] }
];
const CORTE = ['foice', 'cutelo', 'serra']; // lâmina virada para a frente
const nomeV = (c, i) => (c.nv || NV[c.g])[i], mau = (g) => 'mzp'.includes(g);
const FERRAMENTA = ['machado', 'picareta', 'enxada']; // estas usam o desenho de item do jogo
const tipo = (c, i) => (c.alt && c.alt[c.mao || 0].k) || c.v[i].k || c.k;
function montar(ch, i, vila, arm, sl = {}, mon = 0) {
  if (ch.k === 'fera') { const n = { r: grp(), k: 'fera', g: ch.g, id: ch.id, fera: 1, panos: [], po: ['#cfc9b8', '#8a7a62'], tiros: [] }; vestirMontaria(n, ch, i, vila, sl.p ? arm : ''); prepararFx(n); return n; }
  const v = ch.alt ? { ...ch.v[i], ...ch.alt[ch.mao || 0], n: 0 } : ch.v[i], V = VILAS[vila], sold = ch.g === 's';
  let p = sold ? { m: V[1], s: V[2], tr: V[3], ca: V[4], bo: V[5] } : { m: v.m || '#4a4238', s: v.s || '#8a8578', tr: v.tr || '#6b5a44', ca: v.ca || '#3b2f2a', bo: v.bo || '#22201f' };
  if (v.tv === 1 && !v.mil) { const c = PANO[(ch.pano || 0) % 2]; p.s = c[0]; p.tr = c[1]; }
  if (v.mil) { const B = corB(); p = { m: V[9], s: B, tr: V[9], ca: corHex(S(B, .55)), bo: '#6e4730' }; }
  if (sold && v.inv) p = { ...p, m: corHex(S(p.s, .88)), s: V[1] };
  if (sold && v.dark) p = { ...p, m: corHex(S(p.m, .66)), ca: corHex(S(p.ca, .77)), bo: '#241d24', tr: LAT };
  const M = METAIS[v.M || 'couro'], o = { ...p, metal: M, fio: v.fio, brilho: v.br, torso: v.torso }, on = arm ? sl : {};
  for (const k of ['braco', 'greva', 'faixa', 'barba', 'cabelo', 'pintura', 'cicatriz', 'olho', 'pele', 'manga', 'frascos', 'mancha', 'grade', 'tv', 'couro']) if (v[k]) o[k] = v[k];
  if (ch.k === 'pocao') { o.brilho = '#d8332c'; }
  if (on.l) o.curta = 1;
  const n = v.mob ? humano(v) : boneco(o), q = { ...p, M, fio: v.fio || '#6b5a44', br: v.br || '#6b5a44', acende: 0, co: v.co, tv: v.tv, sp: v.sp, cap: v.cap, bol: v.bol, longa: v.longa, mil: v.mil, grade: v.grade, nuca: v.nuca, manto: v.manto, bracoA: v.bracoA, umLado: v.umLado, tas: v.tas, pl: v.pl, g: v.g || p.m, g2: v.g2 || p.tr };
  if (v.mil) trajeV(n, q, on); else if (v.tv) traje(n, q, on);
  if (!on.c) CAB[v.cab]?.(n, q); // capacete cobre chapéu e capuz
  if (!on.p || v.omb === 'cachecol') OMB[v.omb]?.(n, q); // peitoral cobre manto e pele
  COS[v.cos]?.(n, q);
  if (arm) { armadura(n, METAIS[arm], on); if (on.p) for (const c of n.panos) c.position.z -= .9; }
  n.k = tipo(ch, i); n.g = ch.g; n.br = v.br; n.id = ch.id; n.po = ch.po || (n.k === 'pocao' ? ['#d8332c', '#ff8a80'] : ['#e6e0cc', '#b9b09a']);
  const AM = METAIS[!arm || arm === 'couro' || arm === 'malha' ? 'ferro' : arm], w = { ...q, M: ch.g === 't' ? METAIS[v.M === 'couro' ? 'ferro' : v.M] : AM };
  const arma = (r) => { const a = n.k === 'besta' ? BES[r](w) : r === 'frasco' ? IT.frasco('#d8332c') : (ch.g !== 't' || FERRAMENTA.includes(r)) && IT[r] ? IT[r](w.M) : ARM[r](w), t = grp(a); t.item = !!IT[r]; if (CORTE.includes(r)) t.rotation.y = -1; return t; };
  if (v.arco) { n.arco = arco(w, v.arco); n.arco.position.set(0, -.6, 0); n.hl.add(n.arco); n.fl = flecha(w); n.arco.add(n.fl); }
  else if (v.r) { n.giroR = arma(v.r); n.wr = piv(n.hr, 0, 0, 0, n.giroR); }
  if (v.esc !== undefined) { n.esc = escudoMc(q, v.esc); n.hl.add(n.esc); }
  else if (v.l) { n.giroL = arma(v.l); n.wl = piv(n.hl, 0, 0, 0, n.giroL); }
  n.tiros = n.k === 'arco' || n.k === 'besta' ? [0, 1, 2].map(() => { const f = flecha(w, n.k === 'besta' ? 9 : 14); f.visible = false; n.r.add(f); return f; }) : [];
  if (n.k === 'pocao') { n.jogo = IT.frasco('#d8332c'); n.jogo.scale.setScalar(.9); n.r.add(n.jogo); }
  dobrar(n.ar, -4, n.hr); dobrar(n.al, -4, n.hl); dobrar(n.lr, -6); dobrar(n.ll, -6); if (mon) vestirMontaria(n, ch, i, vila, sl.p ? arm : ''); prepararFx(n); return n;
}
const corHex = (c) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
