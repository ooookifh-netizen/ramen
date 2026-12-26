/* 街の客の取り合い：2章の店ごとに、地区の客をライバルと分け合う */
/*LR*/
/* p=値段 r=評判 s=席と看板 の効きやすさ。地区ごとに有効な手が違う */
const RT={k:{n:'黒田',x:'安さで勝負する店。この地区の客は、値段をよく見ます。',tip:'値段を「安く」するのが、いちばん効きます。',p:3.2,r:.8,s:.5,b:.9,mv:['cut','pull','cut']},
 m:{n:'澄川',x:'味で知られる名店。この地区の客は、評判をよく見ます。',tip:'評判を上げるのが、いちばん効きます。値段は高めでも客が離れにくい地区です。',p:1,r:1.7,s:.4,b:.95,mv:['menu','pull','menu']},
 t:{n:'らーめん号',x:'宣伝の得意な大手。この地区の客は、店の大きさと看板をよく見ます。',tip:'店を広げ、看板を強くするのが、いちばん効きます。',p:1.8,r:1,s:1.3,b:1,mv:['ad','cut','ad']}};
const MV={cut:{n:'3日間の値下げ',t:'こちらも値段を「安く」にすると、ほぼ防げます。'},ad:{n:'3日間の宣伝',t:'チラシを配ると、ほぼ防げます。'},menu:{n:'新メニュー',t:'地区限定メニューがあると、ほぼ防げます。'},pull:{n:'スタッフの引き抜き',t:'引き止めの昇給をすると、防げます。'}};
const FLY=5000,LIM=40000,RAREA={hon:'k',gaku:'k',ju:'k',koku:'m',off:'m',eki:'t'};
const isK=i=>S.ch===2&&!!i&&S.c.st.some(s=>s.rv&&s.rv.i===i),rivAt=i=>S.c.st.find(s=>s.rv&&s.rv.i===i);
const pf=()=>N2()?[.9,1,1.1][(st0().pl||0)+1]:1;
const shareF=()=>{const h=st0().sh;return h===undefined?1:h*.01*(h<20?.9:1)};
function initR(){const c=S.c;if(c.rv)return;c.rv=1;c.inu=[];c.kb=[];c.st.forEach((s,k)=>{s.sh=45;s.pl=0;enterR(s)})}
function enterR(s){const c=S.c,d=RAREA[LOT[s.i].ty],t=s.lt===d?rnd(Object.keys(RT).filter(q=>q!==d)):d,fr=LOT.map((_,i)=>i).filter(i=>i&&!store(i)&&!isK(i)&&!c.inu.includes(i)&&i!==c.sel).sort((a,b)=>dist2(a,s.i)-dist2(b,s.i));s.lt=t;s.rv={t,i:fr.length>4?fr[0]:0,b:RT[t].b+(s.beat||0)*.12,cd:3+Math.floor(Math.random()*3),on:'',d:0,nx:'',q:Math.floor(Math.random()*3)};s.win=0}
/* 今いる店(S)の、落ち着く先の割合 */
function aimR(s){const r=s.rv,T=RT[r?r.t:s.lt||'k'],a=(S.rep/60)**T.r*pf()**-T.p*(1+T.s*(S.up.seat*.13+S.up.sign*.07))*.88*(s.lim?1.4:1)*(s.fly>0?1.5:1)*(1+.06*sigM()),o=r?.4:.55;let b=0;if(r){b=r.b;if(r.on==='cut')b*=s.pl<0?1:1.6;if(r.on==='ad')b*=s.fly>0?1:1.6;if(r.on==='menu')b*=s.lim?1:1.5}const z=a+b+o;return{sh:a/z*100,rs:b/z*100}}
const wantP=()=>crewAll().filter(({x})=>!x.mg).sort((a,b)=>a.x.sa+a.x.lo-b.x.sa-b.x.lo)[0],pullT=()=>crewAll().find(({x})=>x.pu),keepC=x=>pullT()?daily1(pullT().x,pullT().k)*5:0;
function rivalDay(){if(S.mode==='bust2')return;initR();const c=S.c,N=c.last.notes,G=c.last.good=[];
 /* 相手が動くのは、会社全体で5〜7日に1回、1店だけ */
 const go=c.day>=(c.nw||4)?rnd(c.st.filter(s=>s.rv&&!s.rv.nx&&!s.rv.on&&s.rv.cd<=1)):null;if(go)c.nw=c.day+5+Math.floor(Math.random()*3);eachN((s,k)=>{const at=nameN(k)+'の地区：';if(!s.rv&&c.day>=(s.nr||0)){enterR(s);N.push(at+'「'+RT[s.rv.t].n+'」が店を出しました')}
  const r=s.rv;if(r){const n=RT[r.t].n;r.b=Math.min(r.b+.022,RT[r.t].b+.9);if(r.d>0&&--r.d<=0){r.on='';if(s.plb!==undefined){s.pl=s.plb;delete s.plb}}
   if(r.nx){const m=r.nx;r.nx='';if(!openR(S,s,m))r.b=Math.max(RT[r.t].b-.2,r.b-.12);r.cd=3+Math.floor(Math.random()*3);if(m==='pull'){const g=pullT();if(g){const x=g.x,ok=x.pu===2||Math.random()>cl(.8-x.lo/150-x.sa/300,.1,.7);x.pu=0;if(ok)G.push(nameN(k)+'：'+x.n+'さんは、引き抜きを断って残りました');else{S.staff[g.k].splice(g.i??S.staff[g.k].indexOf(x),1);syncUp();N.push(nameN(k)+'：'+x.n+'さんが、'+n+'に引き抜かれました')}}}else{r.on=m;r.d=3;if(openR(S,s,m))r.b+=.12}}
   else if(!r.on)r.cd--;if(s===go){let m=RT[r.t].mv[r.q++%3];if(m==='pull'){const g=crewAll().length>2&&wantP();if(g)g.x.pu=1;else m=RT[r.t].mv[0]}r.nx=m}}
  const a=aimR(s);s.sh=s.sh===undefined?35:s.sh;s.po=s.sh;s.sh+=(a.sh-s.sh)*.35;s.rs=(100-s.sh)*(a.rs?a.rs/(100-a.sh):0);if(s.fly>0)s.fly--;
  if(s.rv){s.win=s.sh>=70?(s.win||0)+1:0;if(s.win>=5){if(s.rv.i)c.inu.push(s.rv.i);G.push(at+RT[s.rv.t].n+'が撤退しました！'+(s.rv.i?LOT[s.rv.i].n+'の跡地に、4割引で出店できます':''));for(const{x}of crewAll())x.pu=0;s.rv=null;s.rs=0;s.win=0;s.beat=(s.beat||0)+1;s.nr=c.day+12;S.rep=Math.min(100,S.rep+3)}}})}
function actR(q){const s=st0();if(q[0]==='p'){s.pl=+q.slice(1);delete s.plb}else if(q==='cut'){if(s.pl<0)return;s.plb=s.pl||0;s.pl=-1}else if(q==='fly'){if(S.money<FLY||s.fly>0)return;S.money-=FLY;S.d.inv+=FLY;s.fly=3}else if(q==='lim'){if(S.money<LIM||s.lim)return;S.money-=LIM;S.d.inv+=LIM;s.lim=1}else if(q==='keep'){const g=pullT(),p=g&&keepC();if(!g||g.x.pu===2||S.money<p)return;S.money-=p;S.d.inv+=p;g.x.pu=2;g.x.sa=cl(g.x.sa+15);g.x.lo=cl(g.x.lo+5)}}
/* ほかの店のことも、その場で決められるようにする */
const actAt=(k,q)=>{const m=S.c.m;mount(k);actR(q);mount(m)};
/* 3日後の割合の見込み：[何もしない, 備える] */
const guessR=s=>{const r=s.rv,m=r.nx,k=[r.on,s.pl,s.fly,s.lim],f=()=>Math.round(s.sh+(aimR(s).sh-s.sh)*.725);r.on=m;const a=f();if(m==='cut')s.pl=-1;if(m==='ad')s.fly=3;if(m==='menu')s.lim=1;const b=f();[r.on,s.pl,s.fly,s.lim]=k;return[a,b]};
/* 今の動きに、まだ備えていないか */
const openR=(o,s,f)=>{const r=s.rv,m=f||r&&(r.nx||r.on);if(!m)return'';const ok=m==='cut'?s.pl<0:m==='ad'?s.fly>0:m==='menu'?s.lim:![...o.staff.cook,...o.staff.hall].some(x=>x.pu===1);return ok?'':m};
/*/LR*/
const RV=(()=>{document.head.append(Object.assign(document.createElement('style'),{textContent:`.n2 #stabs{grid-template-columns:repeat(6,minmax(0,1fr));gap:4px}.n2 #stabs button{font-size:13px}
.shr{display:flex;height:26px;border-radius:8px;overflow:hidden;margin:6px 0 4px;background:#8a97a8}.shr i{display:block}.shr .a{background:#ffd45c}.shr .b{background:#d9432e;border-left:2px solid #fff}.shr .c{border-left:2px solid #fff;flex:1}.shl{display:flex;flex-wrap:wrap;gap:2px 14px;font-size:14px;font-weight:700}.shl span::before{content:"";display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:5px;border:1px solid #0006;background:#8a97a8}.shl .a::before{background:#ffd45c}.shl .b::before{background:#d9432e}
.rnw{border:2px solid var(--warn);background:#fff1ee;border-radius:12px;padding:10px 12px;margin:0 0 10px;font-size:15px;line-height:1.5}.rnw.ok{border-color:#2f8a50;background:#ecf8ef}#card .rnw p{margin:4px 0;font-size:14px}#card .rnw button{margin:6px 0 0;min-height:48px;font-size:15px;padding:4px 8px}
.rvb{background:#0f3262;border-radius:12px;padding:12px;margin-bottom:10px;font-size:15px;line-height:1.55}.rvb p{margin:0 0 4px;font-size:15px}.rvb h3{font-size:16px;font-weight:900;margin:0 0 4px}.rvb.al{background:#5c2230;border:2px solid var(--warn)}.rvb.sf{border:2px solid #7fd39a}.rvb button{min-height:48px;border-radius:12px;background:var(--glow);color:var(--ink);font-weight:900;font-size:15px;width:100%;margin-top:6px;padding:4px 8px}.rvb button:disabled{background:#2a5a96;color:#c9dcf4}.p3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.p3 button{background:#2a5a96;color:#fff}.p3 .on{background:var(--cream);color:var(--ink)}`}));
const bar=s=>{const a=Math.round(s.sh??45),b=s.rv?Math.round(s.rs??30):0;return`<div class="shr" aria-hidden="true"><i class="a" style="width:${a}%"></i>${b?`<i class="b" style="width:${b}%"></i>`:''}<i class="c"></i></div><div class="shl"><span class="a">自分の店 ${a}%</span>${b?`<span class="b">${RT[s.rv.t].n} ${b}%</span>`:''}<span>ほかの店 ${100-a-b}%</span></div>`};
const newsR=(o,s)=>{const r=s.rv,m=r&&(r.nx||r.on);return m?`${RT[r.t].n}：${r.nx?(m==='pull'?'引き抜きのねらいあり':'あすから'+MV[m].n):MV[m].n+'中（あと'+r.d+'日）'}`:''};
/* 日付が変わる画面に出す知らせ。その場で手を打てる */
const pend=()=>N2()&&!!S.c.rv&&S.c.st.some((s,k)=>s.rv?.nx&&openR(k===S.c.m?S:s,s));
const cards=y=>{const c=S.c,m0=c.m,o=[];if(!c.rv)return'';c.st.forEach((s,k)=>{const r=s.rv;if(!r?.nx)return;mount(k);const m=r.nx,op=openR(S,s),g=pullT(),n=RT[r.t].n,b=(q,t,p)=>`<button data-rn="${k}:${q}" ${S.money<p?'disabled style="opacity:.5"':''}>${t}</button>`;
 o.push(`<section class="rnw ${op?'':'ok'}"><b>${nameN(k)}の地区：${m==='pull'?`${n}が、${g?.x.n}さんを引き抜こうとしています`:`${n}が、あすから${MV[m].n}を始めます`}</b>${m==='pull'?(op?`<p>満足${Math.round(g.x.sa)}・お店愛${Math.round(g.x.lo)}。低いほど、引き抜かれやすくなります。</p>`:''):(()=>{const[p,q]=guessR(s);return op?`<p>独占率は今${Math.round(s.sh)}%。3日後の見込みは、<b>何もしないと${p}%、手を打つと${q}%</b>です。</p>`:`<p>独占率は今${Math.round(s.sh)}%。3日後の見込みは${q}%です。</p>`})()}${!op?'<p><b>備えました。</b></p>':m==='pull'?b('keep',`引き止めの昇給 ${y(keepC())}`,keepC()):m==='cut'?b('cut','こちらも1割引にする（終わると元の値段に戻ります）',0):m==='ad'?b('fly',`チラシを配る（3日間） ${y(FLY)}`,FLY):b('lim',`地区限定メニューを作る（ずっと） ${y(LIM)}`,LIM)}</section>`)});mount(m0);return o.join('')};
const act=v=>{const[k,q]=v.split(':');if(S.mode==='ledger2'&&S.c.st[+k])actAt(+k,q)};
const pane=y=>{if(!N2())return'';const s=st0(),r=s.rv,T=r&&RT[r.t],m=r&&(r.nx||r.on),op=openR(S,s),g=pullT(),d=s.po===undefined?0:Math.round(s.sh)-Math.round(s.po);
 return`<div class="rvb"><h3>${nameN(S.c.m)}の地区の客</h3>${bar(s)}<p style="margin-top:8px">きのうから ${d>0?'＋'+d:d<0?'−'+-d:'±0'}ポイント。割合が高いほど、客が増えます。${s.sh<20?'<br><b>20%を切っているので、客がさらに1割減っています。</b>':''}</p>${r?`<p>70%以上を5日守ると、相手は撤退します。${s.win?`<b>いま${s.win}日目です。</b>`:''}</p>`:`<p><b>この地区にライバルはいません。</b>しばらくすると、新しい店が来ます。</p>`}</div>
${m?`<div class="rvb ${op?'al':'sf'}"><h3>${r.nx?'あす：':'いま：'}${T.n}の${MV[m].n}${r.nx?'':`（あと${r.d}日）`}</h3><p>${op?MV[m].t:'備えはできています。'}</p>${m==='pull'&&g?`<p>ねらわれている人：<b>${g.x.n}</b>（満足${Math.round(g.x.sa)}・お店愛${Math.round(g.x.lo)}）</p>${g.x.pu===1?`<button data-rv="keep" ${S.money<keepC()?'disabled':''}>引き止めの昇給 ${y(keepC())}</button>`:''}`:''}</div>`:''}
${r?`<div class="rvb"><h3>相手：${T.n}</h3><p>${T.x}</p><p>${T.tip}</p></div>`:''}
<div class="rvb"><h3>この店の値段</h3><div class="p3">${[[-1,'安く','1割引'],[0,'ふつう','そのまま'],[1,'高く','1割増し']].map(([v,n,t])=>`<button data-rv="p${v}" class="${(s.pl||0)===v?'on':''}" aria-pressed="${(s.pl||0)===v}">${n}<br><small>${t}</small></button>`).join('')}</div></div>
<div class="rvb"><h3>客を増やす手</h3><button data-rv="fly" ${s.fly>0||S.money<FLY?'disabled':''}>${s.fly>0?`チラシの効果中（あと${s.fly}日）`:`チラシを配る（3日間） ${y(FLY)}`}</button><button data-rv="lim" ${s.lim||S.money<LIM?'disabled':''}>${s.lim?'地区限定メニューを販売中':`地区限定メニューを作る（ずっと） ${y(LIM)}`}</button></div>`};
return{bar,pane,news:newsR,cards,pend,act}})();
