/* データの自動預かり：端末から消えても「続きから遊ぶリンク」で戻せる */
const CL=(()=>{const el=i=>document.getElementById(i),KEY='ramen-cloud',MAIN='ramen-shinya-1',AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',UA=navigator.userAgent;
let m={};try{m=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(m))}catch{}},APP=/ Line\//.test(UA)?'line':/FBAN|FBAV|Instagram|MicroMessenger/.test(UA)?'app':'';
let last=0,sent=0,busy=false,nw=0,bad=false,t0=Date.now();
const live=()=>DY.ON&&!m.off&&!LOCK;
const code=()=>{if(!m.c){m.c=[...crypto.getRandomValues(new Uint8Array(12))].map(x=>AB[x%32]).join('');keep()}return m.c};
/* openExternalBrowser=1 を付けると、LINEからでも、いつものブラウザで開く */
const url=()=>location.origin+location.pathname+'?openExternalBrowser=1#s'+code();
const local=()=>{try{return JSON.parse(localStorage.getItem(MAIN))}catch{return null}};
const T=v=>({stringValue:v}),I=v=>({integerValue:String(v)});
/* 2分に1回まで。ほかの端末で先に進んでいたら、上書きせずに知らせる */
async function sync(force){const s=local();if(!live()||busy||nw||!s||s.mode==='title'||s.at===sent||!force&&Date.now()-last<120000)return;busy=true;last=Date.now();try{const p='/saves/'+code();let r=0;if(m.ok)try{const j=await DY.req(p);r=+(j.fields?.t?.integerValue||0)}catch(e){if(!/fs404/.test(e))throw e}
 if(r>(m.t||0)+1000){nw=r}else{const u=(await DY.token()).uid,d=await MX.text(),old=m.t;m.t=s.at;keep();try{await DY.req(p,{method:'PATCH',body:JSON.stringify({fields:{d:T(d),u:T(u),t:I(s.at),v:T('ramenc')}})})}catch(e){m.t=old;keep();throw e}m.ok=1;m.l=Date.now();sent=s.at;keep()}bad=false}catch{bad=true}busy=false}
setInterval(()=>{if(Date.now()-t0>25000&&!document.hidden)sync()},15000);
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(Date.now()-last>15000)sync(true)}else if(Date.now()-last>300000){last=0;sync()}});
/* 開いたときに、預けたデータのほうが新しくないか確かめる */
async function boot(){const h=/^#s([A-Z2-9]{12})$/.exec(location.hash);if(h){try{history.replaceState(null,'',location.pathname)}catch{}if(DY.ON&&!BASE){if(m.c===h[1]&&local()&&local().mode!=='title'){try{const j=await DY.req('/saves/'+h[1]);if(+(j.fields?.t?.integerValue||0)<=(m.t||0)+1000)return}catch{return}}MX.open(h[1])}return}
 if(live()&&m.ok&&local())try{const j=await DY.req('/saves/'+m.c),r=+(j.fields?.t?.integerValue||0);if(r>(m.t||0)+1000)nw=r}catch{}}
function start(){if(DY.ON&&!/Firefox/.test(UA))navigator.storage?.persist?.().catch(()=>{});boot()}
const ago=()=>{const n=Math.floor((Date.now()-(m.l||0))/60000);return n<1?'たった今':n<60?n+'分前':n<1440?Math.floor(n/60)+'時間前':Math.floor(n/1440)+'日前'};
const line=()=>`<a class="ln2" data-cl="said" href="https://line.me/R/share?text=${encodeURIComponent('【深夜のラーメン屋】続きから遊ぶリンク（自分用。人に送らないでください）\n'+url())}" target="_blank" rel="noopener">LINEで自分に送る</a>`;
const btns=()=>`${line()}<button data-cl="copy">リンクをコピー</button>`;
/* 決算画面で、1・3・7・14日目だけすすめる */
const due=()=>live()&&m.ok&&!m.said&&!S.ch&&[1,3,7,14].includes(S.last?.day);
const card=()=>due()?`<div class="clb"><b>データが消えないように</b><p>続きから遊ぶリンクを、自分に送っておきましょう。画面を消しても、別の端末でも、続きから遊べます。</p>${btns()}</div>`:'';
const inapp=()=>APP&&DY.ON?`<div class="clb w"><b>この画面では、データが消えやすくなります</b><p>${APP==='line'?'いつものブラウザで開きましょう。':'右上や下のメニューから「ブラウザで開く」を選びましょう。'}${S.mode!=='title'&&m.ok?'今のデータも引き継ぎます。':''}</p>${APP==='line'?`<a class="ln2" href="${S.mode!=='title'&&m.ok?url():location.origin+location.pathname+'?openExternalBrowser=1'}">いつものブラウザで開く</a>`:S.mode!=='title'&&m.ok?'<button data-cl="copy">続きから遊ぶリンクをコピー</button>':''}</div>`:'';
const home=()=>nw?`<div class="clb w"><b>別の端末のデータのほうが新しいです</b><p>どちらで続けますか？</p><button data-cl="new">新しいほうを読み込む</button><button data-cl="mine" class="s2">この端末のデータで続ける</button></div>`:inapp()||(live()&&m.ok&&!m.said&&S.mode!=='title'?`<div class="clb"><b>データを守る</b><p>続きから遊ぶリンクを、自分に送っておきましょう。</p>${btns()}</div>`:'');
const page=()=>!DY.ON?'':`<h3>続きから遊ぶリンク</h3>${m.off?'<p>自動の預かりは止まっています。端末のデータが消えると、戻せません。</p><button data-cl="on">自動で預ける</button>':`<p>データを自動で預かっています。<b>画面を消しても、データが消えても、このリンクを開けば続きから遊べます。</b>何度でも使えます。</p>${m.ok?`<div class="cd" style="font-size:14px;letter-spacing:0;overflow-wrap:anywhere;text-align:left">${url()}</div>${btns()}<p>最後に預けた時刻：${ago()}${bad?'（今は通信できていません）':''}<br><b>このリンクは、人に送らないでください。</b>開いた人が、あなたの店を続けられてしまいます。</p>`:S.mode==='title'?'<p>ゲームを始めると、リンクが出ます。</p>':`<p>${bad?'通信できませんでした。電波を確かめてください。':'準備しています…'}</p>`}<button data-cl="off" class="sk">預かりをやめて、預けたデータを消す</button>`}`;
function click(k,e){if(k==='copy'){(navigator.clipboard?.writeText(url())||Promise.reject()).then(()=>{e.textContent='コピーしました';setTimeout(()=>{m.said=1;keep()},1500)},()=>e.textContent='コピーできません。長押しで選んでください')}
 else if(k==='said')setTimeout(()=>{m.said=1;keep()},800);else if(k==='on'){m.off=0;keep();sync(true)}else if(k==='mine'){m.t=nw;nw=0;keep();sync(true)}else if(k==='new')MX.open(m.c)
 else if(k==='off'){const c=m.c,had=m.ok;m={off:1};keep();sent=0;if(had)DY.token().then(t=>DY.req('/saves/'+c,{method:'PATCH',body:JSON.stringify({fields:{d:T(''),u:T(t.uid),t:I(0),v:T('ramenc')}})})).catch(()=>{})}}
document.head.append(Object.assign(document.createElement('style'),{textContent:`.clb{background:#ffe9a3;color:var(--ink);border-radius:14px;padding:12px 14px;margin:0 0 12px;font-size:15px;line-height:1.5;text-align:left}.clb.w{background:#fff1ee;border:2px solid var(--warn)}.clb b{font-size:16px}.clb p{margin:2px 0 0!important;font-size:14px!important}.clb button,#card .clb button{width:100%;min-height:48px;border-radius:12px;background:var(--red);color:#fff;font-weight:900;font-size:15px;margin:8px 0 0}.clb button{text-align:center;display:block;box-shadow:none!important}#home .clb{margin:14px 0 4px}
.clb .s2,#card .clb .s2{background:var(--wood)}`}));
document.addEventListener('click',e=>{if(e.target.closest('a[data-cl]'))click('said')});
/* 招待URLをアプリの中で開いた人へ */
const inv=g=>APP?`<div class="clb w"><b>この画面では、データが消えやすくなります</b><p>${APP==='line'?'いつものブラウザで開いてから、参加しましょう。':'右上や下のメニューから「ブラウザで開く」を選んでから、参加しましょう。'}</p>${APP==='line'?`<a class="ln2" href="${location.origin+location.pathname}?openExternalBrowser=1#g${g}">いつものブラウザで開く</a>`:''}</div>`:'';
return{inv,start,card,due,home,page,click,sync,open:()=>sync(true),adopt:(c,t)=>{m={c,t,ok:1,said:1,l:Date.now()};keep()}}})();
