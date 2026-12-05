/* Profile (top-left) and Options (top-right) windows: one card shell with open/close animation and background scroll lock. */
const PFE=['🧊','🔥','⚡','🚀','🐱','🦊','🐼','🐸','👑','🎯','🌈','💎'],PFC=['#ffd21f','#ff6b6b','#4dabf7','#51cf66','#cc5de8','#ff922b','#22b8cf','#f783ac'];
const OPT=[['timer','⏱️','Timer','#7c5cff,#5b8cff'],['hist','📜','Times','#19c37d,#0fa3a0'],['stats','📊','Analytics','#ff9f1a,#ff5a36'],['daily','📅','Daily Ao5','#ec4899,#a855f7'],['algs','🧠','Training','#f43f8e,#a855f7'],['lb','🌐','Online','#0ea5e9,#2563eb'],['set','⚙️','Settings','#3b82f6,#6366f1'],['bg','🖼️','Backgrounds','#f59e0b,#f97316'],['bak','⬇️','Import / Export','#7c6fd6,#6a5acd'],['pf','👤','Profile','#8b5cf6,#d946ef']];
const TT={timer:'Timer',hist:'Times',stats:'Analytics',daily:'Daily Ao5',algs:'Training',lb:'Online',set:'Settings'},pfTtl=()=>{const t=$('#ttl');if(t)t.textContent=TT[tab]||''};
if(db.th&&db.th.bg=='#0b3a8f'){db.th.bg='#05070d';sv();theme()}
db.pf=Object.assign({e:'🧊',c:'#ffd21f',b:'',w:'',m:'3x3',img:''},db.pf||{});
if(window.__sample&&!db.pf.img&&!db.pf.nos)db.pf.img=window.__sample;
let pfT={},pfTab='p';const lbP={};
const pfOk=u=>/^(data:image\/|https:\/\/hfwlkfjjrprornmvznjr\.supabase\.co\/)/.test(u||''),pfClean=u=>pfOk(u)?u.replace(/["'<>\s]/g,''):'';
const pfAv=(e,c,img)=>`<span class="pfa" style="background:${esc(c||'#ffd21f')}">${pfOk(img)?`<img src="${pfClean(img)}" alt="">`:esc(e||'🧊')}</span>`;
const pfBtn=()=>{const b=$('#pfb');if(b)b.innerHTML=pfAv(db.pf.e,db.pf.c,db.pf.img)};
function pfClose(now){const o=$('#pfo');if(!o||o.dataset.c)return;const end=()=>{o.remove();if(!$('#pfo')){document.documentElement.classList.remove('pfl');document.body.classList.remove('pfl')}},w=o.firstElementChild;
 if(now||!w||!w.animate)return end();o.dataset.c=1;const ox=o.classList.contains('r')?12:-12;o.animate([{opacity:1},{opacity:0}],{duration:280,easing:'ease',fill:'forwards'});
 w.animate([{opacity:1,transform:'none'},{opacity:0,transform:`translate(${ox}px,-18px) scale(.4)`}],{duration:300,easing:'cubic-bezier(.4,0,.6,1)',fill:'forwards'}).onfinish=end;setTimeout(()=>{if(o.isConnected)end()},700)}
function pfShell(cls,inner){pfClose(1);const o=document.createElement('div');o.id='pfo';o.className=cls||'';o.innerHTML=`<div class="pfw" role="dialog" aria-modal="true">${inner}</div>`;document.body.appendChild(o);document.documentElement.classList.add('pfl');document.body.classList.add('pfl');return o}
const pfHead=h=>`<div class="pfhd">${h}<button class="btn g" id="pfx" aria-label="Close">✕</button></div>`;
function pfPrev(){const h=$('#pfhero');if(!h)return;
 h.innerHTML=pfAv(pfT.e,pfT.c,pfT.img)+`<div class="pfhb"><button class="btn g" type="button" id="pfph">📷 ${pfT.img?'Change photo':'Add photo'}</button>${pfT.img?'<button class="btn g" type="button" id="pfrm">Remove</button>':''}</div>`;
 h.style.setProperty('--himg',pfOk(pfT.img)?`url("${pfClean(pfT.img)}")`:'none');$('#pfsty').hidden=!!pfT.img;
 document.querySelectorAll('#pfe button').forEach(b=>b.classList.toggle('on',b.dataset.e==pfT.e));document.querySelectorAll('#pfc button').forEach(b=>b.classList.toggle('on',b.dataset.c==pfT.c))}
function pfTabs(){if(!$('#pft'))return;
 if(db.sbs&&(pfTab=='in'||pfTab=='up'))pfTab='acct';if(!db.sbs&&pfTab=='acct')pfTab='in';
 const L=db.sbs?[['p','Profile'],['acct','Account']]:[['p','Profile'],['in','Log in'],['up','Create account']];
 $('#pft').innerHTML=L.map(x=>`<button type="button" data-pt="${x[0]}" class="${x[0]==pfTab?'on':''}">${x[1]}</button>`).join('');
 $('#pfprof').hidden=pfTab!='p';$('#pfo #acc').hidden=pfTab=='p'}
function pfGo(t){pfTab=t;if(t=='in'||t=='up'){accMode=t;accStage=0;accMsg=''}pfTabs();if(t!='p')accRender()}
function pfOpen(){const p=db.pf;pfT={e:p.e,c:p.c,img:p.img};pfTab='p';
 pfShell('',pfHead('<div class="pft" id="pft"></div>')+`<div id="pfprof"><div class="pfhero" id="pfhero"></div><input type="file" id="pff" accept="image/*" hidden>
<div id="pfsty"><div class="pfg" id="pfe">${PFE.map(x=>`<button type="button" data-e="${x}">${x}</button>`).join('')}</div><div class="pfg" id="pfc">${PFC.map(x=>`<button type="button" data-c="${x}" style="background:${x}" aria-label="Color ${x}"></button>`).join('')}</div></div>
<label>Display name<input type="text" id="pfn" maxlength="24" value="${esc(db.nm||'')}"></label><label>About you<input type="text" id="pfbio" maxlength="120" value="${esc(p.b)}"></label>
<div class="pf2"><label>WCA ID (optional)<input type="text" id="pfw" maxlength="10" value="${esc(p.w)}" placeholder="2018ABCD01" autocapitalize="characters"></label><label>Main event<select id="pfm">${Object.keys(PN).map(k=>`<option value="${esc(k)}"${p.m==k?' selected':''}>${esc(PN[k])}</option>`).join('')}</select></label></div>
<label class="row" style="justify-content:space-between;margin-top:10px">Show my profile on the leaderboard<input type="checkbox" id="pfpub"${p.pub===false?'':' checked'}></label><div class="mu" style="font-size:11px">Off hides your photo, bio, WCA ID and main event. Your name and times still appear.</div><div class="row" style="margin:10px 0 0"><button class="btn" id="pfs">Save profile</button><span class="mu" id="pfmsg"></span></div></div><div class="c" id="acc" hidden></div>`);pfPrev();pfTabs()}
function opOpen(){const n=db.s.filter(s=>s.pz==db.pz).length;pfShell('r',`<div class="pfhd"><span class="logo"><svg viewBox="0 0 32 32" width="26" height="26"><path d="M16 3l11 6v14l-11 6-11-6V9z" fill="#7c5cff"/><path d="M16 3l11 6-11 6-11-6z" fill="#c4b5fd"/><path d="M16 15v14l-11-6V9z" fill="#5b8cff"/></svg></span><div class="pftt"><small>OPTIONS</small><b>Cubify</b></div><button class="btn g" id="pfx" aria-label="Close">✕</button></div><div class="chips"><span>Version <b>14</b></span><span>Event <b>${esc(PN[db.pz])}</b></span><span>Solves <b>${n}</b></span></div><div class="opg">`+OPT.map(o=>`<button type="button" class="opt" data-o="${o[0]}" style="--a:${o[3].split(',')[0]};--b:${o[3].split(',')[1]}"><i>${o[1]}</i>${o[2]}</button>`).join('')+'</div><div class="cred">Credits: made by @jungmaku</div>')}
function opGo(k){pfClose();setTimeout(()=>{if(k=='pf')return pfOpen();const t=k=='bg'||k=='bak'?'set':k,b=document.querySelector('#tabs button[data-t="'+t+'"]');if(b)b.click();
 if(t=='set'&&k!='set')setTimeout(()=>{const c=[...document.querySelectorAll('#p-set .c')].find(c=>new RegExp(k=='bg'?'background':'export|backup|import','i').test((c.querySelector('h3')||{}).textContent||''));if(c)c.scrollIntoView({behavior:'smooth',block:'start'})},420)},340)}
function pfPhoto(f){const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{const s=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=256;c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,256,256);URL.revokeObjectURL(u);pfT.img=c.toDataURL('image/jpeg',.82);pfPrev()};im.onerror=()=>{$('#pfmsg').textContent='Could not read that image.'};im.src=u}
const pfBlob=d=>new Promise(r=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=c.height=256;c.getContext('2d').drawImage(i,0,0,256,256);c.toBlob(r,'image/jpeg',.82)};i.src=d});
async function pfPush(){const off='Saved on this phone. Log in to show your profile to others.';if(!db.sbs)return off;
 try{const c=sbInit(),u=c&&(await c.auth.getUser()).data.user;if(!u)return off;const p=db.pf;let url=p.url||'';
  const H=p.pub===false;if(H){if(url){try{await c.storage.from('avatars').remove([u.id+'/a.jpg'])}catch(e){}}url='';p.url=''}
  if(!H&&p.img&&(p.fresh||!url)){const path=u.id+'/a.jpg',up=await c.storage.from('avatars').upload(path,await pfBlob(p.img),{upsert:true,contentType:'image/jpeg'});if(up.error)throw up.error;url=c.storage.from('avatars').getPublicUrl(path).data.publicUrl+'?v='+Date.now();p.fresh=0}
  if(!p.img||H)url='';p.url=url;const r=await c.rpc('update_profile',{p_avatar:url,p_bio:H?'':p.b,p_wca:H?'':p.w,p_event:H?'3x3':p.m,p_emoji:H?'\u{1F9CA}':p.e,p_color:H?'#ffd21f':p.c});if(r.error)throw r.error;sv();return H?'Saved. Your profile is hidden from the leaderboard.':'Saved. Others can see your profile.'}
 catch(x){return 'Saved on this phone. Sharing failed: '+(x.message||x)}}
async function lbProf(c,ids){try{const r=await c.from('profiles').select('user_id,username,avatar_url,emoji,color,bio,wca_id,main_event').in('user_id',ids);(r.data||[]).forEach(p=>lbP[p.user_id]=p)}catch(e){}}
const lbAv=id=>{const p=lbP[id]||{};return `<button class="lbav" data-u="${esc(id)}" aria-label="View profile">${pfAv(p.emoji,p.color,p.avatar_url)}</button>`};
function pfView(id){const p=lbP[id]||{};pfShell('',pfHead('<h3 class="pfttl">Cuber profile</h3>')+`<div class="pfhero" id="pfvh">${pfAv(p.emoji,p.color,p.avatar_url)}<div class="pfhb"><b>${esc(p.username||'Cuber')}</b><span class="mu">${esc(PN[p.main_event]||'')}</span></div></div><div class="mu" style="margin:10px 0 2px">3×3 stats</div><div class="hchips" id="pfst"><span>Best single<b>…</b></span><span>Best Ao5<b>…</b></span><span>Mean<b>…</b></span></div>${p.bio?`<p style="margin:10px 0 0">${esc(p.bio)}</p>`:'<p class="mu">No bio yet.</p>'}${/^\d{4}[A-Z]{4}\d{2}$/.test(p.wca_id||'')?`<p><a href="https://www.worldcubeassociation.org/persons/${p.wca_id}" target="_blank" rel="noopener" style="color:inherit">WCA ID ${p.wca_id}</a></p>`:''}`);
 $('#pfvh').style.setProperty('--himg',pfOk(p.avatar_url)?`url("${pfClean(p.avatar_url)}")`:'none');pfStats(id)}
async function pfStats(id){const c=sbInit(),el=$('#pfst');if(!c||!el)return;let r;try{r=await c.from('cubify_lb').select('single_ms,ao5_ms,ao12_ms,mean_ms,solves').eq('user_id',id).eq('pz','3x3').maybeSingle();if(r.error)r=await c.from('cubify_lb').select('single_ms,ao5_ms,ao12_ms').eq('user_id',id).eq('pz','3x3').maybeSingle()}catch(e){r={}}
 const d=r.data,f=v=>v==null?'–':fmt(v);if(!$('#pfst'))return;$('#pfst').innerHTML=d?`<span>Best single<b>${f(d.single_ms)}</b></span><span>Best Ao5<b>${f(d.ao5_ms)}</b></span><span>Mean<b>${f(d.mean_ms)}</b></span>`+(d.solves||d.ao12_ms?`<div class="mu" style="width:100%">${d.solves?d.solves+' solves':''}${d.solves&&d.ao12_ms?' · ':''}${d.ao12_ms?'best Ao12 '+f(d.ao12_ms):''}</div>`:''):'<span>No ranked 3×3 solves yet</span>'}
document.addEventListener('click',e=>{
 const t=e.target;if(t.id=='pfo'||t.closest&&t.closest('#pfx'))return pfClose();
 const u=t.closest&&t.closest('#lbx [data-u]');if(u)return pfView(u.dataset.u);
 const b=t.closest&&t.closest('#pfo button');if(!b)return;
 if(b.dataset.o)opGo(b.dataset.o);else if(b.dataset.pt)pfGo(b.dataset.pt);else if(b.dataset.e){pfT.e=b.dataset.e;pfPrev()}else if(b.dataset.c){pfT.c=b.dataset.c;pfPrev()}
 else if(b.id=='pfph')$('#pff').click();else if(b.id=='pfrm'){pfT.img='';pfPrev()}
 else if(b.id=='pfs'){const m=x=>{const q=$('#pfmsg');if(q)q.textContent=x},w=$('#pfw').value.trim().toUpperCase();
  if(w&&!/^\d{4}[A-Z]{4}\d{2}$/.test(w))return m('WCA ID looks like 2018ABCD01.');
  const fr=pfT.img&&pfT.img!==db.pf.img?1:db.pf.fresh||0;db.nm=$('#pfn').value.trim().slice(0,24);
  db.pf={pub:($('#pfpub')||{checked:true}).checked,e:pfT.e,c:pfT.c,b:$('#pfbio').value.trim().slice(0,120),w,m:$('#pfm').value,img:pfT.img||'',url:db.pf.url||'',nos:pfT.img?0:1,fresh:fr};sv();pfBtn();m('Saved.');pfPush().then(m);if(db.sbs)sbSync()}});
document.addEventListener('change',e=>{if(e.target.id=='pff'&&e.target.files[0])pfPhoto(e.target.files[0])});
addEventListener('keydown',e=>{if(e.key=='Escape')pfClose()});
(function(){const n=$('#tabs'),mk=(id,l,f)=>{const b=document.createElement('button');b.id=id;b.setAttribute('aria-label',l);b.addEventListener('click',e=>{e.stopPropagation();f()});return b};
 n.prepend(mk('pfb','Profile and account',pfOpen));const o=mk('opb','Options',opOpen);o.innerHTML='<span class="pfa">▦</span>';const t=document.createElement('span');t.id='ttl';n.append(t,o);pfBtn();n.addEventListener('click',()=>setTimeout(pfTtl,0));pfTtl()})();
const _ar=accRender;accRender=async function(){await _ar();pfTabs()};
const _sy2=sbSync;sbSync=async function(){const r=await _sy2();pfBtn();accRender();return r};
