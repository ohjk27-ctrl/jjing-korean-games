{
const $=(s,r=document)=>r.querySelector(s),st=$('#st'),KEY='kkuri-bag-v0',WHO='kkuri-bag-who';
const LG=[['중국어',0],['영어',1],['베트남어',2],['러시아어',3],['없음',-1]];
/* 한 기기를 여러 학생이 쓸 때: 번호마다 따로 저장해요. 1번은 예전 기록을 그대로 써요 */
let who=1;try{who=Math.min(12,Math.max(1,+localStorage.getItem(WHO)||1))}catch(e){}
/* 찡쌤의 한국어 게임 사이트에서 학생을 골랐으면 그 이름으로 저장해요 */
let NM='';try{const x=JSON.parse(localStorage.getItem('madang.cur')||'""');if(typeof x=='string')NM=x}catch(e){}
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),WN=()=>NM?esc(NM):`학생 ${who}번`;
const kOf=n=>NM?KEY+'@'+NM:n>1?KEY+'.'+n:KEY,peek=n=>{try{const x=JSON.parse(localStorage.getItem(kOf(n)));return x&&typeof x=='object'?x:null}catch(e){return null}};
const S={};function load(){for(const k in S)delete S[k];const v=peek(who)||{};Object.assign(S,{lang:0,slow:false,short:false,snd:true,done:{},rec:[],cur:null,grade:1,wk:[0,0,0],wd:{},st:[],rv:{},got:{},tut:0,lis:null,skin:0,hang:[],bs:0},v);
 /* 앞 기록은 중학년으로 옮겨요 */
 for(const k of Object.keys(S.done))if(!/-/.test(k)){S.done['1-'+k]=S.done[k];delete S.done[k]}
 if(S.cur&&S.cur.g===undefined)S.cur.g=1;if(S.rec.length&&v.tut===undefined)S.tut=1}
load();
const dn=(i,g=S.grade)=>S.done[g+'-'+i];
const save=()=>{try{localStorage.setItem(kOf(who),JSON.stringify(S))}catch(e){}};
let sc=1;const fit=()=>{sc=Math.min(innerWidth/1280,innerHeight/800);st.style.transform=`translate(${(innerWidth-1280*sc)/2}px,${(innerHeight-800*sc)/2}px) scale(${sc})`};addEventListener('resize',fit);fit();
/* 소리 */
const SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';let opened=0;
document.addEventListener('click',()=>{if(ac&&ac.state!='running')ac.resume().catch(()=>{});if(opened)return;opened=1;au.src=SIL;const p=au.play();if(p)p.catch(()=>{opened=0})},true);
const au=new Audio();let run=0;const UR={};const VF={};const vf=n=>VF[n]=VF[n]||fetch(`voice${n}.mp3?v=1`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(()=>{delete VF[n];return null});vf(0);
let rel=null,hq=0;const play1=(v,t,sl)=>new Promise(async r0=>{const r=()=>{if(rel===r)rel=null;r0()};rel=r;const k=v+'|'+t,h=AU[k],m=run;if(!S.snd&&!hq||!h)return r();const VB=await vf(h[0]);if(!VB||m!==run)return r();try{!hq&&window.__heard&&window.__heard(t)}catch(e){}au.src=UR[k]=UR[k]||URL.createObjectURL(new Blob([VB.slice(h[1],h[1]+h[2])],{type:'audio/mpeg'}));au.playbackRate=sl||S.slow?.75:1;au.onended=au.onerror=()=>r();const p=au.play();if(p)p.catch(()=>r())});
async function say(...q){const m=++run;au.pause();if(rel)rel();for(const [v,t,sl] of q){if(m!==run)return false;await play1(v,t,sl)}return m===run}
const stop=()=>{run++;au.pause();if(rel)rel()};
/* 사이트의 「따라 말하기」가 이 게임 목소리로 다시 들려줘요 */
window.__hush=stop;window.__say=async(t,slow)=>{const k=Object.keys(AU).find(x=>x.slice(x.indexOf('|')+1)===t);if(!k)return;hq++;await say([k.slice(0,k.indexOf('|')),t,slow?.75:1]);hq--};
/* 기다리는 동안 화면을 누르면 바로 넘어가요 */
let skp=null,sk0=0;const hold=p=>new Promise(r=>{skp=r;sk0=Date.now();p.then(()=>{if(skp===r)skp=null;r()})});
let ac;const tone=(f,d=.12,ty='sine',g=.12,at=0)=>{if(!S.snd)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),n=ac.createGain(),t=ac.currentTime+at;o.type=ty;o.frequency.value=f;n.gain.setValueAtTime(g,t);n.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(n).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}};
const fx={put:()=>{tone(420,.1,'triangle');tone(300,.12,'triangle',.1,.06)},ok:()=>{tone(660);tone(880,.2,'sine',.12,.1)},no:()=>tone(210,.2,'triangle'),star:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.25,'sine',.1,i*.11))};
const h=t=>S.lang>=0&&TR[t]?`<span class="h">${TR[t][S.lang]}</span>`:'';
const SPK=`<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9z" fill="${Q}"/><path d="M16 8q4 4 0 8M18.5 5q7 7 0 14" fill="none" stroke="${Q}" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const spk=(v,t)=>`<button class="sp" data-say="${v}|${t}" aria-label="듣기">${SPK}</button>`;
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const show=x=>{st.innerHTML=x;save()};
const pill=(x,back='home',ex='')=>`<div class="top"><button class="b w s" data-go="${back}">${ui('home')}처음으로</button><span class="t">${x}</span><i></i>${ex}<button class="b w s" data-go="set">${ui('set')}설정</button></div>`;
let G=null; /* 오늘 한 판 */
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const tot=()=>[0,1,2].reduce((n,i)=>n+own(i).length,0);const skin=()=>SKIN[S.skin]&&tot()>=SKIN[S.skin].n?S.skin:0;
const hung=()=>{const a=S.hang.filter(k=>S.done[k]);return a.length?a:Object.keys(S.done).slice(-3)};
const rg=(k,s)=>{const[a,b]=k.split('-');return ring(SETS[a].D[b].key,SETS[a].c,s,0,S.done[k]&&S.done[k].mem)};
const own=g=>SETS[g].D.map((x,i)=>i).filter(i=>S.done[g+'-'+i]);
const party=()=>{if(calm())return;st.insertAdjacentHTML('beforeend',`<div class="cf" aria-hidden="true">${Array.from({length:34},(_,i)=>`<i style="left:${(i*37+9)%100}%;background:${['#ffd45e','#e8604c','#62b4de','#7cc47a','#c79ae0'][i%5]};animation-delay:${(i*7%12)/12}s;animation-duration:${1.8+(i%5)*.25}s;${i%3?'':'border-radius:50%'}"></i>`).join('')}</div>`);setTimeout(()=>{const e=$('.cf');if(e)e.remove()},3600)};
const d=()=>G.cd||SETS[G.g].D[G.d];const gn=i=>i==='c'?'우리 반':SETS[i===undefined?1:i].n;const allDone=()=>SETS[S.grade].D.every((_,i)=>dn(i));
/* ───── 처음 화면 */
function home(){stop();G=null;RV=null;const s=SETS[S.grade],w=S.wk[S.grade]||0;SCARF=s.c;
 const nx=s.D.findIndex((_,i)=>!dn(i));
 show(`${ROOM(1)}<div class="ch" style="left:26px;top:296px">${kk('happy',480)}</div><div class="abs" style="left:306px;top:252px">${blink(122)}</div>
 <button class="abs" style="left:296px;top:604px" data-go="rings" aria-label="가방 꾸미기">${BAGM(SKIN[skin()],132)}<span class="abs" style="left:46px;top:66px;display:flex">${hung().slice(0,2).map(k=>rg(k,34)).join('')}</span></button>
 <h1 class="abs logo" style="left:430px;top:26px"><span>꾸리의 내일</span> <span class="y">가방 싸기</span></h1>
 <div class="abs" style="left:1060px;top:16px;width:200px;display:grid;grid-template-columns:1fr 1fr;gap:12px 8px" id="tr"><button class="b w s" style="grid-column:span 2" data-go="whos">${ui('who')}<span style="max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${WN()}</span></button><button class="b w s" data-go="rec">기록</button><button class="b w s" data-go="set">설정</button></div>
 <div class="abs gr" role="tablist" style="left:452px;top:140px;display:flex;gap:12px">${SETS.map((x,i)=>`<button role="tab" aria-selected="${i==S.grade}" data-grade="${i}" style="${tv(x.c)}"><b>${x.n} 준비</b><span>${x.g}</span></button>`).join('')}</div>
 <div class="abs plan" style="left:430px;top:214px;width:826px;height:404px;${tv(s.c)}">
 <div class="ph" style="color:${S.grade?'#fff':Q}"><div class="j" style="flex:1;font-size:24px">${s.tip}</div>${[0,1].map(i=>`<button class="wk" data-week="${i}" aria-pressed="${i==w}">${i+1}주</button>`).join('')}</div>
 <div style="display:flex;gap:12px;padding:20px 18px 0">${s.D.slice(w*5,w*5+5).map((x,n)=>{const i=w*5+n,o=dn(i);return `<button class="day ${i==nx?'nx':''} ${o?'ok':''}" data-day="${i}">${o&&o.full?'<span class="stp">꼼꼼</span>':''}<div class="d">${DAYS[x.day]}</div><div class="k">${ic(x.key,76)}</div><div class="n">${x.title}</div><div class="sr">${stars(o?o.st:0)}</div>${o?`<span class="rgs">${ring(x.key,s.c,30,0,o.mem)}</span>`:''}</button>`}).join('')}</div></div>
 <div class="abs" style="left:430px;top:640px;width:832px;display:flex;gap:14px 7px;flex-wrap:wrap" id="hb">${S.cur?`<button class="b r s" data-go="resume">${ui('play')}이어서 하기 (${S.cur.cd?'우리 반':SETS[S.cur.g].n+' '+DAYS[SETS[S.cur.g].D[S.cur.d].day]})</button>`:''}<button class="b s" style="position:relative" data-go="diag">${ui('flag')}시작 단계 찾기${S.rec.length||tot()?'':'<span class="fst">처음이면 여기!</span>'}</button><button class="b s" data-go="cls">${ui('board')}우리 반 알림장</button><button class="b s" data-go="lis">${ui('ear')}듣고 찾기</button><button class="b w s" data-go="rings">${ui('ring')}열쇠고리 ${tot()}/30</button><button class="b w s" data-go="words">${ui('book')}내 낱말장</button></div>
 <p class="abs" style="left:434px;top:770px;margin:0;font-size:16px;color:#f3e3ec">${allDone()?s.n+' 열흘을 모두 마쳤어요! · ':''}물건 그림 일부: Microsoft Fluent Emoji (MIT)</p>`)}
const stars=n=>[1,2,3].map(i=>`<span class="${i<=n?'':'n'}">${ic('star',34)}</span>`).join('');
/* ───── 알림장 */
const words=(t,li)=>t.split(' ').map((w,i)=>`<button class="wd ${G.mk[li+'-'+i]?'m':''}" data-w="${li}-${i}">${w}</button>`).join(' ');
const FS=[46,39,31];
const noteBody=()=>d().notes.map((t,i)=>`<div class="ln" ${G.g==2||d().notes.length>4?'style="margin-bottom:10px"':''}>${spk('t',t)}<div class="w" style="font-size:${d().notes.length>4?29:FS[G.g]}px">${words(t,i)}${h(t)}</div>${d().pic&&d().pic[i].length?`<div style="display:flex;gap:6px;margin-left:auto">${d().pic[i].map(k=>obj(k,78)).join('')}</div>`:''}</div>`).join('');
function note(){vf(G.g+1);G.scr='note';S.cur=G;const x=d();
 show(`${ROOM()}<div class="abs" style="inset:0;background:rgba(24,30,66,.55)"></div>${pill(DAYS[x.day]+'요일 준비')}
 <div class="ch" style="left:26px;top:420px">${kk('think',370)}</div>
 <div class="abs pp" style="left:330px;top:100px;width:900px;min-height:540px;padding:30px 40px 30px 96px;background:linear-gradient(90deg,transparent 70px,#f3a59a 70px 73px,transparent 73px),#fffdf4">
 ${RING(11)}
 <h2 style="font-size:40px;color:var(--red);margin-bottom:22px">알림장 <span style="font-size:27px;color:${Q}">${G.cd?'우리 반':SETS[G.g].n} · ${DAYS[x.day]}요일에 할 일</span><button class="b w s" style="float:right;margin-top:-4px;color:${Q}" data-go="voc">${ui('book')}낱말 보기</button></h2>${noteBody()}
 <p style="font-size:22px;margin:0;color:#6b5a3a">${G.g==2?'먼저 스스로 읽고, 필요하면 소리를 들어요. ':''}중요한 말을 누르면 형광펜을 칠해요.</p></div>
 <button class="b r abs" style="right:50px;bottom:34px" data-go="room">가방 싸러 가기</button>${!G.cd&&!x.rest&&dn(G.d,G.g)?`<div class="abs" style="left:330px;bottom:30px;width:590px;display:flex;gap:12px;align-items:center"><button class="b s" style="flex:none;min-height:66px;font-size:26px" data-go="mem">${ring(x.key,SETS[G.g].c,34,0,1)}기억 도전</button><div class="j lt" style="color:#fff;font-size:20px;line-height:1.25">${K.mem}${h(K.mem)}</div></div>`:''}`);
 if(G.g<2)say(...x.notes.map(t=>['t',t]));else stop()}
/* 읽기 전에 낱말 만나기: 필요한 것과 아닌 것이 섞여 있어서 답은 알 수 없어요 */
function voc(){const s=new Set(),ks=Object.keys(d().room).filter(k=>!s.has(IT[k])&&s.add(IT[k])).sort((a,b)=>IT[a]<IT[b]?-1:1);modal(`<h2 style="font-size:36px">방에 있는 물건</h2><p style="font-size:22px;margin:4px 0 14px">그림을 누르면 이름을 들어요. 필요한 물건은 알림장을 읽고 찾아요.</p><div style="display:grid;grid-template-columns:repeat(4,200px);gap:12px">${ks.map(k=>`<button class="cc" style="font-size:25px;padding:10px 4px" data-say="n|${IT[k]}">${obj(k,92)}<span>${IT[k]}</span>${h(IT[k])}</button>`).join('')}</div>`,'닫기');say(...ks.map(k=>['n',IT[k]]))}
/* ───── 꾸리 방 */
const inBag=k=>G.bag.includes(k)||G.door.includes(k);
const hidePos=[318,500];
function ttable(big){const TT=SETS[G.g].TT[G.d>4?1:0],n5=TT.length>4,f=big?30:15,w=big?108:39,hh=big?(n5?50:58):n5?21:27;return `<table class="tt" style="font-size:${f}px;border-spacing:${big?5:2}px"><tr><th style="width:${w*.8}px;background:none"></th>${DAYS.map((y,i)=>`<th style="width:${w}px;height:${hh}px;background:#cfe0ff">${y}</th>`).join('')}</tr>${TT.map((r,i)=>`<tr><th style="background:#cfe0ff">${big?i+1+'교시':i+1}</th>${r.map(c=>`<td style="height:${hh}px;${big&&c.length>2?'font-size:26px':''}">${big||c.length<3?c:c.slice(0,2)}</td>`).join('')}</tr>`).join('')}</table>`}
function room(first){G.scr='room';S.cur=G;G.sel=null;const x=d(),hi=G.hint;
 show(`${ROOM()}${pill(DAYS[x.day]+'요일 준비','home',G.mem==1?'':`<button class="b s hb" data-go="help">${ui('help')}도움</button>`)}
 <button class="clue ${hi=='sky'?'hi':''}" style="left:54px;top:98px;width:260px;height:248px" data-clue="sky" aria-label="창밖 보기"></button><span class="tag" style="left:134px;top:352px;pointer-events:none;z-index:5">창밖</span>
 ${G.cd?`<div class="abs j" style="left:400px;top:120px;background:#fffdf4;border:4px solid ${Q};border-radius:14px;padding:16px 26px;font-size:30px;text-align:center">우리 반<br>${DAYS[x.day]}요일</div>`:`<button class="clue pap ${hi=='time'?'hi':''}" style="left:392px;top:96px;padding:10px" data-clue="time" aria-label="시간표 보기"><i class="pin" style="left:14px"></i><i class="pin" style="right:14px"></i><span class="j" style="font-size:20px">시간표</span>${ttable()}</button>`}
 <button class="clue pap ${hi=='note'?'hi':''}" style="left:92px;top:414px;width:150px;height:156px;border-top:20px solid var(--red);transform:rotate(-4deg)" ${G.mem==1?'data-lock="1" aria-label="기억 도전 중"':'data-clue="note"'}><span class="j" style="font-size:${G.mem==1?26:30}px">${G.mem==1?'기억 도전':'알림장'}</span><svg viewBox="0 0 100 50" width="110"><path d="M8 12h84M8 28h84M8 44h50" stroke="#b9a77c" stroke-width="5" stroke-linecap="round"/></svg></button>
 <div id="its"></div><div class="dock"><div id="dk"></div>${`<div class="dang">${hung().slice(0,3).map(k=>rg(k,42)).join('')}</div>`}</div>`);
 draw();
 if(G.stolen&&!inBag('pcase')&&!G.found)st.insertAdjacentHTML('beforeend',`<div class="abs" style="left:334px;top:372px;z-index:6;pointer-events:none">${blink(92)}</div>`);
 if(hi&&G.d>4){const p={sky:[250,70],time:[620,60],note:[190,380]}[hi]||[1040,190];st.insertAdjacentHTML('beforeend',`<div class="abs" style="left:${p[0]}px;top:${p[1]}px;z-index:6;pointer-events:none">${blink(92)}</div>`)}
 if(first===true){if(!S.tut){const t=x.need.find(n=>n[1]=='bag');G.tu=t?1:3;G.tk=t&&t[0];tut(1);say(['k',K.pack],['k',K['t'+G.tu]])}else say(['k',K.pack])}else tut(1)}
/* 처음 안내: 손가락이 다음에 누를 곳을 알려 줘요 */
function tut(q){const o=$('#tu');if(o)o.remove();if(!G||!G.tu||G.scr!='room')return;const n=G.tu,p=n==1?RM()[G.tk]:[0,0,[812,694],[177,694],[166,500],[1176,700]][n],t=K['t'+n];if(!p)return;
 st.insertAdjacentHTML('beforeend',`<div id="tu"><div class="abs hand" style="left:${p[0]-12}px;top:${p[1]-(n==1?46:0)}px">${HAND}</div><div class="abs bub pop tuq" style="left:684px;top:84px;width:556px;z-index:25;padding:10px 14px;font-size:23px;display:flex;gap:10px;align-items:center">${spk('k',t)}<div style="flex:1">${t}${h(t)}</div>${n>2?`<button class="b r s" data-go="tnext">${n<5?'다음':'알겠어요'}</button>`:''}${n<5?'<button class="b w s" data-go="tstop">그만 보기</button>':''}</div></div>`);if(!q)say(['k',t])}
const tgo=n=>{G.tu=n>5?0:n;if(!G.tu){S.tut=1;stop();save()}tut()};
/* 막혔을 때: 답 대신 다시 볼 곳을 알려 줘요 */
function help(){const l=lack(),x=d();G.hp=(G.hp||0)+1;let k;if(l.length)k=G.hint=l[0][2];else if([...G.bag,...G.door].some(i=>x.trap[i]))k='h2';else k=x.rest&&!G.seen.note?(G.hint='note'):'h1';const s=G.sel;room();if(s){G.sel=s;draw()}toast(K[k],'k');say(['k',K[k]]);if(k=='h1'){const b=$('#dk [data-go=door]');if(b)b.classList.add('nud')}}
const RM=()=>G.rm||d().room;
/* 다시 할 때는 물건 자리를 바꿔요 (걸어 둔 옷과 바닥 물건은 그 줄 안에서) */
function mix(){const r=d().room,o={};[k=>/^(umb|coat)$/.test(k),k=>r[k][1]>=500,()=>1].reduce((ks,f,i)=>{const a=ks.filter(f),p=i?shuf(a.map(k=>r[k])):a.map(k=>r[k]);a.forEach((k,j)=>o[k]=p[j]);return ks.filter(k=>!a.includes(k))},Object.keys(r));return o}
function draw(){const x=d();
 $('#its').innerHTML=Object.keys(RM()).filter(k=>!inBag(k)).map(k=>{const p=k==='pcase'&&G.stolen&&!G.found?hidePos:RM()[k];const hi=/tag|sign|count/.test(G.hint)&&/^(dino|space|cook|con.|p\d|b\d|pet\d)$/.test(k);return `<button class="it ${G.sel==k?'on':''}" style="left:${p[0]}px;top:${p[1]}px;${hi?'filter:drop-shadow(0 0 10px #ffe14d)':''}" data-it="${k}" aria-label="${IT[k]}">${obj(k,k=='note'||/book|dino|space|cook|con|form|enote|agr|p\d|b\d|pet|photo|money|file/.test(k)?112:96)}</button>`}).join('')
  +(G.sel&&!inBag(G.sel)?(()=>{const p=G.sel==='pcase'&&G.stolen&&!G.found?hidePos:RM()[G.sel];return `<div class="nm" style="left:${Math.min(1180,Math.max(110,p[0]))}px;top:${p[1]+4}px">${IT[G.sel]}${h(IT[G.sel])}</div>`})():'');
 const sl=(a,n)=>Array.from({length:n},(_,i)=>a[i]?`<button class="f" data-out="${a[i]}" aria-label="${IT[a[i]]} 빼기">${obj(a[i],78)}</button>`:'<span></span>').join('');
 $('#dk').className=G.sel&&!inBag(G.sel)?'go':'';
 const cl=$('#dk');cl.innerHTML=`<div class="tray" role="button" tabindex="0" data-put="door" style="left:18px;width:318px;border-radius:14px">${DOORT}<b>현관</b><div class="sl">${sl(G.door,3)}</div></div>
 <div class="abs" style="left:356px;top:-66px;pointer-events:none">${kk(G.sel?'think':'smile',246)}</div>
 <div class="tray" role="button" tabindex="0" data-put="bag" style="left:556px;width:512px;border-radius:36px">${BAGT(SKIN[skin()])}<b>가방</b><div class="sl">${sl(G.bag,6)}</div></div>
 <button class="b r abs" style="right:18px;top:40px;width:172px;height:104px;padding:4px;line-height:1.15" data-go="door">다<br>쌌어요</button>`}
function put(k,w){if(!k||inBag(k))return;const a=G[w],n=w=='bag'?6:3;if(a.length>=n){fx.no();if(w=='bag')say(['k',K.full]);return}
 const el=$(`[data-it="${k}"]`),r0=el&&el.getBoundingClientRect();a.push(k);G.sel=null;fx.put();if(k==='pcase'&&G.stolen&&!G.found){G.found=true;room();toast(K.found,'k');say(['k',K.found])}else if(k==='shoes'&&w==='bag'){a.pop();draw();toast(K.place,'k');say(['k',K.place]);miss('place')}else{draw();const t=$(`[data-out="${k}"] svg`);if(t&&r0&&!calm()&&t.animate){const r=t.getBoundingClientRect(),dx=(r0.left+r0.width/2-r.left-r.width/2)/sc,dy=(r0.top+r0.height/2-r.top-r.height/2)/sc;t.animate([{transform:`translate(${dx}px,${dy}px) scale(1.25)`},{transform:`translate(${dx/2}px,${dy/2-70}px) scale(1.2) rotate(-14deg)`,offset:.55},{transform:'scale(.8)',offset:.85},{transform:'none'}],{duration:430,easing:'ease-in'});const b=t.closest('.tray').querySelector('.ta');b.animate([{transform:'none'},{transform:'scale(1.02,.95)'},{transform:'none'}],{duration:220,delay:360})}if(G.tu==2)tgo(3);else if(G.tu==1)tut(1)}save()}
function toast(t,v){const o=$('#to');if(o)o.remove();st.insertAdjacentHTML('beforeend',`<div id="to" class="abs bub pop" style="left:340px;top:436px;max-width:640px;z-index:30">${t}${h(t)}</div>`);const e=$('#to');setTimeout(()=>e.remove(),4200)}
function clue(c){const x=d();G.seen[c]=1;if(G.hint==c)G.hint=null;let b='';
 if(c=='note')b=`<h2 style="font-size:38px;color:var(--red);margin-bottom:20px">알림장</h2>${noteBody()}`;
 if(c=='time')b=`<h2 style="font-size:38px;margin-bottom:14px">꾸리 반 시간표</h2>${ttable(1)}<p style="font-size:26px;margin:16px 0 0" class="j">내일은 <span style="color:var(--red)">${DAYS[x.day]}요일</span>이에요.</p>`;
 if(c=='sky')b=`<h2 style="font-size:38px;margin-bottom:10px">내일 날씨</h2><div style="display:flex;gap:34px;align-items:center">${ic(x.sky[0],190)}<div><div class="j" style="font-size:64px">${x.sky[2]}</div><div style="display:flex;gap:14px;align-items:center;margin-top:10px">${spk('n',x.sky[1])}<div class="j" style="font-size:34px">${x.sky[1]}${h(x.sky[1])}</div></div></div></div>`;
 modal(b,'닫기');if(c=='sky')say(['n',x.sky[1]]);if(c=='note'&&G.g<2)say(...x.notes.map(t=>['t',t]))}
function modal(b,c){st.insertAdjacentHTML('beforeend',`<div class="md"><div class="pp pop">${b}<div style="text-align:right;margin-top:18px"><button class="b" data-go="close">${c}</button></div></div></div>`);const e=st.querySelectorAll('.md');e[e.length-1].querySelector('[data-go]').focus()}
/* 놓친 까닭 기록 */
const miss=c=>{G.ms[c]=(G.ms[c]||0)+1};
const lack=()=>d().need.filter(([k,w])=>!(w=='any'?inBag(k):G[w].includes(k)));
/* ───── 현관 점검 */
function doorBase(m,b){show(`${DOOR()}${pill('현관 점검')}<div class="ch" style="left:300px;top:296px">${kk(m,440)}</div>
 <div class="abs" style="left:640px;top:96px;width:600px" id="q">${b}</div>
 <div class="abs" style="left:640px;bottom:22px;width:600px;display:flex;gap:10px">${G.mem==1?'':`<button class="b w s" data-clue="note">${ui('note')}알림장</button>`}${G.cd?'':`<button class="b w s" data-clue="time">${ui('time')}시간표</button>`}<button class="b w s" data-clue="sky">${ui('sky')}날씨</button><span class="j" style="font-size:20px;align-self:center;color:${Q}">다시 봐도 돼요</span></div>`)}
async function door(){G.scr='door';S.cur=G;const x=d();
 if(x.blink&&!G.stolen&&G.bag.includes(x.blink)&&G.qi===0){G.bag=G.bag.filter(k=>k!==x.blink);G.stolen=true}
 if(G.qi>=qs().length)return G.stolen&&!G.found&&!inBag('pcase')?thief():pops();
 ques(true)}
const qs=()=>S.short?d().qs.slice(-1):d().qs;
function ques(first){const q=qs()[G.qi];G.op=G.op&&G.op.q==q[0]?G.op:{q:q[0],o:shuf(q[1]),x:[]};
 doorBase('smile',`<div class="bub tl" style="display:flex;gap:16px;align-items:center">${spk('k',q[0])}<div>${q[0]}${h(q[0])}</div></div>${G.op.o.map(o=>`<button class="op ${G.op.x.includes(o)?'x':''}" data-ans="${o}">${o}${h(o)}</button>`).join('')}<div class="fb" id="fb"></div>`);
 say(...(first&&G.qi==0?[['k',K.door]]:[]),['k',q[0]])}
async function ans(o,b){const q=qs()[G.qi];if(G.lock)return;if(o!==q[1][0]){fx.no();G.wq++;G.op.x.push(o);b.classList.add('x');$('#fb').innerHTML=K.retry+h(K.retry);{const c=$(`#st>.abs [data-clue="${/바뀌었/.test(q[0])?'note':/날씨|비가 오면|집에 올 때/.test(q[0])?'sky':/교시|체육이 있어|과학책|영어 공책|음악책/.test(q[0])?'time':'note'}"]`);st.querySelectorAll('.look').forEach(e=>e.classList.remove('look'));if(c)c.classList.add('look')}say(['k',K.retry]);return}
 G.lock=1;b.classList.add('o');fx.ok();G.qi++;save();const g=G;await hold(say(['n',o],['k',K.right]));g.lock=0;if(G!==g||G.scr!='door')return;
 if(G.qi>=qs().length){if(G.stolen&&!G.found&&!inBag('pcase'))return thief();pops()}else ques()}
async function thief(){doorBase('worry',`<div style="display:flex;gap:20px;align-items:center"><div>${blink(170)}</div><div class="bub">${B.hide}${h(B.hide)}</div></div><button class="b r" style="margin-top:30px" data-go="room">방에서 찾아보기</button>`);say(['b',B.hide])}
async function pops(){const x=d(),bad=[...G.bag,...G.door].filter(k=>!x.need.some(n=>n[0]===k)&&(k!=='note'||x.trap[k])),why=k=>x.trap[k]||CT.trap;
 for(const k of bad){miss('trap');G.tr=(G.tr||0)+1;if(G.mem)G.mem=2;doorBase('think',`<div class="bub tl" style="display:flex;gap:16px;align-items:center">${spk('k',why(k))}<div>${why(k)}${h(why(k))}</div></div><div style="text-align:center;margin-top:60px"><div class="out" style="display:inline-block">${obj(k,190)}</div><div class="j" style="font-size:20px;margin-top:26px;color:#6b5a3a">누르면 넘어가요</div></div>`);
  G.bag=G.bag.filter(i=>i!==k);G.door=G.door.filter(i=>i!==k);fx.no();const g=G;save();await hold(Promise.all([say(['k',why(k)]),new Promise(r=>setTimeout(r,2600))]));if(G!==g||G.scr!='door')return}
 ready()}
function ready(hint){const a=[...G.bag,...G.door],t=hint?K[hint]:K.ready;
 doorBase(hint?'think':'smile',`<div class="bub tl" style="display:flex;gap:16px;align-items:center">${spk('k',t)}<div>${t}${h(t)}</div></div>
 <div style="background:#fff8e6;border:4px solid ${Q};border-radius:22px;margin-top:22px;padding:12px 16px;min-height:180px"><span class="j" style="font-size:24px">오늘 싼 것</span><div style="display:flex;flex-wrap:wrap;gap:8px 14px;margin-top:6px">${a.length?a.map(k=>`<div style="text-align:center;width:96px" class="j">${obj(k,78)}<div style="font-size:20px">${IT[k]}</div></div>`).join(''):'<span class="j" style="font-size:24px">아직 아무것도 없어요.</span>'}</div></div>
 <div style="display:flex;gap:16px;margin-top:22px"><button class="b w" data-go="room">다시 챙길래요</button><button class="b r" data-go="leave">${d().rest?'집에서 쉴래요':'학교에 갈래요'}</button></div>`);say(['k',t])}
async function leave(){const l=lack();if(l.length&&G.warn<1){G.warn++;if(G.mem)G.mem=2;G.hint=l[0][2];l.forEach(m=>miss(m[2]));fx.no();return ready(l[0][2])}
 G.lack=l.map(m=>m[0]);G.full=!l.length;G.scr='school';G.op=null;stop();const g=G;await hold(say(['k',d().rest?K.rest:K.go]));if(G===g)school()}
/* ───── 학교 */
const scene=()=>G.lack.length?d().miss[G.lack[0]]:d().ok;
function school(){if(!G)return;const s=scene();if(!G.op)G.op={o:shuf(s.o.map((_,i)=>i)),x:[],w:0};sbase(s,1);say([s.who=='t'?'t':'f',s.say],['n',s.ask])}
function sbase(s,ph){VR=null;const ok=s===d().ok,T=s.who=='t';const wv=T?'t':'f';
 show(`${SCH[s.bg]()}${pill(d().rest?'쉬는 날':'학교에서')}
 ${s.bg=='rain'&&(ok||ph>1)?`<div class="ch" style="left:44px;top:104px">${ic('umbrella',240)}</div>`:''}${s.bg=='rain'&&!ok&&ph<2?`<div class="ch" style="right:58px;top:112px">${ic('umbrella',240)}</div>`:''}
 <div class="ch" style="left:40px;top:266px">${kk(ph>1?'happy':ok?'smile':'worry',330)}</div>
 <div class="ch" style="right:60px;top:${T?212:278}px">${T?sheep(390):dam(320,ok&&ph<2)}</div>
 <div class="abs" style="left:290px;right:300px;top:92px">${ph==1?`<div class="bub tr" style="display:flex;gap:16px;align-items:center;margin-left:80px">${spk(wv,s.say)}<div>${s.say}${h(s.say)}</div></div>`:`<div class="bub pop tb" style="display:flex;gap:16px;align-items:center;margin-right:80px">${spk('k',s.o[0][0])}<div>${G.g==2&&!G.bd.ok?'소리를 듣고 만들어요':s.o[0][0]}${h(s.o[0][0])}</div></div>${G.g==2&&!G.bd.ok?'':`<div class="bub pop tr" style="display:flex;gap:16px;align-items:center;margin:16px 0 0 80px">${spk(wv,s.re)}<div>${s.re}${h(s.re)}</div></div>`}`}</div>
 <div class="abs pp" style="left:300px;width:680px;max-width:none;bottom:18px;padding:16px 26px 20px" id="q">${ph==1?`<div class="j" style="font-size:26px;display:flex;gap:14px;align-items:center">${spk('n',s.ask)}<div style="flex:1">${s.ask}${h(s.ask)}</div>${G.g<2||G.op.x.length?`<span class="reg" style="background:${T?'#d9f0e2':'#dcecfb'}">${T?'높임말':'반말'}</span>`:''}</div>${G.op.o.map(i=>`<div style="display:flex;gap:10px;align-items:center;margin-top:10px">${spk('k',s.o[i][0])}<button class="op ${G.op.x.includes(i)?'x':''}" style="margin:0;font-size:26px;padding:8px 18px" data-pick="${i}">${s.o[i][0]}${h(s.o[i][0])}</button></div>`).join('')}<div class="fb" id="fb"></div>`
 :G.g==2&&!G.bd.ok?build():`<div class="j" style="font-size:28px;text-align:center">${K.say}${h(K.say)}</div><div class="j" style="font-size:36px;text-align:center;margin:14px 0;color:#a8321f">${s.o[0][0]}</div><div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap"><button class="b w s" data-say="k|${s.o[0][0]}">듣기</button><button class="b w s" data-say="k|${s.o[0][0]}|1">천천히 듣기</button>${canRec?'<button class="b w s" data-go="rec1" id="rb">내 목소리 녹음</button><button class="b w s" data-go="play1" id="rp" hidden>내 목소리 듣기</button>':''}<button class="b r s" data-go="swap">따라 말했어요</button></div>`}</div>`)}
async function pick(i,b){const s=scene();if(G.lock)return;if(i!==0){fx.no();G.op.w++;G.op.x.push(i);b.classList.add('x');const t=s.o[i][1];$('#fb').innerHTML=t+h(t);if(!$('.reg'))$('#q>div').insertAdjacentHTML('beforeend',`<span class="reg" style="background:${s.who=='t'?'#d9f0e2':'#dcecfb'}">${s.who=='t'?'높임말':'반말'}</span>`);say(['n',t]);return}
 G.lock=1;fx.ok();b.classList.add('o');await new Promise(r=>setTimeout(r,350));G.lock=0;if(!G)return;if(G.g==2){const w=s.o[0][0].split(' ');G.bd={w,o:shuf(w.map((_,i)=>i)),n:0}}sbase(s,2);say(...(G.g==2?[['k',K.build],['k',s.o[0][0]]]:[['k',s.o[0][0]],[s.who=='t'?'t':'f',s.re],['k',K.say]]))}
const build=()=>`<div class="j" style="font-size:25px;text-align:center">${K.build}${h(K.build)}</div><div class="j" style="font-size:30px;min-height:62px;margin:10px 0;border-bottom:4px dashed ${Q};text-align:center;color:#a8321f">${G.bd.w.slice(0,G.bd.n).join(' ')}</div><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${G.bd.o.map(i=>(G.bd.used||[]).includes(i)?'':`<button class="b w s" data-tile="${i}">${G.bd.w[i]}</button>`).join('')}</div>`;
function tile(i,b){const B=G.bd;B.used=B.used||[];if(B.w[i]!==B.w[B.n]){fx.no();b.style.opacity=.4;setTimeout(()=>b.style.opacity=1,500);return}
 B.used.push(i);B.n++;fx.put();const s=scene();if(B.n==B.w.length){B.ok=1;fx.ok();sbase(s,2);say(['k',s.o[0][0]],[s.who=='t'?'t':'f',s.re],['k',K.say])}else $('#q').innerHTML=build()}
/* 바꿔 말하기: 배운 틀에 다른 낱말을 넣어 말해요. 을/를은 색으로 보여 줘요 */
const eul=t=>t.replace(/([가-힣])(을|를)(?= )/,(m,a,b)=>`${a}<em class="${b=='을'?'e1':'e2'}">${b}</em>`);
function swap(){if(MR)MR.stop();const s=scene(),p=patOf(s);if(!p)return end();G.sw=G.sw||[];sbase(s,2);swp(p,null);say(['k',K.sw])}
function swp(p,i){const n=G.sw.length;$('#q').innerHTML=`<div style="display:flex;gap:12px;align-items:center" class="j">${spk('k',K.sw)}<div style="font-size:24px;flex:1">${K.sw}${h(K.sw)}</div></div>
 <div class="j" style="background:#fff;border:3px solid ${Q};border-radius:16px;padding:8px 16px;margin-top:10px;text-align:center"><span style="font-size:20px;color:#6b5a3a">${p[3]}</span>${h(p[3])}<div style="font-size:32px;color:#a8321f;min-height:42px;margin-top:4px">${i===null?p[2]:eul(p[4][i][1])}</div>${i===null?'':h(p[4][i][1])}${/을.를/.test(p[2])?`<div style="font-size:18px;color:#6b5a3a">${K.eul.replace(/“(을)”/,'<em class="e1">$1</em>').replace(/“(를)”/,'<em class="e2">$1</em>')}</div>`:''}</div>
 <div style="display:flex;gap:12px;margin-top:10px">${p[4].map((x,j)=>`<button class="cc swb ${G.sw.includes(j)?'dn':''}" aria-pressed="${i===j}" data-sw="${j}" aria-label="${x[1]}">${obj(x[0],70)}</button>`).join('')}<button class="b ${n>2?'r nud':'w'} s" style="flex:1.3" data-go="end">${n>2?'다 말했어요':'하루 마치기'}</button></div>`}
/* 내 목소리 녹음: 저장하지 않고 이 화면에서만 들어요 */
let VR=null,MR=null;const canRec=(()=>{try{const p=document.permissionsPolicy||document.featurePolicy;return !!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder)&&!(p&&p.allowsFeature&&!p.allowsFeature('microphone'))}catch(e){return false}})();
async function record(){const b=$('#rb');if(MR){MR.stop();return}stop();let s;try{s=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){b.textContent='마이크를 쓸 수 없어요';b.disabled=true;return}
 const c=[];MR=new MediaRecorder(s);const T=setTimeout(()=>MR&&MR.stop(),9000);MR.ondataavailable=e=>c.push(e.data);
 MR.onstop=()=>{clearTimeout(T);s.getTracks().forEach(t=>t.stop());const y=MR.mimeType;MR=null;if(VR)URL.revokeObjectURL(VR);VR=URL.createObjectURL(new Blob(c,{type:y}));if(b.isConnected){b.textContent='다시 녹음';$('#rp').hidden=false;new Audio(VR).play()}};MR.start();b.textContent='그만 녹음'}
/* ───── 하루 끝 */
function end(){const x=d(),nw=!G.cd&&!dn(G.d,G.g),s1=G.full&&(G.tr||0)<=1,s2=G.wq<=1,s3=G.op.w<=1,n=+s1+ +s2+ +s3,o=dn(G.d,G.g)||{st:0},cl=G.full&&!G.tr&&!G.warn,gold=cl&&G.mem==1,t0=tot();
 if(!G.cd)S.done[G.g+'-'+G.d]={st:Math.max(o.st,n),full:!!(o.full||cl),mem:o.mem||gold?1:0};const nb=nw?SKIN.findIndex(s=>s.n&&s.n==t0+1):-1,nk=SKIN.find(s=>s.n>tot());G.lack.forEach(k=>S.wd[k]=(S.wd[k]||0)+1);x.need.forEach(m=>S.got[m[0]]=1);{const t=scene().o[0][0];S.st=[t,...S.st.filter(x=>x!==t)].slice(0,40)}
 S.rec.push({g:G.cd?'c':G.g,d:G.d,t:Date.now(),st:n,full:G.full,ms:G.ms,lk:G.lack,wq:G.wq,ws:G.op.w,hp:G.hp||0,cl,tr:G.tr||0,mem:G.mem||0});S.rec=S.rec.slice(-60);S.cur=null;
 const t=x.rest&&cl?K.empty:gold?K.mok:G.mem==2?K.mno:cl?K.all:G.full?K.ok1:K.learn,fr=!G.cd&&G.d==4&&G.stolen,g=G,wd=x.need.map(m=>m[0]);
 show(`${ROOM()}<div class="abs" style="inset:0;background:rgba(24,30,66,.5)"></div>${pill(DAYS[x.day]+'요일 끝')}
 <div class="ch" style="left:50px;top:300px">${kk('happy',460)}</div>${fr?`<div class="abs" style="left:300px;top:210px">${blink(130)}</div>`:''}
 <div class="abs pp pop ep" style="left:440px;top:74px;width:790px;max-width:none;max-height:718px;overflow:auto;padding:14px 32px 18px">
 <div style="display:flex;justify-content:space-between;align-items:center"><div class="why">${[[s1,K.s1],[s2,K.s2],[s3,K.s3]].map(([o,t],i)=>`<button data-say="k|${t}" class="${o?'':'n'}" style="--i:${i}">${ic('star',46)}<span>${t}</span>${h(t)}</button>`).join('')}</div>${cl?'<span class="stp" style="position:static;width:104px;height:104px;font-size:32px">꼼꼼</span>':''}</div>
 <div class="j" style="font-size:29px;margin-top:6px">${t}${h(t)}</div>
 <div class="j" style="display:flex;gap:12px;align-items:center;margin-top:6px;font-size:24px"><span class="lab" style="flex:none">배운 말</span>${spk('k',scene().o[0][0])}<div>${scene().o[0][0]}${h(scene().o[0][0])}</div></div>
 ${fr?`<div class="j" style="font-size:22px;margin-top:6px;color:#6a4a8c">깜빡이: ${B.friend}${h(B.friend)}</div>`:''}
 ${x.ring&&nw?`<div style="display:flex;gap:18px;align-items:center;margin-top:12px;background:#ffe9ad;border-radius:18px;padding:6px 18px"><span class="swing">${ring(x.key,SETS[G.g].c,66)}</span><div class="j" style="font-size:27px">${x.ring}를 받았어요!${h(x.ring)}</div><i style="flex:1"></i>${nb>0?`<div style="display:flex;gap:10px;align-items:center;max-width:330px;font-size:20px" class="j pop">${BAGM(SKIN[nb],72)}<div>${K.nb}${h(K.nb)}</div></div>`:nk?`<div class="j" style="display:flex;gap:8px;align-items:center;font-size:20px;color:#6b5a3a"><span style="filter:grayscale(.7);opacity:.65">${BAGM(nk,58)}</span>새 가방까지 ${nk.n-tot()}개</div>`:''}</div>`:gold?`<div style="display:flex;gap:18px;align-items:center;margin-top:12px;background:#ffe9ad;border-radius:18px;padding:6px 18px"><span class="swing">${ring(x.key,SETS[G.g].c,72,0,1)}</span><div class="j" style="font-size:27px">금빛 ${x.ring}</div></div>`:''}
 ${wd.length?`<div class="j" style="font-size:25px;margin:8px 0 4px">오늘 필요한 물건</div><div style="display:flex;gap:14px">${wd.map(k=>`<button data-say="n|${IT[k]}" class="j" style="flex:1;background:#fff;border:4px solid ${Q};border-radius:16px;padding:5px;font-size:23px;line-height:1.2;text-align:center">${obj(k,54)}<div>${IT[k]}</div>${h(IT[k])}${g.lack.includes(k)?'<div style="font-size:19px;color:#a8321f">다음에 챙겨요</div>':''}</button>`).join('')}</div>`:''}
 <div style="display:flex;gap:16px;margin-top:14px">${!G.cd&&G.d<9?`<button class="b r" data-day="${G.d+1}">${G.d==4?'다음 주 ':''}${DAYS[SETS[G.g].D[G.d+1].day]}요일 준비하기</button>`:''}<button class="b w" ${G.cd?`data-code="${G.cd.code}"`:`data-day="${G.d}"`}>한 번 더</button><button class="b w" data-go="home">처음으로</button></div></div>`);
 if(n)fx.star();if(cl)party();say(['k',t],...(fr?[['b',B.friend]]:[]),...(nb>0?[['k',K.nb]]:[]))}
/* ───── 시작 단계 찾기: 두 문제씩, 둘 다 맞으면 다음 단계 */
let DG=null;
function diag(n){if(n)DG={i:0,ok:0,lv:0};const q=DIAG[DG.i];stop();
 show(`${ROOM()}<div class="abs" style="inset:0;background:rgba(24,30,66,.6)"></div>${pill('시작 단계 찾기')}<div class="ch" style="left:26px;top:420px">${kk('think',370)}</div>
 <div class="abs pp" style="left:330px;top:92px;width:900px;min-height:600px;max-width:none"><div class="j" style="font-size:24px;color:#6b5a3a">${DG.i+1}번째 알림장</div>
 <div style="background:#fff;border:4px solid ${Q};border-radius:20px;padding:20px 24px 6px;margin:12px 0 22px">${q[0].map(t=>`<div class="ln">${spk('t',t)}<div class="w" style="font-size:33px">${t}</div></div>`).join('')}</div>
 <div style="display:flex;gap:14px;align-items:center" class="j">${spk('n',q[1])}<div style="font-size:33px">${q[1]}${h(q[1])}</div></div>
 <div style="display:flex;gap:18px;margin-top:20px">${shuf(q[2]).map(k=>`<button class="op" style="text-align:center;margin:0;flex:1" data-dg="${k}">${obj(k,130)}<div>${IT[k]}</div></button>`).join('')}</div></div>`)}
function dgAns(k,b){if(DG.lock)return;DG.lock=1;b.classList.add('o');fx.put();const q=DIAG[DG.i];if(k===q[2][0])DG.ok++;DG.i++;
 setTimeout(()=>{DG.lock=0;if(DG.i%2==0){if(DG.ok==2){DG.lv++;DG.ok=0;if(DG.i<6)return diag()}return dgEnd()}diag()},450)}
function dgEnd(){const g=Math.min(2,DG.lv);S.grade=g;SCARF=SETS[g].c;fx.star();
 show(`${ROOM()}<div class="abs" style="inset:0;background:rgba(24,30,66,.6)"></div>${pill('시작 단계 찾기')}<div class="ch" style="left:60px;top:290px">${kk('happy',470)}</div>
 <div class="abs pp pop" style="left:450px;top:150px;width:760px;max-width:none"><div class="j" style="font-size:30px">이 단계부터 해 봐요</div><div class="j" style="font-size:62px;color:${SETS[g].c};-webkit-text-stroke:2px ${Q};paint-order:stroke">${SETS[g].n} 준비</div>
 <p class="j" style="font-size:26px;margin:8px 0">${SETS[g].tip}</p><p style="font-size:22px;color:#6b5a3a;margin:0 0 20px">알림장을 어디까지 읽는지 짧게 알아본 것이에요. 한국어 진단평가를 대신하지 않아요. 어느 단계든 다시 고를 수 있어요.</p>
 <div style="display:flex;gap:16px"><button class="b r" data-day="0">월요일부터 시작하기</button><button class="b w" data-go="home">처음으로</button></div></div>`)}
/* ───── 우리 반 알림장: 물건 1~6개 + 요일 + 날씨를 번호 다섯 글자로 */
const AB='23456789ABCDEFGHJKLMNPQRSTUVWXYZ',NI=30,C=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
let CB={it:[],day:0,w:0};
function enc(b){const a=[...b.it].sort((x,y)=>x-y);let r=0;for(let k=1;k<a.length;k++)r+=C(NI,k);a.forEach((v,i)=>r+=C(v,i+1));let n=(r*20+b.day*4+b.w);n=n*2+[...String(n)].reduce((s,c)=>s+ +c,0)%2;let o='';for(let i=0;i<5;i++){o=AB[n%32]+o;n=Math.floor(n/32)}return o}
function dec(s){s=s.toUpperCase().replace(/[^0-9A-Z]/g,'');if(s.length!=5)return null;let n=0;for(const c of s){const i=AB.indexOf(c);if(i<0)return null;n=n*32+i}const p=n%2;n=Math.floor(n/2);if([...String(n)].reduce((s,c)=>s+ +c,0)%2!=p)return null;const w=n%4,day=Math.floor(n/4)%5;let r=Math.floor(n/20),k=1;while(k<=6&&r>=C(NI,k))r-=C(NI,k++);if(k>6)return null;const it=[];for(;k>0;k--){let v=k-1;while(C(v+1,k)<=r)v++;r-=C(v,k);it.unshift(v)}return {it,day,w}}
function classDay(b,code){const it=b.it.map(i=>CL[i]),ex=[,'umb','coat','hat'][b.w],need=it.map(k=>[k,k=='shoes'?'door':/^(umb|coat|hat)$/.test(k)?'any':'bag',k=='dino'?'note':'note']);
 if(ex&&!it.includes(ex))need.unshift([ex,'any','sky']);let sd=b.it.reduce((s,v)=>s*31+v+7,b.day*5+b.w)%9973;const rnd=()=>(sd=(sd*137+61)%9973)/9973;
 const pool=[...CL,'ball','robot','bear','game','fan'].filter(k=>!need.some(n=>n[0]==k)&&!/^(umb|coat|hat|dino)$/.test(k)),ds=[];while(ds.length<4)ds.push(pool.splice(Math.floor(rnd()*pool.length),1)[0]);
 const slot=[L1,S1,F1,S3,B1,L2,F2,S2,B2,[905,545],[330,500]],room={},trap={};const all=[...need.map(n=>n[0]),...ds];all.sort(()=>rnd()-.5);for(const k of all)room[k]=/^(umb|coat)$/.test(k)&&!Object.values(room).includes(HK)?HK:slot.shift();
 ds.forEach(k=>trap[k]=CT.trap);const miss={};need.forEach(([k,,c])=>miss[k]=c=='sky'?{umb:X[2].miss.umb,coat:X[3].miss.coat,hat:MID2[3].miss.hat}[k]:{bg:'class',who:'t',say:CT.say,ask:AT,o:[[CM(k)],CT.o1,CT.o2],re:CT.re});
 const cw=[CWQ[b.w],...CWQ.filter((_,i)=>i!=b.w).slice(0,2)];return {code,day:b.day,title:'우리 반',key:'memo',notes:it.map(CN1),sky:CW[b.w],need,trap,room,qs:[[CT.w,cw],[CT.q,[IT[it[0]],IT[ds[0]],IT[ds[1]]]]],miss,ok:CT.ok}}
function openCode(c){const b=dec(c||''),e=$('#ce');if(!b){if(e)e.textContent='번호를 다시 확인해 주세요. 다섯 글자예요.';fx.no();return}start(0,classDay(b,enc(b)))}
function cls(){const e=$('.md');if(e)e.remove();modal(`<h2 style="font-size:38px">우리 반 알림장</h2><p style="font-size:23px;margin:6px 0 18px">선생님이 칠판에 쓴 번호 다섯 글자를 넣어요.</p>
 <div style="display:flex;gap:14px;align-items:center"><input id="cd" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="우리 반 번호" style="width:300px;font:400 46px Jua;letter-spacing:8px;text-align:center;text-transform:uppercase;border:4px solid ${Q};border-radius:18px;padding:8px"><button class="b r" data-go="open">열기</button></div><div class="fb" id="ce" style="min-height:34px"></div>
 <div style="border-top:3px dashed #cbbd98;margin:14px 0;padding-top:16px"><div class="lab">선생님</div><p style="font-size:22px;margin:6px 0 12px">내일 준비물을 고르면 번호가 나와요. 이름 같은 개인정보는 넣지 않아요.</p><button class="b w" data-go="make">알림장 만들기</button></div>`,'닫기');$('#cd').focus()}
function mk(){const e=$('.md');if(e)e.remove();const o=(l,k,a)=>`<div style="display:flex;gap:10px;align-items:center;margin-bottom:8px"><span class="lab" style="width:64px">${l}</span><div class="seg" style="margin:0">${a.map((n,i)=>`<button data-${k}="${i}" aria-pressed="${CB[k=='cd'?'day':'w']==i}" style="min-height:44px;padding:4px 16px">${n}</button>`).join('')}</div></div>`;
 modal(`<div style="display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:8px"><div><h2 style="font-size:34px">우리 반 알림장 만들기</h2><p style="font-size:21px;margin:4px 0 0">준비물을 1~6개 골라요. (${CB.it.length}개)</p></div><div class="j" style="background:#ffe9ad;border:4px solid ${Q};border-radius:18px;padding:6px 22px;text-align:center;min-width:250px;font-size:20px">학생에게 알려 줄 번호<div style="font-size:46px;letter-spacing:7px;line-height:1.1">${CB.it.length?enc(CB):'-----'}</div></div></div>
 ${o('요일','cd',DAYS)}${o('날씨','cw',['맑음','비','추움','더움'])}
 <div style="display:grid;grid-template-columns:repeat(10,1fr);gap:8px;margin-top:10px">${CL.map((k,i)=>`<button data-ci="${i}" aria-pressed="${CB.it.includes(i)}" class="cc">${obj(k,62)}<span>${IT[k]}</span></button>`).join('')}</div>
 ${CB.it.length?`<button class="b r s" style="margin-top:12px" data-code="${enc(CB)}">미리 해 보기</button>`:''}`,'닫기')}
function mkSet(a){if(a.ci){const i=+a.ci;if(CB.it.includes(i))CB.it=CB.it.filter(x=>x!==i);else if(CB.it.length<6)CB.it.push(i);else return fx.no()}if(a.cw)CB.w=+a.cw;if(a.cd)CB.day=+a.cd;mk()}
/* ───── 학생 고르기: 이름 대신 번호만 */
function whos(){if(NM)return modal(`<h2 style="font-size:38px">${WN()}</h2><p style="font-size:24px;margin:10px 0 18px;max-width:640px">이 이름으로 별과 열쇠고리를 모으고 있어요. 다른 학생이 하려면 게임 위쪽의 👤 단추에서 이름을 바꿔요.</p>`,'닫기');modal(`<h2 style="font-size:38px">누가 해요?</h2><p style="font-size:22px;margin:4px 0 14px">번호마다 별과 열쇠고리를 따로 모아요. 이름은 적지 않아요.</p><div style="display:grid;grid-template-columns:repeat(6,132px);gap:12px">${Array.from({length:12},(_,i)=>{const n=i+1,x=n==who?S:peek(n),c=x&&x.done?Object.keys(x.done).length:0,sk=x&&SKIN[x.skin]&&c>=SKIN[x.skin].n?x.skin:0;return `<button class="cc" style="padding:8px 4px;font-size:26px" data-who="${n}" aria-pressed="${n==who}"><span style="${x?'':'filter:grayscale(1);opacity:.35'}">${BAGM(SKIN[sk],62)}</span><span>${n}번</span><span style="font-size:17px">${c?'열쇠고리 '+c:'처음'}</span></button>`}).join('')}</div>`,'닫기')}
/* ───── 열쇠고리 모음 */
function rings(){const e=$('.md');if(e)e.remove();const n=tot(),hg=hung();modal(`<div style="display:flex;gap:14px;align-items:center"><h2 style="font-size:32px">열쇠고리 모음 ${n}/30</h2>${spk('k',K.kr)}<div class="j" style="font-size:20px">${K.kr}${h(K.kr)}</div></div>
 <div style="display:flex;gap:8px;margin:8px 0 4px;align-items:flex-end">${SKIN.map((s,i)=>`<button class="cc bgs" ${n>=s.n?`data-skin="${i}"`:'data-lock="1"'} aria-pressed="${i==skin()}" aria-label="${s.t} 가방"><span style="${n>=s.n?'':'filter:grayscale(1);opacity:.35'}">${BAGM(s,62)}</span><span>${n>=s.n?s.t:s.n+'개'}</span></button>`).join('')}</div>
 <div class="j" style="font-size:18px;color:#6b5a3a">가방을 고르고, 열쇠고리를 눌러 3개까지 달아요. 금빛 열쇠고리는 「기억 도전」에서 받아요.</div>
 ${SETS.map((s,g)=>`<div style="background:${tint(s.c,.22)};border-radius:16px;padding:5px 10px 6px;margin-top:6px;display:flex;align-items:center;gap:6px"><div class="j" style="font-size:19px;width:66px">${s.n}<br>${own(g).length}/10</div>${s.D.map((x,i)=>{const k=g+'-'+i,o=S.done[k];return `<button class="j kr ${o&&S.hang.includes(k)?'hg':''}" ${o?`data-hang="${k}"`:'data-lock="1"'} aria-pressed="${!!(o&&S.hang.includes(k))}" style="color:${o?Q:'#8b8298'}">${ring(x.key,s.c,54,!o,o&&o.mem)}<div>${o?x.ring.replace(' 열쇠고리',''):(i>4?'2주 ':'1주 ')+DAYS[x.day]}</div></button>`}).join('')}</div>`).join('')}`,'닫기')}
/* ───── 듣고 찾기: 놓친 물건과 덜 해 본 물건이 먼저 나와요. 저학년은 낱말, 중·고학년은 알림장 문장 */
let RV=null;
function lis(){const nm={},ks=[...Object.keys(S.wd),...own(S.grade).flatMap(i=>SETS[S.grade].D[i].need.map(n=>n[0])),...SETS[S.grade].D.slice(0,5).flatMap(x=>x.need.map(n=>n[0])),...shuf(CL)].filter(k=>IT[k]&&(!S.grade||CL.includes(k))&&!nm[IT[k]]&&(nm[IT[k]]=1));
 const sc1=k=>(S.rv[k]||0)-(S.wd[k]||0)*2;RV={q:shuf(ks.map((k,i)=>[k,sc1(k)+i/99]).sort((a,b)=>a[1]-b[1]).slice(0,8).map(a=>a[0])),i:0,ok:0,bad:[],n:8,sk:0,mx:0};lisq()}
const lt=k=>S.grade?['t',CN1(k)]:['n',IT[k]];
function lisq(){G=null;const k=RV.q[RV.i],nm={[IT[k]]:1};RV.w=0;RV.lock=0;RV.o=shuf([k,...shuf(CL).filter(c=>!nm[IT[c]]&&(nm[IT[c]]=1)).slice(0,RV.sk>2?5:3)]);const big=RV.o.length<5;
 show(`${ROOM(1)}<div class="abs" style="inset:0;background:rgba(24,30,66,.5)"></div>${pill('듣고 찾기')}<div class="ch" style="left:26px;top:420px">${kk('think',370)}</div>
 <div class="abs pp" style="left:330px;top:92px;width:900px;max-width:none;min-height:600px"><div style="display:flex;gap:8px;align-items:center">${RV.q.map((_,i)=>`<i class="dot ${i<RV.i?'d':i==RV.i?'c':''}"></i>`).join('')}<i style="flex:1"></i>${RV.sk>1?`<span class="sk pop">${ic('star',30)}연속 ${RV.sk}</span>`:''}${S.bs>1?`<span class="j" style="font-size:20px;color:#6b5a3a">최고 ${S.bs}</span>`:''}</div>
 <div style="display:flex;gap:24px;align-items:center;margin:18px 0 6px"><button class="b r" style="width:118px;height:118px;border-radius:50%" data-say="${lt(k).join('|')}" aria-label="다시 듣기"><svg viewBox="0 0 24 24" width="62"><path d="M3 9v6h4l6 5V4L7 9z" fill="#fff"/><path d="M16 8q4 4 0 8M18.5 5q7 7 0 14" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg></button><div class="j" style="font-size:31px">${K.rv}${h(K.rv)}<button class="b w s" style="margin-top:10px" data-say="${lt(k).join('|')}|1">천천히 듣기</button></div></div>
 <div style="display:grid;grid-template-columns:repeat(${RV.o.length},1fr);gap:${big?16:10}px;margin-top:18px">${RV.o.map(c=>`<button class="op lo" ${big?'':'style="font-size:19px"'} data-lo="${c}" aria-label="${IT[c]}">${obj(c,big?130:92)}<span></span></button>`).join('')}</div><div class="fb" id="fb" style="font-size:28px;color:${Q}"></div></div>`);
 say(...(RV.i?[]:[['k',K.rv]]),lt(k))}
async function lisa(c,b){if(!RV||RV.lock)return;const k=RV.q[RV.i],me=RV;b.querySelector('span').innerHTML=IT[c]+h(IT[c]);
 if(c!==k){fx.no();b.classList.add('x','shk');RV.w++;RV.sk=0;if(RV.w<2){say(['n',IT[c]],lt(k));return}RV.lock=1;const e=$(`[data-lo="${k}"]`);e.classList.add('o');e.querySelector('span').innerHTML=IT[k]+h(IT[k]);$('#fb').textContent=K.rv3;await hold(say(['k',K.rv3],lt(k)))}
 else{RV.lock=1;b.classList.add('o');if(!RV.w){RV.sk++;RV.mx=Math.max(RV.mx,RV.sk);S.bs=Math.max(S.bs,RV.sk)}const u=2**(Math.min(RV.sk,12)/12);tone(560*u);tone(748*u,.2,'sine',.12,.1);$('#fb').textContent=S.grade?CN1(k):'';await hold(say(['n',IT[k]]).then(()=>new Promise(r=>setTimeout(r,350))))}
 if(RV!==me||!$('.dot'))return;if(RV.w){if(!RV.bad.includes(k)){RV.bad.push(k);RV.q.push(k);S.rv[k]=Math.min(0,(S.rv[k]||0)-1)}}else{S.rv[k]=(S.rv[k]||0)+1;if(RV.i<RV.n)RV.ok++}
 RV.i++;save();if(RV.i<RV.q.length)return lisq();lise()}
function lise(){S.lis={t:Date.now(),ok:RV.ok,n:RV.n};const b=RV.bad;
 show(`${ROOM(1)}<div class="abs" style="inset:0;background:rgba(24,30,66,.5)"></div>${pill('듣고 찾기')}<div class="ch" style="left:50px;top:300px">${kk('happy',460)}</div>
 <div class="abs pp pop" style="left:450px;top:120px;width:780px;max-width:none"><div class="j" style="font-size:36px">${K.rv2}${h(K.rv2)}</div><div class="j" style="font-size:30px;margin:14px 0">한 번에 찾은 물건 <span style="font-size:52px;color:var(--red)">${RV.ok}</span> / ${RV.n}${RV.mx>1?`<span style="margin-left:26px">연속 ${RV.mx}</span>`:''}</div>
 ${b.length?`<div class="lab" style="margin-bottom:8px">다시 볼 준비물</div><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:10px">${b.map(k=>`<button class="cc" data-say="n|${IT[k]}">${obj(k,66)}<span>${IT[k]}</span>${h(IT[k])}</button>`).join('')}</div>`:''}
 <div style="display:flex;gap:16px;margin-top:22px"><button class="b r" data-go="lis">한 번 더</button><button class="b w" data-go="home">처음으로</button></div></div>`);fx.star();if(!b.length)party();say(['k',K.rv2])}
/* ───── 내 낱말장 */
function wbook(){const w=Object.entries(S.wd).filter(([k])=>IT[k]).sort((a,b)=>b[1]-a[1]).slice(0,16);modal(`<h2 style="font-size:38px">내 낱말장</h2>
 <div class="lab" style="margin:12px 0 8px">다시 볼 준비물</div>${w.length?`<div style="display:grid;grid-template-columns:repeat(8,112px);gap:10px">${w.map(([k])=>`<button class="cc" data-say="n|${IT[k]}">${obj(k,66)}<span>${IT[k]}</span>${h(IT[k])}</button>`).join('')}</div>`:'<p style="font-size:22px;margin:0">빠뜨린 준비물이 여기에 모여요.</p>'}
 <div class="lab" style="margin:18px 0 8px">배운 말</div>${S.st.length?`<div style="display:grid;gap:8px;max-height:270px;overflow:auto;width:976px">${S.st.map(t=>`<div style="display:flex;gap:12px;align-items:center" class="j">${spk('k',t)}<div style="font-size:26px">${t}${h(t)}</div></div>`).join('')}</div>`:'<p style="font-size:22px;margin:0">하루를 마치면 학교에서 한 말이 모여요.</p>'}`,'닫기')}
/* ───── 설정·기록 */
function set(){const g=(l,k,o)=>`<div class="lab">${l}</div><div class="seg">${o.map(([n,v])=>`<button data-set="${k}" data-v='${JSON.stringify(v)}' aria-pressed="${S[k]===v}">${n}</button>`).join('')}</div>`;
 const e=$('.md');if(e)e.remove();modal(`<div style="display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:12px"><h2 style="font-size:38px">설정</h2><button class="b w s" data-go="tre">${S.tut?'처음 안내 다시 보기':'방에 가면 안내가 나와요'}</button></div>${g('학년 구분','grade',SETS.map((x,i)=>[`${x.n} (${x.g})`,i]))}${G&&!G.cd&&G.g!=S.grade?`<p class="j" style="font-size:21px;margin:-8px 0 16px;color:#a8321f">닫으면 ${SETS[S.grade].n} 준비로 가요. 하던 것은 「이어서 하기」로 다시 할 수 있어요.</p>`:''}${g('도움말 언어','lang',LG)}${g('말 빠르기','slow',[['보통',false],['천천히',true]])}${g('현관 질문','short',[['모두',false],['1개 (짧게)',true]])}${g('소리','snd',[['켜기',true],['끄기',false]])}`,'닫기')}
const CN={note:'알림장',time:'시간표',sky:'날씨',tag:'책 표시',sign:'보호자 확인',count:'개수',trap:'필요 없는 물건',place:'놓을 자리'};
function rec(){const r=S.rec.slice(-8).reverse(),tot={};S.rec.forEach(x=>Object.entries(x.ms).forEach(([k,v])=>tot[k]=(tot[k]||0)+v));const top=Object.entries(tot).sort((a,b)=>b[1]-a[1])[0];
 modal(`<h2 style="font-size:38px">선생님 기록 <span style="font-size:26px">${WN()}</span></h2><p style="font-size:22px;margin:6px 0 14px">${top?`가장 자주 놓친 단서는 <b class="j" style="color:#a8321f">${CN[top[0]]}</b>${(CN[top[0]].charCodeAt(CN[top[0]].length-1)-44032)%28?'이에요':'예요'}.`:'아직 놓친 단서가 없어요.'} 기록은 이 기기에만 남아요.${S.lis?` 듣고 찾기는 ${S.lis.n}개 가운데 ${S.lis.ok}개를 한 번에 찾았어요.`:''}</p>${r.length?`<table class="r"><tr><th>한 날</th><th>학년군</th><th>요일</th><th>별</th><th>준비물</th><th>놓친 단서 (번)</th><th>도움</th><th>말하기 다시 고름</th></tr>${r.map(x=>{const t=new Date(x.t);return `<tr><td>${t.getMonth()+1}/${t.getDate()}</td><td>${gn(x.g)}</td><td>${x.g=='c'?'-':DAYS[x.d%5]+(x.d>4?' (2주)':'')}</td><td>${x.st}</td><td>${x.mem==1&&x.cl?'기억 도전 성공':x.cl?'한 번에 챙김':x.full?'모두 챙김':x.lk.map(k=>IT[k]).join(', ')+' 빠짐'}${x.tr?`, 필요 없는 것 ${x.tr}개`:''}</td><td>${Object.entries(x.ms).map(([k,v])=>CN[k]+' '+v).join(', ')||'없음'}</td><td>${x.hp||0}번</td><td>${x.ws}번</td></tr>`}).join('')}</table>`:'<p class="j" style="font-size:26px">하루를 마치면 여기에 기록이 생겨요.</p>'}<div style="display:flex;gap:12px;margin-top:16px"><button class="b s" data-go="gd">${ui('book')}날마다 배우는 말</button>${S.rec.length?'<button class="b w s" data-go="wipe">기록 지우기</button>':''}</div>`,'닫기')}
let GG=null;function guide(g){const e=$('.md');if(e)e.remove();GG=typeof g=='number'?g:S.grade;const s=SETS[GG];modal(`<div style="display:flex;gap:16px;align-items:center"><h2 style="font-size:34px;flex:1">날마다 배우는 말</h2><div class="seg" style="margin:0">${SETS.map((x,i)=>`<button data-gd="${i}" aria-pressed="${i==GG}" style="min-height:46px;padding:4px 16px">${x.n}</button>`).join('')}</div></div><p style="font-size:20px;margin:6px 0 10px">학년보다 한국어 수준에 맞는 준비를 골라 주세요. 학교에서 하는 말은 빠뜨린 물건에 따라 달라져요.</p><table class="r gt" style="font-size:17px"><tr><th>요일</th><th>주제</th><th>알림장에서 읽을 말</th><th>학교에서 할 말</th></tr>${s.D.map((d,i)=>`<tr><td>${i>4?'2주':'1주'} ${DAYS[d.day]}</td><td>${d.title}</td><td>${RF[GG][i]}</td><td>${[...new Set([...Object.values(d.miss),d.ok].map(m=>(patOf(m)||[])[2]).filter(Boolean))].slice(0,3).join(' · ')}</td></tr>`).join('')}</table>`,'닫기')}
const start=(i,cd)=>{if(!cd)S.wk[S.grade]=i>4?1:0;G={cd,g:cd?1:S.grade,d:i,bag:[],door:[],mk:{},seen:{},ms:{},qi:0,wq:0,warn:0,lack:[],hint:null,sel:null,hp:0};if(!cd&&dn(i))G.rm=mix();note()};
const go={voc,whos,mem:()=>{G.mem=1;room(!G.ent&&(G.ent=1)&&true)},swap,gd:guide,home,set,rec,help,rings,lis,tnext:()=>tgo(G.tu+1),tstop:()=>tgo(9),tre:()=>{S.tut=0;if(G)G.ent=0;set()},diag:()=>diag(1),cls,words:wbook,open:()=>openCode($('#cd').value),make:mk,rec1:record,play1:()=>VR&&new Audio(VR).play(),room:()=>room(!G.ent&&(G.ent=1)&&true),door,leave,end,close:()=>{const e=st.querySelectorAll('.md');e[e.length-1].remove();stop();if(G&&!G.cd&&G.g!=S.grade)return home();if(G&&G.scr=='room'){const s=G.sel;room(!S.tut&&!G.ent&&(G.ent=1)&&true);G.sel=s;if(s)draw()}else if(!G)home()},
 resume:()=>{G=S.cur;if(!G.cd)S.grade=G.g;SCARF=SETS[G.g].c;G.lock=0;({note,room,door,school})[G.scr]()},wipe:()=>{S.rec=[];S.done={};S.cur=null;S.wd={};S.st=[];S.rv={};S.got={};S.lis=null;S.skin=0;S.hang=[];S.bs=0;save();home()}};
/* 누르기와 끌기 */
let dr=null;const xy=e=>{const r=st.getBoundingClientRect();return[(e.clientX-r.left)/sc,(e.clientY-r.top)/sc]};
st.addEventListener('pointerdown',e=>{const i=e.target.closest('[data-it]');if(!i)return;dr={id:e.pointerId,k:i.dataset.it,el:i,x:e.clientX,y:e.clientY,mv:0}});
addEventListener('pointermove',e=>{if(!dr||e.pointerId!==dr.id)return;if(!dr.mv&&Math.hypot(e.clientX-dr.x,e.clientY-dr.y)<9)return;if(!dr.mv){dr.mv=1;dr.el.style.zIndex=30;dr.el.style.pointerEvents='none';$('#dk').className='go'}const[x,y]=xy(e);dr.el.style.left=x+'px';dr.el.style.top=y+52+'px'});
let skip=0;const drop=e=>{if(!dr||e.pointerId!==dr.id)return;const q=dr;dr=null;if(!q.mv)return;skip=1;setTimeout(()=>skip=0,60);const[x,y]=xy(e);if(e.type=='pointerup'&&y>600&&x<350)put(q.k,'door');else if(e.type=='pointerup'&&y>600&&x>540&&x<1085)put(q.k,'bag');if($('#its'))draw()};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
let tp=0;
st.addEventListener('click',e=>{if(skip)return;if(skp&&!e.target.closest('.top,.md')){if(Date.now()-sk0>450){const f=skp;skp=null;stop();f()}return}if(e.target.classList.contains('md'))return go.close();const b=e.target.closest('button,[data-put]');if(!b)return;const a=b.dataset;
 if(a.say){const[v,t,s]=a.say.split('|');return say([v,t,!!s])}
 if(a.w){G.mk[a.w]=!G.mk[a.w];b.classList.toggle('m');return save()}
 if(a.lock)return fx.no();
 if(a.who){save();who=+a.who;try{localStorage.setItem(WHO,who)}catch(e){}load();fx.ok();return home()}
 if(a.skin){S.skin=+a.skin;fx.ok();return rings()}
 if(a.hang){const k=a.hang;S.hang=S.hang.includes(k)?S.hang.filter(x=>x!==k):[...S.hang,k].slice(-3);fx.put();return rings()}
 if(a.it){if(G.sel===a.it&&Date.now()-tp<380&&!G.tu)return put(a.it,'bag');tp=Date.now();G.sel=a.it;draw();if(G.tu==1){G.tu=2;tut(1);return say(['n',IT[a.it]],['k',K.t2])}return say(['n',IT[a.it]])}
 if(a.out){G.bag=G.bag.filter(k=>k!==a.out);G.door=G.door.filter(k=>k!==a.out);fx.put();draw();return save()}
 if(a.put)return put(G.sel,a.put);
 if(a.clue)return clue(a.clue);
 if(a.grade){S.grade=+a.grade;return home()}
 if(a.week){S.wk[S.grade]=+a.week;return home()}
 if(a.code)return openCode(a.code);
 if(a.gd)return guide(+a.gd);
 if(a.dg)return dgAns(a.dg,b);
 if(a.lo)return lisa(a.lo,b);
 if(a.sw){const p=patOf(scene()),j=+a.sw;if(!G.sw.includes(j))G.sw.push(j);swp(p,j);fx.put();return say(['k',p[4][j][1]])}
 if(a.ci||a.cw||a.cd)return mkSet(a);
 if(a.day)return start(+a.day);
 if(a.tile)return tile(+a.tile,b);
 if(a.ans)return ans(a.ans,b);
 if(a.pick)return pick(+a.pick,b);
 if(a.set){S[a.set]=JSON.parse(a.v);save();return set()}
 if(a.go)go[a.go]()});
st.addEventListener('keydown',e=>{if(e.target.id=='cd'&&e.key=='Enter')return openCode(e.target.value);const t=e.target.closest('[data-put]');if(t&&(e.key=='Enter'||e.key==' ')&&t===e.target){e.preventDefault();put(G.sel,t.dataset.put)}});
addEventListener('keydown',e=>{if(e.key=='Escape'&&$('.md'))go.close()});
const boot=s=>{if(s&&s.G){G=s.G;S.cur=G;go.resume()}else home()};
const hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot)hot.snapshot(()=>({G}));
if(hot&&hot.ready)hot.ready(boot);else boot(hot&&hot.data);
}
