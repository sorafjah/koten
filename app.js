const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app'),KEY='koten1',isAI=!!window.KOTEN_AI;
const AI_URL='https://claude.ai/artifact/5N5GM2QTLMo1AqWzRbSR1N'; // AI版の場所
let st={done:{},miss:{},big:false,ruby:true,who:false,mode:'both'};
try{Object.assign(st,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
if(st.done.basic)st.done.yomi=1; // 前の版の「はじめに」
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NO='①②③④⑤⑥⑦⑧';
const rb=t=>t.replace(/\{([^|{}]+)\|([^{}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>');
// 本文の記号をHTMLに
function html(t,ans){return rb(t
 .replace(/⟦(\d)\|/g,(m,n)=>`<span class="mk" data-n="${n}"><b class="no">${NO[n-1]}</b>`).replace(/⟧/g,'</span>')
 .replace(/\[((?:[^\[\]#])+)#([^\]]+)\]/g,(m,w,g)=>`<span class="w" role="button" tabindex="0" data-g="${g}">${w}</span>`))
 .replace(/«(\??)([^»]+)»/g,(m,q,w)=>`<span class="who">${q&&!ans?'？が':w}</span>`)
 .replace(/\*([^*]+)\*/g,'<span class="ask">$1</span>')}
const noWho=t=>t.replace(/«[^»]+»/g,'').replace(/\*/g,'').replace(/⟦\d\|/g,'').replace(/⟧/g,'');
const noGl=t=>noWho(t).replace(/\[([^#\]]+)#[^\]]+\]/g,'$1');
const plain=t=>noGl(t).replace(/\{([^|{}]+)\|[^{}]+\}/g,'$1');
const yomi=t=>noGl(t).replace(/\{[^|{}]+\|([^{}]+)\}/g,'$1');
const quit=()=>{try{speechSynthesis.cancel()}catch(e){}};
const talk='speechSynthesis' in window;
function speak(t){quit();const u=new SpeechSynthesisUtterance(t);u.lang='ja-JP';u.rate=.8;speechSynthesis.speak(u)}

/* 道すじ */
const story=id=>STORIES.find(s=>s.id===id),lesson=id=>LESSONS.find(l=>l.id===id);
const STEPS=ROAD.flatMap(r=>r.it).map((k,i)=>{const [t,id]=k.split(':');return{n:i+1,t,id,x:t==='L'?lesson(id):story(id)}});
const step=id=>STEPS.find(s=>s.id===id);
const href=s=>s.t==='L'?'l-'+s.id:'s-'+s.id;
const nextOf=id=>STEPS[step(id).n];
const kind=s=>s.t==='L'?'コツ':s.x.exam||s.x.test?'力だめし':s.x.book;
const go=h=>{if(location.hash.slice(1)===h)route();else location.hash=h};
function route(){
 const p=location.hash.slice(1).split('-'),[a,id,n]=p;
 try{$('#dlg').close()}catch(e){}
 if(a==='l'&&lesson(id))return n==='q'?drill(lesson(id)):teach(lesson(id));
 if(a==='s'&&story(id)){const s=story(id);
  if(s.exam)return n==='q'?exam(s):open(s);
  return n==='end'?end(s):+n>0&&s.segs[n-1]?seg(s,n-1):open(s)}
 if(a==='t'&&story(id))return text(story(id));
 if(a==='books')return books();if(a==='memo')return memo();if(a==='review')return review();
 if(a==='yomitoki'&&isAI)return AI.reader();
 home()}
let cur=location.hash.slice(1);
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h[0]==='t'&&cur[0]!=='t')from=cur||'books';cur=h;route()});

/* 共通の部品 */
function show(h,c){quit();app.dataset.c=c||'';app.innerHTML=h;scrollTo(0,0)}
const bar=t=>`<div class="bar"><button data-back>もどる</button><div class="ttl">${t}</div><button data-ruby aria-pressed="${st.ruby}">ふりがな</button><button data-big aria-pressed="${st.big}">文字 大</button></div>`;
function wire(back){$('[data-back]').onclick=typeof back==='string'?()=>go(back):back;
 $('[data-ruby]').onclick=e=>{st.ruby=!st.ruby;save();e.target.setAttribute('aria-pressed',st.ruby);look()};
 $('[data-big]').onclick=e=>{st.big=!st.big;save();e.target.setAttribute('aria-pressed',st.big);look()};look()}
function look(){app.classList.toggle('nor',!st.ruby);$$('.tate').forEach(t=>{t.style.fontSize=st.big?'calc(var(--fs) * 1.25)':'';
 const m=t.parentNode.querySelector('.more');if(m)m.hidden=t.scrollWidth<=t.clientWidth+4})}
addEventListener('resize',look);
const dots=(i,n)=>`<div class="steps" role="img" aria-label="${n}のうち${i+1}">${Array.from({length:n},(_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div>`;
const num=s=>`<span class="num">${step(s.id).n}</span>`;
const more='<p class="more">← 左へ動かすと、つづきがあります</p>';
function gloss(root,box){const f=e=>{const w=e.target.closest('.w');if(!w)return;
  $$('.w.on',root).forEach(o=>o.classList.remove('on'));w.classList.add('on');
  const c=w.cloneNode(true);$$('rt,.who,.no',c).forEach(r=>r.remove());
  box.hidden=false;box.innerHTML='<b></b><span></span>';box.firstChild.textContent=c.textContent;box.lastChild.textContent=w.dataset.g};
 root.addEventListener('click',f);
 root.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('w')){e.preventDefault();f(e)}})}
// 問い。key があれば、まちがいを覚えて復習に出す
function quiz(box,x,{key,hint='説明をもう一度見て、別の答えを選んでください。',done=()=>{}}={}){
 const f=x.ai?t=>rb(esc(t)):rb;
 box.innerHTML=`${x.ex?`<p class="ex">${f(x.ex)}</p>`:''}<h3>${f(x.q)}</h3><div class="opts">${x.o.map((o,i)=>`<button data-i="${i}">${f(o)}</button>`).join('')}</div><div class="res" aria-live="polite"></div>`;
 let first=true;const res=$('.res',box);
 $$('.opts button',box).forEach(b=>b.onclick=()=>{
  if(+b.dataset.i===x.a){b.classList.add('ok');$$('.opts button',box).forEach(c=>c.disabled=true);
   res.innerHTML=`<b class="g">そのとおり！</b>${x.s?`<div class="pic">${ART.scene(x.s,'答えの場面の絵')}</div>`:''}<p>${f(x.why)}</p>`;
   if(key){if(first)delete st.miss[key];else st.miss[key]=1;save()}
   done(first)}
  else{first=false;b.classList.add('ng');b.disabled=true;res.innerHTML=`<b class="b">おしい。もう一度見てみましょう</b><p>${hint}</p>`}
 })}
const HY='黄色いところの前と後ろを読んで、その場にいる人を思いうかべてください。';

/* はじめの画面 */
function home(){
 const nx=STEPS.find(s=>!st.done[s.id]),dn=STEPS.filter(s=>st.done[s.id]).length,ms=missList().length;
 show(`<div class="hero"><div class="pic">${ART.scene(nx&&nx.t==='S'?nx.x.cover:'chigo2')}</div><h1 class="vt">${isAI?'<small>AIに聞く</small>':''}はじめての<br>古典</h1>
 <div class="lead"><p>${dn?`26のうち<b>${dn}</b>まで進みました。`:'全部忘れていても、初めてでも大丈夫。1から順に進むと、帝の出てくる話の問題まで解けるようになります。'}</p>
 <button class="go" id="start">${!dn?'1から始める':nx?`${nx.n}　${nx.x.title}`:'もう一度、1から'}</button></div></div>
 <div class="quick">${ms?`<button data-go="review">まちがえた問題（${ms}）</button>`:''}<button data-go="books">原文と訳</button><button data-go="memo">コツのまとめ</button>${isAI?'<button data-go="yomitoki">好きな古文を読み解く</button>':AI_URL?`<a class="btn" href="${AI_URL}" target="_blank" rel="noopener">AIに質問できる版</a>`:''}</div>
 ${ROAD.map(r=>`<section class="dan"><h2>${r.h}</h2><div class="road">${r.it.map(k=>{const s=step(k.split(':')[1]),d=st.done[s.id],x=s.x;
  return `<button class="row ${s.t==='S'?'sto':''} ${s===nx?'now':''}" data-c="${x.color}" data-go="${href(s)}"><span class="num ${d?'dn':''}">${d?'✓':s.n}</span>${s.t==='S'?`<span class="pic">${ART.scene(x.cover)}</span>`:''}<span class="tx"><span class="sub">${kind(s)}${(x.exam||x.test)&&d?`　${+d}／${(x.qs||x.segs).length}問`:''}</span><b>${x.title}</b>${s.t==='L'?`<span class="sub">${x.sub}</span>`:''}</span></button>`}).join('')}</div></section>`).join('')}
 <p class="note">本文は、教科書などで広く使われている形にそろえています。もとの本（写本）によって、言葉が少しちがうことがあります。訳と解説は、このアプリのために書いたものです。${isAI?'AIはClaudeを使います。使った分は、ログインしている人の利用枠に入ります。AIの答えは、まちがうことがあります。':''}進んだ記録は、この端末の中だけに残ります。</p>`);
 $('#start').onclick=()=>go(href(nx||STEPS[0]));goBtns()}
const goBtns=()=>$$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));

/* コツ（講座） */
const more2=l=>l.more?`<details><summary>もっとくわしく</summary>${rb(l.more)}</details>`:'';
function teach(l){const s=step(l.id);
 show(bar(`${s.n}　コツ`)+`<div class="panel les"><h2>${num(l)}${l.title}</h2>${rb(l.b)}${more2(l)}</div>
 <div class="nav">${isAI?'<button id="ai">AIに聞く</button>':'<span></span>'}<button class="go" id="nx">練習する（${l.qs.length}問）</button></div>`,l.color);
 wire('');$('#nx').onclick=()=>go('l-'+l.id+'-q');
 if(isAI)$('#ai').onclick=()=>AI.chat({title:l.title,ctx:`【今学んでいるコツ】${l.title}\n${$('.les').innerText}`,chips:['もっとやさしく説明して','ほかの例を見せて','なぜこうなるの？']})}
function drill(l){let i=0,ok=0;const s=step(l.id),nx=nextOf(l.id);
 const q=()=>{show(bar(`${s.n}　${l.title}`)+dots(i,l.qs.length)+`<div class="mid"><div class="quiz"></div><div class="nav"><button id="bk">コツを見る</button><button class="go" id="nx" hidden>${i<l.qs.length-1?'次へ':'おわり'}</button></div></div>`,l.color);
  wire('l-'+l.id);$('#bk').onclick=()=>go('l-'+l.id);
  quiz($('.quiz'),l.qs[i],{key:l.id+':'+i,done:f=>{if(f)ok++;$('#nx').hidden=false}});
  $('#nx').onclick=()=>{if(++i<l.qs.length)q();else fin()}};
 const fin=()=>{st.done[l.id]=1;save();
  show(bar(`${s.n}　${l.title}`)+`<div class="mid"><div class="panel"><h2>${ok}／${l.qs.length}問、1回で正解</h2><p>${ok===l.qs.length?'全部できました。':'まちがえた問題は、はじめの画面の「まちがえた問題」でもう一度できます。'}${nx&&nx.t==='S'?`次は、このコツを使って「${nx.x.title}」を読みます。`:''}</p></div>
  ${isAI?'<div class="nav"><button id="mo">AIに新しい問題を出してもらう</button></div><div id="aiq"></div>':''}
  <div class="nav"><button data-go="">一覧へ</button><button class="go" id="nx">${nx.n}　${nx.x.title}</button></div></div>`,l.color);
  wire('l-'+l.id);goBtns();$('#nx').onclick=()=>go(href(nx));
  if(isAI)$('#mo').onclick=()=>AI.drill(l,$('#aiq'),$('#mo'))};
 q()}

/* 作品 */
let score=0,scoreId='';
function open(s){const t=s.exam||s.test;
 show(bar(`${step(s.id).n}　${kind(step(s.id))}`)+`<div class="cover">${ART.scene(s.cover)}</div>
 <div class="two"><div class="panel"><h2>${num(s)}${s.title}</h2><p class="sub">${s.book}${s.bookY?`（${s.bookY}）`:''}・${s.era}</p><p>${s.intro}</p>
 ${s.outline.length?`<h3 class="h">あらすじ</h3><ol>${s.outline.map(o=>`<li>${o}</li>`).join('')}</ol>`:''}</div>
 <div><div class="panel"><h2>出てくる人</h2><div class="ppl">${s.people.map(p=>`<div>${ART.face(p[0])}<span><b>${p[1]}</b><br><span class="sub">${p[2]}</span></span></div>`).join('')}</div></div>
 <div class="nav"><button id="tx">原文と訳</button><button class="go" id="nx">${s.exam?`問題を解く（${s.qs.length}問）`:'本文を読む'}</button></div></div></div>`,s.color);
 wire('');$('#nx').onclick=()=>{score=0;scoreId=s.id;go(`s-${s.id}-${s.exam?'q':1}`)};$('#tx').onclick=()=>go('t-'+s.id)}
const ctxOf=(s,x)=>`【作品】${s.book}「${s.title}」（${s.era}）\n【場面】${s.intro}\n【登場人物】${s.people.map(p=>p[1]+'：'+p[2]).join('／')}\n【本文】${plain(x.t)}\n【手本の訳】${x.y||s.segs.map(g=>g.y).join('')}`;
const chipsW=['「だれが」がわからない','文法をやさしく教えて','昔の暮らしを知りたい','似た文で練習したい'];
const ask=(s,x)=>isAI?AI.chat({title:s.title,ctx:ctxOf(s,x),chips:chipsW}):copyAsk(s,x);
function seg(s,i){
 if(scoreId!==s.id||!i){score=0;scoreId=s.id}
 const x=s.segs[i],n=s.segs.length;let ans=false;
 show(bar(`${step(s.id).n}<span class="t2">　${s.title}</span>`)+dots(i,n)+`<div class="read"><div class="txt"><div class="tate" tabindex="0" role="region" aria-label="古文の本文" lang="ja">${html(x.t,false)}</div>${more}
 <div class="gloss" aria-live="polite">点線の言葉をタップすると、意味が出ます。</div>
 <div class="tools"><button id="who" aria-pressed="false">だれが</button><button id="yk" aria-pressed="false">今の言葉</button>${talk?'<button id="sp">音で聞く</button>':''}<button id="ai">AIに聞く</button>${isAI?'<button id="my">自分で訳す</button>':''}</div>
 <div class="yaku" hidden>${x.y}</div></div>
 <div><div class="quiz"></div><div class="nav"><button id="pv">${i?'前へ':'はじめへ'}</button><button id="nx">とばす</button></div></div></div>`,s.color);
 wire('s-'+s.id);
 const t=$('.tate');gloss(t,$('.gloss'));
 const lock=()=>s.test&&!ans;
 const tw=()=>{t.classList.toggle('showwho',st.who&&!lock());$('#who').setAttribute('aria-pressed',st.who&&!lock());look()};
 $('#who').hidden=$('#yk').hidden=lock();tw();
 $('#who').onclick=()=>{st.who=!st.who;save();tw()};
 $('#yk').onclick=e=>{const y=$('.yaku');y.hidden=!y.hidden;e.target.setAttribute('aria-pressed',!y.hidden)};
 if(talk)$('#sp').onclick=()=>speak(yomi(x.t));
 $('#ai').onclick=()=>ask(s,x);if(isAI)$('#my').onclick=()=>AI.check(s,x);
 quiz($('.quiz'),x,{key:s.id+':'+i,hint:HY,done:first=>{ans=true;if(first)score++;t.innerHTML=html(x.t,true);
  $('#who').hidden=$('#yk').hidden=false;tw();
  if(s.test){$('.yaku').hidden=false;$('#yk').setAttribute('aria-pressed',true)}
  $('#nx').className='go';$('#nx').textContent=i<n-1?'次へ':'まとめへ'}});
 $('#nx').onclick=()=>go(`s-${s.id}-${i<n-1?i+2:'end'}`);
 $('#pv').onclick=()=>go(i?`s-${s.id}-${i}`:'s-'+s.id)}
const wordsOf=s=>[...s.segs.map(x=>x.t).join('').matchAll(/\[((?:[^\[\]#])+)#([^\]]+)\]/g)].map(m=>[plain(m[1]),m[2]]).filter((w,i,a)=>a.findIndex(v=>v[0]===w[0])===i);
const nextBtn=s=>{const nx=nextOf(s.id);return `<div class="nav"><button data-go="">一覧へ</button><button class="go" data-go="${nx?href(nx):''}">${nx?`${nx.n}　${nx.x.title}`:'一覧へ'}</button></div>`};
function end(s){
 st.done[s.id]=s.test?String(Math.max(scoreId===s.id?score:0,+st.done[s.id]||0)):1;save();
 const all=s.segs.map(x=>x.t).join('');
 show(bar(`${step(s.id).n}　まとめ`)+`<div class="panel"><h2>${s.test?`${score}／${s.segs.length}問、1回で正解`:'読みおわりました'}</h2><p>${s.test?(score>=4?'あらすじも訳もなしで、自分の力で読めました。':'むずかしい文章に、最後まで取り組めました。もう一度読むと、見え方が変わります。'):'今度は、止まらずに全部読んでみましょう。さっきより、場面がうかぶはずです。'}</p></div>
 <div class="read"><div class="txt"><div class="tate" tabindex="0" role="region" aria-label="通しの本文">${html(noWho(all),true)}</div>${more}<div class="gloss" hidden></div>
 <div class="tools"><button data-go="t-${s.id}">原文と訳</button>${talk?'<button id="sp">音で聞く</button>':''}<button id="ai">AIに聞く</button></div></div>
 <div class="quiz"><h3>出てきた言葉</h3><dl class="words">${wordsOf(s).map(w=>`<dt>${w[0]}</dt><dd>${w[1]}</dd>`).join('')}</dl></div></div>${nextBtn(s)}`,s.color);
 wire(`s-${s.id}-${s.segs.length}`);gloss($('.tate'),$('.gloss'));
 if(talk)$('#sp').onclick=()=>speak(yomi(all));
 $('#ai').onclick=()=>ask(s,{t:all});goBtns()}

/* 問題形式 */
function exam(s){
 let i=0;const res=[];const all=s.segs.map(x=>x.t).join('');
 show(bar(`${step(s.id).n}　力だめし`)+`<div id="dt"></div><div class="read"><div class="txt"><div class="tate" tabindex="0" role="region" aria-label="問題の本文">${html(all,true)}</div>${more}
 <div class="gloss" aria-live="polite">点線の言葉は（注）です。タップすると意味が出ます。</div>
 <div class="tools" id="tl" hidden></div></div><div id="qa"></div></div>`,s.color);
 wire('s-'+s.id);const t=$('.tate');gloss(t,$('.gloss'));
 const q=()=>{const x=s.qs[i];$('#dt').innerHTML=dots(i,s.qs.length);
  $('#qa').innerHTML=`<div class="qk">問${i+1}　${x.k}</div><div class="quiz"></div><div class="nav"><span></span><button class="go" id="nx" hidden>${i<s.qs.length-1?'次の問へ':'結果を見る'}</button></div>`;
  $$('.mk',t).forEach(m=>m.classList.toggle('cur',+m.dataset.n===x.n));
  const m=$('.mk.cur',t),r=m.getBoundingClientRect(),b=t.getBoundingClientRect();t.scrollLeft+=r.right-b.right+60;
  quiz($('.quiz'),x,{key:s.id+':'+i,hint:'傍線部の前後2文と、敬語をもう一度見てください。',done:f=>{res.push(f);$('#nx').hidden=false}});
  $('#nx').onclick=()=>{i++;i<s.qs.length?q():fin()}};
 const fin=()=>{const ok=res.filter(Boolean).length;st.done[s.id]=String(Math.max(ok,+st.done[s.id]||0));save();
  $('#dt').innerHTML='';$$('.mk.cur',t).forEach(m=>m.classList.remove('cur'));
  $('#qa').innerHTML=`<div class="panel"><h2>${ok}／${s.qs.length}問、1回で正解</h2><p>${ok===s.qs.length?'全問正解です。初めて見る古文を、自分の力で読みきりました。':'まちがえた問いは、解説の「どこを見れば決まるか」をたしかめておきましょう。'}</p>
  <table>${s.qs.map((x,k)=>`<tr><td>問${k+1}　${x.k}</td><td>${res[k]?'<b class="g">○</b>':'<b class="b">△</b>'}</td></tr>`).join('')}</table><p>本文の下のボタンで、「だれが」と訳を見られます。</p></div>${nextBtn(s)}`;
  $('#tl').hidden=false;$('#tl').innerHTML=`<button id="who" aria-pressed="false">だれが</button><button data-go="t-${s.id}">原文と訳</button>${talk?'<button id="sp">音で聞く</button>':''}<button id="ai">AIに聞く</button>`;
  $('#who').onclick=e=>{const on=t.classList.toggle('showwho');e.target.setAttribute('aria-pressed',on);look()};
  if(talk)$('#sp').onclick=()=>speak(yomi(all));$('#ai').onclick=()=>ask(s,{t:all});goBtns();$('#qa').scrollIntoView({block:'nearest'})};
 q()}

/* 原文と訳 */
const links=b=>(SRC[b]||[]).map(l=>`<li><a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a><span class="sub">${l[2]}</span></li>`).join('');
let from='books';
function text(s){
 const all=s.segs.map(x=>x.t).join('');
 show(bar(`原文と訳<span class="t2">　${s.title}</span>`)+`<div class="panel tight"><h2>${s.title}</h2><p class="sub">${s.book}　${PLACE[s.id]}</p></div>
 <div class="seg3" role="group" aria-label="見せ方">${[['both','両方'],['gen','原文だけ'],['yaku','訳だけ']].map(m=>`<button data-m="${m[0]}" aria-pressed="${st.mode===m[0]}">${m[1]}</button>`).join('')}</div>
 <div class="txt"><div class="tate tall ${st.mode}" tabindex="0" role="region" aria-label="原文と訳">${s.segs.map(x=>`<div class="gn">${html(x.t,true)}</div><div class="yk">${x.y}</div>`).join('')}</div>${more}<div class="gloss" aria-live="polite">点線の言葉をタップすると、意味が出ます。</div>
 <div class="tools"><button id="who" aria-pressed="false">だれが</button>${talk?'<button id="sp">原文を音で聞く</button>':''}<button id="ai">AIに聞く</button></div></div>
 ${links(s.book)?`<div class="panel" style="margin-top:14px"><h2>${s.book}を、もっと読む</h2><ul class="lk">${links(s.book)}</ul><p class="sub">外のサイトが開きます。言葉や文字づかいは、ここの本文と少しちがいます。</p></div>`:''}
 <div class="nav"><button data-go="books">ほかの作品</button><button class="go" data-go="s-${s.id}">${s.exam?'問題を解く':'問いながら読む'}</button></div>`,s.color);
 wire(()=>go(from));const t=$('.tate');gloss(t,$('.gloss'));
 const w=()=>{t.classList.toggle('showwho',st.who);$('#who').setAttribute('aria-pressed',st.who);look()};w();
 $('#who').onclick=()=>{st.who=!st.who;save();w()};
 $$('[data-m]').forEach(b=>b.onclick=()=>{st.mode=b.dataset.m;save();t.className='tate tall '+st.mode;$$('[data-m]').forEach(c=>c.setAttribute('aria-pressed',c===b));t.scrollLeft=0;w()});
 if(talk)$('#sp').onclick=()=>speak(yomi(all));$('#ai').onclick=()=>ask(s,{t:all});goBtns()}
function books(){
 show(bar('原文と訳')+`<p class="intro">このアプリで読む作品の、原文と今の言葉です。問題を解かずに、ただ読むだけでも使えます。</p><div class="list">${STEPS.filter(s=>s.t==='S').map(({x})=>`<button class="item" data-go="t-${x.id}" data-c="${x.color}"><span class="pic">${ART.scene(x.cover)}</span><span class="tx"><span class="sub">${x.book}　${PLACE[x.id]}</span><b>${x.title}</b><span class="sub">${x.era}</span></span></button>`).join('')}</div>
 <div class="panel" style="margin-top:20px"><h2>作品を丸ごと読む</h2>${Object.keys(SRC).filter(links).map(b=>`<h3 class="h">${b}</h3><ul class="lk">${links(b)}</ul>`).join('')}<p class="sub">外のサイトが開きます。</p></div>`);
 wire('');goBtns()}
function memo(){
 show(bar('コツのまとめ')+`<p class="intro">わからなくなった時の、早見表です。</p>${LESSONS.map(l=>`<details class="panel les" data-c="${l.color}"><summary>${num(l)}<b>${l.title}</b></summary>${rb(l.b)}${l.more?rb(l.more):''}<div class="nav"><span></span><button data-go="l-${l.id}-q">練習する</button></div></details>`).join('')}`);
 wire('');goBtns()}

/* まちがえた問題 */
function missList(){return Object.keys(st.miss).map(k=>{const [id,i]=k.split(':'),s=step(id);if(!s)return;
  const x=s.t==='L'?s.x.qs[i]:s.x.exam?s.x.qs[i]:s.x.segs[i];return x&&{k,s,x}}).filter(Boolean)}
function review(){const L=missList();let i=0;
 const q=()=>{if(i>=L.length){const r=missList().length;show(bar('まちがえた問題')+`<div class="mid"><div class="panel"><h2>${r?`あと${r}問です`:'全部できるようになりました'}</h2><p>1回で正解した問題は、ここから消えます。</p></div><div class="nav"><button data-go="">一覧へ</button>${r?'<button class="go" id="ag">もう一度</button>':''}</div></div>`);wire('');goBtns();if(r)$('#ag').onclick=review;return}
  const {k,s,x}=L[i],t=s.t==='S'?(s.x.exam?s.x.segs.find(g=>g.t.includes('⟦'+x.n+'|')).t:x.t):'';
  show(bar('まちがえた問題')+dots(i,L.length)+`<p class="sub">${s.n}　${s.x.title}</p><div class="${t?'read':'mid'}">${t?`<div class="txt"><div class="tate" tabindex="0" role="region" aria-label="本文">${html(t,false)}</div>${more}<div class="gloss" aria-live="polite">点線の言葉をタップすると、意味が出ます。</div></div>`:''}<div><div class="quiz"></div><div class="nav"><button data-go="${href(s)}">もとの所へ</button><button id="nx">とばす</button></div></div></div>`,s.x.color);
  wire('');goBtns();if(t){gloss($('.tate'),$('.gloss'));$$('.mk').forEach(m=>m.classList.toggle('cur',+m.dataset.n===x.n))}
  quiz($('.quiz'),x,{key:k,hint:t?HY:undefined,done:()=>{$('#nx').className='go';$('#nx').textContent='次へ'}});
  $('#nx').onclick=()=>{i++;q()}};
 q()}

/* AIに聞く文を作ってコピー（AI版でない時。通信はしない） */
function copyAsk(s,x){const d=$('#dlg');
 d.innerHTML=`<h2>AIに聞く</h2><p class="sub">聞きたいことを入れてコピーし、ChatGPT・Gemini・Claudeなど、いつも使っているAIに貼りつけてください。AIはまちがえることもあります。${AI_URL?`<br><a href="${AI_URL}" target="_blank" rel="noopener">この中でAIが答える版</a>もあります（Claudeへのログインが必要）。`:''}</p>
 <div class="chips">${chipsW.map(t=>`<button>${t}</button>`).join('')}</div>
 <textarea id="cq" rows="3" aria-label="聞きたいこと" placeholder="例：なぜここで敬語を使うの？"></textarea><p aria-live="polite" id="cm" class="sub"></p>
 <div class="nav"><button id="cl">とじる</button><button class="go" id="cp">コピーする</button></div>`;
 const ta=$('textarea',d);$$('.chips button',d).forEach(b=>b.onclick=()=>{ta.value=b.textContent;$('#cm').textContent=''});
 $('#cl').onclick=()=>d.close();
 $('#cp').onclick=async()=>{const m=$('#cm');if(!ta.value.trim()){m.textContent='聞きたいことを、えらぶか入力してください。';ta.focus();return}
  const txt=`古典を初めて学ぶ人です。専門用語はなるべく使わず、短くやさしく教えてください。\n\n${ctxOf(s,x)}\n【聞きたいこと】${ta.value.trim()}`;
  try{await navigator.clipboard.writeText(txt);m.textContent='コピーしました。AIの画面に貼りつけてください。'}
  catch(e){ta.value=txt;ta.rows=8;ta.select();m.textContent='自動でコピーできませんでした。上の文を選んでコピーしてください。'}};
 d.showModal()}
addEventListener('DOMContentLoaded',()=>{route();if(document.fonts)document.fonts.ready.then(look)});
window.__K={html,plain,yomi,STORIES,LESSONS,STEPS,st,go};
