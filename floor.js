/* 1章の店内：客とスタッフが歩き、席と人手と丼が回る。助っ人・今日のお題は従来の仕組みのまま */
/*LF*/
const FL=()=>S.ch!==3&&!S.help,HOUR=7,FOOD1=200;
const SIZE=[{n:'屋台',seats:5,max:2,rent:700,dem:.2,b:9},{n:'小さな店',seats:10,max:4,rent:1500,dem:.42,b:17},{n:'店舗',seats:18,max:7,rent:3000,dem:.85,b:30},{n:'大型店',seats:30,max:10,rent:5500,dem:1.5,b:48},{n:'大繁盛店',seats:42,max:14,rent:9000,dem:2.1,b:68},{n:'巨大店',seats:60,max:19,rent:14000,dem:3,b:96}];
const sz=()=>SIZE[S.up.seat],MT={noodle:[0,2.4,1.3,.75,.42],ticket:[0,2.4,1.3,.75,.2],dish:[0,2.6,1.4,.8,.42]};
/* 時間帯：朝・昼・晩。1時間=8秒 */
const hourNow=()=>S.hr.o+S.t/HOUR,part=h=>h<11?'朝':h<17?'昼':'晩',hourF=h=>h<7?.3:h<9?.65:h<11?.4:h<14?1.45:h<17?.55:h<21?1.3:h<23?.7:.45;
const H12=h=>(h>=24?'翌'+(h-24):h)+'時',hoursOf=r=>r.c-r.o;
/* ---- スタッフ ---- */
const PB={norm:[35,35,35,35],fast:[58,16,30,26],kind:[25,60,42,40],grow:[22,28,28,62],cheap:[24,34,34,30],star:[26,28,62,36]},BASE_PAY={cook:650,hall:550};
const cl=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
function fill(x,add=0){if(x.sp!==undefined&&x.lo!==undefined)return x;const p=x.p||PB[x.t||'norm'];[x.sp,x.ca,x.ch,x.lo]=p.map(v=>cl(v+add));delete x.p;Object.assign(x,{t:x.t||'norm',lv:1,hp:90,sa:70,off:false,sick:false});return x}
const crewAll=()=>['cook','hall'].flatMap(k=>S.staff[k].map(x=>({x,k})));
/* 以前のデータを新しい店へ引き継ぐ */
function migrate(){if(S.fv)return;S.fv=1;S.hr=S.hr||{o:11,c:21};S.hn={...S.hr};for(const k of['cook','hall'])S.staff[k]=Array.from({length:S.up[k]},(_,i)=>{let x=S.staff[k][i];if(typeof x!=='object'||!x)x={d:typeof x==='number'?x:S.day,n:rnd(BN),t:'norm'};return fill(x,Math.min(20,S.day-x.d)*1.1)});
 const n=S.up.cook+S.up.hall;S.up.seat=Math.max(S.up.seat>2?1:0,SIZE.findIndex(z=>z.max>=n));S.cand={}}
const daily1=(x,k)=>Math.round(BASE_PAY[k]*TR[x.t].w*(1+(x.sp+x.ca+x.ch-105)/210)/10)*10;/* 8時間分の日給 */
const payMul=r=>{const h=hoursOf(r);return Math.min(h,8)/8+Math.max(0,h-8)/8*1.25};
const wageF=()=>crewAll().reduce((a,{x,k})=>a+(x.off||x.sick?0:Math.round(daily1(x,k)*payMul(S.hr)/10)*10),0);
const rentF=()=>Math.round((sz().rent+Math.min(S.day-1,20)*40)*locN().r);
const spd=x=>(has(x,'quick')?1.1:1)*(x.bo==='f'?1.06:1)*(.7+x.sp*.009)*(x.hp<60?.55+.45*x.hp/60:1)*bossX();
const missP=x=>(has(x,'eye')?.5:1)*Math.max(0,.16-x.ca*mood(x)*.003)*(N2()?pm('dq'):1)*(x.hp<40?1.6:1);
const lvCost=x=>x.lv>=10?undefined:Math.round(1500*1.42**(x.lv-1)/100)*100;
const works=k=>S.staff[k].filter(x=>!x.off&&!x.sick);
const avgCh=()=>{const a=[...works('cook'),...works('hall')];return a.length?a.reduce((s,x)=>s+x.ch,0)/a.length:0};
const syncUp=()=>{S.up.cook=S.staff.cook.length;S.up.hall=S.staff.hall.length};
function candF(k){const c=cands(k);if(N2()&&S.mio===1&&!c.some(x=>x.mio))c[0]={t:'star',n:'岡本みお',p:[70,74,86,90],mio:1};for(const x of c)if(!x.p)x.p=PB[x.t].map(v=>cl(Math.round(v+Math.random()*12-6)));return c}
const peek=(c,k)=>{const x=fill({...c,p:[...c.p]});return{x,pay:daily1(x,k)}};
function hireF(k,ci){const c=candF(k)[ci??Math.floor(Math.random()*3)],{pay}=peek(c,k);if(S.up.cook+S.up.hall>=sz().max||S.money<pay)return false;S.money-=pay;S.d.inv+=pay;S.staff[k].push(fill({d:S.day,n:c.n,t:c.t,p:c.p}));if(typeof FV!=='undefined')FV.pick(k+(S.staff[k].length-1));S.cand[k]=null;if(c.mio)S.mio=2;syncUp();if(F)syncA();goal1();return true}
function train1(k,i){const x=S.staff[k][i],c=lvCost(x);if(!c||S.money<c)return false;S.money-=c;S.d.inv+=c;x.lv++;wkUp('train');x.sp=cl(x.sp+5);x.ca=cl(x.ca+5);x.ch=cl(x.ch+5);x.lo=cl(x.lo+2);x.sa=cl(x.sa+10);return true}
function swapRole(k,i){const x=S.staff[k].splice(i,1)[0];S.staff[k==='cook'?'hall':'cook'].push(x);syncUp();if(F)syncA()}
/* 体調と気分は、丁寧さ・愛嬌の出方に響く */
const mood=x=>(x.hp<50?.7+.006*x.hp:1)*(x.sa===undefined||x.sa>=50?1:.7+.006*x.sa);
/* 今夜辞める確率：満足・お店愛・健康が下がるほど、なめらかに上がる */
const lack=(v,t)=>Math.max(0,(t-v)/t)**1.5,quitP=x=>(.32*lack(x.sa,50)+.14*lack(x.lo,30)+.14*lack(x.hp,50))*(1.1-x.lo/200);
const whyQ=x=>[['満足が低い',lack(x.sa,50)*2.2],['お店愛が低い',lack(x.lo,30)],['健康が悪い',lack(x.hp,50)]].sort((a,b)=>b[1]-a[1])[0][0];
/* 店長の影響：速さ・丁寧さ・愛嬌は部下の同じ力の伸びに、愛嬌は満足に、お店愛はお店愛に響く。店長の体調や不満で弱まる */
const leadOf=b=>{const m=mood(b),g=q=>.5+b[q]*m/100;return{sp:g('sp'),ca:g('ca'),ch:g('ch'),sa:cl((b.ch*m-45)/22,-2,2.5),lo:cl((b.lo*m-45)/60,-.7,.9)}};
const leader=()=>{const b=N2()&&bossOf(S);return b&&!b.off&&!b.sick?b:null};
/* 閉店後：成長、健康、満足。働きすぎると体調を崩し、続くと辞める */
function night(){const r=S.hr,h=hoursOf(r),late=Math.max(0,r.c-22),early=Math.max(0,8-r.o),mate=avgCh()||45,note=[],bs=leader(),L=bs&&leadOf(bs),team=crewAll().filter(({x})=>x!==bs),tsa=team.length?team.reduce((a,{x})=>a+x.sa,0)/team.length:55;for(const k of['cook','hall'])S.staff[k]=S.staff[k].filter(x=>{const on=!x.off&&!x.sick;x.sick=false;
  /* たがいの影響：健康→満足・成長・仕事ぶり／満足→お店愛・成長・回復／お店愛→満足・成長／仲間の愛嬌→満足 */
  x.sa=cl(x.sa+Math.min(0,x.hp-60)/10+cl((x.lo-40)/40,-1,1)+cl((mate-45)/50,-1,1));x.lo=cl(x.lo+cl((x.sa-50)/30,-1.2,.8));
  if(L&&x!==bs){x.sa=cl(x.sa+L.sa);x.lo=cl(x.lo+L.lo)}else if(x===bs)x.sa=cl(x.sa+cl((tsa-55)/20,-1.5,1));
  if(on){const g=(.6+x.lo/80)*(TR[x.t].grow||1)*cl(.4+.6*x.sa/70,.4,1.15)*cl(x.hp/50,.4,1);for(const q of['sp','ca','ch'])x[q]=cl(x[q]+g*(L&&x!==bs?L[q]:1)*(.6+Math.random()*.8));x.hp=cl(x.hp+14-3.2*Math.max(0,h-5)-late*3-early*2+cl((x.sa-55)/20,-2,1));x.sa=cl(x.sa+(h<=8?3:h<=10?0:-3*(h-10))-late*1.5-early)}
  else{x.hp=cl(x.hp+30);x.sa=cl(x.sa+10)}
  if(Math.random()<quitP(x)){note.push(x.n+'さんが辞めました（'+whyQ(x)+'）');return false}
  if(x.hp<20&&!x.off){x.sick=true;note.push(x.n+'さんが体調を崩し、明日は休みます')}return true});
 syncUp();S.cand={};S.hr={...S.hn};return note}
function setHour(q,d){const r=S.hn;if(q==='o')r.o=cl(r.o+d,6,Math.min(18,r.c-4));else r.c=cl(r.c+d,Math.max(12,r.o+4),26);if(hoursOf(r)>16)q==='o'?r.c=r.o+16:r.o=r.c-16;if(S.t<1)S.hr={...r}}
/* ---- 店の図面（幅360の論理座標） ---- */
const YA=[118,204,290,376],PASS={x:288,y:102,al:0},RET={x:328,y:102,al:0},CHAIR={x:20,y:50,al:-1},DOOR={x:26},yOf=a=>a<0?52:YA[a];
let F=null;
function plan1(z){const s=[],n=z?6:5;for(let i=0;i<n;i++)s.push({x:34+i*40,y:98,al:0,f:-1});const T=[[],[185],[75,185,295],[75,185,295,75,185,295],[75,185,295,75,185,295],[75,185,295,75,185,295,75,185,295]][z];/* 42席と60席の店は、6人がけの卓にする */T.forEach((cx,i)=>{const r=Math.floor(i/3),cy=161+86*r;for(const dx of z>3?[-24,0,24]:[-16,16]){s.push({x:cx+dx,y:cy-21,al:r,f:1,t:i});s.push({x:cx+dx,y:cy+23,al:r+1,f:-1,t:i})}});const la=[0,1,1,2,2,3][z];return{s,tb:T.map((cx,i)=>({x:cx,y:161+86*Math.floor(i/3)})),la,fb:YA[la]+18}}
function build(){const p=plan1(S.up.seat);F={own:S,z:S.up.seat,...p,g:[],ord:[],pass:[],clean:sz().b,dirt:0,stock:0,pn:0,pd:0,tk:null,ptk:0,a:[],pops:[],next:1.5,no:1,idle:0,over:0,ph:0};F.s.forEach(s=>{s.g=0;s.d=0;s.r=0});F.a.push({id:0,role:'me',x:120,y:52,al:-1,st:[],hold:0,q:[]});syncA()}
function syncA(){for(const k of['cook','hall'])S.staff[k].forEach((x,i)=>{let a=F.a.find(a=>a.w===x);if(!a){a={id:F.no+++1e4,w:x,x:DOOR.x,y:yOf(F.la),al:F.la,st:[],hold:0};F.a.push(a)}if(a.role!==k){a.role=k;drop(a)}a.n=i});F.a=F.a.filter(a=>{if(a.role==='me')return true;const on=crewAll().some(({x})=>x===a.w)&&!a.w.off&&!a.w.sick;if(!on)drop(a);return on})}
/* 持ち場を離れるとき、予約を解いて仕事を戻す */
function drop(a){a.st=[];for(const g of F.g)if(g.at===a.id)g.at=0;for(const s of F.s)if(s.r===a.id)s.r=0;for(const o of F.ord)if(o.by===a.id){o.by=0;if(o.nood)o.k=Math.max(o.k,1)}for(const b of F.pass)if(b.r===a.id)b.r=0;if(a.bw){for(const b of a.bw)F.pass.push({...b,r:0});a.bw=null}if(a.dt){F.dirt+=a.dt;a.dt=0}a.hold=0;a.act=''}
function route(a,to){const p=[],ya=yOf(a.al),yt=yOf(to.al);p.push([a.x,ya]);if(a.al!==to.al){const vx=(a.al<0||to.al<0?[8,350]:[14,130,240,346]).sort((m,n)=>Math.abs(m-a.x)+Math.abs(m-to.x)-Math.abs(n-a.x)-Math.abs(n-to.x))[0];p.push([vx,ya],[vx,yt])}p.push([to.x,yt],[to.x,to.y]);return p}
function walk(a,v,dt){let d=v*dt;while(d>0&&a.pth?.length){const[tx,ty]=a.pth[0],dx=tx-a.x,dy=ty-a.y,l=Math.hypot(dx,dy);if(Math.abs(dx)>1)a.dir=dx>0?1:-1;if(l<=d){a.x=tx;a.y=ty;a.pth.shift();d-=l}else{a.x+=dx/l*d;a.y+=dy/l*d;d=0}}return!a.pth?.length}
const go1=(a,to)=>({go:to}),work=(t,f,n)=>({t,f,n}),seatP=s=>({x:s.x,y:yOf(s.al)-(s.f>0?6:0),al:s.al});
const pop=(x,y,t,c)=>F.pops.push({x,y,t,c,l:1.3});
const guest=id=>F.g.find(g=>g.id===id);
const ptM=()=>(1+.6*ease())*(evd().p||1)*(1+avgCh()*.005);
function arrive(q={}){const m=40*ptM()*(q.reg!==undefined?1.5:1);const i=F.g.filter(g=>g.s==='queue').length;F.g.push({id:S.id++,...q,s:'queue',x:365,y:F.fb+27,al:F.la,p:m,m,qi:i})}
function ordered(g){const o=choose(g);g.s=g.s==='tick'?'walk':'wait';g.at=0;g.o=o.slice(0,3);g.m=g.p=52*ptM()*(g.reg!==undefined?1.4:1);F.ord.push({id:F.no++,gid:g.id,o:g.o,sig:o[3]==='sig',vip:g.vip,reg:g.reg,k:0,miss:0,by:0,idle:0,age:0,c:0})}
function gone(g,bad){if(g.seat!==undefined){const s=F.s[g.seat];s.g=0;if(!bad)s.d=1;g.al=s.al;g.x=s.x}F.ord=F.ord.filter(o=>o.gid!==g.id||o.by);g.s='leave';g.mad=bad;g.pth=[...route(g,{x:DOOR.x,y:yOf(F.la),al:F.la}),[DOOR.x,F.fb+27],[-24,F.fb+27]]}
function lost(g){S.d.lost++;rep(-2.4*10/(10+F.s.length));if(g.s!=='queue')pop(g.x,g.y-34,'怒','#ff8d78');fx('lost');if(F.tk===g.id)F.tk=null;if(g.s==='queue'){g.s='leave';g.mad=true;g.pth=[[-24,F.fb+27]]}else gone(g,true)}
/* 客1人の採点(0〜100)：配った人の丁寧さ・愛嬌、作った人の丁寧さ、待ち時間、間違い。評判は採点へ少しずつ近づく */
const REPV=.04,serv=x=>Math.min(100,(x.ca+x.ch)/2*mood(x)+(has(x,'smile')?8:0)),score=(x,b,f,me)=>cl(18+serv(x)*.42+(b.ca||35)*.2+20*f+(me?8:0)-(b.bad?45:b.miss?25:0));
/* 丼を客へ出す */
function giveF(b,a){const g=guest(b.gid);if(!g||g.s!=='wait'){F.dirt++;return}const p=Math.round(price(b.o[1])*(b.sig?1.2+.05*sigM():1)*priceN()/10)*10,f=g.p/g.m,me=b.man&&!b.miss,z=10/(10+F.s.length);let tip=0;
 if(me){wkUp('hand');S.combo++;S.best=Math.max(S.best,S.combo);tip=Math.round(p*.3*f*tipX()/10)*10}else if(!b.miss)tip=Math.round(p*.16*(a.w?a.w.ch:35)/100*(evd().tip||1)*f/10)*10;
 S.money+=p+tip-FOOD1;S.d.sale+=p+tip;S.d.food+=FOOD1;S.d.n++;S.tot++;{const v=score(wk(a),b,f,me);S.d.rs=(S.d.rs||0)+v;rep(z*REPV*(v-S.rep))}if(g.reg!==undefined)met({reg:g.reg,miss:b.miss,man:b.man});if(g.vip){const ok=me&&f>.35;if(ok)S.rp+=3;rep(ok?6:1);fx(ok?'vip':'vipno',0);if(ok)pop(g.x,g.y-44,'レシピ+3','#ffe08a')}
 pop(g.x,g.y-34,'+'+(p+tip),me&&tip?'#ffe08a':'#fff');fx('pay',0,p+tip,me?tip:0);g.s='eat';g.e=7+Math.random()*2;g.hap=f}
/* ---- スタッフと自分の動き ---- */
const NT=()=>S.up.noodle?2.5:5.2;
function cookJob(a){if(S.stop>0||F.clean<=0||F.pass.length>(F.z>3?24:12))return;const o=F.ord.find(o=>!o.by&&(o.vip||o.reg!==undefined?o.age>7&&(o.k===0||o.idle>2):(o.k===0||o.idle>2)));if(!o)return;if(S.up.noodle&&!o.k){if(F.stock<1)return;F.stock--;o.nood=1}o.by=a.id;F.clean--;const x=250-a.n%5*36-(a.n>4?18:0);a.act='cook';a.st=[go1(a,{x,y:44,al:-1}),work(NT()*(1-(S.up.noodle&&o.k<2?0:o.k/3))/spd(wk(a)),()=>{F.ord=F.ord.filter(q=>q!==o);a.hold=1;a.act='';const bad=Math.random()<missP(wk(a));a.bw=[{gid:o.gid,o:o.o,sig:o.sig,man:0,miss:o.miss+(bad?1:0),bad,ca:wk(a).ca}]},'cook'),go1(a,{x:272+a.n%3*14,y:56,al:-1}),work(.15,()=>{for(const b of a.bw||[])F.pass.push({...b,r:0});a.bw=null;a.hold=0}),go1(a,{x,y:50,al:-1})]}
/* 自動で働くときの店長の力 */
const ME={sp:45,ca:60,ch:45,lo:50,hp:90,lv:3},wk=a=>a.w||ME;
const cap=a=>a.w?1+(a.w.lv>=3)+(a.w.lv>=7):3;
function takeJob(a){const gs=F.g.filter(g=>g.s==='sit'&&!g.at).sort((x,y)=>x.p-y.p).slice(0,a.w?1:4);if(!gs.length)return false;a.act='take';a.st=[];for(const g of gs){g.at=a.id;a.st.push(go1(a,seatP(F.s[g.seat])),work(.7/(a.w?spd(a.w):1.5),()=>{if(g.s==='sit')ordered(g)}))}return true}
function carryJob(a){const bs=F.pass.filter(b=>!b.r).slice(0,cap(a));if(!bs.length)return false;bs.forEach(b=>b.r=a.id);a.act='carry';a.st=[go1(a,PASS),work(.2,()=>{F.pass=F.pass.filter(b=>!bs.includes(b));a.bw=[...bs];a.hold=bs.length})];const pos=b=>{const g=guest(b.gid);return g&&g.seat!==undefined?F.s[g.seat]:null};
 bs.sort((p,q)=>(pos(p)?.al??9)-(pos(q)?.al??9));for(const b of bs){a.st.push({dyn:()=>{const s=pos(b);return s?seatP(s):null}},work(.3,()=>{giveF(b,a);a.bw=(a.bw||[]).filter(q=>q!==b);a.hold=a.bw.length}))}return true}
function clearJob(a){const ds=F.s.filter(s=>s.d&&!s.r).sort((p,q)=>Math.hypot(p.x-a.x,p.y-a.y)-Math.hypot(q.x-a.x,q.y-a.y)).slice(0,a.w?cap(a)+1:5);if(!ds.length)return false;a.act='clear';a.st=[];a.dt=0;for(const s of ds){s.r=a.id;a.st.push(go1(a,seatP(s)),work(.45/(a.w?spd(a.w):1.4),()=>{s.d=0;s.r=0;a.dt++;a.hold=-a.dt;fx('clean')}))}a.st.push(go1(a,RET),work(.2,()=>{F.dirt+=a.dt;a.dt=0;a.hold=0}));if(!a.w&&!S.up.dish)a.st.push(...washSteps(a,ds.length));return true}
const washSteps=(a,n)=>Array.from({length:n},()=>work(1.5/(a.w?spd(a.w):1.4),()=>{if(F.dirt>0){F.dirt--;F.clean++}},'wash'));
function hallJob(a){const full=F.s.every(s=>s.g||s.d),dn=F.s.filter(s=>s.d&&!s.r).length;if(!S.up.dish&&F.dirt>0&&F.clean<2){a.act='wash';a.st=[go1(a,RET),...washSteps(a,Math.min(3,F.dirt))];return}
 if((full&&dn>1&&a.n%2)&&clearJob(a))return;if(carryJob(a)||!S.up.ticket&&takeJob(a)||clearJob(a))return;if(!S.up.dish&&F.dirt>0){a.act='wash';a.st=[go1(a,RET),...washSteps(a,Math.min(3,F.dirt))];return}
 a.act='';const hx=252-a.n*22,to={x:Math.max(20,hx),y:YA[0],al:0};if(Math.hypot(a.x-to.x,a.y-to.y)>4)a.st=[go1(a,to)]}
/* 自分：ボタンや客を押すと動く。手があき、人手があれば椅子に座る */
function meDo(k){const a=F.a[0];F.idle=0;if(a.act==='sit'){a.act='';a.st=[]}if(a.q.length<2&&!a.q.includes(k)&&a.act!==k)a.q.push(k);return true}
const actF=()=>F&&F.ord.filter(o=>!o.by&&!o.done).sort((a,b)=>a.id-b.id)[0];
function pickF(r,v){const o=actF();if(!o)return 0;F.idle=0;o.idle=0;if(r!==o.k)return -1;if(o.o[r]!==v){o.miss++;if(S.combo>4)fx('cut',0);S.combo=0;return -1}if(r===2&&F.clean<=0){fx('say','きれいな丼がありません。席を片付けましょう');return -1}
 if(++o.k===3){o.by=-1;F.clean--;const a=F.a[0];if(a.act==='sit'){a.act='';a.st=[]}(a.ck=a.ck||[]).push(o);if(!o.miss&&++S.perf>=5){S.perf=0;S.rp++;fx('rp',0);pop(a.x,a.y-36,'レシピ+1','#ffe08a')}}return 1}
function meJob(a){if(F.bg){if(a.act!=='sit')a.act='';return}if(a.ck?.length){const os=a.ck.splice(0);a.act='cook';a.st=[go1(a,{x:250,y:44,al:-1}),work(.35,()=>{for(const o of os){F.ord=F.ord.filter(q=>q!==o);F.pass.push({gid:o.gid,o:o.o,sig:o.sig,man:1,miss:o.miss,ca:50,r:0})}})];return}
 const k=a.q.shift();if(k){if(k==='order'&&takeJob(a)||k==='carry'&&carryJob(a)||k==='clear'&&clearJob(a))return;if(k==='clear'&&!S.up.dish&&F.dirt>0){a.act='wash';a.st=[go1(a,RET),...washSteps(a,Math.min(5,F.dirt))]}return}
 if(S.auto){if(a.act==='sit')a.act='';a.n=S.staff[S.auto].length;S.auto==='cook'?cookJob(a):hallJob(a);return}
 if(a.act!=='sit')a.act='';if(F.idle>5&&a.act!=='sit'&&S.up.cook&&S.up.hall){a.act='sit';a.st=[go1(a,CHAIR)]}}
function runA(a,dt){const v=(a.w?112*spd(a.w):165)*dt/dt;if(!a.st.length){a.role==='me'?meJob(a):a.role==='cook'?cookJob(a):hallJob(a);if(!a.st.length)return}
 const s=a.st[0];if(s.dyn){const to=s.dyn();if(!to){a.st.shift();return}s.go=to;s.dyn=null}
 if(s.go){if(!s.on){a.pth=route(a,s.go);s.on=1}a.mv=1;if(walk(a,v,dt)){a.al=s.go.al;a.mv=0;a.st.shift()}}
 else{if(S.stop>0&&s.n==='cook')return;s.e=(s.e||0)+dt;a.pr=s.n?s.e/s.t:0;if(s.e>=s.t){a.st.shift();a.pr=0;s.f?.();if(!a.st.length&&a.act!=='sit')a.act=''}}}
const tkM=()=>S.up.ticket>3;
/* 42席以上の店は機械を増設した扱い。製麺機・食洗機・券売機の能力が、席数に合わせて上がる */
const mcX=()=>[1,1,1,1,1.5,2.2][F.z];
/* ---- 時間を進める ---- */
function tickF(dt){migrate();if(!F||F.own!==S||F.z!==S.up.seat)build();S.t+=dt;F.ph+=dt;F.idle+=dt;if(!BG)for(const k of['tv','stop'])S[k]=Math.max(0,S[k]-dt);const h=hourNow(),open=h<S.hr.c,seats=F.s.length;if(!BG)S.rush=hourF(h)>1&&open?.2:0;
 for(const[q,m]of[[12,'昼の混雑が始まります'],[18,'晩の混雑が始まります']])if(h>=q&&h-dt/HOUR<q&&open&&S.hr.o<q&&!BG)fx('say',m);
 if(open){F.next-=dt;if(F.next<=0){const r=sz().dem*(1+.16*S.up.sign)*(.6+S.rep/125)*hourF(h)*hourL(h)*demN()*seaD()*(evd().a||1)*(1+avgCh()*.0025+crewAll().filter(({x})=>x.t==='star').length*.05)*(S.tv>0&&!BG?1.7:1)/(1+.55*ease());F.next=(.6+Math.random()*.8)/r;if(F.g.filter(g=>g.s==='queue').length<6+seats/3){const vip=!BG&&S.day>1&&Math.random()<.03;arrive(vip?{vip}:{});if(vip)fx('say','食通が来ました。自分で素早く作りましょう')}}
  if(!BG&&S.regT&&S.t>=S.regT){const l=RGL.map((_,i)=>i).filter(i=>S.regs[i]<5),r=rnd(l.length?l:[0,1,2,3]);S.regT=0;arrive({reg:r});F.g.unshift(F.g.pop());fx('say',RGL[r].n+'が来ました')}}
 else for(const g of F.g)if(g.s==='queue'){g.s='leave';g.pth=[[-24,F.fb+27]]}
 /* 客 */
 const qs=F.g.filter(g=>g.s==='queue');qs.forEach((g,i)=>{g.pth=[[Math.min(350,46+i*19),F.fb+27]];walk(g,tkM()?230:135,dt);g.p-=dt;if(g.p<=0)lost(g)});
 /* 券売機が最大なら、4人まで同時に買え、空いた席へ続けて案内する */
 const seatIn=q0=>{const i=F.s.findIndex(s=>!s.g&&!s.d);if(i<0)return false;q0.seat=i;F.s[i].g=q0.id;q0.pth=[[DOOR.x,F.fb+27],[DOOR.x,yOf(F.la)]];q0.al=F.la;if(S.up.ticket){q0.s='tick'}else{q0.s='walk';q0.nx=1}return true};
 if(tkM()){for(const g of qs)if(g.s==='queue'&&g.x<(F.z>3?230:150)&&!seatIn(g))break}else{const q0=qs.find(g=>g.s==='queue'&&g.x<70);if(q0&&(!S.up.ticket||F.g.filter(g=>g.s==='tick').length<3))seatIn(q0)}
 for(const g of F.g){if(g.s==='tick'&&tkM()){if(walk(g,230,dt)){if(g.tp===undefined){if(F.g.filter(z=>z.tp!==undefined).length<4*mcX()){g.tp=0;g.pth=[[42+g.id%4*8,yOf(F.la)]]}}else if((g.tp+=dt/MT.ticket[4])>=1){ordered(g);delete g.tp;g.nx=1}}}
  else if(g.s==='tick'){if(walk(g,95,dt)&&!F.tk){F.tk=g.id;F.ptk=0;g.pth=[[50,yOf(F.la)]]}else if(F.tk===g.id&&!g.pth?.length){F.ptk+=dt*mcX()/MT.ticket[S.up.ticket];if(F.ptk>=1){ordered(g);F.tk=null;F.ptk=0;g.nx=1}}}
  else if(g.s==='walk'){if(g.nx&&!g.pth?.length){const s=F.s[g.seat];g.pth=route(g,{x:s.x,y:s.y,al:s.al});g.nx=0}else if(walk(g,tkM()?170:85,dt)&&!g.nx){const s=F.s[g.seat];g.x=s.x;g.y=s.y;if(g.o)g.s='wait';else{g.s='sit';g.m=g.p=34*ptM()}}}
  else if(g.s==='sit'||g.s==='wait'){g.p-=dt;if(g.p<=0)lost(g)}
  else if(g.s==='eat'){if((g.e-=dt)<=0)gone(g)}
  else if(g.s==='leave'&&walk(g,90,dt))g.x=-99}
 F.g=F.g.filter(g=>g.x>-90);
 /* 機械 */
 if(S.up.noodle&&F.stock<(3+S.up.noodle*2)*mcX()){F.pn+=dt*mcX()/MT.noodle[S.up.noodle];if(F.pn>=1){F.pn=0;F.stock++}}
 if(S.up.dish&&F.dirt>0){F.pd+=dt*mcX()/MT.dish[S.up.dish];if(F.pd>=1){F.pd=0;F.dirt--;F.clean++}}
 for(const o of F.ord){o.age+=dt;if(!o.by&&o.k)o.idle+=dt}const o1=actF();if(o1&&!o1.k&&!o1.nood&&S.up.noodle&&F.stock>0&&(F.idle<4||!S.up.cook&&S.auto!=='cook')){F.stock--;o1.nood=1;o1.k=1;o1.idle=0}
 for(const a of F.a)runA(a,dt);loadF(dt,open);balF(dt);F.pops=F.pops.filter(p=>(p.l-=dt)>0);
 if(BG);else if(S.ev){if((S.ev.t-=dt)<=0)answer(1)}else if(open&&S.day>2&&(S.evT-=dt)<=0){/* 取材は今までどおり。食中毒の疑いは8日以上あけて、まれに起こす */const r=Math.random();if(r<.5)S.ev={k:'tv',t:14};else if(r<.65&&S.day-(S.foodD||0)>=8){S.foodD=S.day;S.ev={k:'food',t:14}}else S.evT=50+Math.random()*30}
 if(!open){F.over+=dt;if(F.g.every(g=>g.s==='leave')||F.over>25){for(const s of F.s)if(s.d||s.g){s.d=0;s.g=0}F.over=0;if(N2()){F.done=1;return}close();S.last.note=night();F=null;dayEnd();return}}
 goal1()}
/*/LF*/
/* ---- 店内の絵と、スタッフ・営業時間の画面 ---- */
const FV=(()=>{let cv,cx,W=360,k=2,bub={};const $=i=>document.getElementById(i),HAIR=['#2a1a18','#5b3320','#8a8580','#3a2440','#a8662e'],CLO=['#3f6f8f','#c9a13b','#7d4a86','#4d7a53','#b7543c','#d8cdbb'],SK=['#f4c9a0','#e8b487','#fbd8b6'];
const css=`#floor,#tbar{display:none}.fl #sky,.fl .lan,.fl #roof,.fl #noren,.fl #inside,.fl #crew,.fl #street{display:none!important}.fl #floor{display:block;width:100%;max-width:640px;margin:auto;touch-action:manipulation;cursor:pointer}.fl #tbar{display:flex;flex-wrap:wrap;gap:2px 11px;padding:5px 6px;background:#0f3262;font-size:13px;font-weight:700;justify-content:center}#tbar b{color:#ffe08a}
.fl #news{top:auto;bottom:29px}@media(max-width:600px){.fl #hud{gap:0 7px;padding:4px 8px}.fl #hud b{font-size:14px;margin-left:2px}.fl #hud button{padding:0 8px}}
#ctl{display:flex;align-items:center;gap:4px;padding:4px 8px;background:#123a6b;font-size:13px;font-weight:900;justify-content:center}.help #ctl{display:none}#ctl span{white-space:nowrap;margin:0 2px 0 4px}#ctl button{min-height:44px;min-width:40px;padding:0 7px;border-radius:10px;background:#2a5a96;font-weight:900;font-size:13px;white-space:nowrap}#ctl .on{background:var(--glow);color:var(--ink)}#ctl small{font-size:13px;color:#c9dcf4;margin-left:6px}
.rvw{font-size:14px;line-height:1.5;margin:8px 0}.ldr{background:#0f3262;border-radius:12px;padding:10px 12px;margin-bottom:10px;font-size:14px;line-height:1.55}.ldr .dn{color:#ffb3a3}.ldp{font-size:13px;line-height:1.5;margin:8px 0 0}
.gh{font-size:15px;font-weight:900;margin:14px 0 6px}.sr{background:#0f3262;border-radius:12px;margin-bottom:7px;overflow:hidden}.sr.ng{background:#5c2230}
.sh{display:grid;grid-template-columns:1fr auto;gap:2px 8px;width:100%;min-height:60px;padding:8px 12px;text-align:left;background:none;color:#fff;align-items:center}.sh .nm{display:flex;flex-wrap:wrap;gap:3px 8px;align-items:center}.sh strong{font-size:16px;font-weight:900}.sh small{font-size:13px;color:#c9dcf4}.sh em{font-style:normal;font-size:13px;font-weight:900;border-radius:6px;padding:1px 7px;background:var(--warn);color:#fff}.sh em.ok{background:var(--glow);color:var(--ink)}.sh em.of{background:#c9dcf4;color:var(--ink)}
.sh .mn{grid-column:1;display:flex;gap:14px;font-size:13px;color:#dce8f8}.sh .mn b{margin-left:4px;font-size:15px;color:#fff}.sh .lw b{color:#ffd98a;text-decoration:underline}.sh>i{grid-column:2;grid-row:1/3;font-style:normal;font-size:12px;color:#c9dcf4}.st.one{border:0;padding:0 12px 12px}
.st{border-bottom:1px solid #2f5f9c;padding:10px 0}.st .hd{display:flex;flex-wrap:wrap;gap:0 10px;align-items:baseline;font-size:14px}.st .hd strong{font-size:16px}.st .pm{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px 14px;margin:6px 0;font-size:13px}.st .pm div{display:grid;grid-template-columns:3.4em 1fr 2em;gap:5px;align-items:center}.st .pm span{height:8px;border-radius:4px;background:#0a1f3d;overflow:hidden}.st .pm i{display:block;height:100%;background:var(--glow)}.st .pm .hp i{background:#7fc08a}.st .pm .lw i{background:#ff7a59}.st .pm b{text-align:right}
.st .bt{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:6px}.st button,.hrs button,.hirb button{min-height:44px;border-radius:10px;background:#2a5a96;font-size:13px;font-weight:900;padding:3px 6px;line-height:1.25}.st .bt button:first-child,.hirb button{background:var(--glow);color:var(--ink)}.st button:disabled,.hirb button:disabled{background:#234b7d!important;color:#a9c1de!important;cursor:default}
.hirb{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:6px}.hirb button{font-size:14px}
.hrs{display:grid;grid-template-columns:3em 48px 1fr 48px;gap:6px;align-items:center;margin:6px 0;font-weight:900}.hrs b{text-align:center;font-size:18px}.hrs button{font-size:20px;width:auto!important;margin:0!important;background:var(--glow)!important;color:var(--ink)!important}#card .pq{font-size:13px;color:#35557f;font-weight:700}`;
function init(){document.head.append(Object.assign(document.createElement('style'),{textContent:css}));const s=$('scene');s.insertAdjacentHTML('beforeend','<canvas id="floor" role="img" aria-label="店内のようす"></canvas><div id="tbar"></div>');cv=$('floor');cx=cv.getContext('2d');
 cv.addEventListener('pointerdown',e=>{if(!F||S.mode!=='play')return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.width*W;tap(x,y)})}
function tap(x,y){if(y>28&&y<100&&x>245&&x<330&&F.pass.length)return meDo('carry');const i=F.s.map((s,i)=>[Math.hypot(s.x-x,s.y-14-y),i]).sort((a,b)=>a[0]-b[0])[0];if(i&&i[0]<26){const s=F.s[i[1]],g=guest(s.g);if(s.d)meDo('clear');else if(g?.s==='sit')meDo('order');else if(g?.s==='wait')meDo('carry');SND.play('tap')}}
const R=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(x,y,w,h)},O=(x,y,rx,ry,c)=>{cx.fillStyle=c;cx.beginPath();cx.ellipse(x,y,rx,ry,0,0,7);cx.fill()},RR=(x,y,w,h,r,c)=>{cx.fillStyle=c;cx.beginPath();cx.roundRect(x,y,w,h,r);cx.fill()};
const bar=(x,y,w,v,c)=>{RR(x-w/2,y,w,4,2,'#1c0b17aa');if(v>0)RR(x-w/2,y,Math.max(3,w*Math.min(1,v)),4,2,c)};
const bowlS=(x,y,o,full=1)=>{cx.fillStyle='#d93a26';cx.beginPath();cx.ellipse(x,y,7,6,0,0,Math.PI);cx.fill();O(x,y,7,2.8,'#fff0d6');O(x,y,5.6,2,full?['#7a3b16','#f3dc93','#c9822c','#f4e6cf'][o?.[1]||0]:'#dcc6a4');if(full)O(x+1,y-.6,2.2,1.2,['#e59a7c','#ff9d1e','#4f9a3a','#1d3029'][o?.[2]||0])};
/* 人物：頭が大きめの小さな人。seat=座り、hat=制服 */
/* 止まっている人は、一度描いた絵を使い回して軽くする */
const MC=new Map();function man1(x,y,c){if(c.mv)return man0(x,y,c);const k=[c.hair,c.body,c.skin,c.vip?1:0,c.sit?1:0,c.back?1:0,c.back?0:(c.dir||0),c.back?0:c.md<0?1:0,c.apron,c.hat].join();let m=MC.get(k);if(!m){if(MC.size>400)MC.clear();m=document.createElement('canvas');m.width=96;m.height=144;const o=cx;cx=m.getContext('2d');cx.scale(3,3);man0(16,43,{...c,id:0,still:1});cx=o;MC.set(k,m)}cx.drawImage(m,x-16,y-43,32,48)}
function man0(x,y,c){const w=c.mv?Math.sin(F.ph*13+(c.id||0))*2.6:0,b=c.mv?Math.abs(Math.sin(F.ph*13+(c.id||0)))*1.6:(c.still?0:Math.sin(F.ph*2.4+(c.id||0))*.4);if(!c.sit){O(x,y+1,8,2.6,'#0003');R(x-4+w*.5,y-7,3,7,'#35160f');R(x+1-w*.5,y-7,3,7,'#35160f')}else y+=3;
 RR(x-6.5,y-18-b,13,13,4,c.body);if(c.apron){RR(x-4.5,y-14-b,9,9,2,c.apron)}O(x,y-24-b,8.4,8,c.skin);cx.fillStyle=c.hair;cx.beginPath();if(c.back){cx.ellipse(x,y-24.5-b,8.8,8.2,0,0,7)}else{cx.ellipse(x,y-26-b,8.9,7.4,0,Math.PI,0);cx.lineTo(x+8.8,y-23-b);cx.quadraticCurveTo(x+4,y-28-b,x-2,y-28-b);cx.quadraticCurveTo(x-7,y-27-b,x-8.8,y-22-b)}cx.fill();
 if(!c.back){const d=(c.dir||0)*1.6;cx.fillStyle='#35160f';for(const q of[-3,3]){cx.beginPath();cx.arc(x+q+d,y-22.500-b,1.15,0,7);cx.fill()}cx.strokeStyle='#8d3b26';cx.lineWidth=1.1;cx.beginPath();if(c.md<0)cx.arc(x+d,y-17-b,2,Math.PI*1.1,Math.PI*1.9);else cx.arc(x+d,y-20.500-b,2,.2,Math.PI-.2);cx.stroke()}
 if(c.hat){RR(x-8,y-33.5-b,16,4.5,2,c.hat);RR(x-6,y-36.500-b,12,5,2,'#fff')}if(c.vip){R(x-10,y-32-b,20,2.4,'#1f1a22');RR(x-6.500,y-39-b,13,8,2,'#1f1a22')}}
const look=g=>({id:g.id,hair:HAIR[g.id%5],body:g.vip?'#1f1a22':CLO[g.id*7%6],skin:SK[g.id%3],vip:g.vip,dir:g.dir});
const txt=(t,x,y,c,s=10,w=900)=>{cx.font=`${w} ${s}px "Zen Maru Gothic",sans-serif`;cx.textAlign='center';cx.lineWidth=3;cx.strokeStyle='#1c0b17';cx.strokeText(t,x,y);cx.fillStyle=c;cx.fillText(t,x,y)};
const tag=(x,y,t,c='#d93a26',f='#fff')=>{cx.font='900 9.500px "Zen Maru Gothic",sans-serif';const w=cx.measureText(t).width+8;RR(x-w/2,y-9,w,13,5,c);cx.fillStyle=f;cx.textAlign='center';cx.fillText(t,x,y+1)};
const dots=(x,y,n)=>{for(let i=0;i<n;i++)O(x+(i-(n-1)/2)*5,y,1.6,1.6,'#ffe08a')};
function sky(h){return h<7?['#6f7fa8','#c99a86']:h<16?['#8fc4d8','#cfe0d6']:h<18?['#d98a5b','#8d5a63']:h<19?['#7a4a6c','#4a2a4c']:['#2b1f42','#33204a']}
function render(){if(!F)return;const H=F.fb+48,r=Math.min(F.z>3?2:2.5,(cv.clientWidth||360)/W*(window.devicePixelRatio||1));if(cv.width!==Math.round(W*r)||cv.height!==Math.round(H*r)){cv.width=Math.round(W*r);cv.height=Math.round(H*r)}cx.setTransform(r,0,0,r,0,0);const h=hourNow(),u=S.up,la=F.la,fb=F.fb;
 /* 床と厨房 */
 const sk=sky(h);R(0,fb,W,48,sk[1]);R(0,fb+14,W,34,h<16&&h>=7?'#a59a90':'#4b3a52');R(0,0,W,fb,['#c98a4e','#cf9252','#d59a58','#dba564','#e0ae6c','#e6b878'][F.z]);cx.fillStyle='#0000000d';for(let y=96;y<fb;y+=14)cx.fillRect(0,y,W,1);R(0,0,W,16,'#6b3420');R(0,16,W,62,'#d9d2c4');cx.fillStyle='#00000010';for(let x=0;x<W;x+=16)cx.fillRect(x,16,1,62);cx.fillRect(0,36,W,1);cx.fillRect(0,56,W,1);
 for(let i=0;i<4+Math.min(3,F.z)*2;i++){const x=(i+.5)*W/(4+Math.min(3,F.z)*2);O(x,17,6,8,'#ffb45e');R(x-5,9,10,2,'#35160f')}RR(118,1,124,14,3,F.z>2?'#a8231a':'#35160f');txt('深夜のラーメン屋',180,12,'#ffe9bd',10);
 /* 厨房設備 */
 const nc=Math.max(1,Math.min(5,u.cook+(S.auto==='cook'?1:0)));for(let i=0;i<nc;i++){const x=250-i*36;RR(x-13,20,26,16,3,'#5d6468');O(x,22,10,5,'#c5cbce');O(x,22,8,3.6,'#7a3b16');cx.strokeStyle='#ffffff99';cx.lineWidth=1.4;const q=Math.sin(F.ph*3+i)*2;cx.beginPath();cx.moveTo(x-3+q,17);cx.quadraticCurveTo(x+1,12,x-2-q,7);cx.moveTo(x+4+q,17);cx.quadraticCurveTo(x+7,12,x+3-q,8);cx.stroke()}
 if(u.noodle){RR(42,18,34,24,4,'#4f8f86');O(52,26,4,4,'#c5cbce');O(66,26,4,4,'#c5cbce');for(let i=0;i<Math.min(6,F.stock);i++)R(45+i*5,34,3,6,'#ffe08a');bar(59,44,30,F.pn,'#ffe08a');dots(59,51,u.noodle)}
 if(u.dish){RR(312,18,36,24,4,'#c5cbce');RR(316,22,28,13,3,'#3f6f8f');const a=F.ph*8;if(F.dirt)for(let i=0;i<3;i++)O(330+Math.cos(a+i*2.1)*8,28.500+Math.sin(a+i*2.1)*4,2,2,'#dff2ff');bar(330,44,30,F.dirt?F.pd:0,'#7fc8ff');dots(330,51,u.dish)}else RR(316,24,28,14,3,'#9aa3a8');
 R(13,42,14,5,'#8d4a2b');R(14,46,2,8,'#5a2b1a');R(24,46,2,8,'#5a2b1a');
 const L=[];/* 奥から順に描く */
 for(const a of F.a){L.push([a.y+(a.al<0?0:.5),()=>{const me=!a.w,s=a.act==='sit'&&!a.mv&&!a.st.length;man1(a.x,a.y,{id:me?3:a.id,mv:a.mv,dir:a.dir,sit:s,hair:me?'#2a1a18':HAIR[a.id%5],skin:SK[a.id%3],body:me?'#f7f0e2':a.role==='cook'?'#fff':'#3f6f8f',apron:me?'#d93a26':a.role==='cook'?'#35160f':'#ffc46b',hat:me?'#d93a26':a.role==='cook'?'#d93a26':'#3f6f8f',md:a.w&&(a.w.hp<35||a.w.sa<30)?-1:1});const n=Math.abs(a.hold);for(let i=0;i<n;i++)bowlS(a.x+(i-(n-1)/2)*8,a.y-12-(i%2)*2,a.bw?.[i]?.o,a.hold>0);if(a.pr>0)bar(a.x,a.y-44,18,a.pr,'#ffc46b');if(me&&!s)txt('▼',a.x,a.y-39,'#ff6b4d',8)}])}
 L.push([79,()=>{R(17,74,323,14,'#6b3420');R(17,72,323,5,'#a65a2c');RR(262,69,52,7,2,'#d8c06a');F.pass.slice(0,8).forEach((b,i)=>bowlS(269+(i%4)*12.500,70-(i>3?7:0),b.o));for(let i=0;i<Math.min(5,Math.ceil(F.dirt/2));i++)O(328,70-i*3,7,2.6,i%2?'#dcc6a4':'#fff0d6')}]);
 F.s.forEach((s,i)=>{const g=guest(s.g),here=g&&['sit','wait','eat'].includes(g.s);L.push([s.y-(s.f<0?-.2:.6),()=>{O(s.x,s.y-1,6.500,3,'#5a2b1a');if(here)man1(s.x,s.y,{...look(g),sit:1,back:s.f<0,md:g.p/g.m<.35&&g.s!=='eat'?-1:1})}]);
  L.push([s.f<0?s.y-(s.t===undefined?18.9:-.1):s.y+20,()=>{const by=s.t===undefined?78:s.f>0?s.y+15:s.y-27;if(here&&g.s==='eat')bowlS(s.x,by,g.o);if(s.d)bowlS(s.x,by,null,0)}]);
  if(here&&g.s!=='eat')L.push([900+i,()=>{const ty=s.y-(s.f<0?35:37);if(g.p/g.m<.6)bar(s.x,ty-13,20,g.p/g.m,g.p/g.m<.35?'#ff6b4d':'#fff0d6');if(g.reg!==undefined)tag(s.x,ty,RGL[g.reg].n,'#ffc46b','#35160f');else if(g.s==='sit')tag(s.x,ty,'注文')}]);if(s.d&&!s.r)L.push([899,()=>tag(s.x,s.y-24,'片付け','#8d4a2b')])});
 for(const t of F.tb)L.push([t.y+8,()=>{O(t.x,t.y+13,34,7,'#0002');RR(t.x-34,t.y-9,68,19,5,'#6b3420');RR(t.x-34,t.y-11,68,18,5,'#a65a2c')}]);
 if(u.ticket)L.push([yOf(la)+3,()=>{const y=yOf(la)+4;RR(60,y-36,20,36,3,'#d8c06a');R(63,y-33,14,8,'#35160f');for(let i=0;i<6;i++)R(63+(i%3)*5,y-22+(i>2?5:0),4,3.500,'#d93a26');bar(70,y-43,22,tkM()?Math.max(0,...F.g.map(g=>g.tp||0)):F.tk?F.ptk:0,'#ffe08a');dots(70,y-5,u.ticket)}]);
 for(const g of F.g)if(['queue','tick','walk','leave'].includes(g.s))L.push([g.y,()=>{const wq=g.s==='queue';man1(g.x,g.y,{...look(g),mv:g.pth?.length&&!(wq&&Math.abs(g.pth[0][0]-g.x)<1),md:g.mad||wq&&g.p/g.m<.35?-1:1});if(g.reg!==undefined&&g.s!=='leave')tag(g.x,g.y-36,RGL[g.reg].n,'#ffc46b','#35160f')}]);
 L.push([fb,()=>{R(0,fb-3,14,8,'#6b3420');R(40,fb-3,W-40,8,'#6b3420');for(let x=60;x<W-20;x+=64)RR(x,fb-2,40,5,2,h<18&&h>=7?'#cfe0e6':'#ffd98f');RR(12,fb-16,30,11,2,'#d93a26');cx.fillStyle='#fff0d6';cx.font='900 8px "Zen Maru Gothic",sans-serif';cx.textAlign='center';cx.fillText('らーめん',27,fb-7)}]);
 const wt=F.pass.filter(b=>!b.r).length;if(wt){const by=Math.sin(F.ph*6)*1.6;L.push([950,()=>{cx.font='900 13px "Zen Maru Gothic",sans-serif';const t=wt>1?'配る '+wt:'配る',w=cx.measureText(t).width+16;RR(288-w/2,33+by,w,20,8,'#1769e0');cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.roundRect(288-w/2,33+by,w,20,8);cx.stroke();cx.fillStyle='#1769e0';cx.beginPath();cx.moveTo(283,53+by);cx.lineTo(293,53+by);cx.lineTo(288,59+by);cx.fill();cx.fillStyle='#fff';cx.textAlign='center';cx.fillText(t,288,48+by)}])}
 L.sort((a,b)=>a[0]-b[0]).forEach(l=>l[1]());
 /* 時間帯の明かり */
 if(h>=18||h<7){cx.globalCompositeOperation='multiply';R(0,0,W,H,h>=22?'#c9b6d6':'#e6d2d8');cx.globalCompositeOperation='source-over'}else if(h>=16){cx.fillStyle='#ff9a4a18';cx.fillRect(0,0,W,H)}
 for(const p of F.pops){cx.globalAlpha=Math.min(1,p.l*1.6);txt(p.t,cl(p.x,24,W-24),p.y-(1.3-p.l)*16,p.c,12);cx.globalAlpha=1}}
/* 速さと、店長の持ち場 */
const ctl=()=>{const b=(k,v,l,on)=>`<button data-${k}="${v}" class="${on?'on':''}" aria-pressed="${!!on}">${l}</button>`;return`<span>速さ</span>${[1,2,3].map(n=>b('fast',n,n+'倍',S.fast===n)).join('')}`+(!FL()?'':S.boss?`<span>店長</span>${[['m','手動'],['cook','厨房'],['hall','ホール']].map(([k,l])=>b('auto',k,l,(S.auto||'m')===k)).join('')}`:'<small>店長になると、自動で働けます</small>')};
const eh=(t,v,c='')=>`<div class="${c} ${c&&v<35?'lw':''}">${t}<span><i style="width:${v}%"></i></span><b>${Math.round(v)}</b></div>`;
const hrUI=()=>{const r=S.hn,h=hoursOf(r),p=[r.o<11&&'朝','昼',r.c>17&&'晩'].filter(Boolean).join('・'),late=r.c>22,m=h<=8?'無理のない長さです。健康も満足も少しずつ上がります。':h<=10?'少し長めです。健康がゆっくり下がります。':'働きすぎです。健康も満足も大きく下がります。';return`<div class="hrs">開店<button data-hr="o-1" aria-label="開店を早く">−</button><b>${H12(r.o)}</b><button data-hr="o+1" aria-label="開店を遅く">＋</button></div><div class="hrs">閉店<button data-hr="c-1" aria-label="閉店を早く">−</button><b>${H12(r.c)}</b><button data-hr="c+1" aria-label="閉店を遅く">＋</button></div><p class="pq" style="margin:4px 0">${p}の営業、${h}時間。${m}${late?'22時を過ぎると、さらに疲れます。':''}</p>`};
/* スタッフ一覧。行を押すと、その下に詳しい内容が開く */
let who=null;const list=(st=S.staff)=>['cook','hall'].flatMap(k=>st[k].map((x,i)=>({x,k,i,id:k+i}))).filter(a=>a.x.lo!==undefined);
const pick=(id,t)=>{const x=list().find(a=>a.id===id)?.x;who=t&&who===x?null:x};
const bad=x=>x.sick?'体調不良で欠勤':x.hp<35?'疲れています':x.sa<35?'不満があります':quitP(x)>=.03?'辞めそうです':'';
const alerts=st=>list(st).filter(a=>bad(a.x)&&!(a.x.off&&!a.x.sick)).length;
const pct=x=>{const q=quitP(x)*100;return q<.5?'ほぼなし':Math.round(q)+'%'};
const staffUI=y=>{const n=S.up.cook+S.up.hall,z=sz(),l=list();const hire=`<div class="hirb">${['cook','hall'].map(k=>`<button data-buy="${k}" ${n>=z.max?'disabled':''}>${k==='cook'?'厨房':'ホール'}を雇う</button>`).join('')}</div><p style="font-size:14px;margin:0">${n}／${z.max}人。採用費は日給1日分です。${n>=z.max?S.up.seat<SIZE.length-1?'「設備」で店を広げると、もっと雇えます。':'これ以上は雇えません。':''}</p>`;if(!l.length)return hire+'<p style="font-size:15px;margin:14px 0">まだスタッフがいません。厨房は調理、ホールは配る・片付けをします。</p>';
 const mini=(n,v,t)=>`<span class="${v<t?'lw':''}">${n}<b>${Math.round(v)}</b></span>`;
 const row=({x,k,i,id})=>{const c=lvCost(x),b=bad(x),o=x===who,can=c&&S.money>=c;return`<div class="sr ${b?'ng':''}"><button class="sh" data-sp="${id}" aria-expanded="${o}"><span class="nm"><strong>${x.n}</strong><small>Lv.${x.lv}${x.mg?'・店長':''}</small>${x.off?'<em class="of">休み</em>':''}${b?`<em>${b}</em>`:can?'<em class="ok">育てられます</em>':''}</span><span class="mn">${mini('健康',x.hp,50)}${mini('満足',x.sa,50)}${mini('お店愛',x.lo,30)}</span><i>${o?'▲':'▼'}</i></button>${o?`<div class="st one"><div class="hd"><span>${TR[x.t].n}</span><span>日給${y(daily1(x,k))}</span><span>今夜辞める確率 <b>${pct(x)}</b></span></div><div class="pm">${eh('速さ',x.sp)}${eh('丁寧さ',x.ca)}${eh('愛嬌',x.ch)}${eh('お店愛',x.lo)}${eh('健康',x.hp,'hp')}${eh('満足',x.sa,'hp')}</div><p class="rvw">${k==='hall'?`接客の力 <b>${Math.round(serv(x))}点</b>（丁寧さと愛嬌の平均${mood(x)<1?'。体調や不満で下がっています':''}）`:`調理の丁寧さ <b>${Math.round(x.ca*mood(x))}点</b>${mood(x)<1?'（体調や不満で下がっています）':''}`}</p><div class="bt"><button data-sf="up" data-k="${k}" data-i="${i}" ${can?'':'disabled'}>${c?'育てる '+y(c):'最大'}</button><button data-sf="off" data-k="${k}" data-i="${i}">${x.off?'出勤にする':'休ませる'}</button><button data-sf="role" data-k="${k}" data-i="${i}">${k==='cook'?'ホールへ':'厨房へ'}</button></div>${PL.person(x)}${N2()?NV.staffX(k,i,x):''}</div>`:''}</div>`};
 const grp=k=>{const m=l.filter(b=>b.k===k);return m.length?`<h3 class="gh">${k==='cook'?'厨房':'ホール'}　${m.length}人</h3>${m.map(row).join('')}`:''};
 return hire+grp('cook')+grp('hall')};
/* 営業中に変わり続けるので、ボタンのある一覧とは分けて描く */
const sn=v=>(v<0?'−':'＋')+Math.abs(v).toFixed(1),leadT=b=>{const l=leadOf(b);return`伸びの速さ：速さ${l.sp.toFixed(1)}倍・丁寧さ${l.ca.toFixed(1)}倍・愛嬌${l.ch.toFixed(1)}倍<br>毎日：満足${sn(l.sa)}・お店愛${sn(l.lo)}`};
const revUI=()=>(N2()&&S.up.cook+S.up.hall?`<div class="ldr"><b>${leader()?'店長 '+leader().n+' がスタッフに与える影響':bossOf(S)?'店長が休みなので、影響はありません':'店長がいないので、影響はありません'}</b>${leader()?`<br>${leadT(leader())}${mood(leader())<1?'<br><b class="dn">店長の体調や不満で、効き目が落ちています</b>':''}`:''}</div>`:'')+(S.up.cook+S.up.hall?`<p class="rvw" style="margin-top:0"><b>きょうの客の評価　${S.d.n&&S.d.rs?Math.round(S.d.rs/S.d.n)+'点':'まだなし'}</b><br>評判は、この点数に少しずつ近づきます。</p>`:'');
function act(d){if(d.hr)setHour(d.hr[0],d.hr[1]==='+'?1:-1);else{const x=S.staff[d.k]?.[+d.i];if(!x)return;if(d.sf==='up')train1(d.k,+d.i);else if(d.sf==='role')swapRole(d.k,+d.i);else{x.off=!x.off;if(F)syncA()}}}
function hire(y){const k=S.hk;return`<h2>${k==='cook'?'厨房':'ホール'}のバイトを選ぶ</h2><p>採用費は、日給1日分です。</p>${candF(k).map((c,i)=>{const{x,pay}=peek(c,k);return`<div class="hr"><div><b>${c.n}</b>（${TR[c.t].n}）<br>速さ${x.sp}・丁寧さ${x.ca}<br>愛嬌${x.ch}・店への愛${x.lo}</div><button data-hire="${i}" ${S.money<pay?'disabled style="opacity:.45"':''}>${y(pay)}</button></div>`}).join('')}<button data-go="play" style="background:var(--wood)">今はやめる</button>`}
function info(put){const h=hourNow(),q=F?F.g.filter(g=>g.s==='queue').length:0,inn=F?F.g.filter(g=>['sit','wait','eat','walk','tick'].includes(g.s)).length:0;put('tbar',`<span><b>${part(h)} ${H12(Math.min(Math.floor(h),S.hr.c))}</b>${h>=S.hr.c?'　閉店':''}</span>${S.help?'':`<span>${PL.sea()}</span>`}${S.today?`<span>${evd().n}</span>`:''}<span>店内 ${inn}／${sz().seats}人</span><span>行列 ${q}人</span><span>丼の残り ${F?F.clean:0}</span>`)}
const cnt=()=>F?[F.g.filter(g=>g.s==='sit'&&!g.at).length,F.ord.filter(o=>!o.by).length,F.pass.filter(b=>!b.r).length,F.s.filter(s=>s.d&&!s.r).length]:[0,0,0,0];
const use=(c,p,fn)=>{const a=cx,f=F;cx=c;F={ph:p,pops:[]};try{fn({man1,tag,bar,txt,R,O,RR,HAIR,SK,bowlS})}finally{cx=a;F=f}};
return{leadT,pick,alerts,revUI,use,ctl,init,render,staffUI,hrUI,act,hire,info,cnt}})();
