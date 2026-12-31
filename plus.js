/* おまかせ・やること・今週の目標・季節・スタッフの関係と特技・味の開発 */
/*LP*/
const omG=()=>S.om||(S.om={rest:S.ch===2?1:0,grow:0,buy:0,guard:0,hire:0,hour:0,lim:20000});
/* ---- 人数の調整：営業中の詰まり具合を見て、店長が厨房とホールの人を動かす ---- */
/* その日の忙しさ（厨房・ホールの1人あたりの待ち仕事）を記録する */
function loadF(dt,open){if(!open)return;const d=S.d,c=Math.max(1,onW('cook').length),h=Math.max(1,onW('hall').length);d.lk=(d.lk||0)+(F.clean>0?F.ord.filter(o=>!o.by).length:0)/c*dt;d.lh=(d.lh||0)+(F.pass.filter(p=>!p.r).length+F.s.filter(s=>s.d&&!s.r).length+(S.up.dish?0:Math.min(6,F.dirt)*.5))/h*dt;d.lq=(d.lq||0)+(F.s.every(s=>s.g||s.d)?dt:0);d.lt=(d.lt||0)+dt}
/* 店長の採用：片方の持ち場がいない、または忙しくて利益が見合うときに、1日1人ずつ */
function hireD(k,s,ok,go,G){const L=S.last,n=S.up.cook+S.up.hall;if(!L||n>=sz().max)return;const t=Math.max(1,L.lt||0),a=(L.lk||0)/t,b=(L.lh||0)/t,none=!S.up.cook?'cook':!S.up.hall?'hall':'',busy=a>.75||b>.95||L.lost>3;if(!none&&!busy)return;const r=none||(a/.75>b/.95?'cook':'hall'),f=r==='cook'?fitK:fitH,l=candF(r).map((c,i)=>({i,n:c.n,...peek(c,r)})).filter(c=>ok(c.pay)).sort((p,q)=>f(q.x)-q.pay/60-f(p.x)+p.pay/60);if(!l.length||!none&&n>=sz().max*.5&&(L.pr||0)<l[0].pay*1.3)return;go('採用',()=>{if(hireF(r,l[0].i))G.push('おまかせ：'+atK(k)+l[0].n+'さんを'+(r==='cook'?'厨房':'ホール')+'に採用しました')})}
/* 店長が決める営業時間：客の多い時間の売上と、給料・疲れを比べて選ぶ。1日に変えるのは開店・閉店とも2時間まで */
const hpH=(o,c)=>14-3.2*Math.max(0,c-o-5)-Math.max(0,c-22)*3-Math.max(0,8-o)*2,saH=(o,c)=>{const h=c-o;return(h<=8?3:h<=10?0:-3*(h-10))-Math.max(0,c-22)*1.5-Math.max(0,8-o)};
function hourD(G){let u=0,W=0,hp=0,sa=0,n=0;const now=S.hr,Hs=[];eachS((k,s)=>{const L=S.last;if(!L)return;const w=h=>hourF(h)*hourL(h);let t=0;for(let h=now.o;h<now.c;h++)t+=w(h);Hs.push([w,(L.sale-L.food)/Math.max(.5,t),s]);for(const{x,k:r}of crewAll())if(!x.off){W+=daily1(x,r);hp+=x.hp;sa+=x.sa;n++}});if(!Hs.length||!n)return;hp/=n;sa/=n;const A=hp<45?.2:hp<60?.12:hp<75?.05:.02,B=sa<45?.14:sa<60?.07:.025;let best=null;
 for(let o=Math.max(6,now.o-2);o<=Math.min(18,now.o+2);o++)for(let c=Math.max(o+4,now.c-2);c<=Math.min(26,now.c+2);c++){if(c-o>13)continue;let v=0;for(const[w,q]of Hs)for(let h=o;h<c;h++)v+=q*w(h);v+=-W*payMul({o,c})+W*(A*hpH(o,c)+B*saH(o,c));if(o===now.o&&c===now.c)v*=1.01;if(!best||v>best.v)best={v,o,c}}
 if(best&&(best.o!==now.o||best.c!==now.c)){S.hn={o:best.o,c:best.c};S.hr={...S.hn};G.push('おまかせ：明日の営業を'+H12(best.o)+'〜'+H12(best.c)+'にしました'+(best.c-best.o<now.c-now.o&&(hp<60||sa<60)?'（スタッフが疲れているため）':''))}}
const fitK=x=>x.sp*.5+x.ca*.5,fitH=x=>x.sp*.35+x.ch*.4+x.ca*.25,onW=k=>S.staff[k].filter(x=>!x.off&&!x.sick);
const balOK=()=>S.om?.bal&&S.boss&&!S.help&&!S.daily&&(!N2()||!!bossOf(S));
function balF(dt){if(!balOK())return;const b=F.bl||(F.bl={k:0,h:0,t:0}),c=onW('cook').length,h=onW('hall').length;if(c+h<2)return;
 const kq=F.clean>0?F.ord.filter(o=>!o.by).length:0,dirty=F.s.filter(s=>s.d&&!s.r).length,hq=F.pass.filter(p=>!p.r).length*1.2+dirty+(S.up.ticket?0:F.g.filter(g=>g.s==='sit'&&!g.at).length)+(S.up.dish?0:F.clean<3?F.dirt*.5:0),e=Math.min(1,dt/5);
 b.k+=(kq/Math.max(1,c)-b.k)*e;b.h+=(hq/Math.max(1,h)-b.h)*e;b.t-=dt;if(b.t>0)return;
 const to=h>1&&(b.k>b.h*1.6+.7||!c)?'cook':c>1&&(b.h>b.k*1.6+.7||!h)?'hall':'';if(!to)return;const from=to==='cook'?'hall':'cook',g=x=>(to==='cook'?fitK(x)-fitH(x):fitH(x)-fitK(x))-(x.mg?6:0);
 /* 手に何も持っていない人の中から、向いた人を選ぶ */
 const l=onW(from).filter(x=>{const a=F.a.find(a=>a.w===x);return a&&!a.hold&&!a.bw&&(a.act===''||a.act==='sit'||!a.st.length)}).sort((x,y)=>g(y)-g(x));if(!l.length)return;const x=l[0];swapRole(from,S.staff[from].indexOf(x));b.t=9;b.k=b.h=0;if(!BG)fx('say','店長の判断で、'+x.n+'さんが'+(to==='cook'?'厨房':'ホール')+'に回りました')}
/* 閉店後：人数はそのままで、向き不向きに合わせて入れ替える */
function balN(){for(let n=0;n<3;n++){let q=null;for(const x of S.staff.cook)for(const y of S.staff.hall){const g=fitK(y)+fitH(x)-fitK(x)-fitH(y);if(g>10&&(!q||g>q.g))q={x,y,g}}if(!q)return;const i=S.staff.cook.indexOf(q.x),j=S.staff.hall.indexOf(q.y);S.staff.cook[i]=q.y;S.staff.hall[j]=q.x}}
/* ほかの店のことを、見ている店を替えずに行う */
const onAt=(k,fn)=>{if(!N2()||k===S.c.m)return fn();const m=S.c.m;if(F)FM.set(st0(),F);mount(k);const r=fn();if(F)FM.set(st0(),F);mount(m);return r};
const eachS=fn=>N2()?S.c.st.map((s,k)=>onAt(k,()=>fn(k,s))):[fn(0,null)];
const tyH=()=>N2()?LOT[st0().i].ty:'hon',atK=k=>N2()?nameN(k)+'：':'';
/* ---- 季節：12日ごとに替わり、7〜9日目に行事がある ---- */
const SEA=[{n:'春',s:1,f:'塩',e:'新歓',ty:['gaku'],w:'学生街'},{n:'夏',s:1,m:0,f:'塩と細麺',e:'夏祭り',ty:['ju','hon'],w:'本店と住宅地'},{n:'秋',s:2,f:'味噌',e:'行楽',ty:['koku'],w:'国道沿い'},{n:'冬',s:3,m:1,f:'豚骨と太麺',e:'忘年会',ty:['eki','off'],w:'駅前とオフィス街'}];
const seaI=(d=S.day)=>Math.floor((d-1)/12)%4,seaN=(d=S.day)=>(d-1)%12+1,seaE=()=>{const n=seaN();return n>=7&&n<=9};
const seaD=()=>{if(S.help||S.daily)return 1;const e=SEA[seaI()];return(seaE()?e.ty.includes(tyH())?1.35:tyH()==='hon'?1.12:1:1)*(e.s>1&&soups().includes(e.s)?1.05:1)};
/* ---- 味の開発：場所ごとの好みを、試作で探す ---- */
const pref=t=>{const p=S.tp||(S.tp={});return p[t]||(p[t]=[Math.floor(Math.random()*2),Math.floor(Math.random()*(t==='hon'?2:4)),Math.floor(Math.random()*4)])};
const hitT=(o,t)=>pref(t).filter((v,i)=>v===o[i]).length;
const sigN=()=>N2()&&st0().sig||S.sig,sigM=()=>{const g=sigN();return g&&!S.daily?hitT(g.o,tyH()):0};
function tryT(o){const t=tyH(),l=(S.tl||(S.tl={}))[t]||(S.tl[t]=[]);if(S.rp<1||!soups().includes(o[1])||l.some(x=>x.o.join()===o.join()))return false;S.rp--;l.unshift({o:[...o],m:hitT(o,t)});return true}
/* ---- 特技と関係 ---- */
const SKL={quick:{n:'早業',d:'作業が1割速い'},smile:{n:'とびきりの笑顔',d:'接客の力が8上がる'},eye:{n:'目配り',d:'作り間違いが半分になる'},mood:{n:'盛り上げ役',d:'仲間の満足が毎日上がる'},iron:{n:'丈夫',d:'疲れがたまりにくい'}},LIKE={fast:'quick',kind:'eye',star:'smile',cheap:'mood',grow:'iron'};
const has=(x,k)=>!!x.sk&&x.sk.includes(k),RLN={f:'仲良し',r:'ライバル',m:'師匠',d:'弟子'};
function bondDay(G,N){const all=new Set(),K=[];eachS(()=>crewAll().forEach(({x})=>{x.id=x.id||(S.sid=(S.sid||0)+1);all.add(x.id)}));
 eachS(k=>{const l=crewAll().map(a=>a.x),by=id=>l.find(x=>x.id===id),up=(x,q,v)=>x[q]=cl(x[q]+v);
  for(const x of l){while((x.sk||[]).length<(x.lv>=4)+(x.lv>=8)){x.sk=x.sk||[];const r=Object.keys(SKL).filter(q=>!has(x,q)),q=r.includes(LIKE[x.t])&&Math.random()<.6?LIKE[x.t]:rnd(r);x.sk.push(q);K.push(atK(k)+x.n+'さんが、特技「'+SKL[q].n+'」を覚えました')}
   x.bo='';const on=!x.off&&!x.sick;if(has(x,'iron')&&on)up(x,'hp',4);if(has(x,'mood')&&on)for(const z of l)if(z!==x)up(z,'sa',.8);
   if(x.rl){const p=by(x.rl.id);if(!all.has(x.rl.id)){if(x.rl.t==='f'){up(x,'sa',-10);N.push(atK(k)+'仲良しの'+x.rl.n+'さんがいなくなり、'+x.n+'さんが落ち込んでいます')}delete x.rl}else if(p){x.bo=x.rl.t;if(x.bo==='f')up(x,'sa',.9);else if(x.bo==='r'){up(x,'sp',.4);up(x,'ca',.4);up(x,'sa',-.4)}else if(x.bo==='m')up(x,'lo',.4);else for(const q of['sp','ca','ch'])if(p[q]>x[q])up(x,q,.5)}}}
  const fr=l.filter(x=>!x.rl);const a=fr.length&&rnd(fr),b=a&&rnd(fr.filter(x=>x!==a&&x.n!==a.n));if(l.length>2&&b&&Math.random()<.16){const d=a.sp+a.ca+a.ch-b.sp-b.ca-b.ch;let t=['f','f'];if(Math.abs(d)>40&&Math.random()<.7)t=d>0?['m','d']:['d','m'];else if(Math.random()<.35)t=['r','r'];
   a.rl={t:t[0],id:b.id,n:b.n};b.rl={t:t[1],id:a.id,n:a.n};G.push(atK(k)+a.n+'さんと'+b.n+'さんが、'+(t[0]==='f'?'仲良しになりました。いっしょだと速く働きます':t[0]==='r'?'ライバルになりました。競い合って早く伸びます':'師弟になりました。弟子が早く伸びます'))}});
 if(K.length>2)G.push('スタッフが、合わせて'+K.length+'個の特技を覚えました');else G.push(...K)}
/* ---- おまかせ：閉店後に店長が動く。2日分の支払いは必ず残す ---- */
function omDay(G){const o=omG();if(!S.boss)return;const keep=(N2()?dueN():wageF()+rentF()+interest())*2;let left=o.lim;const sum={},ok=p=>p<=left&&S.money-p>=keep,go=(l,fn)=>{const b=S.money;fn();const p=b-S.money;left-=p;sum[l]=(sum[l]||0)+p};
 const L=[],B=[];eachS((k,s)=>{if(s&&!bossOf(S))return;if(o.bal)balN();
  if(o.rest&&!s)for(const{x}of crewAll()){if(x.ofA&&x.hp>70){x.off=false;x.ofA=0}else if(!x.off&&x.hp<34){x.off=true;x.ofA=1}}
  const m=s&&o.guard&&s.rv&&s.rv.nx;if(m&&openR(S,s)){const q={cut:'cut',ad:'fly',menu:'lim',pull:'keep'}[m],p={cut:0,ad:FLY,menu:LIM,pull:keepC()}[m];if(ok(p)){go('ライバルへの備え',()=>actR(q));if(!p)sum['値下げで対抗']=0}}
  if(o.hire)hireD(k,s,ok,go,G);if(o.grow)crewAll().forEach(({x,k:r})=>L.push({k,r,x}));if(o.buy)B.push(k)});
 for(let n=0;n<30;n++){const a=L.filter(a=>lvCost(a.x)&&ok(lvCost(a.x))).sort((a,b)=>lvCost(a.x)-lvCost(b.x))[0];if(!a)break;go('スタッフの育成',()=>onAt(a.k,()=>train1(a.r,S.staff[a.r].indexOf(a.x))))}
 for(let n=0;n<10;n++){let b=null;for(const k of B)onAt(k,()=>{for(const q of['noodle','ticket','dish','seat','sign']){const p=U[q].c[S.up[q]];if(p&&ok(p)&&(q==='seat'||S.up[q]<S.up.seat+2)&&(!b||p<b.p))b={k,q,p}}});if(!b)break;go('設備の強化',()=>onAt(b.k,()=>buy(b.q)))}
 if(o.hour&&(!N2()||S.c.st.some((s,k)=>bossOf(k===S.c.m?S:s))))hourD(G);const t=Object.entries(sum);if(t.length)G.push('おまかせ：'+t.map(([l,p])=>l+(p?' '+p.toLocaleString()+'円':'')).join('、'))}
/* ---- 今週の目標：3つから1つ選び、7日のうちに達成する ---- */
const WK={sale:g=>`7日間で${g.toLocaleString()}円を売り上げる`,n:g=>`7日間で${g}杯を売る`,lost:g=>`7日間、怒って帰る客を${g}人以下にする`,rep:g=>`評判を${g}まで上げる`,share:g=>`独占率の平均を${g}%まで上げる`,train:g=>`スタッフを${g}回育てる`,hand:g=>`自分の手で${g}杯作る`};
const wkT=()=>{const t={sale:0,n:0,lost:0,rep:0,share:0,k:0};eachS((k,s)=>{const L=S.last||{};t.sale+=L.sale||0;t.n+=L.n||0;t.lost+=L.lost||0;t.rep+=S.rep;t.share+=s?s.sh||0:0;t.k++});t.rep/=t.k;t.share/=t.k;return t};
function wkDay(G,N){if(!S.boss)return;const w=S.wk||(S.wk={c:null,o:null}),t=wkT(),c=w.c;if(c){c.d++;for(const q of['sale','n','lost'])if(c.t===q)c.v+=t[q];if(c.t==='rep'||c.t==='share')c.v=Math.round(t[c.t]);
  const win=c.t==='lost'?c.d>=7&&c.v<=c.g:c.v>=c.g;if(win){if(c.m)S.money+=c.m;else S.rp+=c.r;G.push('今週の目標を達成しました！ '+(c.m?c.m.toLocaleString()+'円':'レシピ'+c.r)+'を受け取りました');w.c=null}else if(c.d>=7||c.t==='lost'&&c.v>c.g){N.push('今週の目標は、あと少しで届きませんでした');w.c=null}}
 if(!w.c&&!w.o){const r2=v=>{const p=10**Math.max(0,String(Math.round(v)).length-2);return Math.round(v/p)*p},P=[['sale',r2(t.sale*7.7)],['n',Math.round(t.n*7.7)],['train',4+t.k*2],['hand',25]];if(t.lost>1)P.push(['lost',Math.round(t.lost*4)]);if(t.rep<88)P.push(['rep',Math.round(t.rep)+4]);if(N2()&&t.share<78)P.push(['share',Math.round(t.share)+4]);
  const m=Math.max(3000,Math.round(t.sale*.35/1000)*1000);w.o=P.sort(()=>Math.random()-.5).slice(0,3).map(([q,g])=>['rep','share','hand'].includes(q)?{t:q,g,r:4}:{t:q,g,m})}}
const wkPick=i=>{const w=S.wk;if(!w?.o?.[i])return;w.c={...w.o[i],v:0,d:0};w.o=null},wkUp=q=>{const c=S.wk?.c;if(c&&c.t===q)c.v++};
/* ---- 1日の終わり ---- */
function dayEnd(){if(S.help||S.daily||S.mode.startsWith('bust'))return;const L=N2()?S.c.last:S.last,G=L.good=L.good||[],N=N2()?L.notes:L.note=L.note||[];bondDay(G,N);wkDay(G,N);omDay(G);const n=seaN(),e=SEA[seaI()];if(n===1&&S.day>1)G.push(e.n+'になりました。'+e.f+'の注文が増えます');if(n===5)G.push('あさってから3日間、'+e.e+'です。'+e.w+'の客が増えます')}
/* ---- やること ---- */
function todoL(){const o=[],T=[];eachS((k,s)=>{const f=(u,t,b,go)=>o.push({k,u,t,b:b||[],go}),l=['cook','hall'].flatMap(r=>S.staff[r].map((x,i)=>({x,r,i})));
  for(const{x,r,i}of l){const h=[['休ませる',`rest:${r}:${i}`]],c=lvCost(x);if(x.off){if(x.hp>85&&!x.ofA)f(0,x.n+'さんが元気になりました',[['出勤にする',`rest:${r}:${i}`]])}else if(x.sick);else if(x.hp<35)f(1,`${x.n}さんが疲れています（健康${Math.round(x.hp)}）`,h);else if(x.sa<35)f(1,`${x.n}さんに不満があります（満足${Math.round(x.sa)}）`,[...(c?[['育てる '+c.toLocaleString()+'円',`grow:${r}:${i}`,S.money<c]]:[]),...h])}
  if(s&&l.length&&!bossOf(S)){const b=[...l].sort((a,b)=>b.x.ca+b.x.ch+b.x.lo-a.x.ca-a.x.ch-a.x.lo)[0];f(1,'店長がいません',[[b.x.n+'さんを店長にする',`boss:${b.r}:${b.i}`]])}
  const m=s&&openR(S,s);if(m){const p={cut:0,ad:FLY,menu:LIM,pull:keepC()}[m],w={cut:'値下げ',ad:'宣伝',menu:'新メニュー',pull:'引き抜き'}[m];f(1,`${RT[s.rv.t].n}の${w}に備えていません`,[[{cut:'こちらも1割引にする',ad:'チラシを配る',menu:'地区限定メニューを作る',pull:'引き止めの昇給'}[m]+(p?' '+p.toLocaleString()+'円':''),'riv:'+{cut:'cut',ad:'fly',menu:'lim',pull:'keep'}[m],S.money<p]])}
  if(l.length<sz().max&&S.money>1500)f(l.length||!s?0:1,l.length?`スタッフをあと${sz().max-l.length}人雇えます`:'スタッフがいません',[['雇う画面へ','go:st']]);
  const q=['noodle','ticket','dish','seat','sign'].filter(q=>U[q].c[S.up[q]]!==undefined&&S.money>=U[q].c[S.up[q]]).sort((a,b)=>U[a].c[S.up[a]]-U[b].c[S.up[b]])[0];if(q)f(0,`${U[q].n}を強化できます`,[['買う '+U[q].c[S.up[q]].toLocaleString()+'円','buy:'+q]])});
 const r=Object.keys(R).find(q=>S.rp>=R[q].c[S.rec[q]]);if(r)o.push({k:-1,u:0,t:'「'+R[r].n+'」を研究できます',b:[['レシピ '+R[r].c[S.rec[r]]+'で研究する','buy:'+r]]});return o}
function todoDo(v){const[k0,a,r,i]=v.split(':'),k=Math.max(0,+k0);onAt(k,()=>{if(a==='rest'){const x=S.staff[r]?.[+i];if(x){x.off=!x.off;x.ofA=0;if(F)syncA()}}else if(a==='grow')train1(r,+i);else if(a==='boss'&&S.staff[r]?.[+i])setBoss(r,+i);else if(a==='riv')actR(r);else if(a==='buy')buy(r)})}
/*/LP*/
const PL=(()=>{document.head.append(Object.assign(document.createElement('style'),{textContent:`#tabs button{font-size:15px;padding:2px;line-height:1.25}#tabs small{display:block;font-size:12px}
.tdi{border:1px solid #b5cbe6;border-radius:12px;padding:10px 12px;margin:0 0 8px;font-size:15px;line-height:1.45}.tdi.u{border:2px solid var(--warn);background:#fff1ee}.tdi b{display:block}#card .tdi .bs{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}#card .tdi button{margin:0;width:auto;flex:1 1 130px;min-height:46px;font-size:14px;padding:4px 8px}#card .tdi button:disabled{opacity:.5}
#card .omt{display:grid;grid-template-columns:1fr auto;gap:4px 10px;align-items:center;padding:8px 0;border-bottom:1px solid #c5d6ea;font-size:15px}#card .omt small{display:block;font-size:13px;color:#4a648a}#card .omt button{margin:0;width:78px;min-height:44px;font-size:14px;background:#d6e3f3;color:var(--ink)}#card .omt button.on{background:#0b6b35;color:#fff}#card .lm{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}#card .lm button{margin:0;min-height:44px;font-size:14px;padding:2px;background:#d6e3f3;color:var(--ink)}#card .lm .on{background:var(--wood);color:#fff}#card h3.th{font-size:17px;margin:16px 0 8px}
.wkb{background:#e8f0fc;border-radius:12px;padding:10px 12px;margin:0 0 10px;font-size:15px;line-height:1.45}#card .wkb button{margin:6px 0 0;min-height:48px;font-size:14px;padding:4px 10px;text-align:left}.wkb i{display:block;height:9px;border-radius:5px;background:#c3d3e8;overflow:hidden;margin-top:5px}.wkb i u{display:block;height:100%;background:var(--red)}#card .gd{color:#0b6b35;font-weight:900}
.tst{background:#0f3262;border-radius:12px;padding:10px 12px;margin:10px 0;font-size:14px;line-height:1.5}.tst ul{margin:6px 0 0;padding:0;list-style:none}.tst li{display:flex;justify-content:space-between;gap:8px;border-top:1px solid #2f5f9c;padding:5px 0}.tst button{width:100%;min-height:46px;border-radius:12px;background:var(--glow);color:var(--ink);font-weight:900;margin-top:8px}.tst button:disabled{background:#2a5a96;color:#c9dcf4}`}));
const Y=n=>n.toLocaleString()+'円',rw=c=>c.m?Y(c.m):'レシピ'+c.r;
const wk=()=>{const w=S.wk;if(!S.boss||!w)return'';if(w.c){const c=w.c,p=c.t==='lost'?`いま${c.v}人`:`いま${c.v.toLocaleString()}`;return`<div class="wkb"><b>今週の目標：${WK[c.t](c.g)}</b><br>${p}　残り${7-c.d}日　ごほうび ${rw(c)}<i><u style="width:${Math.min(100,c.v/c.g*100)}%"></u></i></div>`}return w.o?`<div class="wkb"><b>今週の目標を1つ選びましょう</b>${w.o.map((c,i)=>`<button data-pl="wk${i}">${WK[c.t](c.g)}<br><small>ごほうび ${rw(c)}</small></button>`).join('')}</div>`:''};
/* 決算画面に足す分 */
const led=()=>wk(),good=l=>(l||[]).map(t=>`<p class="gd">${String(t).replace(/[&<>]/g,'')}</p>`).join('');
const om=()=>{if(!S.boss)return'<h3 class="th">おまかせ</h3><p>店長になると、店の世話を自動で任せられます。</p>';const o=omG(),r=(k,n,d)=>`<div class="omt"><span><b>${n}</b><small>${d}</small></span><button data-pl="o_${k}" class="${o[k]?'on':''}" aria-pressed="${!!o[k]}">${o[k]?'任せる':'自分で'}</button></div>`;return`<h3 class="th">おまかせ</h3><p>店長が代わりにします。人数の調整は営業中に、ほかは閉店後に行います。${N2()?'店長のいない店では動きません。':''}</p>${r('rest','疲れた人を休ませる','元気になったら、出勤に戻します')}${r('bal','厨房とホールの人数を調整する','営業中の混み具合を見て、向いた人を動かします')}${r('hire','スタッフを雇う','忙しいとき、下の金額の中で1日1人ずつ選びます')}${r('hour','営業時間を決める',N2()?'全店の客数と疲れを見て、翌日の時間を決めます（全店共通）':'客数と疲れを見て、翌日の時間を決めます')}${r('grow','スタッフを育てる','費用の安い人から順に育てます')}${r('buy','設備を強化する','安いものから順に買います')}${N2()?r('guard','ライバルに備える','知らせが来たら、手を打ちます'):''}<p style="margin:10px 0 0"><b>1日に使ってよい金額</b>（${N2()?'全店の合計。':''}2日分の支払いは必ず残します）</p><div class="lm">${[5000,20000,50000,100000].map(v=>`<button data-pl="l_${v}" class="${o.lim===v?'on':''}">${v/1e4>=1?v/1e4+'万円':Y(v)}</button>`).join('')}</div>`};
let cache=[],at=0;const list=()=>{if(performance.now()-at>500||S.mode==='todo'){at=performance.now();cache=todoL()}return cache};
const badge=()=>{const l=list(),u=l.filter(x=>x.u).length,w=S.boss&&S.wk?.o?1:0;return u?`<span class="bdg r">!${u}</span>`:l.length+w?`<span class="bdg">${l.length+w}</span>`:''};
const todo=()=>{const l=[...list()].sort((a,b)=>b.u-a.u),it=x=>`<div class="tdi ${x.u?'u':''}"><b>${x.k>=0&&N2()?nameN(x.k)+'：':''}${x.t}</b><div class="bs">${x.b.map(([n,a,d])=>`<button data-pl="d_${x.k}:${a}" ${d?'disabled':''}>${n}</button>`).join('')}</div></div>`,u=l.filter(x=>x.u),q=l.filter(x=>!x.u);return`<h2>やること</h2>${wk()}${u.length?`<h3 class="th">急ぎ ${u.length}件</h3>${u.map(it).join('')}`:'<p class="gd">急ぎの用事はありません。</p>'}${q.length?`<h3 class="th">できること ${q.length}件</h3>${q.map(it).join('')}`:''}${om()}<button data-go="play" style="background:var(--wood)">とじる</button>`};
const modal=m=>m==='todo'?todo():'';
/* 味の開発（強化する→味） */
const taste=o=>{const t=tyH(),l=S.tl?.[t]||[],g=sigN(),w=l.some(x=>x.o.join()===o.join()),nm=N2()?TY[t].n+'の客':'本店の客';return`<div class="tst"><b>${nm}の好みを探す</b><br>麺・スープ・具に、1つずつ好みがあります。試作すると、いくつ合ったかが分かります。${pref(t)[1]>1&&!soups().includes(pref(t)[1])?'<br>まだメニューにないスープが好みのようです。':''}${g?`<br>今の看板「${esc2(g.n)}」は<b>3つのうち${hitT(g.o,t)}つ</b>合っています。`:''}<button data-pl="try" ${S.rp<1||w?'disabled':''}>${w?'この組み合わせは試作済み':'下の組み合わせを試作する（レシピ 1）'}</button>${l.length?`<ul>${l.slice(0,6).map(x=>`<li><span>${['細麺','太麺'][x.o[0]]}・${['醤油','塩','味噌','豚骨'][x.o[1]]}・${['チャーシュー','味玉','ねぎ','のり'][x.o[2]]}</span><b>${x.m===3?'ぴったり！':x.m+'つ合う'}</b></li>`).join('')}</ul>`:''}</div>`};
const esc2=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const person=x=>{const a=[];if(x.sk?.length)a.push('特技：'+x.sk.map(q=>`<b>${SKL[q].n}</b>（${SKL[q].d}）`).join('、'));if(x.rl)a.push(`関係：<b>${x.rl.n}さん${x.rl.t==='f'?'と仲良し':x.rl.t==='r'?'とライバル':x.rl.t==='m'?'の師匠':'の弟子'}</b>${x.bo?'':'（同じ店にいると効きます）'}`);if(!x.sk?.length)a.push('Lv.4で特技を覚えます');return`<p class="ldp">${a.join('<br>')}</p>`};
function click(v,go){if(v==='open')S.mode='todo';else if(v.startsWith('wk'))wkPick(+v[2]);else if(v.startsWith('o_')){const o=omG();o[v.slice(2)]=o[v.slice(2)]?0:1}else if(v.startsWith('l_'))omG().lim=+v.slice(2);else if(v.startsWith('d_')){const a=v.slice(2).split(':');if(a[1]==='go'){if(N2())goN(+a[0]);S.mode='play';go(a[2])}else todoDo(v.slice(2));at=0}}
return{list,led,good,badge,modal,taste,person,click,sea:()=>{const e=SEA[seaI()];return`${e.n}${seaN()}日目${seaE()?'・'+e.e:''}`}}})();
