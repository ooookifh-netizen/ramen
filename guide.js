/* 手順の案内・遊び方・データの引っ越し */
let LOCK=false;/* 引っ越しの読み込み中は、古いデータで上書き保存しない */
const TU=(()=>{const el=i=>document.getElementById(i);
const ST=[null,
{t:'客が来ます。席に着くまで待ちましょう。',ok:()=>F.g.some(g=>g.s==='sit')},
{t:'<b>「注文をとる」</b>を押しましょう。あなたが歩いて聞きに行きます。',q:()=>'#flow [data-do=ticket]',ok:()=>F.ord.length||S.d.n},
{t:'注文どおりに<b>麺→スープ→具</b>の順に押しましょう。光っているボタンが正解です。',q:()=>{const o=actF();return o?`#picks [data-r="${o.k}"][data-v="${o.o[o.k]}"]`:''},ok:()=>F.pass.length||S.d.n},
{t:'ラーメンができました！ <b>「配る」</b>を押して、客に届けましょう。',q:()=>'#flow [data-do=hall]',ok:()=>S.d.n>0},
{t:'お金が入りました！ 客が食べ終わるまで、少し待ちましょう。',ok:()=>F.s.some(s=>s.d)||F.dirt>0},
{t:'<b>「片付け」</b>を押すと、席が空いて次の客が座れます。',q:()=>'#flow [data-do=dish]',ok:()=>!F.s.some(s=>s.d)},
{t:'これが1杯の流れです。次は人を雇います。<b>「強化する」</b>を押しましょう。',q:()=>innerWidth<900?'#tabs [data-tab=s]':'#staffp .hirb button',ok:()=>!el('shop').hidden&&innerWidth<900||S.up.cook+S.up.hall>0},
{t:'<b>「厨房を雇う」</b>か<b>「ホールを雇う」</b>を押して、1人選びましょう。採用費は日給1日分です。',q:()=>S.mode==='hire'?'':'#staffp .hirb button',ok:()=>S.up.cook+S.up.hall>0},
{t:'準備ができました！ <b>厨房は調理、ホールは配る・片付け</b>を自動でします。稼いだお金で人と設備を増やし、「店長になる」を目指しましょう。',end:1}];
const on=()=>S.tut>0&&FL()&&!S.ch&&!BASE;
document.head.append(Object.assign(document.createElement('style'),{textContent:`#tut{background:#ffd45c;color:var(--ink);padding:9px 14px;font-size:15px;font-weight:700;line-height:1.5;display:grid;grid-template-columns:1fr auto;gap:4px 10px;align-items:center}#tut:not([hidden]):not(.co)+#ctl{display:none}#tut .cb{display:grid;gap:2px;justify-items:center}#card textarea{margin-top:8px}#tut small{font-size:13px;display:block;font-weight:900;color:#35557f}#tut button{min-height:44px;border-radius:10px;padding:0 12px;font-size:14px;font-weight:900;background:var(--ink);color:#fff}#tut .q{background:none;color:var(--ink);text-decoration:underline;padding:0 2px}
.tg{outline:4px solid #ffd45c!important;outline-offset:2px;animation:tgp .7s infinite alternate;position:relative;z-index:3;opacity:1!important}@keyframes tgp{to{outline-offset:6px}}
#card ol.hw{list-style:none;counter-reset:h;margin:8px 0;padding:0}#card .hw li{counter-increment:h;display:grid;grid-template-columns:34px 1fr;gap:10px;padding:8px 0;border-bottom:1px solid #c5d6ea;font-size:15px}#card .hw li::before{content:counter(h);width:32px;height:32px;border-radius:50%;background:var(--red);color:#fff;font-weight:900;display:grid;place-items:center}#card h3{font-size:18px;margin:20px 0 4px;color:var(--red)}#card .hw b{display:block}
#card textarea,#card .cd{width:100%;border:2px solid var(--wood2);border-radius:12px;background:#fff;color:var(--ink);font:700 16px "Zen Maru Gothic",sans-serif;padding:10px 12px;user-select:all}#card textarea{height:74px;font-size:16px;resize:none}#card .cd{font-size:23px;letter-spacing:.06em;text-align:center}`}));
function start(){S.mode='play';S.tut=1;if(F&&F.own===S&&!F.g.length)F.next=.3}
/* 案内の間は、客が怒らず、日も進まない */
function hold(){if(!on())return;if(S.tut<8)S.t=Math.min(S.t,6);if(!F)return;for(const g of F.g)if(g.s==='sit'||g.s==='wait'||g.s==='queue')g.p=g.m;if(F.g.length>=2)F.next=Math.max(F.next,3);else if(S.tut<2)F.next=Math.min(F.next,.4)}
/* 強化の画面では時間が止まるため、手順の確認は描画のたびに行う */
const adv=()=>{if(on()&&F&&!HM.show())for(let n=0;n<9&&ST[S.tut]&&!ST[S.tut].end&&ST[S.tut].ok();n++)S.tut++};
/* 店長になるまで、今やるとよいことを1つずつ示す */
const cOn=()=>!on()&&FL()&&!S.ch&&!BASE&&!S.boss&&!S.nc&&S.mode==='play'&&!HM.show()&&(S.d.n||S.day>1||S.up.cook+S.up.hall);
const YN=n=>Math.round(n).toLocaleString()+'円',NX={cook:['厨房のバイト','調理を任せられます'],hall:['ホールのバイト','配る・片付けを任せられます'],ticket:['券売機','注文を自動で受けます'],dish:['食洗機','丼を自動で洗います']};
function tip(){const n=AUTO4.filter(k=>S.up[k]).length,h=`店長まで ${n}／4`,l=['cook','hall'].flatMap(k=>S.staff[k].map((x,i)=>({x,k,i}))),t=l.find(a=>a.x.hp<35&&!a.x.off&&!a.x.sick),due=wageF()+rentF(),vis=!el('shop').hidden||innerWidth>=900;
 if(S.red||S.money<0)return{h:'赤字に注意',t:`所持金がマイナスです。あと${Math.max(1,3-S.red)}日続くと倒産します。「営業」の融資で借りるか、自分でも作って売上を増やしましょう。`,b:['融資を見る','mo']};
 if(t)return{h,t:`<b>${t.x.n}さん</b>が疲れています。休ませないと、体調を崩します。`,b:['休ませる','r:'+t.k+':'+t.i]};
 const k=AUTO4.find(k=>!S.up[k]);if(!k)return null;const w=k==='cook'||k==='hall',p=w?Math.min(...candF(k).map(c=>peek(c,k).pay)):U[k].c[0],need=p+(w?due*.5:Math.min(due,1500));
 if(S.money>=need)return{h,t:`次は<b>${NX[k][0]}</b>（${YN(p)}）です。${NX[k][1]}。`,b:vis&&(innerWidth>=900||pn()===(w?'st':'eq'))?null:['開く',w?'st':'eq'],q:w?`#staffp .hirb [data-buy=${k}]`:`#ups [data-buy=${k}]`};
 return{h,t:`次は<b>${NX[k][0]}</b>（${YN(p)}）。あと${YN(Math.max(0,need-S.money))}ためましょう。${S.d.lost>2?'客が怒って帰っています。注文を先にとると、減らせます。':S.up.cook&&!S.up.hall?'バイトが作った丼を、早めに配るのがこつです。':'今日の家賃と日給'+YN(due)+'は、残しておきます。'}`}}
let pn=()=>'st',goP=()=>{};
let tgt=[];
function draw(put){adv();for(const e of tgt)e.classList.remove('tg');tgt=[];const v=on()&&!HM.show()&&S.mode==='play',s=ST[S.tut],c=!v&&cOn()?tip():null;el('tut').hidden=!(v&&s)&&!c;el('tut').classList.toggle('co',!!c);if(c){put('tut',`<div><small>${c.h}</small>${c.t}</div><span class="cb">${c.b?`<button data-tu="g_${c.b[1]}">${c.b[0]}</button>`:''}<button data-tu="nc" class="q">消す</button></span>`);if(c.q){tgt=[...document.querySelectorAll(c.q)].filter(e=>!e.disabled);for(const e of tgt)e.classList.add('tg')}return}if(!v||!s)return;put('tut',`<div><small>手順 ${S.tut}／${ST.length-1}</small>${s.t}</div>${s.end?'<button data-tu="end">わかった</button>':'<button data-tu="skip" class="q">とばす</button>'}`);const q=s.q?.();if(q){tgt=[...document.querySelectorAll(q)];for(const e of tgt)e.classList.add('tg')}}
const how=()=>`<h2>遊び方</h2><p>屋台から始めて、全国一のラーメン会社を目指すゲームです。</p><h3>1杯の流れ</h3><ol class="hw"><li><span><b>注文をとる</b>席に着いた客に、注文を聞きに行きます。</span></li><li><span><b>調理する</b>注文どおりに、麺→スープ→具の順に押します。間違えずに続けると、チップが増えます。</span></li><li><span><b>配る</b>「配る」の吹き出しが出たら、客に届けます。</span></li><li><span><b>片付ける</b>食べ終わった席を片付けると、次の客が座れます。</span></li></ol>
<h3>お店を大きくする</h3><p><b>スタッフ</b>：厨房は調理、ホールは配る・片付けを自動でします。毎日成長し、お金でも育てられます。</p><p><b>設備</b>：製麺機・券売機・食洗機は、レベルを上げるほど速くなります。</p><p><b>営業時間</b>：長く開けると稼げますが、スタッフが疲れます。</p><p><b>お金</b>：毎日、家賃と人件費を払います。所持金が3日続けてマイナスだと倒産です。</p>
<h3>店長になったら</h3><p><b>やること</b>：急ぎの用事を1か所で片付けられます。「おまかせ」で、店の世話を店長に任せられます。</p><p><b>今週の目標</b>：3つから1つ選び、達成するとごほうびがもらえます。</p><p><b>季節</b>：12日ごとに替わり、売れる味と、客の増える場所が変わります。</p><p><b>味の開発</b>：試作で客の好みを探し、看板商品に決めましょう。</p><h3>3つの章</h3><ol class="hw"><li><span><b>一軒の店</b>30席の大型店にして、開店資金50万円をためます。</span></li><li><span><b>2号店、3号店へ</b>店長を決めて店を増やし、5店すべてを黒字にします。地区の客は、ライバル店と取り合いになります。</span></li><li><span><b>本社経営</b>店は店長が回します。社長は方針・人事・新事業を決め、全国8地方でシェア1位を目指します。麺帝国も同じ目標で攻めてくるので、決戦で地方を奪い合います。</span></li></ol>
<h3>友達と対戦</h3><p>グループを作り、URLを送ると参加してもらえます。会社の規模と、毎日変わる3分の対戦で競えます。</p><h3>困ったとき</h3><p>右上の「‖」で一時停止、家のマークでホームに戻ります。上の「速さ」で2倍・3倍にもできます。</p>${!S.ch&&S.up.cook+S.up.hall<1?'<button data-tu="start">手順を見ながら遊ぶ</button>':''}<button data-hm="back" class="sk">ホームに戻る</button>`;
function click(k){if(k==='nc')S.nc=1;else if(k.startsWith('g_')){const v=k.slice(2).split(':');if(v[0]==='r'){const x=S.staff[v[1]]?.[+v[2]];if(x){x.off=true;if(F)syncA()}}else goP(v[0])}else if(k==='start'){S.nc=0;start();HM.off()}else S.tut=0}
return{start,hold,draw,how,click,on,link:(a,b)=>{pn=a;goP=b}}})();
/* ---- データの引っ越し ---- */
const MX=(()=>{const el=i=>document.getElementById(i),MAIN='ramen-shinya-1',KS=[MAIN,'ramen-groups','ramen-daily','ramen-fb','ramen-sound'],BK='ramen-backup',DAY7=6048e5,AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
let code='',text='',msg='',busy=false,inc=null,f={c:'',t:''};
const pack=()=>{save0();const o={app:'ramen',at:Date.now(),k:{}};for(const k of KS){const v=localStorage.getItem(k);if(v)o.k[k]=v}return o};let save0=()=>{};
/* 受け取ったデータの文字から、画面を壊す記号を取り除く */
const wash=v=>typeof v==='string'?v.replace(/[<>&"'`]/g,''):Array.isArray(v)?v.map(wash):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k])=>k!=='__proto__').map(([k,x])=>[k,(k==='start2'||k==='start3')&&typeof x==='string'?JSON.stringify(wash(JSON.parse(x))):wash(x)])):v;
function check(o){if(o?.app!=='ramen'||!o.k?.[MAIN])throw Error('bad');const s=wash(JSON.parse(o.k[MAIN]));if(s.v!==1||typeof s.money!=='number'||!s.up||!s.staff)throw Error('bad');const k={[MAIN]:JSON.stringify(s)};for(const q of KS.slice(1))if(o.k[q])k[q]=JSON.stringify(q==='ramen-fb'?JSON.parse(o.k[q]):wash(JSON.parse(o.k[q])));return{k,s,at:o.at}}
const zip=async(b,C)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(C)).arrayBuffer());
async function toText(o){const u=await zip(new TextEncoder().encode(JSON.stringify(o)),new CompressionStream('gzip'));let s='';for(const c of u)s+=String.fromCharCode(c);return'RAMEN1:'+btoa(s)}
async function fromText(t){t=t.replace(/\s/g,'');if(!t.startsWith('RAMEN1:'))throw Error('bad');const u=Uint8Array.from(atob(t.slice(7)),c=>c.charCodeAt(0));return JSON.parse(new TextDecoder().decode(await zip(u,new DecompressionStream('gzip'))))}
const run=async(t,fn)=>{if(busy)return;busy=true;msg=t;try{await fn();if(msg===t)msg=''}catch(e){msg=/fs404|old|bad/.test(e)?'データが見つかりません。文字の間違いや、期限切れがないか確かめてください。':'うまくいきませんでした。電波を確かめて、もう一度押してください。'}busy=false};
const I=v=>({integerValue:String(v)}),T=v=>({stringValue:v});
const mk=()=>run('番号を作っています…',async()=>{const u=(await DY.token()).uid,r=crypto.getRandomValues(new Uint8Array(12)),c=[...r].map(x=>AB[x%32]).join('');await DY.req('/saves/'+c,{method:'PATCH',body:JSON.stringify({fields:{d:T(await toText(pack())),u:T(u),t:I(Date.now()),v:T('ramen')}})});code=c.match(/.{4}/g).join('-')});
const rd=()=>run('探しています…',async()=>{const c=f.c.toUpperCase().replace(/[Ａ-Ｚ０-９]/g,x=>String.fromCharCode(x.charCodeAt(0)-65248)).replace(/[^A-Z0-9]/g,'');if(c.length!==12){msg='番号は12文字です。';return}const j=await DY.req('/saves/'+c),d=j.fields||{};const cl=d.v?.stringValue==='ramenc';if(!cl&&d.v?.stringValue!=='ramen'||!d.d?.stringValue||!cl&&Date.now()-+d.t.integerValue>DAY7)throw Error('old');inc={...check(await fromText(d.d.stringValue)),c,cl,t:+d.t.integerValue}});
const rt=()=>run('読み込んでいます…',async()=>{inc=check(await fromText(f.t))});
const sum=s=>`${s.ch===3||s.vis?'3章 '+(s.h?.m||1)+'か月目':s.ch===2?'2章 '+(s.c?.day||1)+'日目':'1章 '+s.day+'日目'}・${Math.round(s.money).toLocaleString()}円`;
async function put(){const x=inc;if(!x)return;await run('入れ替えています…',async()=>{const b=pack();if(S.mode!=='title'||S.day>1)localStorage.setItem(BK,JSON.stringify(b));LOCK=true;for(const k in x.k)localStorage.setItem(k,x.k[k]);if(x.cl)CL.adopt(x.c,x.t);else if(x.c)try{const u=(await DY.token()).uid;await DY.req('/saves/'+x.c,{method:'PATCH',body:JSON.stringify({fields:{d:T(''),u:T(u),t:I(0),v:T('ramen')}})})}catch{}location.reload()})}
function undo(){try{const b=check(JSON.parse(localStorage.getItem(BK)));LOCK=true;for(const k in b.k)localStorage.setItem(k,b.k[k]);localStorage.removeItem(BK);location.reload()}catch{msg='戻せるデータがありませんでした。'}}
const has=()=>{try{return!!localStorage.getItem(BK)}catch{return false}};
function body(){const m=msg?`<p class="fm">${msg}</p>`:'';if(inc)return`${inc.cl?'<p>自分のデータか確かめてから、読み込んでください。</p>':''}<p><b>受け取ったデータ</b><br>${sum(inc.s)}</p><p><b>この端末の今のデータ</b><br>${S.hb==='title'?'まだありません':sum(BASE||S)}</p><p>入れ替えると、この端末の今のデータは置き換わります。1回だけ、元に戻せます。</p>${m}<button data-mx="put">このデータに入れ替える</button><button data-mx="no" style="background:var(--wood)">やめる</button>`;
 return`${CL.page()}${DY.ON?`<h3>番号で移す</h3><p>リンクを送れないときに使います。</p><h3>前の端末で：番号を作る</h3>${code?`<div class="cd">${code}</div><p>新しい端末でこのゲームを開き、「設定」→「データを移す」に入れてください。<b>7日間、1回だけ</b>使えます。番号は、ほかの人に見せないでください。</p><button data-mx="cc">番号をコピー</button>`:'<button data-mx="mk">引っ越しの番号を作る</button>'}<h3>新しい端末で：番号を入れる</h3><div class="ent"><input id="mx_c" maxlength="16" autocapitalize="characters" autocomplete="off" aria-label="引っ越しの番号" placeholder="12文字の番号"><button data-mx="rd">読み込む</button></div>`:'<p class="fm">ここでは番号を使えません。下の「長い文字」で公開ページへ移せます。</p>'}${m}<h3>長い文字で移す</h3><p>番号が使えないときの方法です。文字をコピーし、新しい端末の下の欄に貼ります。</p>${text?`<textarea id="mx_o" readonly aria-label="データの文字"></textarea><button data-mx="ct">文字をコピー</button>`:'<button data-mx="tx" style="background:var(--wood)">データを文字にする</button>'}<textarea id="mx_t" aria-label="受け取った文字" placeholder="受け取った文字をここに貼る"></textarea><button data-mx="rt" style="background:var(--wood)">この文字から読み込む</button>${has()?'<button data-mx="undo" class="sk">前回の入れ替えを元に戻す</button>':''}`}
function paint(){const r=el('mxb');if(!r)return;const h=body();if(r._h!==h){r._h=h;r.innerHTML=h;if(el('mx_c'))el('mx_c').value=f.c;if(el('mx_t'))el('mx_t').value=f.t;if(el('mx_o'))el('mx_o').value=text}}
const cp=(t,e)=>(navigator.clipboard?.writeText(t)||Promise.reject()).then(()=>e.textContent='コピーしました',()=>msg='コピーできませんでした。文字を長押しして選んでください。');
function click(k,e,save){save0=save;if(k==='mk')mk();else if(k==='rd')rd();else if(k==='rt')rt();else if(k==='tx')run('文字にしています…',async()=>{text=await toText(pack())});else if(k==='cc')cp(code,e);else if(k==='ct')cp(text,e);else if(k==='put')put();else if(k==='no'){inc=null;msg=''}else if(k==='undo')undo()}
document.addEventListener('input',e=>{if(e.target.id==='mx_c')f.c=e.target.value;if(e.target.id==='mx_t')f.t=e.target.value});
return{paint,click,modal:()=>'<h2>データを守る・移す</h2><div id="mxb" class="frm"></div><button data-hm="back" class="sk">ホームに戻る</button>',reset:()=>{code='';text='';msg='';inc=null;CL.open()},text:()=>toText(pack()),open:c=>{if(!['set','how','mv'].includes(S.mode))S.hb=S.mode;S.mode='mv';text='';code='';inc=null;f.c=c;rd()}}})();
