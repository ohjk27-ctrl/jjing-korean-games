const SITE=require('path').resolve(__dirname,'../..');
const fs=require('fs'),t=fs.readFileSync(SITE+'/index.html','utf8');
function grab(n){const i=t.indexOf('const '+n+'=');if(i<0)return null;let j=i+7+n.length,d=0,q=null,k=j;for(;k<t.length;k++){const c=t[k];if(q){if(c=='\\')k++;else if(c==q)q=null;continue}if(c=="'"||c=='"'||c=='`'){q=c;continue}if(t.startsWith('/*',k)){k=t.indexOf('*/',k)+1;continue}if('[{('.includes(c))d++;if(']})'.includes(c)){d--;if(!d){k++;break}}}return t.slice(j,k)}
const o={};for(const n of ['SECT','TG','SHEET','G','TGT','SUP','LV','ALL3','STD']){const s=grab(n);if(s)try{o[n]=new Function('ALL3','return '+s)(o.ALL3||['초급','중급','고급'])}catch(e){console.log(n,e.message)}}
const ids=o.SECT.t.flatMap(s=>s[2]);const r={sect:o.SECT.t,tg:o.TG,sheet:o.SHEET,tgt:o.TGT,sup:o.SUP,g:ids.map(i=>o.G.find(g=>g.id===i))};fs.writeFileSync('gd.json',JSON.stringify(r,null,1));
for(const g of r.g)console.log(g.id,g.facts.length,g.learn.length,g.steps.length,g.tips.length,'|',r.sheet[g.id][1]);console.log(JSON.stringify(r.g[8]).slice(0,3300));
let i=t.indexOf("{id:'mongi',title");console.log(t.slice(i,i+420));for(const w of ['12가지','11가지 게임'])console.log(w,t.split(w).length-1)
