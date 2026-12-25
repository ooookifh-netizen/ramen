/* 2章「チェーン化」。index.html の S, price, buy などを使う */
/*L2*/
const D2=40,GOAL2=10,NEED=4,SHUT=4;
const TY={hon:{n:'本店',d:58,p:1,r:9000,c:0},
 eki:{n:'駅前',d:112,p:1,r:22000,c:110000,col:'#d8583f',x:'客がとても多いが、家賃が高い'},
 gaku:{n:'学生街',d:98,p:.86,r:10000,c:70000,col:'#4f8f86',x:'客は多いが、単価が安い'},
 off:{n:'オフィス街',d:88,p:1.12,r:13000,c:80000,col:'#6f6aa8',x:'単価は高いが、昼に集中する'},
 ju:{n:'住宅街',d:66,p:1,r:7000,c:50000,col:'#b0773a',x:'客足が安定している'},
 koku:{n:'国道沿い',d:56,p:1.04,r:4000,c:40000,col:'#7b8a45',x:'家賃は安いが、客が少ない'}};
const LOT=[['hon','本店',49,47],['eki','中央駅前',36,29],['eki','駅ビル',62,28],['eki','駅裏',49,12],['gaku','大学正門',12,14],['gaku','下宿通り',12,37],['gaku','図書館前',28,10],['off','ビジネス街',88,14],['off','市役所前',74,11],['off','銀行通り',87,37],['ju','緑ヶ丘',13,62],['ju','団地前',32,64],['ju','さくら町',18,86],['koku','国道北',87,62],['koku','国道南',84,86],['koku','港インター',62,86],['ju','川沿い',66,63]].map(a=>({ty:a[0],n:a[1],x:a[2],y:a[3]}));
const SY={ck:{n:'セントラルキッチン',c:[260000],w:9000,d:'食材を1店ずつ自動で補充する'},truck:{n:'配送トラック',c:[250000,520000],w:4000,d:'自動の補充が速くなる',need:'ck'},hr:{n:'採用係',c:[280000],w:7000,d:'足りない店員を自動で採用する'},school:{n:'研修所',c:[380000],w:5000,d:'店員が辞めにくくなる'},manual:{n:'共通マニュアル',c:[160000,360000,680000],w:2000,d:'味が落ちにくくなり、最低限の味を保つ'}};
const NM=['佐藤','高橋','田中','伊藤','渡辺','山本','中村','小林','加藤','吉田','山田','松本','井上','木村','清水','斎藤','森','池田'];
const JB={food:{n:'食材を補充',t:1.5},staff:{n:'店員を採用',t:2},q:{n:'味を指導',t:3}};
const mk=()=>{const v=[2,2,2];for(let i=0;i<3+Math.floor(Math.random()*3);i++){const k=Math.floor(Math.random()*3);if(v[k]<5)v[k]++}return{id:Math.floor(Math.random()*9999),n:rnd(NM),sp:v[0],ta:v[1],pe:v[2],fav:rnd(['eki','gaku','off','ju','koku'])}};
const mkS=(i,m)=>({i,m,food:100,staff:NEED,q:62,rep:i?48:70,sale:0,cost:0,pr:null,red:0,n:0,cool:0,rival:0,cut:0,leave:0});
function begin2(){const b={money:S.money,rep:S.rep,rp:S.rp,up:S.up,rec:S.rec,tot:S.tot,loan:S.loan,leg:S.leg,fast:S.fast,boss:S.boss,sig:S.sig,regs:S.regs,best:S.best,log:S.log,seen:S.seen,path:S.path,mio:S.mio,bread:S.bread};S.start2=JSON.stringify(b);S.ch=2;S.mode='play';S.red=0;S.ev=null;S.q=[];S.seats=S.seats.map(()=>({s:'empty'}));S.c={day:1,t:0,st:[mkS(0,{id:3,n:'あなた',sp:3,ta:4,pe:4,fav:'hon'})],sy:{ck:0,truck:0,hr:0,school:0,manual:0},cand:newC(),sel:0,jobs:[],acc:{ck:0,hr:0},ev:null,evT:90,news:'',nt:0,last:null,clear:false}}
const store=i=>S.c.st.find(s=>s.i===i),lot=s=>LOT[s.i],ty=s=>TY[LOT[s.i].ty];
const near=i=>S.c.st.filter(s=>s.i!==i&&Math.hypot(LOT[s.i].x-LOT[i].x,(LOT[s.i].y-LOT[i].y)*.9)<25).length;
const crowd=i=>Math.max(.55,1-.12*near(i));
const say2=(m,t=5)=>{S.c.news=m;S.c.nt=t};
const openC=i=>Math.round(TY[LOT[i].ty].c*(1+.45*(S.c.st.length-1))*pm('open')/1000)*1000;
const unit=s=>(price(0)+40*S.rec.miso+60*S.rec.ton)*(S.sig?1.06:1)*pm('price')*(S.bread?1.04:1)*ty(s).p*(.82+.0028*s.q)*(s.cut>0?.8:1);
const fixed=s=>ty(s).r+s.staff*3500+(s.i?6000:0);
const syW=()=>Object.keys(SY).reduce((a,k)=>a+SY[k].w*S.c.sy[k],0);
const due=()=>S.c.st.reduce((a,s)=>a+fixed(s),0)+syW()+interest();
const trouble=s=>[s.food<22&&'食材',s.staff<NEED-1&&'人手',s.q<38&&'味',s.rep<32&&'評判'].filter(Boolean);
const wave=(t,x)=>t==='off'?(x>.32&&x<.66?2.2:.38):t==='ju'||t==='hon'?1:x>.3&&x<.48||x>.68&&x<.88?1.55:.68;
function fix(k,s){if(k==='food')s.food=100;else if(k==='staff'){if(s.staff<NEED){s.staff++;S.money-=4000;s.cost+=4000}}else s.q=Math.min(100,s.q+32)}
function job(k,i){const c=S.c,s=store(i);if(!s||c.jobs.length>=3||c.jobs.some(j=>j.k===k&&j.i===i))return false;if(k==='food'&&s.food>85||k==='staff'&&s.staff>=NEED||k==='q'&&s.q>92)return false;c.jobs.push({k,i,t:JB[k].t});return true}
const worst=k=>S.c.st.filter(s=>!S.c.jobs.some(j=>j.k===k&&j.i===s.i)&&(k==='food'?s.food<60:k==='staff'?s.staff<NEED:s.q<60)).sort((a,b)=>a[k]-b[k])[0];
function open2(i,ci){const c=S.c,p=openC(i);if(!i||store(i)||isK(i)||S.money<p)return false;S.money-=p;if(c.cand[ci].mio)S.mio=2;c.st.push(mkS(i,c.cand[ci]));c.cand=newC();say2(LOT[i].n+'店が開店しました');return true}
function swap2(i,ci){const s=store(i);if(!i||!s||S.money<15000)return false;S.money-=15000;if(S.c.cand[ci].mio)S.mio=2;s.m=S.c.cand[ci];S.c.cand=newC();say2(LOT[i].n+'店の店長が'+s.m.n+'さんに替わりました');return true}
function sys2(k){const c=S.c,p=SY[k].c[c.sy[k]];if(p===undefined||S.money<p||SY[k].need&&!c.sy[SY[k].need])return false;S.money-=p;c.sy[k]++;return true}
function ans2(a){const c=S.c,e=c.ev;if(!e)return;c.ev=null;c.evT=70+Math.random()*50;const s=store(e.i);if(!s)return;const n=LOT[e.i].n+'店';
 if(e.k==='pull'){if(a===0){S.money-=e.p;s.m.pe=Math.min(5,s.m.pe+1);say2(s.m.n+'店長は残ってくれました')}else{const o=s.m.n;s.m={id:77,n:'代理',sp:2,ta:1,pe:1,fav:''};say2(o+'店長が辞め、代理が入りました。交代を考えましょう',8)}}
 else if(a===0){s.cut=D2*2;say2(n+'は2日間、値下げで対抗します')}else if(s.q>=65){s.rep=Math.min(100,s.rep+14);s.rival=0;say2(n+'は味で勝ちました。評判が上がりました')}else{s.rep=Math.max(0,s.rep-14);say2(n+'は味で負け、評判が落ちました')}}
function tick2(dt){const c=S.c;c.t+=dt;c.nt-=dt;const x=c.t/D2,L=c.sy;
 if(c.jobs[0]&&(c.jobs[0].t-=dt)<=0){const j=c.jobs.shift(),s=store(j.i);if(s)fix(j.k,s)}
 if(L.ck){c.acc.ck+=dt;if(c.acc.ck>=[5,2.6,1.2][L.truck]){const s=c.st.filter(s=>s.food<60).sort((a,b)=>a.food-b.food)[0];if(s){fix('food',s);c.acc.ck=0}}}
 if(L.hr){c.acc.hr+=dt;if(c.acc.hr>=5){const s=c.st.filter(s=>s.staff<NEED).sort((a,b)=>a.staff-b.staff)[0];if(s){fix('staff',s);c.acc.hr=0}}}
 for(const s of c.st){const y=ty(s),m=s.m,hon=s.i===0;s.cool=Math.max(0,s.cool-dt);s.rival=Math.max(0,s.rival-dt);s.cut=Math.max(0,s.cut-dt);
  const dem=(y.d+(hon?S.up.sign*5:0))*wave(lot(s).ty,x)*(.4+s.rep*.009)*crowd(s.i)*pm('dem')*kuro(s.i)*(m.fav===lot(s).ty?1.15:1)*(s.rival>0&&!s.cut?.6:1)/D2;
  const lv=S.up,cap=s.food>0?(105+m.sp*13+(hon?(lv.cook+lv.hall+lv.dish+lv.ticket+lv.noodle)*4:0))*s.staff/NEED*1.25/D2:0,sv=Math.min(dem,cap)*dt;
  s.food=Math.max(0,s.food-sv*1.05);const g=sv*unit(s),f=sv*(FOOD+30);s.sale+=g;s.cost+=f;S.money+=g-f;s.n+=sv;S.tot+=sv;
  s.q=Math.max([0,42,55,68][L.manual],s.q-(17-m.ta*2.2)*pm('dq')*(1-.25*L.manual)*dt/D2);
  s.rep+=(22+pm('rep')+s.q*.6+Math.min(1,dem?cap/dem:1)*24-s.rep)*.42*dt/D2;
  s.leave+=(.75-m.pe*.1)*(L.school?.5:1)*dt/D2*(.5+Math.random());if(s.leave>=1){s.leave=0;if(s.staff>1)s.staff--}}
 if(c.ev){if((c.ev.t-=dt)<=0)ans2(1)}else if(c.st.length>2&&(c.evT-=dt)<=0){const s=rnd(c.st.filter(s=>s.i&&s.m.n!=='代理'));if(s){const k=rnd(['pull','rival']);if(k==='rival')s.rival=D2*2;c.ev={k,i:s.i,t:16,p:15000+(s.m.sp+s.m.ta+s.m.pe)*2000}}else c.evT=40}
 if(c.t>=D2)close2()}
function close2(){const c=S.c;let sum=0;const shut=[];for(const s of c.st){const f=fixed(s);S.money-=f;s.pr=Math.round(s.sale-s.cost-f);sum+=s.pr;s.red=s.pr<0?s.red+1:0;s.sale=s.cost=s.n=0;if(s.i&&s.red>=SHUT)shut.push(s)}
 const w=syW()+interest();S.money=Math.round(S.money-w);sum-=w;c.st=c.st.filter(s=>!shut.includes(s));c.jobs=c.jobs.filter(j=>store(j.i));if(c.ev&&!store(c.ev.i))c.ev=null;
 S.red=S.money<0?S.red+1:0;c.last={sum,w,day:c.day};c.day++;c.t=0;rivalDay();c.cand=newC();
 const good=c.st.filter(s=>s.pr>0).length;
 if(shut.length)say2(shut.map(s=>LOT[s.i].n+'店').join('、')+'は赤字が'+SHUT+'日続き、閉店しました',9);
 else if(S.red)say2('会社の所持金がマイナスです。あと'+(3-S.red)+'日続くと倒産します',9);
 if(S.red>=3)S.mode='bust2';else if(!c.clear&&c.st.length>=GOAL2&&good===c.st.length){c.clear=true;S.log.b=c.day-1;S.mode='clear2'}}
function away2(sec){const c=S.c,L=c.sy;if(!(L.ck&&L.hr&&L.manual)||!c.last)return 0;return Math.max(0,Math.round(c.last.sum*Math.min(sec,28800)/D2*.03/10)*10)}
/* 助っ人：1章の店を30秒だけ動かす。会社の時間は止まる */
let BASE=null;
const canHelp=s=>s.cool<=0&&trouble(s).length>0;
function help2(i){const s=store(i);if(!s||!canHelp(s))return false;BASE=S;const b=S;S=fresh();Object.assign(S,{mode:'play',money:b.money,rep:60,leg:b.leg,sig:b.sig,rec:{...b.rec},help:30,hi:i,rp0:0});S.up.seat=1;S.up.sign=3;for(let k=0;k<4;k++)S.q.push({id:S.id++,p:32,vip:false});return true}
function helped(){const h=S,b=BASE;S=b;BASE=null;const s=store(h.hi),gain=h.money-b.money,up=Math.min(30,h.d.n*4);s.rep=Math.min(100,s.rep+up);s.food=100;s.q=Math.min(100,s.q+Math.min(30,h.d.n*3));s.cool=D2*1.5;s.sale+=gain;S.money=h.money;S.rp+=h.rp;S.best=Math.max(S.best||0,h.best);S.res={n:h.d.n,gain,up:Math.round(up),rp:h.rp,i:h.hi};S.mode='helped'}
/*/L2*/
const C2=(()=>{let H,held=false,tab='s';const el=i=>document.getElementById(i);
const shop=(t,dark)=>`<svg viewBox="0 0 44 40" aria-hidden="true"><path d="M4 16h36v22H4z" fill="${dark?'#6b5560':'#ffce7a'}"/><path d="M1 16L8 5h28l7 11z" fill="#6b3420"/><path d="M4 16h36v8H4z" fill="${t?'#ff3b1f':'#d93a26'}"/><path d="M13 16v8M22 16v8M31 16v8" stroke="#8d2114" stroke-width="1.5"/><path d="M17 27h10v11H17z" fill="#8d4a2b"/></svg>`;
function init(h){H=h;const st=document.createElement('style');st.textContent=`
#c2{display:none;max-width:1240px;margin:auto}.ch2 main{display:none}.ch2 #c2{display:grid;grid-template-columns:minmax(0,1fr)}
.help #tabs,.help #shop{display:none!important}.help main{grid-template-columns:minmax(0,1fr)!important}.help #kitchen{display:block!important}
#map{position:relative;height:clamp(350px,52vh,480px);background:#2b1322;overflow:hidden}#map>svg{position:absolute;inset:0;width:100%;height:100%}
.pin{position:absolute;transform:translate(-50%,-50%);width:62px;min-height:48px;background:none;padding:0;font-size:12px;font-weight:700;line-height:1.15;text-shadow:0 1px 3px #000,0 0 3px #000}
.pin svg{width:42px;display:block;margin:auto}.pin.lot::before{content:"";display:block;width:22px;height:22px;margin:4px auto 2px;border:2px dashed #ffe9bd;border-radius:6px;background:#0004}
.pin.on{z-index:3}.pin.on svg,.pin.on.lot::before{outline:3px solid #fff;outline-offset:1px;border-radius:6px}.pin.bad svg{filter:drop-shadow(0 0 7px #ff4b2b) drop-shadow(0 0 7px #ff4b2b)}
.pin em{position:absolute;top:-9px;left:50%;transform:translateX(-50%);font-style:normal;background:var(--red);color:#fff;border-radius:8px;padding:2px 6px;white-space:nowrap;text-shadow:none;z-index:2}
#n2{background:var(--cream);color:var(--ink);padding:9px 14px;font-weight:700;font-size:15px;min-height:42px}#n2 div{display:flex;gap:8px;margin-top:6px}#n2 button{flex:1;min-height:46px;border-radius:10px;background:var(--red);color:#fff;font-weight:700;font-size:14px;padding:4px 8px}#n2 button+button{background:var(--wood)}
#f2{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:8px 10px;background:var(--wood)}#f2 button{background:#4a2114;border-radius:10px;min-height:56px;padding:4px 2px;font-size:13px;font-weight:700;line-height:1.3}#f2 b{display:block;font-size:17px}#f2 .jam{background:var(--red)}#f2 p{grid-column:1/-1;margin:0;font-size:13px;min-height:20px}
#t2{display:grid;grid-template-columns:1fr 1fr}#t2 button{min-height:46px;background:#3a1a2e;font-weight:900}#t2 .on{background:var(--cream);color:var(--ink)}
#one{background:var(--cream);color:var(--ink);padding:14px 14px 22px}#one h2{font-size:22px}#one p{margin:4px 0;font-size:15px}
#one .g{display:grid;grid-template-columns:3.2em 1fr 3em;gap:8px;align-items:center;font-weight:700;font-size:14px;margin:5px 0}#one .g span{height:12px;border-radius:6px;background:#e3c79c;overflow:hidden}#one .g i{display:block;height:100%;background:#8d4a2b}#one .g.low i{background:var(--red)}#one .g b{text-align:right}
#one .b{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin-top:10px}#one .b button,.mg button{min-height:48px;border-radius:12px;background:#f7cf8c;color:var(--ink);font-weight:900;font-size:14px;padding:4px}#one .b .h{grid-column:1/-1;background:var(--red);color:#fff}#one button:disabled{opacity:.4;cursor:default}
.mg{display:grid;grid-template-columns:44px 1fr auto;gap:10px;align-items:center;border-top:1px solid #dbb988;padding:8px 0;font-size:14px}.mg svg{width:44px;height:58px}.mg button{min-width:88px;background:var(--red);color:#fff}
#one summary{min-height:44px;display:flex;align-items:center;font-weight:900;cursor:pointer;margin-top:8px;text-decoration:underline}
#co{background:#3a1a2e;padding:14px 12px 24px}#co h2{font-size:21px;margin:4px 0 8px}#co .goal{background:var(--red);border-radius:12px;padding:10px 14px;margin-bottom:14px;font-weight:700;font-size:15px}#co .rs{background:none;text-decoration:underline;min-height:44px;font-size:14px;padding:0;margin-top:12px}
@media(max-width:600px){.ch2 #hud div:nth-child(3),.help #hud div:nth-child(2),.help #hud div:nth-child(3){display:none}}
@media(min-width:900px){.ch2 #c2{grid-template-columns:minmax(0,1fr) 400px}#t2{display:none}#one,#co{display:block!important}#map{height:480px}}`;document.head.append(st);
 const d=document.createElement('section');d.id='c2';d.innerHTML=`<div><div id="map"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h36v50H0z" fill="#24504c"/><path d="M24 20h50v32H24zM38 0h22v24H38z" fill="#7a2f2a"/><path d="M64 0h36v50H74V20H62V0z" fill="#3f3c6c"/><path d="M0 50h76v50H0z" fill="#5f3d24"/><path d="M54 72h46v28H54zM76 50h24v50H76z" fill="#46502b"/><path d="M0 74C25 70 35 82 50 75S62 52 78 50 92 48 100 52" stroke="#1f3a5c" stroke-width="4" fill="none"/><path d="M0 22h100" stroke="#1c0b17" stroke-width="2.4"/><path d="M0 22h100" stroke="#ffe9bd" stroke-width=".6" stroke-dasharray="2 2"/><path d="M24 0v100M75 0v100M0 50h100M49 22v78M0 75h100" stroke="#ffffff22" stroke-width="1"/></svg><div id="pins"></div></div><div id="n2" role="status"></div><div id="f2"></div><div id="t2"><button data-c2="tab" data-v="s">選んだ店</button><button data-c2="tab" data-v="c">会社</button></div><section id="one"></section></div><aside id="co"></aside>`;document.querySelector('main').after(d);
 addEventListener('pointerdown',()=>held=true,true);for(const e of['pointerup','pointercancel'])addEventListener(e,()=>setTimeout(()=>held=false,60),true)}
const stat=m=>`速さ${m.sp}　味${m.ta}　人望${m.pe}${TY[m.fav]&&m.fav!=='hon'?'<br>得意：'+TY[m.fav].n:''}`;
const cands=(i,act,l,cost)=>S.c.cand.map((m,k)=>`<div class="mg">${H.man(m,0)}<div><b>${m.n}</b><br>${stat(m)}</div><button data-c2="${act}" data-i="${i}" data-v="${k}" ${S.money<cost?'disabled':''}>${l}</button></div>`).join('');
let openD=false;
function draw(){const c=S.c,y=H.yen;el('rep').textContent=Math.round(c.st.reduce((a,s)=>a+s.rep,0)/c.st.length);el('day').textContent=c.day+'日目・'+c.st.length+'店';el('clock').firstChild.style.width=c.t/D2*100+'%';
 if(held)return;
 H.put('pins',LOT.map((l,i)=>{const s=store(i),t=s?trouble(s):[];return`<button class="pin ${s||isK(i)?'':'lot'} ${t.length?'bad':''} ${c.sel===i?'on':''}" style="left:${l.x}%;top:${l.y}%" data-c2="sel" data-i="${i}">${t.length?`<em>${t[0]}</em>`:''}${s?shop(t.length,s.food<=0):isK(i)?shop(0).replaceAll('#d93a26','#2c2733').replaceAll('#6b3420','#111').replaceAll('#ffce7a','#8a8494'):''}${isK(i)?'黒田の店':l.n}</button>`}).join(''));
 const e=c.ev,yd=c.last?`きのうの会社の利益：${y(c.last.sum)}`:'空き地を選ぶと、出店できます。';
 H.put('n2',e?(e.k==='pull'?`${LOT[e.i].n}店の${store(e.i)?.m.n}店長に、引き抜きの話が来ています。<div><button data-c2="ans" data-v="0">引き止める（${y(e.p)}）</button><button data-c2="ans" data-v="1">見送る</button></div>`:`${LOT[e.i].n}店の近くに、ライバル店ができました。<div><button data-c2="ans" data-v="0">2日間、値下げで対抗</button><button data-c2="ans" data-v="1">味で勝負（味65以上で勝ち）</button></div>`):c.nt>0?c.news:yd);
 const j=c.jobs;H.put('f2',[['food','食材を補充',s=>s.food<22],['staff','店員を採用',s=>s.staff<NEED],['q','味を指導',s=>s.q<38]].map(([k,l,f])=>{const n=c.st.filter(f).length,w=worst(k);return`<button data-c2="auto" data-v="${k}" class="${n?'jam':''}">${l}<b>${w?LOT[w.i].n:'なし'}${n>1?' ほか'+(n-1):''}</b></button>`}).join('')+`<p>${j.length?'作業中：'+j.map(q=>LOT[q.i].n+'店の'+JB[q.k].n).join(' → '):'あなたは手が空いています（作業は3つまで予約できます）'}</p><p>今日の終わりに払うお金（家賃・人件費・利息など）：<b style="display:inline;font-size:15px">${y(due())}</b></p>`);
 el('one').hidden=tab!=='s';el('co').hidden=tab!=='c';document.querySelectorAll('#t2 button').forEach(b=>b.classList.toggle('on',b.dataset.v===tab));
 const i=c.sel,s=store(i),l=LOT[i],t=TY[l.ty];
 if(s){const g=(n,v,b,x)=>`<div class="g ${b?'low':''}">${n}<span><i style="width:${v}%"></i></span><b>${x??v}</b></div>`,r5=v=>Math.round(v/2)*2;
  H.put('one',`<h2>${l.n}${i?'店':''}</h2><p>${t.n}　店長：${s.m.n}${near(i)?`　<b>近くの自分の店${near(i)}軒と客を奪い合い中</b>`:''}</p><p>きのうの利益：<b>${s.pr===null?'まだなし':y(s.pr)}</b>${i&&s.red?`　<b style="color:#b3200c">赤字${s.red}日目（${SHUT}日で閉店）</b>`:''}</p>${g('食材',r5(s.food),s.food<22)}${g('店員',s.staff/NEED*100,s.staff<NEED-1,s.staff+'人')}${g('味',r5(s.q),s.q<38)}${g('評判',r5(s.rep),s.rep<32)}
  <div class="b">${Object.keys(JB).map(k=>`<button data-c2="job" data-v="${k}" data-i="${i}">${JB[k].n}</button>`).join('')}<button class="h" data-c2="help" data-i="${i}" ${canHelp(s)?'':'disabled'}>${canHelp(s)?'助っ人に入る（30秒）':s.cool>0&&trouble(s).length?'助っ人は少し休憩中':'助っ人は、店が困ったときに入れます'}</button></div>${i?`<details ${openD?'open':''}><summary data-c2="det">店長を交代する（${y(15000)}）</summary>${cands(i,'swap','任せる',15000)}</details>`:''}`)}
 else if(isK(i))H.put('one',`<h2>黒田の店（${l.n}）</h2><p>${t.n}に出ているライバル店です。近くにある自分の店は、客が1軒につき7%減ります。</p><p>近くに<b>評判75以上</b>の自分の店があれば、やがて撤退します。</p>`);
 else{const p=openC(i);H.put('one',`<h2>${l.n}に出店する</h2><p><b>${t.n}</b>：${t.x}</p><p>出店費用 <b>${y(p)}</b>　家賃 <b>${y(t.r)}</b>／日</p><p>${near(i)?`近くに自分の店が${near(i)}軒あり、客が約${Math.round((1-crowd(i))*100)}%減ります。`:'近くに自分の店はありません。'}</p><p>${S.money<p?`あと${y(Math.ceil((p-S.money)/1000)*1000)}で出店できます。`:'店長を選ぶと、すぐに開店します。'}</p>${cands(i,'open','出店する',p)}`)}
 const up=(a,o,lv,cur,u,f)=>Object.entries(o).map(([k,x])=>{const q=x.c[lv[k]],no=x.need&&!c.sy[x.need];return`<div class="up"><div><strong>${x.n}</strong>　Lv.${lv[k]}<small>${x.d}${x.w?`（1日${y(x.w)}）`:''}</small></div><button ${a}="${f?k:'sys'}" data-v="${k}" ${q===undefined||cur<q||no?'disabled':''}>${q===undefined?'最大':no?'先に'+(x.need==='ck'?'厨房':''):u(q)}</button></div>`}).join('');
 const ok=c.st.filter(s=>s.pr>0).length;
 H.put('co',`<div class="goal">${c.clear?'2章クリア済み。このまま会社を育てられます。<br><button data-go="ch3" style="background:var(--cream);color:var(--ink);border-radius:10px;min-height:44px;padding:0 16px;margin-top:6px;font-weight:900">3章へ進む</button>':`2章の目標：${GOAL2}店舗を出し、同じ日にすべて黒字にする<br>今：${c.st.length}店舗、黒字は${ok}店舗`}</div>${S.path?`<p style="margin:0 0 12px;font-size:15px">経営の道：<b>${PATH[S.path].n}</b></p>`:''}<h2>会社の仕組み</h2>${up('data-c2',SY,c.sy,S.money,y,0)}<h2 style="margin-top:20px">本店の味（全店に効く）</h2><p style="font-size:14px;margin:0">レシピは${S.rp}個。助っ人で間違えずに5杯作るごとに1つ増えます。</p>${up('data-buy',R,S.rec,S.rp,q=>'レシピ '+q,1)}${H.loanUI(y,'日')}<button class="rs" data-c2="reset">1章の最初からやり直す</button>`)}
function modal(m){const y=H.yen;
 if(m==='intro2')return`<svg viewBox="0 0 44 40" style="width:110px">${shop().replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg><h1>2章 チェーン化</h1><p>今の店を<b>本店</b>にして、街に店を増やします。地図の空き地を選び、店長を決めると開店します。</p><p>困った店は赤く光ります。食材・店員・味の世話をし、いよいよ危ないときは<b>助っ人</b>として厨房に入りましょう。</p><p>店が${SHUT}日続けて赤字だと閉店、会社の所持金が3日続けてマイナスだと倒産です。</p><p>1章で5話まで進めた常連客は、この先で力になってくれます（今 <b>${pals()}／4人</b>）。先に1章で親しくなることもできます。</p><button data-c2="begin">2章を始める</button><button data-go="play">1章に戻る</button>`;
 if(m==='helped'){const r=S.res;return`<h2>助っ人おつかれさま</h2><p>${LOT[r.i].n}店で${r.n}杯売りました。</p><dl><dt>もうけ</dt><dd>${y(r.gain)}</dd><dt>評判</dt><dd>+${r.up}</dd>${r.rp?`<dt>レシピ</dt><dd>+${r.rp}</dd>`:''}</dl><p>食材も補充しました。</p><button data-go="play">会社に戻る</button>`}
 if(m==='clear2')return`<h1>2章クリア</h1><p>${S.c.day-1}日目、${S.c.st.length}店舗すべてが黒字になりました。いよいよ全国へ。</p><button data-go="ch3">3章へ進む</button><button data-go="play">この会社を続ける</button><button data-card="1" style="background:#c9822c">結果カードを作る</button>`;
 if(m==='bust2')return`<h1>倒産</h1><p>会社の支払いが3日続けてできず、チェーンは解散しました。${S.c.day-1}日間の経営でした。</p><button data-c2="again">2章の最初からやり直す</button><button data-card="1" style="background:#c9822c">結果カードを作る</button>`;
 return''}
function click(d){const k=d.c2,i=+d.i,v=d.v;
 if(k==='begin')begin2();else if(k==='again'){const b=JSON.parse(S.start2);S={...fresh(),...b};begin2()}
 else if(k==='sel'){S.c.sel=i;tab='s';openD=false}else if(k==='tab')tab=v;else if(k==='auto'){const s=worst(v);if(s)job(v,s.i)}
 else if(k==='job')job(v,i);else if(k==='help')help2(i);else if(k==='open')open2(i,+v);else if(k==='swap'){if(swap2(i,+v))openD=false}
 else if(k==='sys')sys2(v);else if(k==='ans')ans2(+v);else if(k==='reset')S.mode='reset';else if(k==='det')openD=!openD;held=false}
return{init,draw,modal,click}})();
