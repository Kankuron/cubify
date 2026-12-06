/* Auto backup (IndexedDB), bulk select actions, Simple/Full mode. */
(function(){
const I=window.__cubIDB;db.bk=Object.assign({every:100,last:0,at:0},db.bk||{});if(db.simple==null)db.simple=0;
const sim=()=>document.body.classList.toggle('simple',!!db.simple);sim();
const fd=t=>new Date(t).toLocaleString(undefined,{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}),M=t=>{const m=$('#bkm');if(m)m.textContent=t};
const snap=()=>({v:1,ts:Date.now(),s:db.s,sess:db.sess||[],trash:db.trash||[]});
async function backup(){if(!I)throw 0;const sn=snap();await I.txs('bk','readwrite',o=>{o.put(JSON.stringify(sn),sn.ts)});
 const ks=(await I.txs('bk','readonly',o=>o.getAllKeys())).sort((a,b)=>a-b),old=ks.slice(0,-3);if(old.length)await I.txs('bk','readwrite',o=>{old.forEach(k=>o.delete(k))});
 db.bk.last=sn.ts;db.bk.at=db.s.length;sv();return sn.ts}
setInterval(()=>{const b=db.bk;if(b.at>db.s.length)b.at=db.s.length;if(b.every&&db.s.length-b.at>=b.every)backup().then(()=>{const l=$('#bkl');if(l)l.textContent='Last backup: '+fd(db.bk.last);bkList()}).catch(()=>{})},4000);
async function applySnap(sn){await backup();db.s=sn.s;db.sess=sn.sess||[];db.trash=sn.trash||[];db.bk.at=db.s.length;sv();render()}
async function toFile(){const sn=snap(),b=new Blob([JSON.stringify(sn)],{type:'application/json'}),n='cubify-backup-'+new Date().toISOString().slice(0,10)+'.json',f=new File([b],n,{type:'application/json'});
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:n});return'Shared.'}}catch(e){if(e&&e.name=='AbortError')return'Cancelled.'}
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();a.remove();return'Download started (if your browser allows downloads).'}
async function bkList(){const h=$('#bkh');if(!h||!I)return;try{const ks=(await I.txs('bk','readonly',o=>o.getAllKeys())).sort((a,b)=>b-a);h.innerHTML=ks.map(k=>`<div class="rec"><span>${fd(k)}</span><button class="btn g" data-bkr="${k}" style="padding:4px 10px;font-size:12px">Restore</button></div>`).join('')}catch(e){}}
function bkCard(){const p=$('#p-set');if(!p)return;const o=$('#bkc');if(o)o.remove();const c=document.createElement('div');c.id='bkc';c.className='c';c.dataset.g='da';c.style.display=(typeof setG!='undefined'&&setG!='da')?'none':'';
 c.innerHTML=`<h3>Auto backup</h3><div class="mu">Copies your solves, sessions and deleted list into on-phone storage (IndexedDB). The last 3 copies are kept.</div><div class="mu" style="margin:8px 0 4px">Back up every N solves</div><div class="pills">${[[0,'Off'],[50,'50'],[100,'100'],[500,'500']].map(x=>`<button data-bke="${x[0]}" class="${db.bk.every==x[0]?'on':''}">${x[1]}</button>`).join('')}</div><div class="mu" id="bkl" style="margin:8px 0">${db.bk.last?'Last backup: '+fd(db.bk.last):'No backup yet.'}</div><div class="row"><button class="btn" data-bka="now">Backup now</button><button class="btn g" data-bka="file">Save as file</button><label class="btn g" style="cursor:pointer">Restore file<input type="file" id="bkf" accept=".json,application/json" hidden></label></div><div class="mu" id="bkm" style="margin-top:6px"></div><div id="bkh"></div>`;
 p.append(c);bkList();$('#bkf').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const sn=JSON.parse(await f.text());if(!Array.isArray(sn.s))throw 0;await applySnap(sn);M('Restored '+db.s.length+' solves from the file.')}catch(x){M('That file is not a Cubify backup.')}}}
const _s=sett;sett=function(){_s.apply(this,arguments);bkCard()};
document.addEventListener('click',async e=>{const t=e.target.closest&&e.target.closest('[data-bke],[data-bka],[data-bkr],[data-sm]');if(!t)return;const d=t.dataset;
 if(d.sm!=null){db.simple=+d.sm;sv();sim();sett();return}
 if(d.bke!=null){db.bk.every=+d.bke;sv();bkCard();return}
 try{if(d.bka=='now'){M('Backing up…');await backup();const l=$('#bkl');if(l)l.textContent='Last backup: '+fd(db.bk.last);M('Backed up '+db.s.length+' solves.');bkList()}
 else if(d.bka=='file')M(await toFile());
 else if(d.bkr){if(t.dataset.arm!='1'){t.dataset.arm='1';t.textContent='Tap again to restore';setTimeout(()=>{t.dataset.arm='';t.textContent='Restore'},4000);return}
  const sn=JSON.parse(await I.txs('bk','readonly',o=>o.get(+d.bkr)));await applySnap(sn);M('Restored '+db.s.length+' solves.');bkList()}}catch(x){M('That did not work. Backups need on-phone storage (IndexedDB).')}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-bk]');sub.sset=sub.sset||new Set();
 if(b){const k=b.dataset.bk,S=sub.sset;
  if(k=='sel'){sub.selm=1;S.clear()}else if(k=='x'){sub.selm=0;S.clear()}
  else if(k=='all'){const v=sub.vis||[];if(S.size>=v.length)S.clear();else v.forEach(i=>S.add(String(i)))}
  else if(S.size){const A=db.s.filter(s=>S.has(String(s.id)));
   if(k=='del'){A.forEach(trashAdd);db.s=db.s.filter(s=>!S.has(String(s.id)));if(S.has(String(last)))last=null}else A.forEach(s=>{s.pen=k=='p2'?2:k=='dnf'?'dnf':0});
   if(typeof devEdit=='function')A.forEach(s=>{try{devEdit(s,k=='del')}catch(x){}});sv();S.clear();render()}
  hist();e.stopPropagation();return}
 if(!sub.selm)return;const r=e.target.closest('#hl [data-sel]');
 if(r){e.stopPropagation();e.preventDefault();const id=r.dataset.sel;sub.sset.has(id)?sub.sset.delete(id):sub.sset.add(id);r.classList.toggle('sx',sub.sset.has(id));const c=document.querySelector('.sbar b');if(c)c.textContent=sub.sset.size+' selected'}},true);
})();
