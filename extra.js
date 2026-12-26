/* 1章の追加要素：個性のあるバイト、常連客、今日の出来事、看板商品、結果カード */
/*LX*/
const TR={norm:{n:'まじめ',d:'欠点がない',sp:1,w:1},fast:{n:'せっかち',d:'とても速いが、ときどき作り間違える',sp:1.35,w:1,err:.12},kind:{n:'ていねい',d:'少し遅いが、客の評判が上がりやすい',sp:.88,w:1,kind:.5},grow:{n:'努力家',d:'最初は遅いが、2倍の速さで成長する',sp:.85,w:.9,grow:2},cheap:{n:'のんびり',d:'遅いが、日給が3割安い',sp:.85,w:.7},star:{n:'人気者',d:'少し遅いが、来る客が1割増える',sp:.9,w:1.1,pop:.1}};
/* 「せっかち」の作り間違いは厨房だけ。ホールでは起きない */
const BN=['あおい','けんた','みさき','たくみ','ゆい','だいち','さくら','れん','ななみ','しょう','ほのか','りく','まお','こうき','はると','ひな','そうた','めい','いつき','あかり','ゆうま','りん','かいと','すず','なおき','えま','しゅん','のぞみ','たいち','ちひろ','まさと','かえで','けいすけ','ことね','りょう','さき','ともや','みゆ','あきら','ふみか','げん','つむぎ','ごろう','はな','じん','ゆず','てつや','しおり','まこと','れいな'];
function cands(k){if(!S.cand[k]){const t=Object.keys(TR).sort(()=>Math.random()-.5).slice(0,3),us=new Set([S,...(N2()?S.c.st:[])].flatMap(o=>o.staff?[...o.staff.cook,...o.staff.hall].map(x=>x.n):[])),ls=BN.filter(x=>!us.has(x)),n=[...(ls.length<3?BN:ls)].sort(()=>Math.random()-.5);S.cand[k]=t.map((t,i)=>({t,n:n[i]}))}return S.cand[k]}
const crewAvg=(k,f)=>{const a=crewOf(k);return a.length?a.reduce((s,x)=>s+(TR[x.t][f]||0),0)/a.length:0};
const popular=()=>1+['cook','hall'].reduce((s,k)=>s+crewOf(k).reduce((a,x)=>a+(TR[x.t].pop||0),0),0);
const RGL=[
 {n:'岡本さん',j:'タクシー運転手',o:[0,0,2],s:['夜勤の合間に寄ってくれた。','娘が家を出て、もう三年になるらしい。','娘から短い手紙が届いた。返事が書けずにいるという。','返事に、この店のことを書いたそうだ。','今夜は二人で来た。娘さんも、ねぎが好きだった。']},
 {n:'早瀬さん',j:'売れない役者',o:[1,0,0],s:['台本を読みながら、麺をすすっていた。','今度の役は、せりふが一つだけだと笑った。','その一つを、店の隅で何度もつぶやいていた。','初日の拍手の話を、三回も聞かせてくれた。','次の台本を見せてくれた。名前が一番上にあった。']},
 {n:'みなみさん',j:'パン職人',o:[1,1,1],s:['店を閉めた帰りだという。朝は三時に起きるらしい。','師匠の味に、どうしても届かないそうだ。','スープを飲み干して、何かを書き留めていた。','塩を変えたら、師匠が黙ってうなずいたという。','小さな店を持つと決めた。最初のパンを届けてくれた。']},
 {n:'ひかるくん',j:'受験生',o:[0,1,3],s:['参考書を開いたまま、のりを最後に食べた。','行きたい学校は、海の見える町にあるそうだ。','模試の結果を、折りたたんでしまった。','今夜は参考書を開かなかった。もう十分やったから、と。','合格の知らせを、家族より先に教えてくれた。']}];
const EVD={rain:{n:'雨',m:'雨の夜です。客は少なめですが、長く待ってくれます',a:.82,p:1.4},fest:{n:'祭り',m:'近くで祭りです。客が増えます',a:1.35},pay:{n:'給料日',m:'給料日です。チップが2倍になります',tip:2},cold:{n:'寒い夜',m:'冷え込む夜です。太麺がよく出ます',a:1.05,nd:1},stu:{n:'部活帰り',m:'部活帰りの学生が来ます。チャーシューがよく出ます',a:1.15,tp:0},calm:{n:'静かな夜',m:'静かな夜です。常連が必ず来ます',a:.9,reg:1}};
const evd=()=>S.today&&!S.help?EVD[S.today]:{};
function newDay(){S.today=S.day>1&&Math.random()<.65?rnd(Object.keys(EVD).filter(k=>S.day>3||k!=='rain')):null;S.regT=S.day>1&&(evd().reg||Math.random()<.9)?6+Math.random()*34:0;if(S.today)fx('say',evd().m)}
function regular(){if(S.regT&&S.t>=S.regT&&S.q.length<7){const o=RGL.map((_,i)=>i).filter(i=>S.regs[i]<5),r=rnd(o.length?o:[0,1,2,3]),m=48*(1+.4*ease());S.q.unshift({id:1000+r*13,p:m,m,reg:r});S.regT=0;fx('say',RGL[r].n+'が来ました')}}
function choose(c){if(c.reg!==undefined)return[...RGL[c.reg].o];const g=sigN();if(g&&Math.random()<.25+.06*sigM())return[...g.o,'sig'];if(!S.help&&!S.daily&&Math.random()<.35){const z=SEA[seaI()];if(soups().includes(z.s))return[z.m??rnd([0,1]),z.s,rnd([0,1,2,3])]}const e=evd(),h=Math.random()<.6;return[h&&e.nd!==undefined?e.nd:rnd([0,1]),rnd(soups()),h&&e.tp!==undefined?e.tp:rnd([0,1,2,3])]}
const tipX=()=>(1+Math.min(S.combo,20)*.1)*(evd().tip||1);
function met(x){const r=x.reg,R=RGL[r];if(x.miss){fx('say',R.n+'は、いつもと違う味に首をかしげました');return}if(x.man)S.rp++;if(S.regs[r]<5){S.regs[r]++;fx('say',R.n+'：'+R.s[S.regs[r]-1]);if(S.regs[r]===5)S.rp+=3}else fx('say',R.n+'は、いつもの席で満足そうです')}
const SIGC=3;
function makeSig(o,n){n=String(n||'').trim().slice(0,12);if(!n||S.rp<SIGC||!soups().includes(o[1]))return false;S.rp-=SIGC;const g={o:[...o],n};if(N2()){st0().sig=g;S.sig=S.sig||g}else S.sig=g;return true}
/*/LX*/

/* 上の数字は、変わったときだけ書き直す(1〜3章で共通) */
const setT=(id,v)=>{const e=document.getElementById(id);v=String(v);if(e._t!==v){e._t=v;e.textContent=v}},clk=p=>{const e=document.getElementById('clock').firstChild,v='scaleX('+(Math.max(0,Math.min(100,p))/100).toFixed(3)+')';if(e._t!==v){e._t=v;e.style.transform=v}};
