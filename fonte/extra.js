A.mon=()=>W(`<ellipse cx="200" cy="262" rx="110" ry="9" fill="#000" opacity=".35"/><rect x="185" y="200" width="30" height="50" fill="#2a2f36"/><path d="M130 252Q200 238 270 252L262 260H138Z" fill="#2f353d"/>
<rect x="56" y="34" width="288" height="172" rx="10" fill="#14171b" stroke="#3a414b" stroke-width="2"/>
<defs><linearGradient id="gM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a4c"/><stop offset="1" stop-color="#1d3b66"/></linearGradient></defs>
<rect x="64" y="42" width="272" height="150" rx="3" fill="url(#gM)"/><circle cx="270" cy="82" r="15" fill="#ffd27a"/>
<path d="M64 192L128 122L168 158L228 96L336 178V192Z" fill="#162740"/><path d="M64 192L110 160L160 184L210 150L280 190L336 172V192Z" fill="#0e1a2b"/>
<path d="M70 48H200L90 150Z" fill="#fff" opacity=".08"/><rect x="190" y="198" width="20" height="4" rx="2" fill="#ff6a2b"/>`);
A.mouse=()=>W(`<ellipse cx="200" cy="258" rx="80" ry="10" fill="#000" opacity=".35"/>
<path d="M200 50C200 30 210 16 240 8" stroke="#15181c" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M200 48C140 48 128 110 130 160C132 220 165 250 200 250C235 250 268 220 270 160C272 110 260 48 200 48Z" fill="#1d2127" stroke="#3a414b" stroke-width="2"/>
<path d="M198 52C150 54 140 105 142 140L198 146Z" fill="#262b32"/>
<path d="M200 50V142" stroke="#0c0e11" stroke-width="3"/><path d="M134 140Q200 158 266 140" stroke="#0c0e11" stroke-width="3" fill="none"/>
<rect x="191" y="72" width="18" height="40" rx="9" fill="#0c0e11"/><rect x="195" y="77" width="10" height="30" rx="5" fill="#ff6a2b"/>
<rect x="123" y="120" width="11" height="22" rx="4" fill="#3a414b"/><rect x="123" y="146" width="11" height="22" rx="4" fill="#3a414b"/>
<path d="M178 214Q200 226 222 214" stroke="#ff6a2b" stroke-width="4" fill="none" stroke-linecap="round"/>`);
A.tec=()=>W(`<rect x="28" y="88" width="352" height="134" rx="12" fill="#000" opacity=".35"/>
<rect x="22" y="78" width="356" height="134" rx="12" fill="#1d2127" stroke="#3a414b" stroke-width="2"/>
${R(70,k=>{const r=Math.floor(k/14),c=k%14;if(r===4&&c>3&&c<10)return'';return`<rect x="${33+c*24.6}" y="${88+r*23.5}" width="21" height="20" rx="3" fill="${k===0?'#ff6a2b':'#2c323a'}" stroke="#41484f"/><rect x="${35+c*24.6}" y="${90+r*23.5}" width="17" height="4" rx="2" fill="#fff" opacity=".07"/>`})}
<rect x="${33+4*24.6}" y="${88+4*23.5}" width="${6*24.6-3.6}" height="20" rx="3" fill="#2c323a" stroke="#41484f"/>
<rect x="30" y="208" width="340" height="3" rx="1.5" fill="#ff6a2b" opacity=".75"/>`);
A.fone=()=>W(`<ellipse cx="200" cy="262" rx="120" ry="9" fill="#000" opacity=".3"/>
<path d="M110 168C98 36 302 36 290 168" stroke="#1d2127" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M114 160C104 46 296 46 286 160" stroke="#3a414b" stroke-width="3" fill="none"/>
<rect x="80" y="138" width="60" height="100" rx="28" fill="#14171b" stroke="#3a414b" stroke-width="2"/><rect x="260" y="138" width="60" height="100" rx="28" fill="#14171b" stroke="#3a414b" stroke-width="2"/>
<rect x="132" y="148" width="16" height="80" rx="8" fill="#2a2f36"/><rect x="252" y="148" width="16" height="80" rx="8" fill="#2a2f36"/>
<circle cx="110" cy="188" r="11" fill="#ff6a2b"/><circle cx="290" cy="188" r="11" fill="#ff6a2b"/>
<path d="M98 222Q118 262 172 252" stroke="#14171b" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="174" cy="251" r="8" fill="#2a2f36"/>`);
A.cad=()=>W(`<ellipse cx="200" cy="266" rx="110" ry="9" fill="#000" opacity=".35"/>
<path d="M150 20Q200 8 250 20L262 160Q200 172 138 160Z" fill="#1d2127" stroke="#3a414b" stroke-width="2"/>
<path d="M160 30L150 150" stroke="#ff6a2b" stroke-width="6"/><path d="M240 30L250 150" stroke="#ff6a2b" stroke-width="6"/>
<rect x="174" y="34" width="52" height="24" rx="10" fill="#2f353d"/><rect x="168" y="118" width="64" height="22" rx="10" fill="#2f353d"/>
<rect x="112" y="150" width="14" height="50" rx="4" fill="#15181c"/><rect x="104" y="144" width="30" height="10" rx="4" fill="#2a2f36"/>
<rect x="274" y="150" width="14" height="50" rx="4" fill="#15181c"/><rect x="266" y="144" width="30" height="10" rx="4" fill="#2a2f36"/>
<path d="M128 168Q200 156 272 168L266 196Q200 206 134 196Z" fill="#23272e" stroke="#3a414b"/>
<rect x="192" y="200" width="16" height="40" fill="#8e98a3"/>
<path d="M200 240L118 254M200 240L282 254M200 240L158 262M200 240L242 262" stroke="#15181c" stroke-width="8" stroke-linecap="round"/>
${[[118,256],[282,256],[158,264],[242,264]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#0c0e11"/>`).join('')}`);
A.out=()=>W(`<ellipse cx="200" cy="246" rx="100" ry="10" fill="#000" opacity=".3"/>
<polygon points="120,110 200,80 280,110 200,140" fill="#c9965a"/><polygon points="120,110 200,140 200,240 120,210" fill="#a87843"/><polygon points="200,140 280,110 280,210 200,240" fill="#8d6436"/>
<path d="M160 95L240 125V152" stroke="#e8c48d" stroke-width="12" fill="none"/>
<path d="M286 60L330 60L344 74L330 88L286 88Z" fill="#ff6a2b"/><circle cx="298" cy="74" r="4" fill="#0e1a2b"/>`);
A.pad=()=>W(`<ellipse cx="200" cy="232" rx="160" ry="14" fill="#000" opacity=".3"/>
<path d="M40 150L250 100L370 160L160 222Z" fill="#14171b" stroke="#ff6a2b" stroke-width="4"/>
<path d="M58 152L248 108L352 160L162 212Z" fill="#1d232b"/><path d="M90 160L210 132" stroke="#2b333d" stroke-width="3"/>
<ellipse cx="252" cy="150" rx="26" ry="18" fill="#2a3038"/><path d="M252 132V150" stroke="#ff6a2b" stroke-width="3"/>`);
A.mesa=()=>W(`<ellipse cx="200" cy="250" rx="160" ry="10" fill="#000" opacity=".3"/>
<path d="M40 120L360 120L344 140L56 140Z" fill="#1b2029"/><rect x="40" y="110" width="320" height="14" rx="4" fill="#2a313b"/>
<path d="M48 124H352" stroke="#ff6a2b" stroke-width="3"/>
<path d="M70 140L60 246M330 140L340 246" stroke="#14171b" stroke-width="14" stroke-linecap="round"/>
<path d="M60 246H100M300 246H340" stroke="#14171b" stroke-width="10" stroke-linecap="round"/>
<rect x="150" y="52" width="100" height="58" rx="5" fill="#14171b"/><rect x="156" y="58" width="88" height="44" fill="#1d3b66"/><rect x="194" y="104" width="12" height="8" fill="#14171b"/>`);
A.deco=sp=>W(`<ellipse cx="200" cy="250" rx="150" ry="10" fill="#000" opacity=".3"/>
<defs><linearGradient id="gD" x1="0" x2="1"><stop offset="0" stop-color="#ff3d9a"/><stop offset=".5" stop-color="#8a5cff"/><stop offset="1" stop-color="#2fd2ff"/></linearGradient><filter id="fD"><feGaussianBlur stdDeviation="6"/></filter></defs>
<path d="M50 200C110 120 160 240 210 150S310 90 350 160" stroke="url(#gD)" stroke-width="22" fill="none" filter="url(#fD)" opacity=".8"/>
<path d="M50 200C110 120 160 240 210 150S310 90 350 160" stroke="url(#gD)" stroke-width="8" fill="none" stroke-linecap="round"/>
<g fill="#fff">${[70,110,150,190,230,270,310,345].map((x,i)=>`<circle cx="${x}" cy="${[180,148,190,170,128,118,128,156][i]}" r="3"/>`).join('')}</g>`);
A.casa=()=>W(`<ellipse cx="200" cy="244" rx="90" ry="10" fill="#000" opacity=".3"/>
<ellipse cx="200" cy="200" rx="80" ry="40" fill="#1d232b"/><path d="M120 150V200A80 40 0 0 0 280 200V150Z" fill="#2a313b"/>
<ellipse cx="200" cy="150" rx="80" ry="40" fill="#343c47"/><ellipse cx="200" cy="150" rx="70" ry="33" fill="none" stroke="#2fd2ff" stroke-width="6"/>
<g fill="#14171b"><circle cx="170" cy="150" r="4"/><circle cx="200" cy="140" r="4"/><circle cx="230" cy="150" r="4"/><circle cx="200" cy="160" r="4"/></g>
<path d="M300 90q14 14 0 28M316 78q26 26 0 52" stroke="#2fd2ff" stroke-width="5" fill="none" stroke-linecap="round"/>`);
