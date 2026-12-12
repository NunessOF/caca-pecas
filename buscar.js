// Buscador automático do Caça Peças (roda no GitHub Actions, sem PC ligado).
// Uso: node buscar.js  -> grava dados.json (depois: node atualizar.js dados.json)
// Lojas que aceitam leitura automática: KaBuM!, Epic Games e Steam.
// Terabyte, Pichau e Amazon bloqueiam robôs: essas ofertas vêm da revisão feita pelo Claude
// (curadoria.json) e ficam no site por alguns dias, com a data do preço.
const fs = require('fs'), path = require('path');
const P = (...a) => path.join(__dirname, ...a);
const ler = (f, d) => { try { return JSON.parse(fs.readFileSync(P(f), 'utf8')); } catch { return d; } };
// Identificação honesta do robô, com link para o projeto (recomendação do conselho).
const UA = { 'user-agent': 'Mozilla/5.0 (compatible; CacaPecasBot/1.0; +https://github.com/NunessOF/caca-pecas)', 'accept-language': 'pt-BR,pt;q=0.9' };
const esperar = ms => new Promise(r => setTimeout(r, ms));
const agoraBR = () => new Date(Date.now() - 3 * 36e5); // horário de Brasília
const hojeBR = () => agoraBR().toISOString().slice(0, 10);
const ddmm = d => { const x = new Date(d); return isNaN(x) ? '' : `${String(x.getUTCDate()).padStart(2, '0')}/${String(x.getUTCMonth() + 1).padStart(2, '0')}`; };
const log = (...a) => console.log(...a);

// ---------- o que procurar na KaBuM ----------
const BUSCAS = [
  ['cpu', 'processador-ryzen-5'], ['cpu', 'processador-ryzen-7'],
  ['mb', 'placa-mae-b550m'], ['mb', 'placa-mae-a520m'],
  ['ram', 'memoria-ddr4-16gb'], ['ram', 'memoria-ddr4-8gb'],
  ['gpu', 'placa-de-video-rx-6600'], ['gpu', 'placa-de-video-rtx-3060'], ['gpu', 'placa-de-video-rtx-4060'], ['gpu', 'placa-de-video-rx-7600'],
  ['ssd', 'ssd-nvme-1tb'], ['ssd', 'ssd-nvme-500gb'], ['ssd', 'ssd-480gb'],
  ['psu', 'fonte-650w-80-plus'], ['psu', 'fonte-750w'],
  ['case', 'gabinete-gamer-m-atx'], ['cool', 'water-cooler-240mm'], ['cool', 'cooler-processador-am4'], ['cool', 'kit-fan-argb'],
  ['mon', 'monitor-gamer-24-144hz'], ['mon', 'monitor-gamer-27'],
  ['mouse', 'mouse-gamer-sem-fio'], ['mouse', 'mouse-gamer-logitech'],
  ['tec', 'teclado-mecanico-gamer'], ['fone', 'headset-gamer'], ['cad', 'cadeira-gamer'],
  ['pad', 'mousepad-gamer-grande'], ['mesa', 'mesa-gamer'], ['mesa', 'suporte-monitor'],
  ['deco', 'fita-led-rgb-inteligente'], ['deco', 'luminaria-monitor'], ['casa', 'echo-dot'], ['casa', 'lampada-inteligente'],
];
// faixa de preço que faz sentido (evita acessório no lugar do produto)
const FAIXA = { cpu: [350, 3500], mb: [350, 2500], ram: [90, 1500], gpu: [700, 6000], ssd: [120, 1500], psu: [200, 1500], case: [120, 1500], cool: [40, 1200], mon: [400, 4000], mouse: [50, 900], tec: [80, 1200], fone: [80, 1500], cad: [350, 3000], pad: [25, 400], mesa: [80, 2500], deco: [30, 800], casa: [40, 1200], out: [20, 2000] };
// preço que já é bom (PIX) para as peças do PC do usuário
const REFERENCIA = [[/ryzen 5 5500(?!x)/i, 650], [/ryzen 5 5600(?![xgt])/i, 750], [/ryzen 7 5700x3d/i, 2400], [/b550m?/i, 700, 'mb'], [/rx 6600(?! xt)/i, 1500], [/rx 580/i, 820]];
const TETO = [[/echo dot/i, 450], [/echo pop/i, 400], [/l[âa]mpada/i, 200]];
const LIMITE_CAT = { cpu: 7, mb: 6, ram: 5, gpu: 7, ssd: 5, psu: 4, case: 4, cool: 5, mon: 6, mouse: 6, tec: 4, fone: 4, cad: 3, pad: 3, mesa: 4, deco: 4, casa: 4 };

function produtosDe(html) {
  const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) return [];
  let achou = null;
  (function w(o) {
    if (achou || !o) return;
    if (typeof o === 'string') { if (o.length > 200 && o[0] === '{' && o.includes('priceWithDiscount')) { try { w(JSON.parse(o)); } catch {} } return; }
    if (typeof o !== 'object') return;
    if (Array.isArray(o) && o.length && o[0] && o[0].priceWithDiscount !== undefined && o[0].name) { achou = o; return; }
    for (const k in o) w(o[k]);
  })(JSON.parse(m[1]));
  return achou || [];
}

function nomeCurto(n) {
  // detalhes que importam e costumam ficar depois da vírgula: capacidade, tamanho, potência, Hz
  const extra = [];
  for (const re of [/\b\d+(\.\d+)? ?(TB|GB)\b/i, /\b\d{2}(\.\d)?(\"|”| pol)/i, /\b\d{3,4} ?W\b/i, /\b\d{3} ?Hz\b/i, /\bDDR[45]\b/i]) { const m = n.match(re); if (m && !n.split(',')[0].includes(m[0])) extra.push(m[0].replace(/\s+/g, '')); }
  let s = n.split(',')[0].replace(/\s*-\s*[A-Z0-9][A-Z0-9-]{5,}$/, '')
    .replace(/^(Processador|Placa-?Mãe|Placa de Vídeo|Memória( RAM)?|SSD|Fonte|Gabinete|Water Cooler|Cooler para Processador|Monitor Gamer|Monitor|Mouse Gamer|Mouse|Teclado Mecânico Gamer|Teclado Gamer|Teclado|Headset Gamer|Headset|Cadeira Gamer|Mousepad Gamer|Mouse Pad|Mesa Gamer|Fita de LED|Smart Speaker)\s+/i, m => /process|placa-?m|v[ií]deo|mem/i.test(m) ? '' : m);
  if (extra.length) s += ' ' + extra.join(' ');
  return s.length > 70 ? s.slice(0, 68).replace(/\s+\S*$/, '') + '…' : s;
}
function modeloDe(n, cat) {
  const r = [/ryzen [3579] \d{4}x?3?d?[gtf]{0,2}/i, /(rx|rtx|gtx) ?\d{3,4}( ti| xt| super)?/i, /[abx]\d{3}m?-?[a-z]*/i];
  if (cat === 'cpu' || cat === 'gpu') for (const x of r) { const m = n.match(x); if (m) return m[0].replace(/\s+/g, ' ').toUpperCase().replace('RYZEN', 'Ryzen'); }
  return nomeCurto(n).split(' ').slice(0, 4).join(' ');
}
function regras(o, nome) {
  const n = nome.toLowerCase(), c = o.cat;
  let serve = false;
  if (c === 'cpu') serve = /ryzen [57] 5(500|600|700|800)/.test(n) && !/am5/.test(n);
  if (c === 'mb') serve = /\b(b550|b450|a520)/.test(n) && !/ddr5/.test(n);
  if (c === 'ram') serve = /ddr4/.test(n) && !/(notebook|sodimm|so-dimm)/.test(n);
  if (c === 'gpu') serve = /(rx ?(6600|6650|7600)|rtx ?(3050|3060|4060|5060)|rx ?580)/.test(n);
  if (c === 'ssd') serve = true;
  if (c === 'psu') serve = (+(n.match(/(\d{3,4}) ?w/) || [])[1] || 0) >= 650;
  if (c === 'case') serve = !/mini-?itx only/.test(n);
  if (c === 'cool') serve = !/(lga ?1700 only|intel only)/.test(n);
  const precisa = c === 'mouse' || (c === 'mon' && /(144|165|170|180|200|240) ?hz/.test(n)) || (c === 'gpu' && serve);
  return { serve, precisa };
}

// Preço de todo produto visto na KaBuM, por dia (observados.json). É assim que o robô sabe se um preço caiu de verdade:
// o preço "De" das lojas costuma ser inflado.
const mediana = v => { const x = [...v].sort((a, b) => a - b), m = x.length >> 1; return x.length % 2 ? x[m] : (x[m - 1] + x[m]) / 2; };
async function kabum(H, OBS) {
  const hoje = hojeBR(), vistos = new Map();
  for (const [cat, termo] of BUSCAS) {
    try {
      const r = await fetch(`https://www.kabum.com.br/busca/${termo}`, { headers: UA });
      if (r.status === 403 || r.status === 429) { log('KaBuM recusou o acesso (' + r.status + '): parando esta rodada sem insistir'); break; }
      if (!r.ok) { log('KaBuM', termo, r.status); continue; }
      const lista = produtosDe(await r.text());
      let n = 0;
      for (const p of lista) {
        const preco = +p.priceWithDiscount, cartao = +p.price || preco, antesLoja = +p.oldPrice || 0;
        if (!p.available || !preco || p.sellerName !== 'KaBuM!') continue;
        const [min, max] = FAIXA[cat]; if (preco < min || preco > max) continue;
        if (TETO.some(([re, t]) => re.test(p.name) && preco > t)) continue;
        if (/open ?box|recondicionad|usado|\+ ?(processador|placa)/i.test(p.name)) continue; // sem kits e usados
        // guarda o preço de hoje (o menor do dia)
        const h = OBS[p.code] = OBS[p.code] || []; const u = h[h.length - 1];
        if (u && u[0] === hoje) u[1] = Math.min(u[1], preco); else h.push([hoje, preco]);
        const antigos = h.filter(x => x[0] < hoje).slice(-30).map(x => x[1]);
        const med = antigos.length >= 2 ? mediana(antigos) : null;
        const queda = med ? 1 - preco / med : 0; // quanto caiu em relação à mediana dos últimos dias
        const remarcado = antesLoja > cartao * 1.03;
        const campanha = p.offer && p.offer.name ? String(p.offer.name).trim() : '';
        const url = `https://www.kabum.com.br/produto/${p.code}/${p.friendlyName}`;
        const ref = REFERENCIA.find(([re, , c]) => re.test(p.name) && (!c || c === cat));
        const menor = antigos.length >= 3 && preco < Math.min(...antigos);
        let selo = '';
        if ((ref && preco <= ref[1]) || (menor && queda >= 0.05)) selo = 'otimo';
        else if (queda >= 0.08 || (remarcado && 1 - preco / antesLoja >= 0.3)) selo = 'bom';
        if (!selo && !campanha && queda < 0.05) continue;
        const nota = ref && preco <= ref[1] ? `abaixo da referência de R$ ${ref[1]}`
          : queda >= 0.05 ? `${Math.round(queda * 100)}% abaixo da média dos últimos dias`
          : campanha ? `campanha ${campanha.replace(/^OFERTAS KABUM$/i, 'Ofertas KaBuM!')}` : '';
        const pontos = queda * 3 + (selo === 'otimo' ? 1 : selo === 'bom' ? 0.5 : 0) + (campanha ? 0.15 : 0) + Math.min(0.2, (p.ratingCount || 0) / 500) + (p.discountPercentage || 0) / 200;
        const o = { cat, nome: nomeCurto(p.name), modelo: modeloDe(p.name, cat), loja: 'KaBuM!', preco, antes: med && queda >= 0.05 ? Math.round(med * 100) / 100 : remarcado ? antesLoja : 0, url, img: p.image || p.thumbnail || '', selo, nota, _pontos: pontos };
        Object.assign(o, regras(o, p.name));
        const ant = vistos.get(url); if (!ant || ant._pontos < pontos) vistos.set(url, o);
        n++;
      }
      log('KaBuM', termo, lista.length, '→', n);
    } catch (e) { log('KaBuM erro', termo, e.message); }
    await esperar(1200);
  }
  // limpa preços com mais de 60 dias
  const lim = new Date(Date.now() - 60 * 864e5).toISOString().slice(0, 10);
  for (const k of Object.keys(OBS)) { OBS[k] = OBS[k].filter(x => x[0] >= lim); if (!OBS[k].length) delete OBS[k]; }
  return [...vistos.values()];
}

// preço atual de um produto da KaBuM que veio da curadoria
async function precoKabum(url) {
  try {
    const r = await fetch(url, { headers: UA }); if (!r.ok) return null;
    const t = await r.text();
    const p = t.match(/"priceWithDiscount":([\d.]+)/), o = t.match(/"oldPrice":([\d.]+)/), a = t.match(/"available":(true|false)/);
    return p ? { preco: +p[1], antes: o ? +o[1] : 0, disponivel: !a || a[1] === 'true' } : null;
  } catch { return null; }
}

async function jogos() {
  const out = [];
  try {
    const j = await (await fetch('https://store-site-backend-static.ak.epicgames.com/freeGamesPromotions?locale=pt-BR&country=BR&allowCountries=BR')).json();
    const agora = Date.now();
    for (const e of j.data.Catalog.searchStore.elements) {
      const slug = (e.catalogNs?.mappings || [])[0]?.pageSlug || e.productSlug || e.urlSlug;
      const url = slug && !/^\[/.test(slug) ? `https://store.epicgames.com/pt-BR/p/${slug}` : 'https://store.epicgames.com/pt-BR/free-games';
      const img = (e.keyImages || []).find(k => /OfferImageWide|DieselStoreFrontWide/.test(k.type))?.url || (e.keyImages || [])[0]?.url || '';
      const ativo = e.promotions?.promotionalOffers?.[0]?.promotionalOffers?.[0];
      const futuro = e.promotions?.upcomingPromotionalOffers?.[0]?.promotionalOffers?.[0];
      const pr = e.price?.totalPrice || {};
      const nomeMist = /mystery|misterioso/i.test(e.title);
      if (ativo && new Date(ativo.startDate) <= agora && (pr.discountPrice === 0 || ativo.discountSetting?.discountPercentage === 0)) out.push({ nome: e.title, loja: 'Epic Games', preco: 0, antes: (pr.originalPrice || 0) / 100, url, img, gratis: true, ate: ddmm(ativo.endDate) });
      else if (futuro && (futuro.discountSetting?.discountPercentage === 0)) out.push({ nome: nomeMist ? 'Jogo misterioso grátis' : e.title, loja: 'Epic Games', preco: 0, antes: 0, url, img, gratis: true, embreve: ddmm(futuro.startDate), ate: ddmm(futuro.endDate) });
    }
  } catch (e) { log('Epic erro', e.message); }
  try {
    const s = await (await fetch('https://store.steampowered.com/api/featuredcategories?cc=br&l=brazilian', { headers: UA })).json();
    const vistos = new Set();
    for (const g of (s.specials?.items || []).sort((a, b) => b.discount_percent - a.discount_percent)) {
      if (vistos.has(g.id) || !g.discounted) continue; vistos.add(g.id);
      out.push({ nome: g.name, loja: 'Steam', preco: g.final_price / 100, antes: g.original_price / 100, url: `https://store.steampowered.com/app/${g.id}`, img: g.header_image, gratis: g.final_price === 0, ate: g.discount_expiration ? ddmm(g.discount_expiration * 1000) : '' });
      if (vistos.size >= 10) break;
    }
  } catch (e) { log('Steam erro', e.message); }
  return out;
}

function cupomValido(c) {
  if (!c.ate) return true;
  const [d, m] = c.ate.split('/').map(Number), h = agoraBR();
  let y = h.getUTCFullYear(); if (m < h.getUTCMonth() + 1 - 6) y++;
  return new Date(Date.UTC(y, m - 1, d, 23, 59)) >= h;
}

(async () => {
  const H = ler('historico.json', {});
  const anterior = ler('dados.json', { ofertas: [], jogos: [], cupons: [] });
  const cur = ler('curadoria.json', null);
  const idadeCur = cur?.quando ? (Date.now() - new Date(cur.quando)) / 864e5 : 99;
  log('curadoria:', cur ? `${cur.ofertas?.length || 0} ofertas, ${idadeCur.toFixed(1)} dias` : 'nenhuma');

  const OBS = ler('observados.json', {});
  const auto = await kabum(H, OBS);
  fs.writeFileSync(P('observados.json'), JSON.stringify(OBS));
  const ofertas = [];
  const jaTem = new Set();
  // 1) revisão do Claude (até 4 dias): fica na frente. KaBuM é conferida de novo; as outras lojas mostram a data do preço.
  if (cur && idadeCur <= 4) {
    for (const o of cur.ofertas || []) {
      const x = { ...o };
      if (/kabum\.com\.br\/produto\//.test(x.url)) {
        const p = await precoKabum(x.url); await esperar(600);
        if (p && !p.disponivel) continue;
        if (p) { x.preco = p.preco; if (p.antes > p.preco) x.antes = p.antes; }
      } else if (idadeCur >= 1) x.nota = `preço visto em ${ddmm(cur.quando)}` + (x.nota ? ` · ${x.nota}` : '');
      ofertas.push(x); jaTem.add(x.url);
    }
  }
  // 2) achados automáticos da KaBuM, por categoria, os melhores primeiro
  const porCat = {};
  for (const o of auto.sort((a, b) => b._pontos - a._pontos)) {
    const chave = o.nome + '|' + o.preco;
    if (jaTem.has(o.url) || jaTem.has(chave)) continue;
    jaTem.add(chave);
    const n = ofertas.filter(x => x.cat === o.cat).length + (porCat[o.cat] || 0);
    if (n >= (LIMITE_CAT[o.cat] || 3)) continue;
    porCat[o.cat] = (porCat[o.cat] || 0) + 1;
    ofertas.push(o); jaTem.add(o.url);
  }
  // se a KaBuM falhar de vez, mantém as ofertas anteriores para o site não ficar vazio
  if (auto.length === 0 && ofertas.length < 10) for (const o of anterior.ofertas || []) if (!jaTem.has(o.url)) { ofertas.push(o); jaTem.add(o.url); }
  for (const o of ofertas) { delete o._pontos; delete o._auto; }

  let js = await jogos();
  if (cur?.jogos?.length && idadeCur <= 2) js = cur.jogos.concat(js.filter(g => !cur.jogos.some(c => c.url === g.url)));
  if (!js.length) js = anterior.jogos || [];
  const vistosJ = new Set(); js = js.filter(g => !vistosJ.has(g.url + g.nome) && vistosJ.add(g.url + g.nome)).slice(0, 16);

  const cupons = [...(cur?.cupons || []), ...(anterior.cupons || [])].filter(cupomValido).filter((c, i, a) => a.findIndex(x => x.codigo === c.codigo) === i).slice(0, 8);

  const h = agoraBR();
  const dados = { atualizado: `${ddmm(h)}/${h.getUTCFullYear()} às ${String(h.getUTCHours()).padStart(2, '0')}:${String(h.getUTCMinutes()).padStart(2, '0')}`, ofertas: ofertas.slice(0, 85), jogos: js, cupons };
  fs.writeFileSync(P('dados.json'), JSON.stringify(dados, null, 1));
  log(`ok: ${dados.ofertas.length} ofertas (${auto.length} achados na KaBuM), ${js.length} jogos, ${cupons.length} cupons`);
  if (dados.ofertas.length === 0) process.exit(1);
})();
