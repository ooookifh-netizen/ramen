/* 音。すべてその場で合成する自作の効果音とBGM（音源ファイルなし） */
const SND=(()=>{const KEY='ramen-sound';let set={bgm:true,se:true};try{set={...set,...JSON.parse(localStorage.getItem(KEY))}}catch{}
let ac=null,out,bus,noise,next=0,step=0,cur='',last={};
const hz=n=>440*2**((n-69)/12);
function setup(c){ac=c;out=c.createDynamicsCompressor();out.threshold.value=-14;out.connect(c.destination);bus=c.createGain();bus.gain.value=0;bus.connect(out);noise=c.createBuffer(1,c.sampleRate*.3,c.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
function tone(n,t,len,vol,type,to,slide){if(to===out)vol*=type==='square'?2.4:1.9;const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(hz(n),t);if(slide)o.frequency.exponentialRampToValueAtTime(hz(n+slide),t+len);g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(vol*.12,t+len*.8);g.gain.linearRampToValueAtTime(0,t+len);o.connect(g).connect(to);o.start(t);o.stop(t+len+.02)}
function hiss(t,len,vol,f,to){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;b.type='bandpass';b.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(b).connect(g).connect(to);s.start(t);s.stop(t+len)}
const SE={tap:t=>tone(76,t,.06,.1,'triangle',out),pick:(t,x)=>{tone(67+x*4,t,.12,.27,'triangle',out);hiss(t,.05,.3,1800,out)},bad:t=>tone(52,t,.2,.13,'square',out,-5),
 pay:(t,x)=>{const n=76+Math.min(12,x);tone(n,t,.09,.11,'triangle',out);tone(n+7,t+.07,.22,.13,'triangle',out)},auto:t=>tone(83,t,.09,.05,'triangle',out),
 clean:t=>hiss(t,.16,.2,3200,out),buy:t=>[64,71,76].forEach((n,i)=>tone(n,t+i*.06,.2,.14,'triangle',out)),up:t=>[76,81,88].forEach((n,i)=>tone(n,t+i*.08,.3,.12,'sine',out)),
 news:t=>[69,74].forEach((n,i)=>tone(n,t+i*.13,.35,.11,'sine',out)),lost:t=>tone(57,t,.3,.11,'triangle',out,-7),bell:t=>[72,79].forEach((n,i)=>tone(n,t+i*.1,.8,.12,'sine',out)),
 fan:t=>[60,64,67,72,67,72,76].forEach((n,i)=>{const at=t+[0,.12,.24,.36,.56,.68,.8][i];tone(n,at,i===6?1.1:.22,.15,'triangle',out);tone(n-12,at,i===6?1.1:.2,.1,'sine',out)}),
 sad:t=>[64,62,60,55].forEach((n,i)=>tone(n,t+i*.28,.6,.13,'triangle',out))};
const GAP={pay:.05,auto:.22,lost:.4,news:.5,clean:.06};
function play(k,x=0){if(!set.se||!ac||ac.state!=='running')return;const t=ac.currentTime;if(t-(last[k]??-9)<(GAP[k]||.02))return;last[k]=t;SE[k](t,x)}
/* BGM：8分音符8つ×8小節。0は休み、数字は音階の高さ */
const _=null,TUNE={
 1:{bpm:80,root:[45,41,48,43,45,41,43,45],minor:[1,0,0,0,1,0,0,1],m:[69,_,72,_,74,_,72,69, _,_,67,69,_,_,_,_, 67,_,69,_,72,_,74,_, 71,_,_,67,_,_,_,_, 69,_,72,_,74,_,76,_, 77,_,76,72,_,_,69,_, 71,_,69,_,67,_,64,_, 69,_,_,_,_,_,_,_]},
 2:{bpm:98,root:[48,45,41,43,48,45,41,43],minor:[0,1,0,0,0,1,0,0],m:[72,_,76,74,_,72,_,67, 69,_,72,_,69,_,64,_, 65,_,69,72,_,69,_,65, 67,_,71,_,74,_,_,_, 76,_,79,76,_,74,_,72, 72,_,69,_,72,_,76,_, 77,_,76,74,_,72,_,69, 71,_,74,_,71,_,67,_]},
 3:{bpm:112,root:[50,46,48,45,50,46,48,50],minor:[1,0,0,1,1,0,0,1],m:[74,_,77,_,81,_,79,77, _,74,_,77,_,_,74,_, 76,_,79,_,84,_,81,79, _,76,_,73,_,_,69,_, 74,_,77,81,_,79,_,77, 82,_,81,_,77,_,74,_, 79,_,77,_,76,_,72,_, 74,_,_,_,69,_,_,_]}};
function bar(T,s,t,len){const b=s>>3,i=s&7,r=T.root[b],th=T.minor[b]?3:4,sw=i%2?len*.14:0;t+=sw;
 if(i===0||i===5)tone(r-(r>47?12:0),t,len*2.6,.2,'triangle',bus);if(i===2||i===6)[12,12+th,19].forEach(k=>tone(r+k,t,len*1.7,.038,'triangle',bus));
 const n=T.m[s];if(n){tone(n,t,len*2.2,.085,'triangle',bus);tone(n+12,t,len*.9,.018,'sine',bus)}hiss(t,i%4===2?.09:.03,i%4===2?.07:.028,i%4===2?1700:7000,bus)}
function frame(f){if(!ac||ac.state!=='running')return;const on=set.bgm&&!document.hidden,v=on?(f.run?3:1):0;bus.gain.setTargetAtTime(v,ac.currentTime,.25);const k=f.ch+'';if(k!==cur){cur=k;step=0;next=ac.currentTime+.1}
 if(!on){next=ac.currentTime+.1;return}const T=TUNE[k],len=30/(T.bpm*(f.hot?1.14:1));if(next<ac.currentTime-.3)next=ac.currentTime+.05;while(next<ac.currentTime+.35){bar(T,step,next,len);next+=len;step=(step+1)%64}}
let was='title';function mode(m){if(m===was)return;was=m;const k=/^(boss|clear)/.test(m)?'fan':/^bust/.test(m)?'sad':m==='ledger'||m==='helped'||m==='away'?'bell':'';if(k)play(k)}
function wake(){try{if(!ac)setup(new(window.AudioContext||window.webkitAudioContext)());if(ac.state!=='running')ac.resume().catch(()=>{})}catch{}}
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume().catch(()=>{})});
for(const e of['pointerup','click','keydown'])addEventListener(e,wake,true);
function flip(k){set[k]=!set[k];try{localStorage.setItem(KEY,JSON.stringify(set))}catch{}if(k==='se')play('up')}
/* 操作の結果に合わせて鳴らす */
function act(d,p,el){if(d.snd)return;if(d.r!==undefined){if(el.classList.contains('bad'))play('bad');else if(!el.classList.contains('off'))play('pick',+d.r);return}
 if(p.dirty>S.seats.filter(x=>x.s==='dirty').length)return play('clean');if(S.money<p.money||S.rp<p.rp||d.loan)return play('buy');if((d.seat||d.do)&&S.money>p.money)return;play('tap')}
const ui=()=>`<div class="sn"><button data-snd="bgm" aria-pressed="${set.bgm}">BGM：${set.bgm?'あり':'なし'}</button><button data-snd="se" aria-pressed="${set.se}">効果音：${set.se?'あり':'なし'}</button></div>`;
return{play,frame,mode,flip,act,ui,TUNE,SE,_t:{setup,bar,bus:()=>bus}}})();
