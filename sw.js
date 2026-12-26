/* 찡쌤의 한국어 게임 — 한 번 연 화면과 게임을 기기에 보관해, 인터넷이 끊겨도 다시 열 수 있게 해요.
   화면(html)은 인터넷이 되면 항상 새 것을 먼저 받고, 끊기면 보관본을 써요.
   그림·글꼴·소리 같은 파일은 보관본을 바로 쓰고 뒤에서 새 것으로 바꿔 둬요.
   인쇄용 PDF는 크기가 커서 보관하지 않아요. */
const CACHE='jjing-games-v31';
const CORE=['./','index.html','fonts/fonts.css','play/words.json','fonts/Jua-Regular.woff2','fonts/GowunDodum-Regular.woff2',
'img/box.webp','img/fishing.webp','img/kongi.webp','img/gyuli.webp','img/dali.webp','img/nuri.webp','img/defense.webp','img/ttori.webp','img/songi.webp','img/miri.webp','img/duri.webp','img/byeori.webp','img/mori.webp','img/kori.webp',
'img/box-icon.svg','img/fishing-icon.svg','img/kongi-icon.svg','img/gyuli-icon.svg','img/dali-icon.svg','img/nuri-icon.svg','img/defense-icon.svg','img/ttori-icon.svg','img/songi-icon.svg','img/miri-icon.svg','img/duri-icon.svg','img/byeori-icon.svg','img/mori-icon.svg','img/kori-icon.svg','img/ksl-icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('jjing-games-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function timeout(ms){return new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),ms))}
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(/\.pdf$/i.test(u.pathname))return;
  const isPage=r.mode==='navigate'||r.destination==='document'||r.destination==='iframe'||/\.html?$|\/$/.test(u.pathname);
  if(isPage){
    e.respondWith((async()=>{const c=await caches.open(CACHE);
      try{const res=await Promise.race([fetch(r,{cache:'no-cache'}),timeout(4000)]);if(res&&res.ok)c.put(r,res.clone());return res}
      catch(x){const hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;const f=await fetch(r).catch(()=>null);return f||new Response('<meta charset=utf-8><p style="font:18px sans-serif;padding:24px">인터넷이 끊겨서 이 화면을 열 수 없어요. 이 기기에서 한 번도 열지 않은 화면이에요.</p>',{status:503,headers:{'Content-Type':'text/html;charset=utf-8'}})}})());
    return;
  }
  e.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match(r);
    const net=fetch(r).then(res=>{if(res&&res.ok&&res.type==='basic')c.put(r,res.clone());return res}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}
    const res=await net;return res||new Response('',{status:504})})());
});
