// Monta o site Caça Peças.
// Uso: node atualizar.js [dados-novos.json]
// Lê as ofertas, atualiza historico.json (preço de cada produto por dia)
// e gera publicar/index.html a partir de fonte/site-template.html.
const fs=require('fs'),path=require('path');
const P=(...a)=>path.join(__dirname,...a);
const dados=JSON.parse(fs.readFileSync(P(process.argv[2]||'dados-novos.json'),'utf8'));
if(!Array.isArray(dados.ofertas))throw new Error('JSON sem "ofertas"');
dados.jogos=dados.jogos||[];dados.cupons=dados.cupons||[];

// histórico de preços
const hoje=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
dados.data=hoje;
dados.v=Date.now(); // carimbo: o site aberto compara com versao.json e se atualiza sozinho
let H={};try{H=JSON.parse(fs.readFileSync(P('historico.json'),'utf8'))}catch(e){}
for(const o of dados.ofertas){if(typeof o.preco!=='number'||!o.url)continue;const a=H[o.url]=H[o.url]||[];const u=a[a.length-1];
  if(u&&u[0]===hoje)u[1]=Math.min(u[1],o.preco);else a.push([hoje,o.preco])}
const lim=new Date(Date.now()-120*864e5).toISOString().slice(0,10);
for(const k of Object.keys(H)){H[k]=H[k].filter(x=>x[0]>=lim);if(!H[k].length)delete H[k]}
fs.writeFileSync(P('historico.json'),JSON.stringify(H));
const Hpag={};for(const o of dados.ofertas)if(H[o.url])Hpag[o.url]=H[o.url].slice(-90);

// desenhos genéricos (sem marcas)
let a=fs.readFileSync(P('fonte','art.js'),'utf8');
const rep=[["T(236,37.5,'GAMDIAS',9,'#e9edf1')","''"],["'SPECTRUM BLITZ',14","'DDR4',16"],["'8GB · DDR4 · 3200MHz'","''"],["T(65,34,'CORSAIR',11,'#111')","''"],["'CX650',19","'FONTE',17"],["'PATRIOT',28","'SSD',30"],["'BURST ELITE'","''"],["'240GB · SSD'","''"],["'RADEON RX 6600'","''"],["T(218,112,'AMD',30,'#5b6571')","''"],["a='RYZEN 5',b='5500F'","a='CPU',b=''"],["T(218,198,'AM4',10,'#7c8691',600)","''"]];
for(const [x,y] of rep)a=a.split(x).join(y);
const js=s=>JSON.stringify(s).replace(/</g,'\\u003c');
let t=fs.readFileSync(P('fonte','site-template.html'),'utf8');
t=t.replace('__ART__',()=>a).replace('__EXTRA__',()=>fs.readFileSync(P('fonte','extra.js'),'utf8'))
   .replace('__DADOS__',()=>js(dados)).replace('__HIST__',()=>js(Hpag));
fs.mkdirSync(P('publicar'),{recursive:true});
fs.writeFileSync(P(process.argv[3]||path.join('publicar','index.html')),t);
fs.writeFileSync(P('publicar','versao.json'),JSON.stringify({v:dados.v,atualizado:dados.atualizado||''}));
console.log('ok',dados.ofertas.length,'ofertas,',dados.jogos.length,'jogos,',dados.cupons.length,'cupons');
