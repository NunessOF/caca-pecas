const R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const W=s=>`<svg class="art" viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${s}</svg>`;
const T=(x,y,s,sz,c,w)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Chakra Petch,Inter,sans-serif" font-weight="${w||700}" font-size="${sz}" fill="${c}">${s}</text>`;
const fan=(cx,cy,r,sp)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#0a0c0f" stroke="#3d444e" stroke-width="2"/><g class="${sp?'spin':''}"><circle cx="${cx}" cy="${cy}" r="${r-4}" fill="none"/>${R(7,i=>`<path transform="rotate(${i*360/7} ${cx} ${cy})" d="M${cx+r*.24} ${cy-r*.06} Q${cx+r*.5} ${cy-r*.66} ${cx+r*.9} ${cy-r*.28} Q${cx+r*.66} ${cy+r*.02} ${cx+r*.26} ${cy+r*.2}Z" fill="#2f3640" stroke="#4d5662"/>`)}</g><circle cx="${cx}" cy="${cy}" r="${r*.27}" fill="#1c2026" stroke="#444c57" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="${r*.1}" fill="#ff6a2b"/>`;

/* ===== ilustrações ===== */
const A={
mb:()=>W(`<rect x="86" y="28" width="244" height="244" rx="8" fill="#000" opacity=".35"/><g transform="translate(78,18)">
<rect width="244" height="244" rx="8" fill="#1b1f25"/><rect width="244" height="244" rx="8" fill="none" stroke="#2c333c"/>
<path d="M30 110H8M140 104h40v30M60 200h50v22M168 130h30M150 210h40" stroke="#283039" stroke-width="1.3" fill="none"/>
${[[8,8],[236,8],[8,236],[236,236],[140,8],[140,236]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.6" fill="#c3cad2"/>`).join('')}
<rect x="0" y="8" width="24" height="118" rx="2" fill="#8e98a3"/>${R(5,i=>`<rect x="5" y="${16+i*21}" width="14" height="14" rx="2" fill="#1d2127"/>`)}
<rect x="48" y="7" width="70" height="15" rx="3" fill="#3d444d"/>${R(13,i=>`<rect x="${51+i*5.2}" y="9" width="2" height="11" fill="#262b32"/>`)}
<rect x="27" y="26" width="15" height="74" rx="3" fill="#3d444d"/>${R(13,i=>`<rect x="29" y="${29+i*5.2}" width="11" height="2" fill="#262b32"/>`)}
<rect x="26" y="5" width="19" height="13" rx="1.5" fill="#0c0e11"/>${R(4,i=>`<rect x="${28+i*4.1}" y="7" width="2.6" height="3.4" fill="#343a42"/><rect x="${28+i*4.1}" y="12.2" width="2.6" height="3.4" fill="#343a42"/>`)}
<rect x="46" y="24" width="82" height="82" rx="8" fill="#0c0e11"/>
<rect x="54" y="32" width="66" height="66" rx="3" fill="#eef0f2"/><rect x="60" y="38" width="54" height="54" fill="#dde1e6"/>
${R(81,k=>`<circle cx="${63.5+(k%9)*5.9}" cy="${41.5+Math.floor(k/9)*5.9}" r="1" fill="#aab1b9"/>`)}
<path d="M56 96V88L64 96Z" fill="#e3b341"/>
<rect x="121" y="32" width="4" height="64" rx="2" fill="#c9ced4"/><rect x="118" y="93" width="9" height="6" rx="2" fill="#c9ced4"/>
<rect x="128" y="6" width="14" height="6" rx="1" fill="#f2f3f5"/>
${R(2,i=>`<rect x="${152+i*13}" y="16" width="8" height="126" rx="2" fill="#2b3038"/><rect x="${153.5+i*13}" y="20" width="5" height="118" fill="#121519"/><rect x="${151+i*13}" y="11" width="10" height="8" rx="1.5" fill="#9aa3ad"/><rect x="${151+i*13}" y="139" width="10" height="8" rx="1.5" fill="#9aa3ad"/>`)}
<rect x="208" y="40" width="16" height="72" rx="2" fill="#0c0e11"/>${R(12,i=>`<rect x="210.5" y="${43+i*5.6}" width="4" height="3.6" fill="#343a42"/><rect x="216.5" y="${43+i*5.6}" width="4" height="3.6" fill="#343a42"/>`)}
${R(6,i=>`<circle cx="${50+i*9}" cy="108" r="3" fill="#2b2f35" stroke="#8a929c" stroke-width=".8"/>`)}
<rect x="44" y="113" width="96" height="11" rx="2" fill="#2b3038"/><rect x="44" y="114" width="9" height="9" fill="#0c0e11"/><circle cx="134" cy="118.5" r="3" fill="#d4ad3c"/>
<rect x="22" y="138" width="172" height="13" rx="2" fill="#2b3038" stroke="#c4cbd3" stroke-width="1.6"/><rect x="26" y="142" width="164" height="5" fill="#0c0e11"/><rect x="190" y="136" width="8" height="17" rx="2" fill="#9aa3ad"/>
<rect x="22" y="182" width="42" height="9" rx="2" fill="#2b3038"/><rect x="25" y="185" width="36" height="3" fill="#0c0e11"/>
<rect x="118" y="164" width="48" height="40" rx="5" fill="#3d444d"/>${R(6,i=>`<rect x="122" y="${168+i*6}" width="40" height="2" fill="#30363e"/>`)}${T(142,189,'B550',9,'#c3cad2')}
${R(4,i=>`<rect x="208" y="${152+i*11}" width="20" height="8" rx="1.5" fill="#0c0e11"/><rect x="211" y="${154.5+i*11}" width="14" height="3" fill="#343a42"/>`)}
<rect x="22" y="226" width="28" height="9" rx="1" fill="#0c0e11"/><rect x="100" y="226" width="34" height="9" rx="1" fill="#0c0e11"/><rect x="178" y="226" width="44" height="9" rx="1" fill="#0c0e11"/>${R(10,i=>`<rect x="${180+i*4.2}" y="228.5" width="2" height="4" fill="#d9b44a"/>`)}
</g>`),
cpu:(a='RYZEN 5',b='5500F')=>W(`<rect x="110" y="28" width="236" height="236" rx="12" fill="#000" opacity=".35"/>
<rect x="100" y="16" width="236" height="236" rx="12" fill="#22573a" stroke="#3f7f57" stroke-width="2"/>
${R(10,i=>`<rect x="${113+i*22}" y="24" width="9" height="5" rx="1" fill="#c9a23a"/><rect x="${113+i*22}" y="238" width="9" height="5" rx="1" fill="#c9a23a"/>`)}
<defs><linearGradient id="gI" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f8fa"/><stop offset="1" stop-color="#a3acb6"/></linearGradient></defs>
<rect x="128" y="44" width="180" height="180" rx="18" fill="url(#gI)" stroke="#7f8893" stroke-width="1.5"/>
<rect x="138" y="54" width="160" height="160" rx="14" fill="none" stroke="#fff" stroke-opacity=".6"/>
<path d="M142 58H286L156 206Z" fill="#fff" opacity=".13"/>
${T(218,112,'AMD',30,'#5b6571')}${T(218,146,a,22,'#5b6571')}${T(218,172,b,16,'#6b7581',600)}${T(218,198,'AM4',10,'#7c8691',600)}
<path d="M106 246V222L130 246Z" fill="#e3b341"/>
<rect x="344" y="150" width="52" height="100" rx="8" fill="#22573a" stroke="#fff" stroke-opacity=".5"/>
${R(50,k=>`<circle cx="${353+(k%5)*8.5}" cy="${160+Math.floor(k/5)*9}" r="2.2" fill="#e3c25a"/>`)}
${T(370,142,'embaixo',10,'#cfd9e5',600)}`),
ram:()=>W(`<rect x="30" y="72" width="356" height="142" rx="6" fill="#000" opacity=".3"/>
<path d="M24 74H376V206H216V194H206V206H24Z" fill="#1f5a35"/>
${R(82,i=>{const x=29+i*4.25;return x>201&&x<219?'':`<rect x="${x}" y="190" width="2.6" height="16" fill="#e3b341"/>`})}
<defs><linearGradient id="gR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a515c"/><stop offset="1" stop-color="#191c21"/></linearGradient></defs>
<rect x="18" y="56" width="364" height="124" rx="7" fill="url(#gR)" stroke="#5a626d"/>
<path d="M18 150L382 100V124L18 174Z" fill="#2b3038"/><path d="M18 146L382 96" stroke="#ff6a2b" stroke-width="2"/>
<rect x="118" y="80" width="164" height="48" rx="5" fill="#eef1f4"/>${T(200,101,'SPECTRUM BLITZ',14,'#111')}${T(200,120,'8GB · DDR4 · 3200MHz',11,'#3a3f47',600)}
<path d="M211 214V232" stroke="#ff6a2b" stroke-width="2" stroke-dasharray="3 3"/>`),
cool:sp=>W(`<ellipse cx="210" cy="262" rx="140" ry="10" fill="#000" opacity=".35"/>
${R(34,i=>`<rect x="150" y="${40+i*5}" width="172" height="2.8" fill="${i%2?'#c0c8d0':'#d8dee4'}"/>`)}
<rect x="148" y="38" width="4" height="174" fill="#99a2ac"/><rect x="320" y="38" width="4" height="174" fill="#99a2ac"/>
<rect x="144" y="26" width="184" height="15" rx="4" fill="#1d2127"/>${T(236,37.5,'GAMDIAS',9,'#e9edf1')}
${R(4,i=>`<rect x="${178+i*32}" y="200" width="10" height="46" rx="5" fill="#c4783a"/><rect x="${180+i*32}" y="202" width="2.5" height="40" fill="#eaa46a"/>`)}
<rect x="170" y="238" width="134" height="14" rx="3" fill="#b9c1c9"/><rect x="140" y="252" width="196" height="6" rx="3" fill="#5b636e"/>
<rect x="66" y="46" width="166" height="166" rx="18" fill="#14171b" stroke="#2c323a"/>
${[[78,58],[220,58],[78,200],[220,200]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#3a414b"/>`).join('')}
${fan(149,129,72,sp)}`),
gpu:sp=>W(`<rect x="36" y="70" width="350" height="150" rx="16" fill="#000" opacity=".35"/>
<rect x="96" y="200" width="190" height="18" fill="#1f5a35"/>${R(62,i=>{const x=100+i*3;return x>127&&x<137?'':`<rect x="${x}" y="204" width="1.8" height="13" fill="#e3b341"/>`})}
<defs><linearGradient id="gG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d434c"/><stop offset="1" stop-color="#17191d"/></linearGradient></defs>
<rect x="26" y="54" width="344" height="148" rx="16" fill="url(#gG)" stroke="#4d5560"/>
<path d="M26 92H86L106 70H370" stroke="#9aa3ad" stroke-width="2" fill="none"/>
${fan(120,132,58,sp)}${fan(270,132,58,sp)}
${T(356,190,'RADEON RX 6600',11,'#c3cad3')}
<rect x="300" y="41" width="40" height="14" rx="2" fill="#0c0d10"/>${R(4,i=>`<rect x="${304+i*9}" y="44" width="6" height="8" rx="1" fill="#2b3037"/>`)}
<rect x="6" y="42" width="22" height="186" rx="2" fill="#c2c9d1"/>
<rect x="10" y="68" width="14" height="22" rx="2" fill="#20242a"/><rect x="10" y="96" width="14" height="22" rx="2" fill="#20242a"/><rect x="10" y="124" width="14" height="26" rx="3" fill="#20242a"/>
${R(8,i=>`<rect x="12" y="${160+i*7}" width="10" height="3" rx="1.5" fill="#8e98a3"/>`)}`),
psu:sp=>W(`<polygon points="70,212 200,262 370,212 240,170" fill="#000" opacity=".3"/>
<polygon points="60,90 230,40 360,90 190,140" fill="#2c3138"/>
<ellipse cx="210" cy="90" rx="78" ry="36" fill="#0f1114"/>
<g>${R(7,i=>`<path transform="translate(210 90) scale(1 .46) rotate(${i*51.4})" d="M12 -2Q36 -46 64 -18Q46 2 14 12Z" fill="#2f3640"/>`)}</g>
${[60,44,28].map(r=>`<ellipse cx="210" cy="90" rx="${r}" ry="${r*.46}" fill="none" stroke="#4a525d" stroke-width="2"/>`).join('')}
<path d="M140 90H280M210 58V122" stroke="#4a525d" stroke-width="2"/><ellipse cx="210" cy="90" rx="13" ry="6" fill="#1c2026" stroke="#4a525d"/>
<polygon points="60,90 190,140 190,250 60,200" fill="#1d2025"/>
<g transform="matrix(1,.3846,0,1,60,90)"><rect x="14" y="16" width="102" height="64" rx="3" fill="#eef0f2"/>${T(65,34,'CORSAIR',11,'#111')}${T(65,57,'CX650',19,'#111')}<rect x="30" y="64" width="70" height="11" rx="2" fill="#b0773a"/>${T(65,72.5,'80 PLUS BRONZE',7,'#fff')}</g>
<polygon points="190,140 360,90 360,200 190,250" fill="#15181c"/>
<g transform="matrix(1,-.2941,0,1,190,140)">${R(44,k=>`<circle cx="${18+(k%11)*13}" cy="${16+Math.floor(k/11)*13}" r="4" fill="#08090b"/>`)}<rect x="102" y="70" width="38" height="26" rx="3" fill="#08090b" stroke="#565e68"/><rect x="110" y="76" width="22" height="14" rx="2" fill="#1c2026"/><rect x="74" y="72" width="16" height="22" rx="2" fill="#08090b" stroke="#565e68"/></g>
<polyline points="60,90 230,40 360,90" fill="none" stroke="#4d5560" stroke-width="2"/><polyline points="60,90 190,140 360,90" fill="none" stroke="#3e454f" stroke-width="2"/><line x1="190" y1="140" x2="190" y2="250" stroke="#3e454f" stroke-width="2"/>
${[[90,190,40,240,20,262],[110,200,80,240,60,266],[130,208,120,246,112,270]].map(([a,b,c,d,e,f])=>`<path d="M${a} ${b}Q${c} ${d} ${e} ${f}" stroke="#0b0c0e" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('')}
<rect x="6" y="256" width="30" height="20" rx="3" fill="#15181c" stroke="#3e454f"/><rect x="48" y="262" width="24" height="14" rx="3" fill="#15181c" stroke="#3e454f"/><rect x="100" y="264" width="24" height="13" rx="3" fill="#15181c" stroke="#3e454f"/>`),
ssd:()=>W(`<rect x="70" y="52" width="270" height="200" rx="12" fill="#000" opacity=".35"/>
<defs><linearGradient id="gS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#58616f"/><stop offset="1" stop-color="#262c35"/></linearGradient></defs>
<rect x="60" y="40" width="270" height="200" rx="12" fill="url(#gS)" stroke="#6b7480"/>
<rect x="80" y="60" width="230" height="160" rx="8" fill="#12171e"/><rect x="80" y="60" width="10" height="160" rx="3" fill="#d7263d"/>
${T(200,128,'PATRIOT',28,'#eef2f6')}${T(200,154,'BURST ELITE',14,'#aab4c0',600)}${T(200,180,'240GB · SSD',12,'#7f8a97',600)}
${[[70,50],[320,50],[70,230],[320,230]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#3a414b"/>`).join('')}
<rect x="330" y="78" width="18" height="38" rx="2" fill="#0b0c0e"/>${R(7,i=>`<rect x="334" y="${82+i*4.6}" width="8" height="2" fill="#e3b341"/>`)}
<rect x="330" y="124" width="18" height="86" rx="2" fill="#0b0c0e"/>${R(15,i=>`<rect x="334" y="${128+i*5.4}" width="8" height="2" fill="#e3b341"/>`)}`),
case:sp=>W(`<polygon points="40,248 120,276 368,246 288,222" fill="#000" opacity=".35"/>
<polygon points="40,40 120,70 360,40 280,10" fill="#262a31"/>${R(8,i=>`<line x1="${90+i*24}" y1="${58-i*3}" x2="${50+i*24}" y2="${43-i*3}" stroke="#1a1d22" stroke-width="3"/>`)}
<circle cx="78" cy="50" r="4" fill="#ff6a2b"/>
<polygon points="40,40 120,70 120,270 40,240" fill="#16191d"/>
<g transform="matrix(1,.375,0,1,40,40)"><rect x="8" y="10" width="64" height="182" rx="3" fill="#0f1114"/>${R(30,i=>`<line x1="10" y1="${14+i*6}" x2="70" y2="${14+i*6}" stroke="#20242a"/>`)}${[62,130].map(y=>`<circle cx="40" cy="${y}" r="27" fill="none" stroke="#dfe5ec" stroke-opacity=".7" stroke-width="3"/><circle cx="40" cy="${y}" r="8" fill="#2a2f36"/>`).join('')}</g>
<polygon points="120,70 360,40 360,240 120,270" fill="#0e1722"/>
<g transform="matrix(1,-.125,0,1,120,70)">
<rect x="110" y="16" width="118" height="130" rx="3" fill="#1b1f25" stroke="#2f3640"/>
<rect x="140" y="38" width="36" height="44" rx="3" fill="#a3adb8"/>${R(8,i=>`<rect x="142" y="${41+i*5}" width="32" height="2" fill="#7e8893"/>`)}
<rect x="184" y="28" width="5" height="56" fill="#3a3f47"/><rect x="192" y="28" width="5" height="56" fill="#3a3f47"/>
<rect x="60" y="104" width="168" height="20" rx="3" fill="#2f353d"/><circle cx="110" cy="114" r="7" fill="#15181c"/><circle cx="170" cy="114" r="7" fill="#15181c"/>
<rect x="0" y="160" width="240" height="40" fill="#121418"/>
${[52,122].map(y=>`<circle cx="16" cy="${y}" r="24" fill="none" stroke="#dfe5ec" stroke-opacity=".35" stroke-width="3"/>`).join('')}
<rect x="0" y="0" width="240" height="200" fill="#8fb8ff" opacity=".07"/><path d="M40 0H90L30 200H0V130Z" fill="#fff" opacity=".07"/>
<rect x="0" y="0" width="240" height="200" fill="none" stroke="#2a2f36" stroke-width="6"/></g>
<polyline points="40,40 280,10 360,40" fill="none" stroke="#3a4049" stroke-width="2"/>`)
};
const artOf=(id,sp)=>id==='cpu7'?A.cpu('RYZEN 7','5700X3D'):A[id](sp);
