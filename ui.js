/* 全章共通の操作部：下に固定する切り替え、「次はこれ」、色の役割 */
/* 色の約束：黄＝次に押すもの、青＝押せる、白＝選択中、枠だけ＝今は押せない、赤＝急ぎ */
const UX=(()=>{const el=i=>document.getElementById(i),KEYN='ramen-nx';let off=false,act=null,narrow=true,sv=false;try{off=localStorage.getItem(KEYN)==='0'}catch{}
document.head.append(Object.assign(document.createElement('style'),{textContent:`
#dock{position:fixed;left:0;right:0;bottom:0;z-index:12;background:#0b2447;padding-bottom:env(safe-area-inset-bottom);box-shadow:0 -2px 12px #0006}
#dock #tabs{max-width:640px;margin:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:0}#dock #tabs button{background:none;color:#b9cfe9;min-height:58px;font-size:14px;display:grid;justify-items:center;align-content:center;gap:1px;position:relative;padding:4px 2px}#dock #tabs svg{width:26px;height:26px}#dock #tabs .on{color:#fff;background:#1c4f91;box-shadow:inset 0 3px 0 #fff}#dock #tabs .bdg{position:absolute;top:4px;left:calc(50% + 9px);margin:0;background:#fff;color:var(--ink);font-size:12px;line-height:18px;min-width:18px}#dock #tabs .bdg+.bdg{left:calc(50% + 34px)}#dock #tabs .bdg.r{background:var(--warn);color:#fff}#dock #tabs small{font-size:12px;line-height:1}
#nxb:empty{display:none}#nxb{padding:7px 10px;max-width:640px;margin:auto}#nxb button,#nxb p{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;width:100%;min-height:54px;margin:0;border-radius:14px;padding:6px 14px;text-align:left;font-weight:900;font-size:16px;line-height:1.25}
#nxb button{background:#ffd45c;color:var(--ink);box-shadow:0 4px 0 #c99a20}#nxb button:active{transform:translateY(3px);box-shadow:none}#nxb button::after{content:"›";font-size:28px;line-height:1}#nxb i{font-style:normal;font-size:12px;background:var(--ink);color:#ffd45c;border-radius:8px;padding:3px 7px;white-space:nowrap}#nxb small{display:block;font-size:13px;font-weight:700}
#nxb p{background:#173f78;color:#fff;min-height:46px;font-size:14px;grid-template-columns:auto 1fr}#nxb p i{background:#0b2447;color:#c9dcf4}#nxb u{display:block;height:6px;border-radius:3px;background:#0b2447;overflow:hidden;margin-top:4px;text-decoration:none}#nxb u b{display:block;height:100%;background:#fff}
body{padding-bottom:148px}.help #dock{display:none}.help{padding-bottom:0}
#shop,#stb,.hrs{--glow:#2477ea}#shop button:not(.on):not(:disabled):not(.sh):not(.tg),#stb button[data-n2=all]{color:#fff!important}#shop #goal button{color:var(--ink)!important}#shop .bdg,#shop .up em,.sh em.ok{color:#fff!important}.hrs button{color:#fff!important}#ctl{--glow:#f5f9ff}
#shop button:disabled{background:none!important;box-shadow:inset 0 0 0 2px #3b6ba6!important;color:#a9c4e6!important}.up.can{border-color:#6ea6ee}
#shop#shop button.tg.tg,.fl #flow#flow .nx,#picks#picks .nx{background:#ffd45c!important;color:var(--ink)!important;box-shadow:none}#stb#stb button[data-n2=all] small{color:#fff!important}@media(max-width:899px){.one:not(.sv){background:var(--cream)}}@media(max-width:350px){.fl #hud{gap:0 8px!important}.fl #hud #home1,.fl #hud #pause,.fl #hud #spd{width:40px}.fl #hud div:nth-of-type(2){display:none!important}#pause::before{inset:14px 12px!important}}.sv{background:#123a6b}.ch3 #dock #tabs,.ch3 #spd{display:none!important}
.fl #ctl{display:none!important}#spd{display:none}.fl #spd,.ch3 #spd{display:block}.help #spd{display:none}
#hud #spd{margin:0 0 0 auto;width:46px;padding:0;border-radius:14px;flex:none;font-size:14px;font-weight:900;line-height:1.1}#hud #spd small{display:block;font-size:11px;font-weight:700}.fl #hud #home1{margin-left:0}
@media(max-width:899px){.fl #hud{gap:0 12px!important;padding:5px 10px!important}.fl #hud div{display:grid;font-size:12px;line-height:1.15;color:#b9cfe9;align-content:center}.fl #hud b{margin:0!important;font-size:16px!important;color:#fff}.fl #hud .neg{color:#ff8d78}.fl #hud div:nth-of-type(3){display:none}.fl.sv #hud div:nth-of-type(3){display:grid}.fl.sv #hud div:nth-of-type(2){display:none}.n2 #hud b{font-size:14px!important}
.sv #scene,.sv #fw{display:none!important}.sv #shop{min-height:70vh}#stabs{top:56px!important}}
@media(min-width:900px){body{padding-bottom:84px}#dock #tabs{display:none}}
#fw{display:flex;gap:6px;background:var(--wood);padding:8px 10px}#fw #flow{flex:1;padding:0;background:none}#role:empty{display:none}#role button{width:72px;height:100%;border-radius:10px;background:#2477ea;font-size:12px;font-weight:700;line-height:1.3;padding:2px}#role b{display:block;font-size:15px;font-weight:900}
.fl #flow button{background:#2477ea}.fl #flow .z,.fl #flow [disabled]{background:none;box-shadow:inset 0 0 0 2px #3f74b5;color:#c9dcf4}.fl #flow b{white-space:nowrap}.fl #flow .jam b{font-size:15px;letter-spacing:-.05em}.fl #flow .jam{background:var(--warn)!important;box-shadow:none;color:#fff}
.one #picks div{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.one #picks button{min-height:74px;font-size:18px;letter-spacing:0;background:#fff;box-shadow:inset 0 0 0 2px #8fb4e6}.one #picks button i{width:40px;height:20px;border-radius:10px}.one #kitchen{min-height:270px}.one #picks>p{margin:0;font-size:14px;font-weight:900;color:#35557f}`}));
{const w=document.createElement('div');w.id='fw';const f=el('flow');f.before(w);w.append(f,Object.assign(document.createElement('div'),{id:'role'}));const d=document.createElement('div');d.id='dock';d.innerHTML='<div id="nxb" aria-live="polite"></div>';d.append(el('tabs'));document.body.append(d);el('home1').before(Object.assign(document.createElement('button'),{id:'spd'}))}
const I={k:'<path d="M5 20h38v22H5zM3 20l5-12h32l5 12M17 42V29h14v13"/>',s:'<path d="M24 42V8M10 21L24 7l14 14"/>',t:'<path d="M20 12h22M20 24h22M20 36h22M5 12l4 4 6-8M5 24l4 4 6-8M5 36l4 4 6-8"/>',m:'<path d="M5 11l12-5 14 5 12-5v31l-12 5-14-5-12 5zM17 6v31M31 11v31"/>',b:'<path d="M9 43V6h30v37M4 43h40M17 15h4M27 15h4M17 24h4M27 24h4M20 43V33h8v10"/>'};
const ic=k=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${I[k]}</svg>`;
const on=()=>!off,Y=n=>Math.round(n).toLocaleString()+'円';
const pane=p=>()=>TU.open(p),info=(t,p)=>({t,p});
/* いま押すとよいもの。b:説明 go:動作。goがなければ、待つときの見通しを出す */
function next(){if(off||BASE||HM.show()||S.mode!=='play'||!FL()||TU.on())return null;
 if(S.ev)return sv?{t:'知らせが来ています',s:'店の画面で答えてください',go:()=>el('tabK').click()}:null;
 const hall=S.up.hall||S.auto==='hall',f=F;
 if(!sv&&f){if(!hall){if(f.pass.some(b=>!b.r))return{t:'できた丼を配る',go:()=>meDo('carry'),f:'hall'};if(!S.up.ticket&&f.g.some(g=>g.s==='sit'&&!g.at))return{t:'注文をとる',go:()=>meDo('order'),f:'ticket'}}
  if(!S.up.cook&&S.auto!=='cook'){const o=actF();if(o)return info('光っている材料を押しましょう')}
  if(!hall&&f.s.some(s=>s.d&&!s.r))return{t:'席を片付ける',go:()=>meDo('clear'),f:'dish'}}
 if(S.vis)return null;
 if(!S.boss&&!S.ch){const c=TU.tip();if(!c)return sv?{t:'店に戻る',go:()=>el('tabK').click()}:null;if(c.b)return{t:c.b[1][0]==='r'?c.b[0]:c.n?c.n+'を入れる':c.b[0],s:c.b[1][0]==='r'?c.t.replace(/<[^>]+>/g,''):c.n?c.d:'所持金がマイナスです',go:()=>TU.click('g_'+c.b[1])};if(sv&&!(c.q&&document.querySelector(c.q+':not(:disabled)')?.offsetParent))return{t:'店に戻る',s:'強化の画面では、時間が止まっています',go:()=>el('tabK').click()};return c.n&&c.need>S.money?info(`${c.n}まで あと${Y(c.need-S.money)}`,S.money/c.need):c.q?info('光っているボタンを押しましょう'):null}
 const l=PL.list(),u=l.filter(x=>x.u);if(u.length)return{t:`急ぎの用事 ${u.length}件`,s:(u[0].k>=0&&N2()?nameN(u[0].k)+'：':'')+u[0].t,go:()=>S.mode='todo'};
 if(!N2()&&S.clear)return{t:'2章へ進む',s:'2号店、3号店を出しましょう',go:()=>S.mode='intro2'};
 if(N2()&&S.c.clear)return{t:'3章へ進む',s:'本社を作り、全国へ広げましょう',go:()=>S.mode='intro3'};
 let op=0;if(N2()&&S.c.st.length<GOALN+1){const p=Math.min(...LOT.map((x,i)=>i&&!store(i)&&!isK(i)?openN(i):1/0));if(S.money>=p*1.08)return{t:`${S.c.st.length+1}号店を出す`,s:'街の地図で場所を選びます',go:()=>NV.click({n2:'map'})};op=p}
 const om=S.om||{},x=l.find(x=>x.b.some(b=>/^(buy|go):?/.test(b[1])&&!b[2])&&!(om.hire&&x.b[0][1].startsWith('go'))&&!(om.buy&&x.b[0][1].startsWith('buy')));
 if(x){const a=x.b[0][1],r=a.split(':')[1],p=a.startsWith('go')?'st':R[r]?'ta':'eq';if(sv&&el('stabs').querySelector('.on')?.dataset.pn===p&&(x.k<0||!N2()||x.k===S.c.m))return null;return{t:x.t,s:(x.k>=0&&N2()?nameN(x.k)+'　':'')+x.b[0][0],go:()=>{if(N2()&&x.k>=0)goN(x.k);TU.open(p)}}}
 if(op&&op<1/0)return info(`${S.c.st.length+1}号店まで あと${Y(op*1.08-S.money)}`,S.money/op/1.08);
 if(!N2()&&S.up.seat>2)return info(`2号店の資金まで あと${Y(Math.max(0,FUND-own1()))}`,own1()/FUND);
 if(U.seat.c[S.up.seat]&&!N2())return info(`店を広げるまで あと${Y(Math.max(0,U.seat.c[S.up.seat]-S.money))}`,S.money/U.seat.c[S.up.seat]);return null}
let cur=null,at=0;
function draw(put,o){narrow=o.vw<900;const v=narrow&&o.tab==='s'&&S.ch!==3&&!BASE;if(v!==sv){sv=v;document.body.classList.toggle('sv',v);scrollTo(0,0)}document.body.classList.toggle('one',FL()&&!BASE);
 put('spd',`<small>速さ</small>${S.fast||1}倍`);el('spd').dataset.fast=(S.fast||1)%3+1;
 const r=S.auto||'m';put('role',FL()&&S.boss&&!BASE?`<button data-auto="${{m:'cook',cook:'hall',hall:'m'}[r]}">あなたは<b>${{m:'手動',cook:'厨房',hall:'ホール'}[r]}</b>切替</button>`:'');
 cur=S.ch===3&&typeof C3.next==='function'?(on()&&!HM.show()?C3.next():null):next();act=cur?.go||null;
 put('nxb',!cur?'':cur.go?`<button data-nx="1"><i>次はこれ</i><span>${cur.t}${cur.s?`<small>${cur.s}</small>`:''}</span></button>`:`<p><i>${cur.p===undefined?'いま':'目標'}</i><span>${cur.t}${cur.p===undefined?'':`<u><b style="width:${Math.round(Math.max(2,Math.min(100,cur.p*100)))}%"></b></u>`}</span></p>`)}
return{draw,ic,on,flow:()=>cur?.f,next:()=>cur,click:()=>{const a=act;act=null;a?.()},hint:()=>on()&&!BASE&&!S.up.cook,
ui:()=>`<p style="margin:14px 0 0"><b>「次はこれ」の案内</b></p><div class="sn"><button data-ux="1" aria-pressed="${on()}">出す</button><button data-ux="0" aria-pressed="${!on()}">出さない</button></div>`,set:v=>{off=v==='0';try{localStorage.setItem(KEYN,v)}catch{}}}})();
