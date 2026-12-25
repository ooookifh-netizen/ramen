/* 3章「本社経営」。1か月=40秒、金額は月単位 */
/*L3*/
const D3=40,BF=['醤油','味噌','塩','豚骨'];
const RG=[['北海道',9,1,3,'雪国軒',80,9],['東北',10,0,2,'北の麺蔵',77,43],['関東',36,0,0,'麺帝国',78,66],['中部',22,1,1,'金鯱らーめん',53,59],['近畿',25,2,1,'浪花麺閣',41,76],['中国',12,0,2,'瀬戸内家',21,62],['四国',7,2,3,'渦潮軒',33,91],['九州',17,3,3,'火の国屋',9,82]].map(a=>({n:a[0],mk:a[1],like:a[2],far:a[3],rv:a[4],x:a[5],y:a[6]}));
const DP={dev:{n:'商品開発',d:'力を入れた味の商品が、強くなる',c:9e6},ad:{n:'広告',d:'重点地方の知名度が上がる',c:8e6},log:{n:'物流',d:'遠い地方にも品切れなく届く',c:8e6},hr:{n:'人事',d:'店員が育ち、出店が速くなり、不祥事が減る',c:1e7}},DK=Object.keys(DP);
const PO={save:{n:'節約',r:.06,k:Infinity},keep:{n:'守り',r:.1,k:2},push:{n:'攻め',r:.15,k:1.1}};
const AI=8e7,CHIEF=4e5,HQ=1e6;
const WD=[['台北',3e8,1],['バンコク',4e8,3],['シンガポール',6e8,2],['ロンドン',9e8,0],['パリ',12e8,1],['ニューヨーク',18e8,3]].map(a=>({n:a[0],c:a[1],like:a[2]}));
function begin3(){const b={money:S.money,rep:S.rep,rp:S.rp,up:S.up,rec:S.rec,tot:S.tot,loan:S.loan,leg:S.leg,fast:S.fast,boss:S.boss,c:S.c,sig:S.sig,regs:S.regs,best:S.best,log:S.log,seen:S.seen,path:S.path,mio:S.mio,bread:S.bread};S.start3=JSON.stringify(b);const n=Math.max(10,S.c.st.length),t=S.rec.taste*.2;S.ch=3;S.mode='play';reset3();S.red=0;S.money+=1.5e7;
 S.h={m:1,t:0,reg:RG.map((g,i)=>({n:i===2?n:0,fame:i===2?55:i===1||i===3?12:4,sup:50,rv:g.mk*.56,boost:0,sale:0,share:0,sold:0})),prod:[2+t,S.rec.miso?1.4+t:.8,.8+t,S.rec.ton?1.4+t:.8],pt:{dev:3,ad:3,log:2,hr:2},sc:{dev:45,ad:45,log:45,hr:45},po:'keep',ch:{dev:0,ad:0,log:0,hr:0},ai:0,dev:0,foc:2,q:[],sel:2,ev:null,evT:75,news:'',nt:0,last:null,sales:2.2e7,acc:0,cool:0,clear:false,w:WD.map(()=>0)}}
const say3=(m,t=6)=>{S.h.news=m;S.h.nt=t},stores3=()=>S.h.reg.reduce((a,g)=>a+g.n,0);
const open3=i=>{const g=S.h.reg[i],n=g.n+S.h.q.filter(q=>q.i===i).length;return Math.round((3.6e6+RG[i].far*3e5)*(n?1:1.6)*(1+.012*stores3())*pm('op3')/1e5)*1e5};
const attr=i=>{const h=S.h,g=h.reg[i];return(.5+.14*h.prod[RG[i].like])*(.45+.75*g.fame/100)*(.55+.45*g.sup/100)*(.85+.3*h.sc.hr/100)*pm('at')};
const budget=()=>Math.round(S.h.sales*PO[S.h.po].r/1e4)*1e4;
const fix3=()=>stores3()*4.4e5+HQ+DK.filter(k=>S.h.ch[k]).length*CHIEF;
const due3=()=>fix3()+budget()+interest();
const short3=()=>S.money+S.h.sales*.45*(1-S.h.t/D3)<due3();
const need=()=>1.6e5+stores3()*3.2e4;
const aim=k=>100*(1-Math.exp(-budget()*S.h.pt[k]/10/need()*1.05));
const rank1=i=>{const h=S.h,g=h.reg[i];return g.n>0&&g.n*attr(i)>g.rv};
const firsts=()=>S.h.reg.filter((g,i)=>rank1(i)).length;
function move3(k,d){const p=S.h.pt;if(d>0){if(DK.reduce((a,x)=>a+p[x],0)>=10)return false;p[k]++}else if(p[k]>0)p[k]--;return true}
function build3(i){const h=S.h,c=open3(i);if(h.q.length>=6||S.money<c)return false;S.money-=c;h.q.push({i,t:1});return true}
function boost3(i){const h=S.h;if(S.money<6e5||h.reg[i].boost>0)return false;S.money-=6e5;h.reg[i].boost=D3*2;return true}
function train3(){const h=S.h;if(h.cool>0||S.money<8e5)return false;S.money-=8e5;h.sc.hr=Math.min(100,h.sc.hr+14);h.cool=D3;return true}
function chief3(k){const h=S.h;if(h.ch[k]||S.money<DP[k].c)return false;S.money-=DP[k].c;h.ch[k]=1;return true}
function ai3(){const h=S.h;if(h.ai||S.money<AI||DK.some(k=>!h.ch[k]))return false;S.money-=AI;h.ai=1;return true}
function world3(i){const h=S.h;if(!h.clear||h.w[i]||h.prod[WD[i].like]<4||S.money<WD[i].c)return false;S.money-=WD[i].c;h.w[i]=1;say3(WD[i].n+'に進出しました');return true}
function next3(){const g=(S.leg||0)+1;S=fresh();S.leg=g;S.money+=5000*g;S.mode='play'}
function ans3(a){const h=S.h,e=h.ev;if(!e)return;h.ev=null;h.evT=55+Math.random()*45;const g=h.reg[e.i],n=RG[e.i].n;
 if(e.k==='war'){if(a===0){S.money-=e.p;g.fame=Math.min(100,g.fame+6);say3(n+'で広告を打ち返しました')}else{g.fame*=.72;g.rv*=1.04;say3(n+'で知名度が下がりました')}}
 else if(e.k==='buy'){if(a===0){if(S.money<e.p)say3('お金が足りず、買収は流れました');else{S.money-=e.p;g.n+=e.c;h.sc.hr*=.88;say3(n+'で'+e.c+'店を買収しました。人事が少し混乱しています')}}else say3('買収を見送りました')}
 else{const hit=v=>h.reg.forEach(g=>g.fame*=v);if(a===0){S.money-=e.p;hit(.96);say3('誠実な対応が評価され、傷は浅く済みました')}else if(a===1){if(Math.random()<.5)say3('調査の結果を公表し、騒ぎは収まりました');else{hit(.82);say3('対応が遅いと批判され、知名度が下がりました')}}else if(Math.random()<.25)say3('誤解だと分かり、騒ぎは収まりました');else{hit(.66);say3('うその説明だと分かり、信用が大きく落ちました')}}}
function auto3(){const h=S.h,own=RG.map((_,i)=>i).filter(i=>h.reg[i].n),po=PO[h.po];
 const want=RG.map((g,i)=>i).filter(i=>!rank1(i)).sort((a,b)=>(h.reg[b].n>0)-(h.reg[a].n>0)||RG[a].far-RG[b].far||RG[b].mk-RG[a].mk);
 if(h.ch.dev){const w=[0,0,0,0];own.forEach(i=>w[RG[i].like]+=RG[i].mk);if(want[0]!==undefined)w[RG[want[0]].like]+=8;h.dev=w.map((v,k)=>[v/(1+h.prod[k])**2,k]).sort((a,b)=>b[0]-a[0])[0][1]}
 if(h.ch.ad){const o=own.map(i=>[(100-h.reg[i].fame)*RG[i].mk*(rank1(i)?.5:1),i]).sort((a,b)=>b[0]-a[0])[0];const nx=want.find(i=>!h.reg[i].n);h.foc=nx!==undefined&&o[0]<500?nx:o[1]}
 if(h.ch.log){const i=own.filter(i=>h.reg[i].sup<45&&!h.reg[i].boost)[0];if(i!==undefined&&S.money>due3())boost3(i)}
 if(h.ch.hr){if(h.sc.hr<55&&S.money>due3()*1.2)train3();const i=want[0];if(i!==undefined&&po.k<9&&h.q.length<3&&S.money>open3(i)+due3()*po.k)build3(i)}
 if(h.ai){const s=h.sc,o=DK.map(k=>[s[k]+(k==='log'&&own.some(i=>RG[i].far>1)?-12:0),k]).sort((a,b)=>a[0]-b[0]);if(o[3][0]-o[0][0]>12&&h.pt[o[3][1]]>1){h.pt[o[3][1]]--;h.pt[o[0][1]]++}}}
function tick3(dt){const h=S.h,x=dt/D3,s=h.sc;h.t+=dt;h.nt-=dt;h.cool=Math.max(0,h.cool-dt);
 for(const k of DK)s[k]+=(aim(k)-s[k])*.55*x;
 h.prod=h.prod.map((p,k)=>Math.max(.5,Math.min(5,p+(k===h.dev?s.dev/100*1.15/(1+p*.3):0)*x-.045*p*x*pm('pd'))));
 h.reg.forEach((g,i)=>{const R=RG[i];g.boost=Math.max(0,g.boost-dt);g.fame=Math.max(0,Math.min(100,g.fame+((i===h.foc?s.ad*.34:s.ad*.03)-g.fame*.05)*x));
  const to=Math.max(5,Math.min(100,s.log*1.2+28-R.far*13+(g.boost?40:0)));g.sup+=(to-g.sup)*1.4*x;g.rv=Math.min(R.mk*.7,g.rv*(1+.003*x));
  const me=g.n*attr(i);g.share=me/(me+g.rv+R.mk*.36);const sale=Math.min(R.mk*3.1e6*g.share,g.n*3.4e6)*(1+.15*(S.leg||0))*x;g.sale+=sale;S.money+=sale*(.5-(1-g.sup/100)*.12);S.tot+=sale/900});
 h.w.forEach((w,i)=>{if(w)S.money+=WD[i].c*.05*x});
 if(h.q[0]&&(h.q[0].t-=dt*(.5+s.hr/100)/7)<=0){const q=h.q.shift();h.reg[q.i].n++;if(h.reg[q.i].n===1)say3(RG[q.i].n+'に初出店しました')}
 if((h.acc+=dt)>=2){h.acc=0;auto3()}
 if(h.ev){if((h.ev.t-=dt)<=0)ans3(1)}else if((h.evT-=dt)<=0){const own=RG.map((_,i)=>i).filter(i=>h.reg[i].n),i=rnd(own),bad=Math.random()<(1-s.hr/100)*.7,k=bad?'bad':rnd(['war','buy']),c=2+Math.floor(Math.random()*3);h.ev={k,i,c,t:20,p:Math.round((k==='war'?h.sales*.04:k==='buy'?c*open3(i)*.8:h.sales*.08)/1e5)*1e5+1e5}}
 if(h.t>=D3)close3()}
function close3(){const h=S.h,sale=h.reg.reduce((a,g)=>a+g.sale,0),gross=h.reg.reduce((a,g)=>a+g.sale*(.5-(1-g.sup/100)*.12),0)+h.w.reduce((a,w,i)=>a+(w?WD[i].c*.05:0),0),d=due3();S.money=Math.round(S.money-d);h.last={sum:Math.round(gross-d),sale:Math.round(sale),m:h.m};h.sales=Math.max(1e7,sale);h.reg.forEach(g=>{g.sold=g.sale;g.sale=0});h.m++;h.t=0;
 S.red=S.money<0?S.red+1:0;if(S.red)say3('会社の所持金がマイナスです。あと'+(3-S.red)+'か月続くと倒産します',9);
 if(S.red>=3)S.mode='bust3';else if(!h.clear&&firsts()===8){h.clear=true;S.log.c=h.m-1;S.mode='clear3'}}
function away3(sec){const h=S.h;if(DK.some(k=>!h.ch[k])||!h.last)return 0;return Math.max(0,Math.round(h.last.sum*Math.min(sec,28800)/D3*.02/1e4)*1e4)}
/*/L3*/
const C3=(()=>{let H,held=false,tab='r';const el=i=>document.getElementById(i);
const Y=n=>{const a=Math.abs(Math.round(n)),s=n<0?'−':'';if(a>=1e8)return s+(a/1e8).toFixed(a<1e10?2:0)+'億円';if(a>=1e4)return s+Math.floor(a/1e4).toLocaleString()+'万円';return s+a+'円'};
const PT=['M70 3l13 4 11 9-9 10-9-5-6 6-6-8 5-6z','M70 32l12 2 3 13-5 12-10 1-3-14z','M69 60l13 0 4 8-6 9-9-3-4-7z','M46 57l11-7 10 9 0 9-2 7-9 1-10-7z','M35 68l10 0 11 8-4 11-9-1-7-8z','M10 57l22 5 2 10-12-1-13-6z','M23 86l16-1 5 5-9 6-12-2z','M3 74l11 0 5 8-3 14-8 1-4-12z'];
function init(h){H=h;const st=document.createElement('style');st.textContent=`
#c3{display:none;max-width:1240px;margin:auto}.ch3 main{display:none}.ch3 #c3{display:grid;grid-template-columns:minmax(0,1fr)}.ch3 #hud div:nth-child(3){display:none}
#jp{position:relative;height:clamp(350px,52vh,480px);background:#14304a;overflow:hidden}#jp svg.m{position:absolute;inset:0;width:100%;height:100%}
#jp path{fill:#5f3d4f;stroke:#14304a;stroke-width:.8}#jp .own{fill:#b0672f}#jp .top{fill:#d93a26}#jp .on{stroke:#fff;stroke-width:1.2}
#jp button{position:absolute;transform:translate(-50%,-50%);background:none;min-width:58px;min-height:46px;padding:0;font-size:13px;font-weight:900;line-height:1.2;text-shadow:0 1px 3px #000,0 0 3px #000}#jp button b{display:block;font-size:15px}
#jp p{position:absolute;left:12px;top:10px;margin:0;font-size:14px;font-weight:700;line-height:1.5}#jp p b{font:30px/1.1 "Dela Gothic One",sans-serif;display:block}
#n3{background:var(--cream);color:var(--ink);padding:9px 14px;font-weight:700;font-size:15px;min-height:42px}#n3 div{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}#n3 button{flex:1 1 28%;min-height:46px;border-radius:10px;background:var(--wood);color:#fff;font-weight:700;font-size:14px;padding:4px 8px}#n3 button:first-child{background:var(--red)}
#f3{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;padding:8px 10px;background:var(--wood)}#f3 button{background:#4a2114;border-radius:10px;min-height:54px;font-size:13px;font-weight:700;line-height:1.3;padding:4px 2px}#f3 b{display:block;font-size:18px}#f3 .jam{background:var(--red)}#f3 p{grid-column:1/-1;margin:0;font-size:13px}
#t3{display:grid;grid-template-columns:1fr 1fr}#t3 button{min-height:46px;background:#3a1a2e;font-weight:900}#t3 .on{background:var(--cream);color:var(--ink)}
#rg{background:var(--cream);color:var(--ink);padding:14px 14px 22px}#rg h2{font-size:22px}#rg p{margin:4px 0;font-size:15px}
#c3 .g{display:grid;grid-template-columns:4.4em 1fr 3em;gap:8px;align-items:center;font-weight:700;font-size:14px;margin:6px 0}#c3 .g span{height:12px;border-radius:6px;background:#e3c79c;overflow:hidden}#c3 .g i{display:block;height:100%;background:#8d4a2b}#c3 .low i{background:var(--red)}#c3 .g b{text-align:right}
#rg .b{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:10px}#rg .b button{min-height:50px;border-radius:12px;background:#f7cf8c;color:var(--ink);font-weight:900;font-size:14px;padding:4px}#rg .b .h{grid-column:1/-1;background:var(--red);color:#fff}#c3 button:disabled{opacity:.45;cursor:default}
#hq{background:#3a1a2e;padding:14px 12px 24px}#hq h2{font-size:21px;margin:18px 0 6px}#hq p{font-size:14px;margin:0 0 8px}#hq .goal{background:var(--red);border-radius:12px;padding:10px 14px;font-weight:700;font-size:15px}
.dp{display:grid;grid-template-columns:1fr 44px 34px 44px;gap:6px;align-items:center;padding:7px 0;border-bottom:1px solid #6b3b55}.dp small{display:block;font-size:13px;color:#eccfb8}.dp button{min-height:44px;border-radius:12px;background:var(--glow);color:var(--ink);font-weight:900;font-size:20px;padding:0}.dp b{text-align:center;font-size:18px}
.seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px}.seg button{min-height:46px;border-radius:12px;background:#5c3650;font-weight:900;font-size:14px;padding:4px 2px;line-height:1.25}.seg .on{background:var(--cream);color:var(--ink)}
#hq .rs{background:none;text-decoration:underline;min-height:44px;font-size:14px;padding:0;margin-top:12px}
@media(max-width:600px){.ch3 #hud b{font-size:14px}}
@media(min-width:900px){.ch3 #c3{grid-template-columns:minmax(0,1fr) 400px}#t3{display:none}#rg,#hq{display:block!important}}`;document.head.append(st);
 const d=document.createElement('section');d.id='c3';d.innerHTML='<div><div id="jp"></div><div id="n3" role="status"></div><div id="f3"></div><div id="t3"><button data-c3="tab" data-v="r">選んだ地方</button><button data-c3="tab" data-v="h">本社</button></div><section id="rg"></section></div><aside id="hq"></aside>';document.getElementById('c2').after(d);
 addEventListener('pointerdown',()=>held=true,true);for(const e of['pointerup','pointercancel'])addEventListener(e,()=>setTimeout(()=>held=false,60),true)}
const lv=p=>(Math.round(p*10)/10).toFixed(1);
function draw(){const h=S.h,own=h.reg.filter(g=>g.n),n=stores3();el('money').textContent=Y(S.money);el('rep').textContent=Math.round(own.reduce((a,g)=>a+g.fame,0)/own.length);el('day').textContent=h.m+'か月目・'+n+'店';el('clock').firstChild.style.width=h.t/D3*100+'%';if(held)return;
 const pc=i=>Math.round(h.reg[i].share*100);
 H.put('jp',`<svg class="m" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${PT.map((d,i)=>`<path d="${d}" class="${rank1(i)?'top':h.reg[i].n?'own':''} ${h.sel===i?'on':''}"/>`).join('')}</svg><p>シェア1位<b>${firsts()}／8</b></p>${RG.map((g,i)=>`<button data-c3="sel" data-i="${i}" style="left:${g.x}%;top:${g.y}%">${g.n}<b>${h.reg[i].n?pc(i)+'%':'未進出'}</b></button>`).join('')}`);
 const e=h.ev;H.put('n3',e?(e.k==='war'?`${RG[e.i].rv}が、${RG[e.i].n}で大規模な広告を始めました。<div><button data-c3="ans" data-v="0">広告で対抗（${Y(e.p)}）</button><button data-c3="ans" data-v="1">静観する</button></div>`:e.k==='buy'?`${RG[e.i].n}の${e.c}店のチェーンから、買収の誘いが来ました。<div><button data-c3="ans" data-v="0" ${S.money<e.p?'disabled':''}>買収する（${Y(e.p)}）</button><button data-c3="ans" data-v="1">見送る</button></div>`:`${RG[e.i].n}の店で不祥事が起きました。会見でどう答えますか？<div><button data-c3="ans" data-v="0">謝罪し返金（${Y(e.p)}）</button><button data-c3="ans" data-v="1">調査中と答える</button><button data-c3="ans" data-v="2">否定する</button></div>`):h.nt>0?h.news:h.last?`先月の売上 ${Y(h.last.sale)}、利益 ${Y(h.last.sum)}`:'「本社」で予算の配り方を決め、地図から次の地方を選びましょう。');
 H.put('f3',DK.map(k=>`<button data-c3="tab" data-v="h" class="${h.sc[k]<35?'jam':''}">${DP[k].n}<b>${Math.round(h.sc[k])}</b></button>`).join('')+`<p>月末に払うお金：<b style="display:inline;font-size:15px">${Y(due3())}</b>${short3()?'　<b style="display:inline;font-size:13px;color:#ffb3a3">足りなくなりそうです</b>':''}${h.q.length?`　出店準備中：${h.q.length}店（次は${RG[h.q[0].i].n}）`:''}</p>`);
 el('rg').hidden=tab!=='r';el('hq').hidden=tab!=='h';document.querySelectorAll('#t3 button').forEach(b=>b.classList.toggle('on',b.dataset.v===tab));
 const i=h.sel,g=h.reg[i],R=RG[i],me=g.n*attr(i),bar=(l,v,x)=>`<div class="g ${v<35?'low':''}">${l}<span><i style="width:${Math.min(100,v)}%"></i></span><b>${x??Math.round(v)}</b></div>`,c=open3(i),more=Math.max(0,Math.ceil((g.rv-me)/attr(i)+.01));
 H.put('rg',`<h2>${R.n}　${g.n}店</h2><p>${rank1(i)?'<b>シェア1位です。</b>':`1位は<b>${R.rv}</b>。今の力なら、あと約<b>${more}店</b>で抜けます。`}</p><p>好みの味：<b>${BF[R.like]}</b>（自社のレベル ${lv(h.prod[R.like])}／5）　先月の売上：${Y(g.sold)}</p>${bar('シェア',g.share*100,pc(i)+'%')}${bar('知名度',g.fame)}${bar('配送',g.sup)}<div class="b"><button class="h" data-c3="build" data-i="${i}" ${S.money<c||h.q.length>=6?'disabled':''}>${h.q.length>=6?'準備中の店がいっぱいです':`${g.n?'1店出す':'この地方に進出する'}（${Y(c)}）`}</button><button data-c3="foc" data-i="${i}" ${h.foc===i||h.ch.ad?'disabled':''}>${h.foc===i?'広告の重点地方です':'広告の重点にする'}</button><button data-c3="boost" data-i="${i}" ${!g.n||g.boost||S.money<6e5?'disabled':''}>${g.boost?'臨時便が運行中':'臨時便を出す（60万円）'}</button></div>`);
 const left=10-DK.reduce((a,k)=>a+h.pt[k],0);
 H.put('hq',`<div class="goal">${h.clear?'3章クリア済み。海外進出か、2周目を選べます。':`3章の目標：全国8地方でシェア1位になる（今 ${firsts()}地方）`}</div>
 ${S.path?`<p style="margin:12px 0 0;font-size:15px">経営の道：<b>${PATH[S.path].n}</b></p>`:''}<h2>方針</h2><div class="seg">${Object.entries(PO).map(([k,p])=>`<button data-c3="po" data-v="${k}" class="${h.po===k?'on':''}">${p.n}<br>売上の${Math.round(p.r*100)}%</button>`).join('')}</div>
 <h2>予算の配分</h2><p>今月の予算は${Y(budget())}。残り${left}点。${h.ai?'AIが自動で配っています。':''}</p>${DK.map(k=>`<div class="dp"><div><strong>${DP[k].n}</strong>　力 ${Math.round(h.sc[k])} → ${Math.round(aim(k))}<small>${DP[k].d}</small></div><button data-c3="pt" data-v="${k}" data-i="-1" aria-label="${DP[k].n}を減らす" ${h.pt[k]<1||h.ai?'disabled':''}>−</button><b>${h.pt[k]}</b><button data-c3="pt" data-v="${k}" data-i="1" aria-label="${DP[k].n}を増やす" ${left<1||h.ai?'disabled':''}>＋</button></div>`).join('')}
 <h2>開発する味</h2><div class="seg">${BF.map((b,k)=>`<button data-c3="dev" data-i="${k}" class="${h.dev===k?'on':''}" ${h.ch.dev?'disabled':''}>${b}<br>${lv(h.prod[k])}</button>`).join('')}</div><p style="margin-top:6px">力を入れない味は、少しずつ飽きられます。</p>
 <div class="up"><div><strong>店員研修</strong><small>人事の力が14上がる（1か月に1回）</small></div><button data-c3="train" ${h.cool>0||S.money<8e5?'disabled':''}>${h.cool>0?'実施済み':'80万円'}</button></div>
 <h2>部長を雇う</h2><p>部長は方針に沿って自動で動きます。給料は1人月40万円。人事部長は出店も進めます（「節約」では出店しません）。</p>${DK.map(k=>`<div class="up"><div><strong>${DP[k].n}部長</strong><small>${{dev:'開発する味を選ぶ',ad:'重点地方を選ぶ',log:'臨時便を出す',hr:'研修と出店をする'}[k]}</small></div><button data-c3="chief" data-v="${k}" ${h.ch[k]||S.money<DP[k].c?'disabled':''}>${h.ch[k]?'在籍中':Y(DP[k].c)}</button></div>`).join('')}<div class="up"><div><strong>AI需要予測</strong><small>予算の配分も自動にする（部長4人が必要）</small></div><button data-c3="ai" ${h.ai||S.money<AI||DK.some(k=>!h.ch[k])?'disabled':''}>${h.ai?'稼働中':Y(AI)}</button></div>
 ${h.clear?`<h2>海外進出</h2><p>好みの味がレベル4以上なら進出できます。毎月、費用の5%が利益になります。</p>${WD.map((w,k)=>`<div class="up"><div><strong>${w.n}</strong><small>好みの味：${BF[w.like]}（今 ${lv(h.prod[w.like])}）</small></div><button data-c3="world" data-i="${k}" ${h.w[k]||S.money<w.c||h.prod[w.like]<4?'disabled':''}>${h.w[k]?'進出済み':Y(w.c)}</button></div>`).join('')}<h2>会社を売る</h2><p>1章から始め直します。ラーメンの値段がずっと15%上がり、開店資金も増えます。</p><div class="ln"><button data-c3="sell">会社を売って2周目へ</button></div>`:''}${H.loanUI(Y,'か月')}<button class="rs" data-c2="reset">1章の最初からやり直す</button>`)}
function modal(m){
 if(m==='intro3')return`<h1>3章 本社経営</h1><p>あなたは社長になりました。会社は関東の全域に広がり、<b>全国8地方でシェア1位</b>を目指します。本社の設立資金として1,500万円が入ります。</p><p>毎月の予算を<b>商品開発・広告・物流・人事</b>に配りましょう。地方ごとに好みの味が違い、遠い地方ほど物流の力が必要です。</p><p>所持金が3か月続けてマイナスだと倒産です。</p><button data-c3="begin">3章を始める</button><button data-go="play">2章に戻る</button>`;
 if(m==='clear3')return`<h1>全国制覇</h1><p>${S.h.last.m}か月、${stores3()}店。8地方すべてでシェア1位になりました。一軒の店から、ここまで来ました。</p>${S.fin?`<p><b>${FIN[S.fin].n}</b>（結末は全部で3つ）</p>`:''}<button data-go="play">海外を目指す</button><button data-c3="sell">会社を売って2周目へ</button><button data-card="1" style="background:#c9822c">結果カードを作る</button>`;
 if(m==='sell3')return`<h2>会社を売りますか？</h2><p>お金も店もすべて手放し、1章から始め直します。元に戻せません。</p><p><b>引き継ぐもの</b>：ラーメンの値段＋${15*((S.leg||0)+1)}%、開店資金＋${(5000*((S.leg||0)+1)).toLocaleString()}円</p><button data-c3="next">売って2周目を始める</button><button data-go="play">やめる</button>`;
 if(m==='bust3')return`<h1>倒産</h1><p>支払いが3か月続けてできず、会社は解散しました。</p><button data-c3="again">3章の最初からやり直す</button><button data-card="1" style="background:#c9822c">結果カードを作る</button>`;return''}
function click(d){const h=S.h,i=+d.i,v=d.v;switch(d.c3){
 case'begin':begin3();break;case'again':S={...fresh(),...JSON.parse(S.start3)};begin3();break;
 case'sel':h.sel=i;tab='r';break;case'tab':tab=v;break;case'ans':ans3(+v);break;case'build':build3(i);break;case'foc':h.foc=i;break;case'boost':boost3(i);break;
 case'po':h.po=v;break;case'pt':move3(v,i);break;case'dev':h.dev=i;break;case'train':train3();break;case'chief':chief3(v);break;case'ai':ai3();break;case'world':world3(i);break;case'sell':S.mode='sell3';break;case'next':next3()}held=false}
return{init,draw,modal,click}})();
