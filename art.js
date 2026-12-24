/* 場面の絵。部品を組み合わせてSVGを作る（320×160） */
const ART=(()=>{
const ink='#2b2f33',skin='#f3d3b5';
const C={okina:'#8a9a5b',ouna:'#a9798a',hime:'#e58ea0',sou:'#5b5146',sou2:'#7a6a52',chigo:'#e39a3b',tada:'#2f5d8c',warawa:'#a4523f',warawa2:'#7d7f3f',ryo:'#6b4a86',hito:'#4f7f78',hito2:'#b0713f',meijin:'#6f7f3a',kiko:'#a4523f',onna:'#d9809a',onna2:'#7f8fb8',otoko:'#3f6d8f',oni:'#b5423a',mikado:'#7a4b8c',koi:'#e58ea0',nyogo:'#b5553f',nyogo2:'#4f7f78',wakako:'#e39a3b',chujo:'#2f5d8c',tsukai:'#4f7f78',aru:'#6b7f3f',koshi:'#d9809a',sada:'#3f6d8f',awata:'#3d5a46'};
const B={meijin:'hito',kiko:'warawa',onna:'hime',otoko:'tada',koi:'hime',nyogo:'hime',wakako:'chigo',chujo:'tada',tsukai:'tada',aru:'tada',koshi:'hime',sada:'tada',awata:'tada'};
// 人：x=中心 y=足もと k=種類 o={s大きさ,f向き,e目,m口,r腕}
function P(x,y,k,o={}){
 const s=o.s||1,f=o.f||1,rb=C[k],b0=k.replace(/\d/,''),b=B[b0]||b0;let h='',back='';
 if(b==='okina')h=`<path d="M-13-66q0-14 13-14t13 14q-4-7-13-7t-13 7Z" fill="#eee" stroke="${ink}"/><circle cy="-82" r="4" fill="#eee" stroke="${ink}"/><path d="M-6-53q6 14 12 0Z" fill="#eee" stroke="${ink}"/>`;
 if(b==='ouna'){back=`<path d="M-15-66q0-16 15-16t15 16v22h-30Z" fill="#ddd" stroke="${ink}"/>`;h=`<path d="M-13-66q0-14 13-14t13 14q-6-8-13-8t-13 8Z" fill="#ddd"/>`}
 if(b==='hime'){back=`<path d="M-16-66q0-17 16-17t16 17v40h-32Z" fill="${ink}"/>`;h=`<path d="M-13-64q0-16 13-16t13 16q-4-8-13-9q-9 1-13 9Z" fill="${ink}"/>`}
 if(b==='chigo'){back=`<path d="M-15-66q0-16 15-16t15 16v14h-30Z" fill="${ink}"/>`;h=`<path d="M-13-63q0-17 13-17t13 17v-3h-26Z" fill="${ink}"/>`}
 if(b==='tada')h=`<path d="M-13-68q0-8 13-9q13 1 13 9Z" fill="${ink}"/><path d="M-9-73l3-20q8-4 11 3l4 17Z" fill="${ink}"/>`;
 if(b==='warawa'||b==='hito')h=`<path d="M-13-65q-1-15 13-15t13 15q-5-7-13-7t-13 7Z" fill="${ink}"/><path d="M-3-79l1-9h5l0 9Z" fill="${ink}"/>`;
 if(b==='ryo')h=`<path d="M-15-52l-5 30h40l-5-30q-15 12-30 0Z" fill="#c9a24a" stroke="${ink}"/>`;
 if(b==='mikado')h=`<path d="M-13-68q0-8 13-9q13 1 13 9Z" fill="${ink}"/><path d="M-8-74l1-13q7-3 12 0l3 13Z" fill="${ink}"/><path d="M4-84q8-16 3-30h5q6 18-2 32Z" fill="${ink}"/>`;
 if(b==='oni')h=`<path d="M-14-64q-2-18 14-18t14 18q-6-8-14-8t-14 8Z" fill="#3d2b2b"/><path d="M-10-78l-3-14 10 9ZM10-78l3-14-10 9Z" fill="#f0dfa8" stroke="${ink}"/><path d="M-7-55l2 5 2-5M3-55l2 5 2-5" fill="#fff" stroke="${ink}"/>`;
 const e=o.e==='z'?`<path d="M-8-64q3 3 6 0M2-64q3 3 6 0" fill="none" stroke="${ink}" stroke-width="1.6"/>`:o.e==='a'?`<path d="M-9-69l6 3M9-69l-6 3" stroke="${ink}" stroke-width="1.8"/><circle cx="-5" cy="-63" r="1.7"/><circle cx="5" cy="-63" r="1.7"/>`:o.e==='w'?`<circle cx="-5" cy="-64" r="3" fill="#fff" stroke="${ink}"/><circle cx="5" cy="-64" r="3" fill="#fff" stroke="${ink}"/><circle cx="-5" cy="-64" r="1"/><circle cx="5" cy="-64" r="1"/>`:o.e==='h'?`<path d="M-8-63q3-4 6 0M2-63q3-4 6 0" fill="none" stroke="${ink}" stroke-width="1.6"/>`:`<circle cx="-5" cy="-64" r="1.7"/><circle cx="5" cy="-64" r="1.7"/>`;
 const m=o.m==='o'?`<ellipse cy="-56" rx="3" ry="3.6" fill="#8c3b3b"/>`:o.m==='s'?`<path d="M-4-55q4-4 8 0" fill="none" stroke="${ink}" stroke-width="1.6"/>`:`<path d="M-4-57q4 4 8 0" fill="none" stroke="${ink}" stroke-width="1.6"/>`;
 const arm=o.r==='sword'?`<path d="M12-42l20-8" stroke="${rb}" stroke-width="9" stroke-linecap="round"/><path d="M33-51l8-34" stroke="#9fb0bb" stroke-width="3.5"/><circle cx="33" cy="-50" r="4" fill="${skin}"/>`:o.r==='out'?`<path d="M12-42l20 4" stroke="${rb}" stroke-width="9" stroke-linecap="round"/><circle cx="34" cy="-37" r="4" fill="${skin}"/>`:o.r==='up'?`<path d="M13-44l14-18M-13-44l-14-18" stroke="${rb}" stroke-width="9" stroke-linecap="round"/><circle cx="28" cy="-64" r="4" fill="${skin}"/><circle cx="-28" cy="-64" r="4" fill="${skin}"/>`:'';
 return `<g transform="translate(${x} ${y}) scale(${s*f} ${s}) rotate(${o.rot||0})" stroke-width="1.4">${back}<path d="M-12-52q12 8 24 0l10 52h-44Z" fill="${rb}" stroke="${ink}"/><path d="M-5-49l5 11 5-11" fill="none" stroke="#fff" stroke-width="2"/>${arm}<circle cy="-64" r="13" fill="${skin}" stroke="${ink}"/>${h}<g fill="${ink}">${e}</g>${m}</g>`}
const bam=(x,w=12,c='#7fa35a')=>`<g stroke="#4c6b34" stroke-width="1.3"><rect x="${x}" y="-5" width="${w}" height="150" fill="${c}"/>${[25,60,95].map(y=>`<path d="M${x} ${y}h${w}"/>`).join('')}<path d="M${x+w} 25q18-2 26 10q-16 2-26-10M${x} 60q-16-4-24 8q15 3 24-8" fill="#9dbf74"/></g>`;
const ground=c=>`<rect y="142" width="320" height="18" fill="${c}"/>`;
const sky=c=>`<rect width="320" height="160" fill="${c}"/>`;
const moon=(x,y)=>`<circle cx="${x}" cy="${y}" r="15" fill="#f6e7a8"/>`;
const glow=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff3b0" opacity=".55"/><circle cx="${x}" cy="${y}" r="${r*.65}" fill="#fff8d0" opacity=".9"/>`;
const mochi=(x,y,n=3)=>`<g stroke="${ink}" stroke-width="1.2"><path d="M${x-30} ${y}h60l-6 9h-48Z" fill="#8d3f34"/>${[-16,0,16].slice(0,n).map(d=>`<ellipse cx="${x+d}" cy="${y-6}" rx="10" ry="8" fill="#5a2f3a"/>`).join('')}</g>`;
const room=`${sky('#e9dcc3')}<g stroke="#a88d63" stroke-width="2"><path d="M0 22h320M60 22v120M130 22v120M200 22v120M270 22v120"/></g>${ground('#c9b07c')}`;
const wood=sky('#dfeccd')+bam(20)+bam(70,10,'#92b46b')+bam(285)+bam(235,10,'#92b46b');
const sleep=(x,y,e)=>`<g transform="translate(${x} ${y})"><rect x="-44" y="-7" width="112" height="9" rx="4" fill="#fff" stroke="${ink}"/><rect x="-40" y="-17" width="26" height="11" rx="5" fill="#a9b8a0" stroke="${ink}"/>${P(42,-21,'chigo',{e,rot:-90})}<path d="M-6-2V-30q0-17 16-17h18q38 2 40 43v2Z" fill="#c8745f" stroke="${ink}" stroke-width="1.4"/><path d="M-2-6V-30q0-12 9-13" fill="none" stroke="#fff" stroke-width="4"/></g>`;
const bubble=(x,y,t,w)=>`<g><rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="#fff" stroke="${ink}" stroke-width="1.3"/><text x="${x+w/2}" y="${y+18}" text-anchor="middle" font-size="14" fill="${ink}">${t}</text></g>`;
const temple=`<g stroke="#5b2f22" stroke-width="1.5"><path d="M-6 34L70 8l84 26Z" fill="#5d6a70"/><rect x="4" y="34" width="136" height="42" fill="#d8b98a"/><path d="M0 76h156v8H0Z" fill="#b5523b"/><path d="M12 84v70M44 84v70M76 84v70M108 84v70M140 84v70M0 112h150" stroke="#8c4a35" stroke-width="5"/></g>`;
const hill='<path d="M150 160q60-50 170-34v34Z" fill="#8fae7a"/>';
const door=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})" stroke="${ink}" stroke-width="1.4"><rect x="-44" y="-6" width="88" height="10" fill="#c69c5d"/><path d="M-22-6v10M0-6v10M22-6v10"/></g>`;
const enoki=`<g stroke="${ink}" stroke-width="1.4"><path d="M232 142q8-40 2-70h24q-4 34 6 70Z" fill="#8b6a45"/><path d="M190 66q-8-26 20-30q8-26 38-20q30-8 38 18q28 6 18 32q-10 18-38 12q-20 14-40 0q-28 6-36-12Z" fill="#7ea05b"/></g>`;
const stump=`<path d="M222 142q8-8 6-26h40q-2 18 6 26Z" fill="#8b6a45" stroke="${ink}" stroke-width="1.4"/><ellipse cx="248" cy="116" rx="20" ry="6" fill="#d9b98a" stroke="${ink}" stroke-width="1.4"/>`;
const hut=`<g stroke="${ink}" stroke-width="1.4"><rect x="16" y="74" width="72" height="68" fill="#e2cda2"/><path d="M4 76L52 42l50 34Z" fill="#75675a"/><rect x="40" y="98" width="26" height="44" fill="#f7f0de"/></g>`;
const yard=sky('#e6eef0')+ground('#b9c48f')+hut;
const S={
 take1:()=>wood+ground('#a8bd7d')+P(160,146,'okina',{r:'out'})+`<path d="M196 112l26-26" stroke="#6d5a3a" stroke-width="4"/><path d="M216 84q14-2 14 12q-10-2-14-12Z" fill="#9fb0bb" stroke="${ink}"/>`,
 take2:()=>wood+ground('#a8bd7d')+glow(206,112,38)+`<rect x="199" y="0" width="14" height="144" fill="#b9d37a" stroke="#4c6b34"/><rect x="199" y="95" width="14" height="36" fill="#fffbe0"/>`+P(120,146,'okina',{e:'w',m:'o',r:'out'}),
 take3:()=>sky('#cfe0b4')+glow(170,84,78)+`<path d="M110 160V58q60-30 120 0v102Z" fill="#a6c46f" stroke="#4c6b34" stroke-width="2"/><ellipse cx="170" cy="120" rx="48" ry="14" fill="#fff6c4"/>`+P(170,128,'hime',{s:.85,e:'h'}),
 take4:()=>sky('#f2dfbf')+`<path d="M210 142v-60l50-34 50 34v60Z" fill="#d9bd8a" stroke="${ink}"/><path d="M200 84l60-42 60 42" fill="none" stroke="#6b5138" stroke-width="7"/><rect x="246" y="100" width="28" height="42" fill="#7a5c3c"/>`+ground('#a8bd7d')+P(110,146,'okina',{r:'out',e:'h'})+glow(148,102,15)+P(148,112,'hime',{s:.24}),
 take5:()=>sky('#f0e3cd')+ground('#cdb887')+P(80,146,'okina',{e:'h'})+P(240,146,'ouna',{e:'h',f:-1})+glow(160,108,34)+P(160,134,'hime',{s:.5,e:'h'})+`<path d="M130 116h60l-8 28h-44Z" fill="#c69c5d" stroke="${ink}"/><path d="M133 124h54M136 133h48" stroke="${ink}"/>`,
 chigo1:()=>room+P(70,148,'sou',{e:'h',m:'o'})+P(125,148,'sou2',{e:'h'})+P(258,148,'chigo',{e:'w'})+bubble(88,30,'いざ、かいもちひせむ',160),
 chigo2:()=>room+P(196,146,'sou',{e:'h',m:'o'})+P(240,146,'sou2',{e:'h'})+P(284,146,'sou',{e:'h',m:'o'})+mochi(240,134)+sleep(72,146,''),
 chigo3:()=>room+P(222,148,'sou',{r:'out',f:-1,m:'o'})+sleep(92,146,'h')+bubble(174,30,'もしもし',84),
 chigo4:()=>room+P(210,148,'sou',{m:'o'})+P(268,148,'sou2',{m:'o',f:-1})+sleep(78,146,'z')+bubble(168,28,'な起こしそ',100),
 chigo5:()=>room+P(200,146,'sou',{m:'o',e:'h'})+P(284,146,'sou2',{m:'o',e:'h'})+mochi(242,136,2)+sleep(72,146,'w')+bubble(196,28,'むしゃむしゃ',108),
 chigo6:()=>room+P(74,148,'chigo',{m:'o',r:'up'})+P(190,148,'sou',{e:'h',m:'o'})+P(236,148,'sou2',{e:'h',m:'o'})+P(282,148,'sou',{e:'h',m:'o'})+bubble(98,28,'えい。',64),
 tada1:()=>sky('#d9e6ec')+hill+ground('#b5a27c')+`<path d="M0 142q160-36 320 0v18H0Z" fill="#b5523b"/>`+P(90,136,'tada',{e:'a',m:'s'})+P(198,132,'warawa',{e:'a',m:'o'})+P(244,138,'warawa2',{e:'a',m:'s'}),
 tada2:()=>sky('#d9e6ec')+ground('#b5a27c')+P(48,146,'warawa',{e:'a',r:'sword'})+P(160,146,'tada',{e:'a',m:'s',r:'sword'})+P(272,146,'warawa2',{e:'a',f:-1,r:'sword'})+P(232,140,'warawa',{e:'a',s:.8,f:-1}),
 tada3:()=>sky('#cfe3ee')+hill+temple+P(30,78,'warawa',{s:.5,e:'w',m:'o'})+P(66,78,'warawa2',{s:.5,e:'w',m:'o'})+P(102,78,'warawa',{s:.5,e:'w',m:'o'})+door(232,66,-10)+P(232,112,'tada',{s:.7,e:'a',m:'s',r:'up'}),
 tada4:()=>sky('#cfe3ee')+`<path d="M0 160V40q50 20 70 120ZM320 160V30q-50 30-70 130Z" fill="#8fae7a"/><path d="M90 60q30-14 60 0M180 40q24-12 50 0M120 34q14-8 28 0" fill="none" stroke="#fff" stroke-width="3"/>`+ground('#a8bd7d')+door(160,64,4)+P(160,118,'tada',{e:'h',r:'up'}),
 tada5:()=>sky('#cfe3ee')+hill+`<path d="M0 104h236v10H0Z" fill="#b5523b"/><path d="M20 114v46M80 114v46M140 114v46M200 114v46" stroke="#8c4a35" stroke-width="6"/>`+[36,86,136,186].map((x,i)=>P(x,104,i%2?'warawa2':'warawa',{e:'w',m:'o'})).join('')+P(290,152,'tada',{s:.35,e:'h'}),
 ryo0:()=>yard+enoki+P(150,148,'ryo'),
 ryo1:()=>yard+enoki+P(150,148,'ryo',{e:'a',m:'s'}),
 ryo2:()=>yard+enoki+P(130,148,'hito',{m:'o',e:'h'})+P(176,148,'hito2',{e:'h'})+bubble(92,12,'榎木の僧正',96),
 ryo3:()=>yard+stump+P(160,148,'ryo',{e:'a',m:'s',r:'out'})+`<path d="M194 118l20-34" stroke="#6d5a3a" stroke-width="4"/><path d="M206 80l18 8-4 10-18-8Z" fill="#9fb0bb" stroke="${ink}"/>`,
 ryo4:()=>yard+stump+P(132,148,'hito',{m:'o',e:'h'})+P(182,148,'hito2',{e:'h'})+bubble(100,14,'きりくひの僧正',122),
 ryo5:()=>yard+`<ellipse cx="248" cy="146" rx="58" ry="11" fill="#6fa3bd" stroke="${ink}"/><path d="M222 146h20M250 149h22" stroke="#fff" stroke-width="2"/>`+P(128,148,'ryo',{e:'a',m:'s'})+P(176,146,'hito',{s:.8,m:'o',e:'h'})+bubble(150,30,'堀池の僧正',96)
};
const S0=S;const night=sky('#33415c')+moon(262,30);
const tree=`<g stroke="${ink}" stroke-width="1.4"><path d="M206 142V20h16v122Z" fill="#8b6a45"/><path d="M206 60l-34-14M222 44l36-16" stroke="#8b6a45" stroke-width="8"/><path d="M168 30q-4-24 24-24q22-14 44 0q30-2 34 20q4 16-16 18h-70q-14 0-16-14Z" fill="#7ea05b"/></g>`;
const eave=`<g stroke="${ink}" stroke-width="1.4"><rect x="262" y="96" width="58" height="46" fill="#e2cda2"/><path d="M248 98l40-26h32v26Z" fill="#75675a"/></g>`;
const kiba=sky('#e3edf0')+tree+eave+ground('#b9c48f');
const ship=(x,y)=>`<g transform="translate(${x} ${y})" stroke="${ink}" stroke-width="1.4"><path d="M-62-8h124l-16 24h-92Z" fill="#b98a55"/><rect x="-26" y="-34" width="50" height="26" fill="#e2cda2"/><path d="M-32-34q31-16 62 0Z" fill="#75675a"/><path d="M40-8V-62" stroke-width="3"/><path d="M40-60q-22 14 0 40Z" fill="#fff"/></g>`;
const sea=c=>`<rect y="112" width="320" height="48" fill="${c}"/><path d="M10 126q10-6 20 0t20 0M120 138q10-6 20 0t20 0M230 124q10-6 20 0t20 0" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>`;
const mount=`<path d="M120 142Q190 40 226 34q34 8 104 108Z" fill="#8fae7a" stroke="#5f7d4e"/>`;
const shrine=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${ink}" stroke-width="1.5"><rect x="-22" y="-24" width="44" height="24" fill="#c9553f"/><path d="M-34-22Q0-34 0-46Q0-34 34-22Z" fill="#5d6a70"/><rect x="-7" y="-16" width="14" height="16" fill="#f7f0de"/></g>`;
const torii=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#c9553f" stroke-width="5"><path d="M-14 0V-34M14 0V-34M-22-36H22M-16-26H16"/></g>`;
const rain=`<path d="${[...Array(22)].map((_,i)=>`M${(i*47)%320} ${(i*31)%130}l-5 14`).join('')}" stroke="#9fb4cc" stroke-width="1.6"/>`;
const bolt=(x,y)=>`<path d="M${x} ${y}l-14 26h10l-8 24 24-32h-11l9-18Z" fill="#f6e07a" stroke="${ink}"/>`;
const kura=`<g stroke="${ink}" stroke-width="1.4"><rect x="176" y="58" width="124" height="84" fill="#6d5a46"/><path d="M162 60l76-36 76 36Z" fill="#4a4540"/><rect x="200" y="84" width="44" height="58" fill="#1d1b1f"/><path d="M262 66v70M280 66v70" stroke="#4d3f31"/></g>`;
const dew=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e9f6fb" stroke="#7aa6bd"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.28}" fill="#fff"/>`;
const grass=(x,h=22)=>`<path d="M${x} 146q-2-${h} -10-${h+8}q12 6 13 ${h+8}q0-${h+12} 9-${h+20}q0 16-6 ${h+20}Z" fill="#6f9159"/>`;
const palace=sky('#efe3d6')+`<path d="M0 0h320v26H0Z" fill="#8d3f34"/><path d="M0 26h320v8H0Z" fill="#d9b04e"/>${[14,92,228,300].map(x=>`<rect x="${x}" y="34" width="8" height="108" fill="#8d3f34"/>`).join('')}`+ground('#c9a86a');
const misu=x=>`<g><rect x="${x}" y="34" width="74" height="66" fill="#c5c98f" stroke="${ink}"/>${[...Array(8)].map((_,i)=>`<path d="M${x} ${42+i*8}h74" stroke="#8d9160"/>`).join('')}<path d="M${x+20} 34v66M${x+54} 34v66" stroke="#8d3f34" stroke-width="3"/></g>`;
const letter=(x,y)=>`<g transform="translate(${x} ${y})" stroke="${ink}"><path d="M-20-12h40v26h-40Z" fill="#fff"/><path d="M-13-6v14M-6-6v10M1-6v14M8-6v8" stroke="#666"/></g>`;
const jar=(x,y)=>`<path d="M${x-8} ${y}q-6-10 2-18v-4h12v4q8 8 2 18Z" fill="#4f7f9b" stroke="${ink}"/>`;
const fujisan=`<path d="M40 150L132 34q28-10 56 0l92 116Z" fill="#6e86a6" stroke="#4b5f7a"/><path d="M118 52l14-18q28-10 56 0l14 18-12 8-12-9-12 12-12-12-12 12-12-10Z" fill="#fff"/>`;
const smoke=`<path d="M160 32q-14-10 0-18q14-6 4-16" fill="none" stroke="#f3f3f3" stroke-width="7" stroke-linecap="round" opacity=".9"/>`;
Object.assign(S0,{
 ki1:()=>kiba+P(188,62,'kiko',{s:.55,e:'w',m:'o',r:'up'})+P(92,146,'meijin',{e:'',m:'s'}),
 ki2:()=>kiba+P(196,112,'kiko',{s:.6,r:'up'})+P(92,146,'meijin',{m:'o',r:'out'})+bubble(40,22,'心して降りよ',112),
 ki3:()=>kiba+P(80,146,'sou2',{m:'o',r:'out'})+P(150,146,'meijin',{f:-1})+bubble(20,20,'飛びおりても平気だろうに',178),
 ki4:()=>sky('#d6e5ee')+`<path d="M0 118q80-20 160 0t160 0v42H0Z" fill="#b9c48f"/><path d="M150 160V0h22v160Z" fill="#8b6a45" stroke="${ink}"/><path d="M170 74l110-18" stroke="#8b6a45" stroke-width="9"/>`+P(226,66,'kiko',{s:.72,e:'w',m:'s',r:'up'})+`<path d="M196 24l-6-8M256 24l6-8M226 12v-8" stroke="${ink}" stroke-width="2"/>`,
 ki5:()=>kiba+P(196,142,'kiko',{s:.7,e:'h'})+P(92,146,'meijin',{m:'o',e:'h'})+bubble(16,20,'やすき所で、しくじる',154),
 ki6:()=>sky('#e6eef0')+ground('#b9c48f')+P(70,146,'aru',{r:'out',m:'o'})+P(250,146,'otoko',{f:-1,e:'w',r:'up'})+`<circle cx="160" cy="54" r="13" fill="#e8d9b0" stroke="${ink}"/><path d="M160 41v26M150 46q10 8 20 0" stroke="${ink}" fill="none"/><path d="M104 118q20-50 42-60" fill="none" stroke="#889" stroke-dasharray="4 5" stroke-width="2"/>`,
 tosa1:()=>room+P(110,148,'onna2',{e:'h',r:'out'})+`<path d="M130 118h96v7h-96ZM140 125v20M216 125v20" fill="#8b6a45" stroke="${ink}"/><rect x="164" y="107" width="46" height="10" fill="#fff" stroke="${ink}"/><path d="M144 104l8-22" stroke="${ink}" stroke-width="3"/>`,
 tosa2:()=>night+ground('#5b6650')+`<g transform="translate(20 0)">${hut}</g>`+P(160,148,'aru',{e:''})+P(204,148,'hito')+P(246,148,'onna2'),
 tosa3:()=>sky('#d3e4ec')+sea('#6fa3bd')+`<path d="M0 104h130v56H0Z" fill="#cdb887"/>`+ship(236,122)+P(84,150,'aru',{r:'out',e:'h'}),
 tosa4:()=>room+[['hito',50],['aru',110],['hito2',206],['onna2',262]].map((p,i)=>P(p[1],148,p[0],{e:'h',m:'o',r:i%2?'up':''})).join('')+`<ellipse cx="158" cy="142" rx="16" ry="5" fill="#c9553f" stroke="${ink}"/><path d="M152 138q-6-14 2-20h8q8 6 2 20Z" fill="#fff" stroke="${ink}"/>`,
 tosa5:()=>sky('#d3e4ec')+sea('#6fa3bd')+ship(226,124)+`<path d="M0 116h140v44H0Z" fill="#cdb887"/>`+P(60,150,'hito2',{m:'o',r:'up',e:'h'})+bubble(84,24,'船だけど、馬のはなむけ',164),
 tosa6:()=>sky('#d3e4ec')+sea('#6fa3bd')+`<path d="M0 134q160-14 320 0v26H0Z" fill="#dcc993"/>`+['hito','aru','hito2','otoko'].map((k,i)=>P(50+i*72,150,k,{e:'h',m:'o',r:'up',rot:i%2?8:-8})).join(''),
 nin1:()=>sky('#e2ecdd')+mount+ground('#b9c48f')+torii(236,142,.9)+P(84,148,'sou',{e:'h',r:'out'})+`<path d="M20 152h40" stroke="#8a8" stroke-width="3" stroke-dasharray="8 6"/>`,
 nin2:()=>sky('#e2ecdd')+mount+ground('#b9c48f')+shrine(150,142,1)+shrine(222,142,.85)+P(80,148,'sou',{e:'z'})+bubble(24,24,'これで全部か',106),
 nin3:()=>room+P(104,148,'sou',{e:'h',m:'o',r:'up'})+P(210,148,'sou2',{e:''})+bubble(64,24,'果たし侍りぬ',112),
 nin4:()=>sky('#e2ecdd')+mount+ground('#b9c48f')+P(166,112,'hito',{s:.4})+P(188,88,'hito2',{s:.36})+P(208,66,'hito',{s:.32})+P(76,148,'sou',{m:'s'})+bubble(18,24,'みんな、なぜ山へ？',140),
 nin5:()=>sky('#e2ecdd')+mount+glow(226,30,26)+shrine(226,42,.8)+ground('#b9c48f')+shrine(180,142,.5)+P(56,148,'sou',{e:'h',f:-1})+bubble(108,64,'本当は、ここ',104),
 aku1:()=>night+grass(20)+grass(290)+ground('#4a5a4a')+P(172,120,'onna',{s:.8,e:''})+P(150,148,'otoko',{e:'a',m:'s',r:'out'}),
 aku2:()=>night+`<path d="M0 118q160-18 320 0v42H0Z" fill="#4f6f8c"/><path d="M0 140h320v20H0Z" fill="#4a5a4a"/>`+[200,226,252,278].map(x=>grass(x)+dew(x-6,120,3.4)).join('')+P(66,150,'otoko')+P(120,150,'onna',{m:'o',r:'out'})+bubble(98,22,'かれは何ぞ',98),
 aku3:()=>sky('#2b3348')+rain+bolt(70,10)+bolt(140,4)+kura+ground('#3d473d')+P(92,148,'otoko',{e:'a',m:'s',r:'out'})+P(140,148,'onna',{e:'w',m:'s'}),
 aku4:()=>sky('#2b3348')+rain+kura+ground('#3d473d')+P(222,140,'oni',{s:.55,e:'a',m:'o'})+P(140,148,'otoko',{e:'a',m:'s',r:'sword'}),
 aku5:()=>sky('#f0cfae')+kura+ground('#8a9a6a')+P(110,148,'otoko',{e:'z',m:'o',r:'up'})+`<path d="M98 94q-3 6 0 8q4-2 0-8M124 94q-3 6 0 8q4-2 0-8" fill="#7ab0d0"/>`,
 aku6:()=>sky('#33415c')+moon(262,34)+`<path d="M20 160Q120 60 250 110Q140 100 60 160Z" fill="#6f9159"/>`+dew(150,88,17)+dew(196,92,9)+dew(108,106,8),
 kiri1:()=>palace+misu(100)+P(137,146,'mikado',{e:'h'})+P(186,146,'koi',{e:'h',f:-1})+P(250,146,'nyogo',{s:.85})+P(282,146,'nyogo2',{s:.85}),
 kiri2:()=>palace+P(70,146,'nyogo',{e:'a',m:'s',r:'out'})+P(118,146,'nyogo2',{e:'a',m:'s'})+P(252,146,'koi',{e:'z',m:'s'}),
 kiri3:()=>room+`<rect x="80" y="130" width="150" height="12" fill="#fff" stroke="${ink}"/>`+P(120,146,'koi',{e:'z',m:'s'})+P(262,148,'onna2',{m:'s',f:-1}),
 kiri4:()=>palace+misu(100)+P(130,146,'mikado',{e:'z',r:'out'})+P(184,146,'koi',{e:'z',m:'s'})+P(262,146,'nyogo',{e:'a',m:'o',s:.8})+P(294,146,'nyogo2',{e:'a',m:'s',s:.8}),
 kiri5:()=>palace+misu(100)+glow(196,112,34)+P(130,146,'mikado',{e:'h',m:'o',r:'out'})+P(196,140,'wakako',{s:.45,e:'h'})+P(256,146,'onna2',{e:'h'}),
 fuji1:()=>palace+misu(204)+P(110,146,'chujo',{m:'o',r:'out'})+jar(160,142)+letter(160,108)+P(241,146,'mikado',{f:-1}),
 fuji2:()=>palace+misu(124)+P(160,146,'mikado',{e:'z',m:'s'})+letter(160,118)+jar(222,142),
 fuji3:()=>palace+misu(30)+P(66,146,'mikado',{m:'o'})+P(200,146,'aru',{f:-1,m:'o'})+P(246,146,'sada',{f:-1})+P(284,146,'awata',{f:-1,s:.9})+bubble(98,42,'天に近い山は？',120),
 fuji4:()=>night+`<path d="M0 118h320v42H0Z" fill="#6b4b33"/><path d="M0 118h320" stroke="#c9553f" stroke-width="6"/>`+P(120,150,'mikado',{e:'z',m:'s'})+jar(166,146),
 fuji5:()=>sky('#e9d8c4')+fujisan+ground('#a8bd7d')+P(60,150,'tsukai',{r:'out'})+jar(96,118),
 fuji6:()=>sky('#e9d8c4')+fujisan+ground('#a8bd7d')+[0,1,2,3,4].map(i=>P(74+i*17,146-i*20,i%2?'warawa':'chujo',{s:.42-.03*i})).join('')+`<path d="M160 32q-8-10 0-20q8 10 0 20" fill="#e9803a"/>`,
 fuji7:()=>sky('#9fb6cf')+`<path d="M30 40q20-14 44 0q22-10 40 2q-44 14-84-2ZM214 52q20-14 44 0q22-8 34 4q-40 10-78-4Z" fill="#fff" opacity=".8"/>`+fujisan+smoke+ground('#7f9a6a'),
 ooe:()=>palace+misu(120)+P(178,146,'koshi',{r:'out',e:''})+P(238,146,'sada',{e:'w',m:'o'})+bubble(14,50,'まだふみもみず',122),
 kazan:()=>night+`<path d="M0 60h110v82H0Z" fill="#6d4a3a"/><path d="M0 62l60-34 66 34Z" fill="#3a3a42"/><rect x="60" y="88" width="34" height="54" fill="#d9b04e"/>`+ground('#4a5a4a')+P(148,150,'mikado',{m:'s'})+P(214,150,'awata',{r:'out',m:'o',e:'a'})
});
return{
 scene:(k,label)=>`<svg viewBox="0 0 320 160" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${S[k]()}</svg>`,
 face:k=>`<svg viewBox="-24 -96 48 60" aria-hidden="true">${P(0,0,k,{e:k==='warawa'?'a':''})}</svg>`
}})();
