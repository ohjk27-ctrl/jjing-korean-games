const SITE=require('path').resolve(__dirname,'../..');
const fs=require('fs'),R=SITE+'/',t=fs.readFileSync(R+'index.html','utf8');
function grab(t,n){const i=t.indexOf('const '+n+'=');let k=i+7+n.length,j=k,d=0,q=null;for(;k<t.length;k++){const c=t[k];if(q){if(c=='\\')k++;else if(c==q)q=null;continue}if(c=="'"||c=='"'||c=='`'){q=c;continue}if(t.startsWith('/*',k)){k=t.indexOf('*/',k)+1;continue}if('[{('.includes(c))d++;if(']})'.includes(c)){d--;if(!d){k++;break}}}return t.slice(j,k)}
const ev=s=>new Function('return '+s)();
const BGI=ev(grab(t,'BGI')),SECT=ev(grab(t,'SECT'));let g=grab(t,'G');const G=new Function('ALL3','return '+g)([]);
const BG=ev(grab(t,'BG'));const D={};for(const b of BG){const h=fs.readFileSync(R+`play/box/games/${b[0]}/index.html`,'utf8');D[b[0]]=ev(grab(h,'D'))}
fs.writeFileSync('bd.json',JSON.stringify({BGI,SECT,BG,G:G.filter(x=>['byeori','mori'].includes(x.id)),D}));
console.log(JSON.stringify(BGI.school,null,0));console.log('---mart',JSON.stringify(BGI.mart));
const d=D.school;console.log(Object.keys(d));for(const k in d)console.log(k,JSON.stringify(d[k]).slice(0,700));
for(const x of G.filter(x=>['byeori','mori'].includes(x.id)))console.log('\n',JSON.stringify(x));
