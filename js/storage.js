/* Storage layer: localStorage stays the fast copy, every write is mirrored to IndexedDB,
   and if the browser wipes localStorage the data is restored before the app starts. */
(function(){
const P=/^(cubify|sb-)/,K='cubify2.v1',S='kv',ls=Storage.prototype,sI=ls.setItem,rI=ls.removeItem;
let dbp=null;const idb=()=>dbp||(dbp=new Promise((res,rej)=>{try{const r=indexedDB.open('cubify-store',2);r.onupgradeneeded=()=>{const d=r.result;['kv','solves','bk'].forEach(n=>{if(!d.objectStoreNames.contains(n))d.createObjectStore(n)})};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}}));
const tx=(m,f)=>idb().then(d=>new Promise((res,rej)=>{const t=d.transaction(S,m),q=f(t.objectStore(S));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)}));
const put=(k,v)=>tx('readwrite',s=>s.put(v,k)).catch(()=>{}),del=k=>tx('readwrite',s=>s.delete(k)).catch(()=>{});
const gI=ls.getItem,sigs=new Map(),sg=s=>s.t+'|'+s.pen+'|'+(s.note||'')+'|'+(s.ses||'')+'|'+s.pz;let chain=Promise.resolve();
const txs=(st,m,f)=>idb().then(d=>new Promise((res,rej)=>{const t=d.transaction(st,m),q=f(t.objectStore(st));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)}));
window.__cubIDB={txs};
function saveSolves(){const blob=JSON.stringify(Object.assign({},db,{s:[]})),ups=[],seen=new Set();
 for(const s of db.s){seen.add(s.id);const g=sg(s);if(sigs.get(s.id)!==g){ups.push(s);sigs.set(s.id,g)}}
 const dels=[];sigs.forEach((_,id)=>{if(!seen.has(id))dels.push(id)});dels.forEach(id=>sigs.delete(id));
 chain=chain.then(()=>txs('solves','readwrite',o=>{ups.forEach(s=>o.put(s,s.id));dels.forEach(id=>o.delete(id));o.put(1,'__meta')})).then(()=>{sI.call(localStorage,K,blob);put(K,blob)}).catch(()=>{window.__sOK=false;sigs.clear();try{sI.call(localStorage,K,JSON.stringify(db))}catch(e){}})}
ls.getItem=function(k){if(this===localStorage&&k===K&&window.__BOOT){const b=window.__BOOT;window.__BOOT=null;return b}return gI.apply(this,arguments)};
async function boot(){const keys=await txs('solves','readonly',o=>o.getAllKeys()),vals=await txs('solves','readonly',o=>o.getAll());let mig=false;const arr=[];
 keys.forEach((k,i)=>{if(k==='__meta')mig=true;else arr.push(vals[i])});
 if(mig)arr.forEach(v=>sigs.set(v.id,sg(v)));
 let b=null;try{const r=gI.call(localStorage,K);b=r&&JSON.parse(r)}catch(e){}
 if(mig){b=b||{};b.s=arr}else if(!b&&arr.length)b={s:arr};
 if(b)window.__BOOT=JSON.stringify(b);window.__sOK=true}
ls.setItem=function(k,v){if(this===localStorage&&k===K&&window.__sOK&&typeof db!='undefined'&&db&&Array.isArray(db.s)){saveSolves();return}let err;try{sI.call(this,k,v)}catch(x){err=x}if(this===localStorage&&P.test(k))put(k,String(v));if(err)throw err};
ls.removeItem=function(k){rI.call(this,k);if(this===localStorage&&P.test(k))del(k)};
async function restore(){
 if(localStorage.getItem(K)===null){const keys=await tx('readonly',s=>s.getAllKeys()),vals=await tx('readonly',s=>s.getAll());keys.forEach((k,i)=>{try{sI.call(localStorage,k,vals[i])}catch(e){}})}
 else Object.keys(localStorage).filter(k=>P.test(k)).forEach(k=>put(k,localStorage.getItem(k)))}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
const sp=document.getElementById('splash');if(sp)sp.addEventListener('click',()=>sp.remove());
Promise.resolve().then(restore).catch(()=>{}).then(boot).catch(()=>{}).then(()=>{for(const n of ["app", "account", "profile", "extras", "flat", "times", "bar", "goals", "tools", "algsets", "more", "social"]){const e=document.createElement('script');e.src='js/'+n+'.js';e.async=false;document.body.appendChild(e)}});
})();
