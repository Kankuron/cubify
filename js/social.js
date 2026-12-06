(function(){
/* Alg drill + case filters, 5-solve battles, chat with report/block. */
// ---------- 4 + 5: filters and drill ----------
const mine=()=>sub.a=='Corners'||sub.a=='ZBLL',ST=['New','Learning','Learned'];
const P=n=>db.ap[n]||{s:0,t:[]},avgT=n=>{const t=P(n).t;return t.length?t.reduce((a,b)=>a+b,0)/t.length:null};
const over=n=>{const tg=db.at[sub.a+'/'+sub.b],a=avgT(n);return!!tg&&a!=null&&a>tg*1000};
let flt='all',q='';
const match=n=>(flt=='all'||(flt=='over'?over(n):P(n).s==+flt))&&n.toLowerCase().includes(q.toLowerCase());
const apply2=()=>{const L=ALG[sub.a][sub.b];let k=0;document.querySelectorAll('#ag [data-alg]').forEach(el=>{const ok=match(L[el.dataset.alg][0]);el.style.display=ok?'':'none';if(ok)k++});const c=$('#fcnt');if(c)c.textContent=k+' shown'};
const _algs=algs;
algs=function(){_algs();if(!mine())return;
 const h=document.createElement('div');h.className='c';h.style.gridColumn='1/-1';
 h.innerHTML=`<input type="text" id="aq" placeholder="Search case, e.g. T 12" value="${esc(q)}" style="width:100%;margin-bottom:6px"><div class="row">${[['all','All'],['0','New'],['1','Learning'],['2','Learned'],['over','Slower than target']].map(f=>`<button class="btn${flt==f[0]?'':' g'}" data-f="${f[0]}">${f[1]}</button>`).join('')}</div><div class="row" style="margin-top:8px"><button class="btn" id="drl">Drill</button><span class="mu" id="fcnt"></span></div>`;
 $('#ag').prepend(h);
 h.querySelector('#aq').oninput=e=>{q=e.target.value;apply2()};
 h.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{flt=b.dataset.f;algs()});
 h.querySelector('#drl').onclick=()=>drill();apply2()};
const inv=a=>a.split(/\s+/).reverse().map(t=>/2'?$/.test(t)?t.replace(/'$/,''):t.endsWith("'")?t.slice(0,-1):t+"'").join(' ');
function drill(lastName){
 const L=ALG[sub.a][sub.b];
 // with the "All" filter, drill the Learning list; otherwise drill whatever the filter shows
 let pool=L.filter(x=>flt=='all'&&!q?P(x[0]).s==1:match(x[0]));
 $('#md').classList.add('on','sm');
 if(!pool.length){$('#mc').innerHTML='<h3>Drill</h3><div class="mu">No cases to drill. Mark some as Learning, or pick another filter.</div><button class="btn g" id="dcl">Close</button>';$('#dcl').onclick=closeS;return}
 if(pool.length>1)pool=pool.filter(x=>x[0]!=lastName);
 // slower cases come up more often; untimed cases count as the slowest
 const slow=Math.max(3000,...pool.map(x=>avgT(x[0])||0)),w=pool.map(x=>Math.pow((avgT(x[0])||slow)/1000,2));
 let r=Math.random()*w.reduce((a,b)=>a+b,0),i=0;while(i<pool.length-1&&(r-=w[i])>0)i++;
 const[name,alg]=pool[i],auf=['','U','U2',"U'"][Math.floor(Math.random()*4)],setup=(inv(alg)+' '+auf).trim();
 $('#mc').innerHTML=`<h3>Drill <span class="mu">${pool.length} cases</span></h3><div class="mu">Set up from a solved cube (white top, green front):</div><div style="font-weight:600;margin:6px 0">${esc(setup)}</div><button class="btn" id="dgo2" style="width:100%;padding:22px">Start</button><div id="dres" style="margin:8px 0"></div><div class="row" style="justify-content:center"><button class="btn g" id="dnx">Skip</button><button class="btn g" id="dcl">Close</button></div>`;
 let t0=0,iv=0;const go=$('#dgo2');
 go.onclick=()=>{if(!t0){t0=performance.now();go.textContent='Stop';iv=setInterval(()=>{if(!document.body.contains(go)){clearInterval(iv);return}go.textContent='Stop · '+((performance.now()-t0)/1000).toFixed(1)},100);return}
  clearInterval(iv);const ms=Math.round(performance.now()-t0),p=P(name);p.t=p.t.concat(ms).slice(-12);p.best=Math.min(p.best||ms,ms);if(!p.s)p.s=1;db.ap[name]=p;sv();
  go.disabled=true;go.textContent=(ms/1000).toFixed(2)+'s';$('#dnx').textContent='Next case';$('#dres').innerHTML=`<b>${esc(name)}</b><div>${esc(alg)}</div>`;algs()};
 $('#dnx').onclick=()=>{clearInterval(iv);drill(name)};$('#dcl').onclick=()=>{clearInterval(iv);closeS()}}
// ---------- shared ----------
const rpc=async(f,a)=>{const c=sbInit();if(!c)throw new Error('Cannot reach the server.');const r=await c.rpc(f,a);if(r.error)throw r.error;return r.data};
const err=e=>(e&&e.message)||String(e);
const goTab=t=>{const b=document.querySelector('#tabs button[data-t="'+t+'"]');if(b)b.click()};
const EV=['2x2','3x3','4x4','5x5','pyra','skewb'];
const host=$('#p-lb')||document.querySelector('section.p:last-of-type');
const box=document.createElement('div');host.prepend(box);
// the leaderboard redraws the whole tab, so put the Battle and Chat cards back each time
const _lbView=lbView;lbView=function(){const r=_lbView.apply(this,arguments);host.prepend(box);paintB();return r};
box.innerHTML=`<div class="c"><h3>Battle</h3><div class="mu">Five solves, same scrambles, best Ao5 wins. Share the room code with friends.</div><div class="row" style="margin-top:6px"><select id="bev">${EV.map(e=>`<option value="${e}"${e=='3x3'?' selected':''}>${PN[e]}</option>`).join('')}</select><button class="btn" id="bnew">Create</button><input type="text" id="bcode" placeholder="Code" maxlength="6" autocapitalize="characters" style="width:90px"><button class="btn g" id="bjoin">Join</button></div><div id="bst"></div></div>
<div class="c"><h3>Chat <span class="mu" id="crm"></span></h3><div class="mu">Be kind. Don't share personal details.</div><div id="clist" style="max-height:260px;overflow:auto;margin:6px 0"></div><div class="row" style="flex-wrap:nowrap"><input type="text" id="cin" maxlength="200" placeholder="Message" style="flex:1"><button class="btn" id="csend">Send</button></div><div class="mu" id="cmsg"></div><button class="btn g" id="cglob" style="display:none">Back to global chat</button></div>`;
// ---------- battles ----------
let code=db.bcode||'',state=null,pend=null,bmsg='',busy=false;
const fm=v=>v==null?'DNF':fmt(v);
function paintB(){const el=$('#bst');if(!el)return;if(!code){el.innerHTML=bmsg?`<div>${esc(bmsg)}</div>`:'';return}
 let h=`<div style="margin:8px 0">Room <b>${esc(code)}</b>${state?' · '+esc(PN[state.pz]):''}</div>`;
 if(state){h+=state.players.map(p=>`<div class="dr"><span>${esc(p.username||'player')}${p.me?' (you)':''}</span><b>${p.count<5?p.count+'/5':state.my_count<5?'finished':fm(p.ao5)}</b></div>`).join('');
  if(state.my_count<5&&!pend)h+=`<button class="btn" id="bsolve">Solve ${state.my_count+1} of 5</button> `}
 if(pend&&pend.code==code)h+=`<div style="margin:8px 0">Your time: <b>${fmt(pend.ms)}</b></div><button class="btn" data-pen="0">OK</button> <button class="btn g" data-pen="2">+2</button> <button class="btn g" data-pen="-1">DNF</button> `;
 el.innerHTML=h+`<button class="btn g" id="bleave">Leave room</button>${bmsg?`<div class="mu">${esc(bmsg)}</div>`:''}`}
async function loadB(){if(!code)return paintB();try{state=await rpc('battle_state',{p_code:code});bmsg=''}catch(e){bmsg=err(e)}paintB()}
async function enter(f,a){try{const c=await rpc(f,a);code=db.bcode=c;state=null;pend=null;bmsg='';room=c;lastC='';sv();await loadB();loadC()}catch(e){bmsg=err(e);paintB()}}
async function solve(){if(busy)return;busy=true;
 try{const r=await rpc('battle_next',{p_code:code}),scr=[];scr[r.idx]=r.scramble;
  db.da.cur={pz:r.pz,scr,sol:Array.from({length:r.idx},()=>({t:0,pen:0,scr:'(sent)'})),battle:code};db.pz=r.pz;sv();goTab('daily');daily()}
 catch(e){bmsg=err(e);paintB()}busy=false}
const _daily=daily;
daily=function(){_daily();const c=db.da.cur;if(!c||!c.battle)return;const t=$('#dc .mu');if(t)t.textContent='BATTLE '+c.battle+' · SOLVE '+(c.sol.length+1)+' OF 5';
 // earlier times live on the server, so hide the placeholders
 document.querySelectorAll('#dc .c .dr').forEach(r=>{if(r.textContent.includes('(sent)'))r.remove()})};
const _dstop=dstop;
dstop=function(t){const c=db.da.cur;if(!c||!c.battle)return _dstop(t);db.da.cur=null;pend={code:c.battle,ms:Math.round(t)};sv();goTab('lb');paintB()};
async function submit(pen){if(busy||!pend)return;busy=true;try{await rpc('battle_submit',{p_code:pend.code,p_ms:pend.ms,p_pen:pen});pend=null;await loadB()}catch(e){bmsg=err(e);paintB()}busy=false}
// ---------- chat ----------
let room=code||'global',lastC='';
async function loadC(){const el=$('#clist');if(!el)return;$('#crm').textContent=room=='global'?'· Global':'· Room '+room;$('#cglob').style.display=room=='global'?'none':'';
 try{const L=await rpc('chat_list',{p_room:room}),key=room+JSON.stringify(L);if(key==lastC)return;lastC=key;
  el.innerHTML=L.length?L.map(m=>`<div style="margin:4px 0"><b>${esc(m.username||'player')}</b> ${esc(m.body)} <small class="mu">${new Date(m.created_at).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</small> ${m.mine?`<a href="#" data-del="${m.id}">delete</a>`:`<a href="#" data-rep="${m.id}">report</a> <a href="#" data-blk="${m.id}">block</a>`}</div>`).join(''):'<div class="mu">No messages yet.</div>';
  el.scrollTop=el.scrollHeight;$('#cmsg').textContent=''}catch(e){$('#cmsg').textContent=err(e)}}
async function send(){const i=$('#cin'),b=i.value.trim();if(!b)return;try{await rpc('chat_send',{p_room:room,p_body:b});i.value='';await loadC()}catch(e){$('#cmsg').textContent=err(e)}}
box.addEventListener('click',async e=>{const t=e.target.closest('button,a');if(!t)return;const d=t.dataset;
 if(t.tagName=='A')e.preventDefault();
 if(t.id=='bnew')return enter('battle_create',{p_pz:$('#bev').value});
 if(t.id=='bjoin')return enter('battle_join',{p_code:$('#bcode').value.trim().toUpperCase()});
 if(t.id=='bsolve')return solve();
 if(d.pen!=null)return submit(+d.pen);
 if(t.id=='bleave'){code=db.bcode='';state=null;pend=null;bmsg='';room='global';lastC='';sv();paintB();return loadC()}
 if(t.id=='cglob'){room='global';lastC='';return loadC()}
 if(t.id=='csend')return send();
 try{if(d.del){await rpc('chat_delete',{p_id:+d.del});await loadC()}
  if(d.rep){await rpc('chat_report',{p_id:+d.rep});$('#cmsg').textContent='Reported. Thank you.'}
  if(d.blk&&confirm('Hide all messages from this player?')){await rpc('chat_block',{p_id:+d.blk});await loadC()}}catch(x){$('#cmsg').textContent=err(x)}});
$('#cin').addEventListener('keydown',e=>{if(e.key=='Enter')send()});
// refresh only while the Online tab is open and the app is visible
let was=false;setInterval(()=>{const on=tab=='lb'&&!document.hidden;if(on&&!was){loadB();loadC()}was=on},500);
setInterval(()=>{if(tab=='lb'&&!document.hidden){loadC();if(!pend)loadB()}},5000);
if(db.da.cur&&db.da.cur.battle){db.da.cur=null;sv()}
})();
