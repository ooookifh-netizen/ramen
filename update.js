/* 更新ボタン：version.json の番号が今の版より新しければ知らせ、押すと記録を保存して読み直す */
const UP=(()=>{const VER='4.0',FILES=['./','index.html','extra.js','sound.js','story.js','ch2.js','ch3.js','daily.js','floor.js','friends.js','stores.js','rival.js','plus.js','home.js','guide.js','cloud.js','dev.js','war.js','ui.js','update.js'];let latest=VER,st='',last=0;
const newer=(a,b)=>{const p=a.split('.').map(Number),q=b.split('.').map(Number);for(let i=0;i<Math.max(p.length,q.length);i++)if((p[i]||0)!==(q[i]||0))return(p[i]||0)>(q[i]||0);return false};
async function check(show){last=Date.now();if(show)st='確認中…';try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw 0;const v=String((await r.json()).v||'');if(/^\d+(\.\d+)*$/.test(v))latest=v;if(show)st=newer(latest,VER)?'':'最新の版です'}catch{if(show)st='確認できませんでした'}}
async function apply(save){st='更新中…';save();try{await Promise.all(FILES.map(f=>fetch(f,{cache:'reload'}).catch(()=>{})))}catch{}location.reload()}
const has=()=>newer(latest,VER);
function click(save){if(has())apply(save);else check(true)}
document.head.append(Object.assign(document.createElement('style'),{textContent:'#upd{display:block;width:100%;min-height:46px;background:var(--glow);color:var(--ink);font-weight:900;font-size:15px}.help #upd{display:none}#card .upb{background:none!important;color:#7a3b20;font-size:14px;min-height:44px;text-decoration:underline;margin-top:4px}#card .upb.nw{background:var(--glow)!important;color:var(--ink);text-decoration:none}'}));
setTimeout(check,1500);setInterval(()=>{if(!document.hidden)check()},300000);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-last>60000)check()});
const label=()=>st==='更新中…'?st:has()?`新しい版（Ver ${latest}）に更新する`:`${st||'更新を確認する'}（Ver ${VER}）`;
return{click,has,label,ui:()=>`<button data-up="1" class="upb ${has()?'nw':''}">${label()}</button>`,VER}})();
