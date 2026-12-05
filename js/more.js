(function(){
/* Alg trainer sets with progress + target time, flat nets for Pyraminx/Skewb, server-checked Daily. */
const D=window.__ALGSETS;
// ---------- 10: CMLL, COLL, ZBLL ----------
const coll=D.coll.map(c=>['COLL '+c[0],c[2],c[1]]);
const cp=[['CMLL O adjacent',"R U R' U' R' F R2 U' R' U' R U R' F'",'O'],['CMLL O diagonal',"F R U' R' U' R U R' F' R U R' U' R' F R F'",'O']];
ALG['Corners']={'COLL (40)':coll,'CMLL (42)':cp.concat(coll.map(x=>[x[0].replace('COLL','CMLL'),x[1],x[2]]))};
const ZN={t:'T',u:'U',l:'L',h:'H',pi:'Pi',s:'Sune',as:'Anti-Sune'};ALG['ZBLL']={};
for(const g in ZN){const L=D.zbll.filter(c=>c[1]==g).map(c=>[c[0],c[2],ZN[g]]);ALG['ZBLL'][ZN[g]+' ('+L.length+')']=L}
const mine=()=>sub.a=='Corners'||sub.a=='ZBLL';
db.ap=db.ap||{};db.at=db.at||{};
const ST=['New','Learning','Learned'],setKey=()=>sub.a+'/'+sub.b,caseKey=n=>n; // CMLL and COLL names differ, so progress is separate
const prog=n=>db.ap[caseKey(n)]||{s:0,t:[]};
const avgT=p=>p.t.length?p.t.reduce((a,b)=>a+b,0)/p.t.length:null;
const _cv=cardView;
cardView=function(alg){if(!mine())return _cv(alg);const cm=sub.b.startsWith('CMLL');
 // top view, yellow shown wherever the yellow sticker is; CMLL greys out the edges it ignores
 const st=caseOf(alg,false);let o='<rect x="-1.62" y="-1.62" width="3.24" height="3.24" rx=".12" fill="#1a1a1a"/>';
 for(const e of st){if(e.p[1]<1)continue;const x=e.p[0],z=e.p[2],n=e.n;let r;
  if(n[1]==1)r=[x-.46,z-.46,.92,.92];else if(n[0])r=[x+n[0]*.74-.14,z-.46,.28,.92];else if(n[2])r=[x-.46,z+n[2]*.74-.14,.92,.28];else continue;
  const edge=e.p.filter(v=>v).length==2,f=cm&&edge?'#555':e.c=='y1'?'#ffd500':COL[e.c];
  o+=`<rect x="${r[0].toFixed(2)}" y="${r[1].toFixed(2)}" width="${r[2]}" height="${r[3]}" rx=".07" fill="${f}"/>`}
 return'<svg viewBox="-2.1 -2.1 4.2 4.2">'+o+'</svg>'};
const _algs=algs;
algs=function(){_algs();if(!mine())return;
 const L=ALG[sub.a][sub.b],k=setKey(),tg=db.at[k],done=L.filter(x=>prog(x[0]).s==2).length,ing=L.filter(x=>prog(x[0]).s==1).length;
 document.querySelectorAll('#ag [data-alg]').forEach(el=>{const p=prog(L[el.dataset.alg][0]),a=avgT(p);
  if(!p.s&&a==null)return;const m=document.createElement('small');
  m.style.color=p.s==2?'#2f9e44':p.s==1?'#f08c00':'';m.textContent=ST[p.s]+(a==null?'':' · '+(a/1000).toFixed(2)+'s'+(tg&&a<=tg*1000?' ✓':''));el.appendChild(m)});
 const h=document.createElement('div');h.className='c';h.style.gridColumn='1/-1';
 h.innerHTML=`<b>${done}/${L.length} learned</b> · ${ing} learning<div class="bar" style="width:${Math.max(1,done/L.length*100)}%;margin:6px 0"></div><label class="mu">Target time for this set (seconds) <input type="number" id="atg" min="0.5" step="0.1" value="${tg||''}" style="width:80px"></label>`;
 $('#ag').prepend(h);
 $('#atg').onchange=e=>{const v=parseFloat(e.target.value);if(v>0)db.at[k]=v;else delete db.at[k];sv();algs()}};
const _open=openAlg;
openAlg=function(name,alg,tag){_open(name,alg,tag);if(!mine())return;
 const key=caseKey(name),box=document.createElement('div');box.style.marginTop='10px';$('#mc').appendChild(box);let t0=0,iv=0;
 const draw2=()=>{const p=prog(name),a=avgT(p),tg=db.at[setKey()];
  box.innerHTML=`<div class="row" style="justify-content:center">${ST.map((s,i)=>`<button class="btn${p.s==i?'':' g'}" data-st="${i}">${s}</button>`).join('')}</div><button class="btn" id="atm" style="width:100%;margin-top:8px">Start timing this case</button><div class="mu">${a==null?'No times yet':'Average of last '+p.t.length+': '+(a/1000).toFixed(2)+'s · best '+(p.best/1000).toFixed(2)+'s'}${tg?' · target '+tg+'s':''}</div>`;
  box.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{db.ap[key]=Object.assign(prog(name),{s:+b.dataset.st});sv();draw2();algs()});
  box.querySelector('#atm').onclick=e=>{const b=e.currentTarget;
   if(!t0){t0=performance.now();b.textContent='Stop';iv=setInterval(()=>{if(!document.body.contains(b)){clearInterval(iv);return}b.textContent='Stop · '+((performance.now()-t0)/1000).toFixed(1)},100);return}
   clearInterval(iv);const ms=Math.round(performance.now()-t0);t0=0;const p=prog(name);p.t=p.t.concat(ms).slice(-12);p.best=Math.min(p.best||ms,ms);if(!p.s)p.s=1;db.ap[key]=p;sv();draw2();algs()}};
 draw2()};
// ---------- 11: flat nets ----------
const poly=(pts,col)=>`<polygon points="${pts.map(p=>p[0].toFixed(2)+','+p[1].toFixed(2)).join(' ')}" fill="${col}" stroke="#1a1a1a" stroke-width=".8" stroke-linejoin="round"/>`;
const wrap=(vb,o)=>`<svg viewBox="${vb}" style="width:100%;height:auto;display:block">${o}</svg>`;
function pyNet(scr){const st=pySolved();pyParse(scr).forEach(m=>pyApply(st,m,-m.dir*TAU/3));
 // front face ULR in the middle, the three others unfolded around it
 const U=[50,0],L=[25,43.3],R=[75,43.3],Bl=[0,0],Br=[100,0],Bd=[50,86.6];
 const faces={B:{U,L,R},R:{U,L,B:Bl},L:{U,R,B:Br},U:{L,R,B:Bd}}; // keyed by the vertex the face lacks
 let o='';for(const s of st){const c=cen(s.pts),miss=Object.keys(PV).find(k=>Math.abs(dot(c,nv(PV[k]))+1/3)<.02);if(!miss)continue;
  const F=faces[miss],ks=Object.keys(F),[a,b,d]=ks.map(k=>PV[k]),v0=vsub(b,a),v1=vsub(d,a),d00=dot(v0,v0),d01=dot(v0,v1),d11=dot(v1,v1),den=d00*d11-d01*d01;
  o+=poly(s.pts.map(p=>{const v=vsub(p,a),x=dot(v,v0),y=dot(v,v1),w1=(d11*x-d01*y)/den,w2=(d00*y-d01*x)/den,w0=1-w1-w2;
   return[0,1].map(i=>w0*F[ks[0]][i]+w1*F[ks[1]][i]+w2*F[ks[2]][i])}),s.col)}
 return wrap('-1 -1 102 89',o)}
function skNet(scr){const st=skSolved();skParse(scr).forEach(m=>skApply(st,m,-m.dir*TAU/3));
 const FP={y1:[1,0],'x-1':[0,1],z1:[1,1],x1:[2,1],'z-1':[3,1],'y-1':[1,2]};let o='';
 for(const s of st){const ai=[0,1,2].find(q=>Math.round(s.n[q])!=0),f='xyz'[ai]+Math.sign(Math.round(s.n[ai])),[fx,fy]=FP[f];
  o+=poly(s.pts.map(([x,y,z])=>{const[c,r]=f=='y1'?[x,z]:f=='y-1'?[x,-z]:f=='z1'?[x,-y]:f=='z-1'?[-x,-y]:f=='x1'?[-z,-y]:[z,-y];
   return[fx*26+(c+1)*12,fy*26+(r+1)*12]}),COL[s.c])}
 return wrap('-1 -1 104 78',o)}
const _set=setScr;
setScr=function(s){_set(s);const B=BASE[db.pz]||db.pz;if(db.pvm!='2d'||(B!='pyra'&&B!='skewb'))return;
 $('#tc').innerHTML='<div style="width:min(260px,72vw);margin:0 auto">'+(B=='pyra'?pyNet(s):skNet(s))+'</div>'};
// ---------- 12: server-checked Daily ----------
const SUP=['2x2','3x3','4x4','5x5','pyra','skewb'];
let rk=null; // {pz,idx,msg,pending,board}
const rpc=async(f,a)=>{const c=sbInit();if(!c)throw new Error('Cannot reach the server.');const r=await c.rpc(f,a);if(r.error)throw r.error;return r.data};
const err=e=>(e&&e.message)||String(e);
const paintD=()=>{if(tab=='daily')daily()};
async function next(pz){rk={pz,msg:'Contacting the server…'};paintD();
 try{const r=await rpc('daily_start',{p_pz:pz});
  if(r.done){db.da.cur=null;rk.msg='Done for today. Server Ao5: '+(r.ao5==null?'DNF':fmt(r.ao5));rk.board=await rpc('daily_board',{p_pz:pz})}
  else{const scr=[];scr[r.idx]=r.scramble;const sol=r.times.map(t=>({scr:'(checked by server)',t:t.ms,pen:t.pen==-1?'dnf':t.pen}));db.da.cur={pz,scr,sol,ranked:true};rk=null}
 }catch(e){db.da.cur=null;rk={pz,msg:err(e)}}
 sv();paintD()}
async function send(pz,ms){rk={pz,msg:'Checking your time…',pending:ms};paintD();
 try{await rpc('daily_submit',{p_pz:pz,p_ms:ms,p_pen:0});await next(pz)}
 catch(e){rk={pz,msg:err(e),pending:ms,failed:true};paintD()}}
const _dstop=dstop;
dstop=function(t){const c=db.da.cur;if(!c||!c.ranked)return _dstop(t);db.da.cur=null;sv();send(c.pz,Math.round(t))};
const _daily=daily;
daily=function(){_daily();if(db.da.cur&&db.da.cur.ranked)return;if(db.da.cur||!SUP.includes(db.pz))return;
 const m=rk&&rk.pz==db.pz?rk:null,el=document.createElement('div');el.className='c';el.style.textAlign='center';
 el.innerHTML=`<h3>Ranked Daily · ${PN[db.pz]}</h3><div class="mu">Same scrambles for everyone, one attempt per day, times checked by the server. Sign in first. The day resets at 00:00 UTC (8:00 AM in Manila).</div>${m?`<div style="margin:8px 0">${esc(m.msg)}</div>`:''}${m&&m.failed?'<button class="btn" id="rkr">Send again</button> ':''}<button class="btn" id="rkg">Start / continue ranked</button>${m&&m.board?m.board.map((x,i)=>`<div class="dr"><span>${i+1}. ${esc(x.username||'player')}</span><b>${x.ao5==null?'DNF':fmt(x.ao5)}</b></div>`).join(''):''}`;
 $('#dc').prepend(el);
 el.querySelector('#rkg').onclick=()=>next(db.pz);
 const r=el.querySelector('#rkr');if(r)r.onclick=()=>send(m.pz,m.pending)};
if(db.da.cur&&db.da.cur.ranked){db.da.cur=null;sv()} // resume from the server, not from a stale local copy
if(tab=='timer'&&typeof cur!='undefined'&&cur)setScr(cur);
})();
