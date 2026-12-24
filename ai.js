/* AI版だけで使う。答えるのは、見ている人のClaude */
const AI=(()=>{
const RULE='あなたは、古典を基礎から学び直している大人に教える、おだやかな古文の先生です。日本語で答えます。専門用語はなるべくさけ、使う時はその場でかんたんに説明します。3〜6文で短く。記号の飾り（#、*、表、箇条書きの記号）は使わず、ふつうの文章で書きます。本文・手本の訳・文法の事実に合わせ、はっきりしないことは「説が分かれます」「わかりません」と正直に言います。';
let S;const use=()=>S||(S=(async()=>{try{return window.claude&&claude.use?await claude.use('sample'):null}catch(e){return null}})());
use();
const ERR={not_granted:'AIを使う許可がありませんでした。もう一度押すと、許可の画面が出ることがあります。',rate_limited:'今は使いすぎの制限がかかっています。少し時間をおいてください。'};
const why=e=>e&&e.name==='AbortError'?'':ERR[e&&e.code]||'うまく答えを受け取れませんでした。もう一度ためしてください。';
const NOAI='ここではAIを使えません。Claudeにログインして、このページを開き直してください。';
const clean=t=>t.replace(/\*\*/g,'').replace(/^#+\s*/gm,'');
const wait=n=>Promise.race([use(),new Promise(r=>setTimeout(()=>r(null),n))]);
const DL=()=>{const d=$('#dlg');d.onclose=null;return d};

/* 質問する */
function chat({title,ctx,chips}){
 const d=DL(),log=[];let ctl;
 d.innerHTML=`<h2>AIに聞く</h2><p class="sub">「${title}」について、何でも聞いてください。AIはまちがえることもあります。</p><div class="log" aria-live="polite"></div>
 <div class="chips">${chips.map(t=>`<button>${t}</button>`).join('')}</div><textarea id="aq" rows="2" aria-label="聞きたいこと" placeholder="例：なぜここで敬語を使うの？"></textarea>
 <div class="nav"><button id="cl">とじる</button><button class="go" id="sd">聞く</button></div>`;
 const box=$('.log',d),ta=$('textarea',d);
 const put=(c,t)=>{const p=document.createElement('p');p.className=c;p.textContent=t;box.append(p);p.scrollIntoView({block:'nearest'});return p};
 const send=async t=>{t=t.trim();if(!t||$('#sd',d).disabled)return;ta.value='';$('.chips',d).hidden=true;put('me',t);const a=put('ai','考えています…');$('#sd',d).disabled=true;
  const sm=await wait(15000);if(!sm){a.textContent=NOAI;$('#sd',d).disabled=false;return}
  log.push({role:'user',content:(log.length?'':RULE+'\n\n'+ctx+'\n\n【質問】')+t});ctl=new AbortController();
  try{const r=await sm(log,{signal:ctl.signal,cache:false,onText:({text})=>{a.textContent=clean(text)}});a.textContent=clean(r.text);log.push({role:'assistant',content:r.text})}
  catch(e){log.pop();a.textContent=why(e)}
  $('#sd',d).disabled=false;a.scrollIntoView({block:'nearest'})};
 $$('.chips button',d).forEach(b=>b.onclick=()=>send(b.textContent));
 $('#sd',d).onclick=()=>send(ta.value);$('#cl',d).onclick=()=>d.close();d.onclose=()=>ctl&&ctl.abort();
 d.showModal()}

/* 自分の訳を見てもらう */
function check(s,x){
 const d=DL();let ctl;
 d.innerHTML=`<h2>自分で訳す</h2><p class="ex">${rb(noGl(x.t))}</p><textarea id="ay" rows="4" aria-label="自分の訳" placeholder="わかる所だけでも大丈夫。「だれが」を足して書いてみましょう。"></textarea>
 <div class="nav"><button id="cl">とじる</button><button class="go" id="sd">見てもらう</button></div><div class="yaku" aria-live="polite" hidden></div>`;
 const ta=$('textarea',d),o=$('.yaku',d);$('#cl',d).onclick=()=>d.close();d.onclose=()=>ctl&&ctl.abort();
 $('#sd',d).onclick=async()=>{if(!ta.value.trim()){ta.focus();return}o.hidden=false;o.textContent='読んでいます…';$('#sd',d).disabled=true;
  const sm=await wait(15000);if(!sm)o.textContent=NOAI;else{ctl=new AbortController();
  try{const r=await sm(`${RULE}\n\n${ctxOf(s,x)}\n\n【生徒の訳】${ta.value.trim()}\n\n生徒の訳を見てください。①できている所を具体的に一つ。②意味が変わってしまう所があれば、大事な順に二つまで、本文のどの言葉を見ればよいかと一緒に。手本と言い回しがちがうだけなら直さない。③「だれが」が合っているか。全部よければ、そう言ってください。`,{signal:ctl.signal,cache:false,onText:({text})=>{o.textContent=clean(text)}});
   o.textContent=clean(r.text)+'\n\n手本の訳：'+x.y}catch(e){o.textContent=why(e)}}
  $('#sd',d).disabled=false;o.scrollIntoView({block:'nearest'})};
 d.showModal()}

/* 新しい練習問題 */
const okQ=q=>q&&typeof q.q==='string'&&typeof q.why==='string'&&Array.isArray(q.o)&&q.o.length===3&&new Set(q.o).size===3&&q.o.every(o=>typeof o==='string')&&Number.isInteger(q.a)&&q.a>=0&&q.a<3;
async function drill(l,box,btn){btn.disabled=true;box.innerHTML='<p class="sub">問題を作っています…（少し時間がかかります）</p>';
 const sm=await wait(15000);if(!sm){box.innerHTML=`<p class="sub">${NOAI}</p>`;btn.disabled=false;return}
 const tx=document.createElement('div');tx.innerHTML=l.b;
 try{const r=await sm.json(`古文の練習問題を3問作ってください。学ぶこと：「${l.title}」。\n【教えた内容】\n${tx.textContent}\n【もう出した問題（同じものは出さない）】\n${l.qs.map(q=>(q.ex||'')+q.q).join('\n')}\n\n条件：短い例文（15〜30字くらい）を使う。文法・歴史的かなづかいが確実に正しいものだけ。答えが一つに決まること。選択肢は3つで、長さをそろえる。exとqの漢字には {漢字|読み} の形でふりがなをつける。whyは、どこを見れば決まるかを1〜2文で。aは正解の番号（0,1,2）で、3問でばらけさせる。\n次の形のJSONだけを返す：[{"ex":"例文","q":"問い","o":["","",""],"a":0,"why":""}]`,{modelTier:'complex',cache:false});
  const L=(Array.isArray(r)?r:[]).filter(okQ);if(!L.length)throw 0;
  box.innerHTML='<p class="sub">AIが作った問題です。まちがいがあるかもしれません。</p>';
  L.forEach(q=>{const b=document.createElement('div');b.className='quiz gap';box.append(b);quiz(b,{ex:q.ex?String(q.ex):'',q:q.q,o:q.o,a:q.a,why:q.why,ai:1})});btn.textContent='もう3問、出してもらう'}
 catch(e){box.innerHTML='<p class="sub"></p>';box.firstChild.textContent=why(e)}
 btn.disabled=false}

/* 好きな古文を読み解く */
const DK='koten-draft';
function reader(){
 let v='';try{v=sessionStorage.getItem(DK)||''}catch(e){}
 show(bar('好きな古文を読み解く')+`<div class="mid"><div class="panel"><h2>読みたい古文を入れる</h2><p>問題集や教科書の文章を入れると、一文ずつ「だれが」「今の言葉」「見る所」に分けます。1000字くらいまで。</p>
 <textarea id="rt" rows="7" maxlength="1500" aria-label="古文の本文" placeholder="例：昔、男ありけり。その男、身を要なきものに思ひなして、"></textarea>
 <div class="nav"><button id="ex">例を入れる</button><button class="go" id="rd">読み解く</button></div></div><div id="ro" aria-live="polite"></div></div>`,'ai');
 wire('');const ta=$('#rt'),o=$('#ro');ta.value=v;
 ta.oninput=()=>{try{sessionStorage.setItem(DK,ta.value)}catch(e){}};
 $('#ex').onclick=()=>{ta.value='昔、男ありけり。その男、身を要なきものに思ひなして、「京にはあらじ、東の方に住むべき国求めに。」とて行きけり。もとより友とする人、一人、二人して行きけり。';ta.oninput()};
 $('#rd').onclick=async()=>{const t=ta.value.trim();if(!t){ta.focus();return}
  const b=$('#rd');b.disabled=true;o.innerHTML='<p class="sub">一文ずつ読んでいます…（長い文章は、1分くらいかかることがあります）</p>';
  const say=m=>{o.innerHTML='<p class="sub"></p>';o.firstChild.textContent=m;b.disabled=false};
  const sm=await wait(15000);if(!sm)return say(NOAI);
  try{const r=await sm.json(`${RULE}\n\n次の古文を、一文ずつ（長い文は、人が入れかわる所で区切って）読み解いてください。\n【古文】\n${t}\n\n決まり：genは原文をそのまま切り分けたもの（省略しない、変えない）。dareは、その部分の「だれが」（書かれていない時は補う。はっきりしない時は「はっきりしない」）。yakuは自然な今の言葉。mitokoroは、だれがの決め手か、大事な文法・単語を1〜2文で。古文でない文章なら、arasujiにそう書き、bunは空にする。\n次の形のJSONだけを返す：{"arasuji":"2文のあらすじ","hito":["人物：説明"],"bun":[{"gen":"","dare":"","yaku":"","mitokoro":""}]}`,{modelTier:'complex',cache:false});
   if(!r||!Array.isArray(r.bun))throw 0;const e=v=>esc(v==null?'':typeof v==='object'?JSON.stringify(v):v);
   o.innerHTML=`<div class="panel"><h2>あらすじ</h2><p>${e(r.arasuji)}</p>${Array.isArray(r.hito)&&r.hito.length?`<h3 class="h">出てくる人</h3><ul>${r.hito.map(h=>`<li>${e(h)}</li>`).join('')}</ul>`:''}</div>
   ${r.bun.length?`<div class="txt"><div class="tate both" tabindex="0" role="region" aria-label="原文と訳">${r.bun.map(x=>`<div class="gn">${e(x.gen)}</div><div class="yk">${e(x.yaku)}</div>`).join('')}</div>${more}</div>`:''}
   ${r.bun.map(x=>`<div class="panel bun"><p class="ex">${e(x.gen)}</p><p><b class="tag">${e(x.dare)}</b>${e(x.yaku)}</p><p class="sub">${e(x.mitokoro)}</p></div>`).join('')}
   <p class="sub">AIの読みです。まちがうことがあるので、テストや授業で使う時は、参考書などでもたしかめてください。</p><div class="nav"><span></span><button class="go" id="mq">この文章について聞く</button></div>`;
   look();$('#mq').onclick=()=>chat({title:'入れた古文',ctx:`【古文】${t}\n【前に作った訳】${r.bun.map(x=>x.dare+'／'+x.yaku).join('\n')}`,chips:['「だれが」の見分け方は？','試験に出そうな所は？','時代や背景を教えて']});b.disabled=false}
  catch(e){say(why(e))}}}
return{chat,check,drill,reader}})();
