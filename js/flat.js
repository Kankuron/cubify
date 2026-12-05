// Flat scramble previews for Megaminx, Square-1 and Clock (own simulators, no external code).
(function(){
const PHI=(1+Math.sqrt(5))/2,FC=['#f5f5f5','#2e9e4f','#e53935','#7c5cff','#fdd835','#8bc34a','#ff80ab','#fb8c00','#1e66f5','#00bcd4','#9e9e9e','#ffeb3b'];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul=(a,k)=>a.map(x=>x*k),nrm=a=>mul(a,1/Math.hypot(...a)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function rot(p,ax,th){const c=Math.cos(th),s=Math.sin(th),k=cross(ax,p),d=dot(ax,p)*(1-c);return[p[0]*c+k[0]*s+ax[0]*d,p[1]*c+k[1]*s+ax[1]*d,p[2]*c+k[2]*s+ax[2]*d]}
// ---------- Megaminx ----------
let MG=null;
function mgBuild(){
 const q=1/PHI,V=[];for(const a of[1,-1])for(const b of[1,-1])for(const c of[1,-1])V.push([a,b,c]);
 for(const a of[1,-1])for(const b of[1,-1]){V.push([0,a*q,b*PHI],[a*q,b*PHI,0],[b*PHI,0,a*q])}
 const cand=[[],[]];for(const a of[1,-1])for(const b of[1,-1]){cand[0].push([0,a,b*PHI],[a,b*PHI,0],[b*PHI,0,a]);cand[1].push([0,a*PHI,b],[a*PHI,b,0],[b,0,a*PHI])}
 let N=cand.find(S=>{const n=nrm(S[0]),d=V.map(v=>dot(nrm(v),n)).sort((x,y)=>y-x);return Math.abs(d[0]-d[4])<1e-6&&d[4]-d[5]>.05}).map(nrm);
 let R=p=>p;{const n=N[0],ax=cross(n,[0,1,0]),L=Math.hypot(...ax);if(L>1e-9){const th=Math.acos(dot(n,[0,1,0])),a=mul(ax,1/L);R=p=>rot(p,a,th)}}
 V.forEach((v,i)=>V[i]=R(v));N=N.map(R);
 const up=N.filter(n=>n[1]>.1&&n[1]<.9),az=n=>(Math.atan2(n[0],n[2])*180/Math.PI+360)%360,a0=az(up[0])*Math.PI/180,Y=p=>rot(p,[0,1,0],-a0);
 V.forEach((v,i)=>V[i]=Y(v));N=N.map(Y);
 const U=N.find(n=>n[1]>.99),D=N.find(n=>n[1]<-.99),UB=N.filter(n=>n[1]>.1&&n[1]<.9).sort((a,b)=>az(a)-az(b)),LB=N.filter(n=>n[1]<-.1&&n[1]>-.9).sort((a,b)=>az(a)-az(b));
 const order=[U,...UB,...LB,D],S=1/Math.sqrt(3),st=[];
 order.forEach((n,fi)=>{const vs=V.filter(v=>dot(nrm(v),n)>dot(nrm(V[0]),n)-1e-9&&0||true).map(v=>v);
  const fv=V.map(v=>[dot(nrm(v),n),v]).sort((a,b)=>b[0]-a[0]).slice(0,5).map(x=>x[1]);
  const c=mul(fv.reduce(add,[0,0,0]),.2),e1=nrm(sub(fv[0],c)),e2=cross(n,e1);
  fv.sort((a,b)=>Math.atan2(dot(sub(a,c),e2),dot(sub(a,c),e1))-Math.atan2(dot(sub(b,c),e2),dot(sub(b,c),e1)));
  const m=fv.map((v,i)=>mul(add(v,fv[(i+1)%5]),.5)),p=fv.map(v=>add(c,mul(sub(v,c),.5))),T=a=>mul(a,S),P=(pts,col)=>st.push({p:pts.map(T),c:col});
  P(p,fi);st[st.length-1].ctr=1;for(let i=0;i<5;i++){P([fv[i],m[i],p[i],m[(i+4)%5]],fi);P([m[i],p[(i+1)%5],p[i]],fi)}});
 const pick=(arr,deg)=>arr.slice().sort((a,b)=>Math.abs(((az(a)-deg+540)%360)-180)-Math.abs(((az(b)-deg+540)%360)-180))[0];
 MG={st,axes:{U:[0,1,0],R:nrm(pick(UB,72)),D:nrm(pick(LB,36))}}}
const cen=s=>mul(s.p.reduce(add,[0,0,0]),1/s.p.length);
const mgSolved=()=>{if(!MG)mgBuild();return MG.st.map(s=>({p:s.p.map(x=>x.slice()),c:s.c,ctr:s.ctr}))};
function mgParse(scr){return(scr.match(/[RDU](\+\+|--|')?/g)||[]).map(t=>({a:t[0],k:t=='U'?1:t=="U'"?-1:t.endsWith('++')?2:-2}))}
function mgApply(st,m,u){const ax=MG.axes[m.a],th=-(m.a=='U'?72:72)*Math.PI/180*m.k*(u==null?1:u),cut=m.a=='U'?.5:0;
 for(const s of st)if(!s.ctr&&dot(cen(s),ax)>cut)s.p=s.p.map(p=>rot(p,ax,th))}
function mgDraw(st,m,u){const t=st.map(s=>({p:s.p.map(x=>x.slice()),c:s.c,ctr:s.ctr}));if(m)mgApply(t,m,u);
 let o='';[[1,50,'y'],[-1,150,'n']].forEach(([sg,cx])=>{o+=`<circle cx="${cx}" cy="50" r="47" fill="#111"/>`;
  t.map(s=>[cen(s),s]).filter(x=>x[0][1]*sg>0).sort((a,b)=>a[0][1]*sg-b[0][1]*sg).forEach(([c,s])=>{o+=`<polygon points="${s.p.map(p=>(cx+p[0]*44).toFixed(1)+','+(50+p[2]*44*sg).toFixed(1)).join(' ')}" fill="${FC[s.c]}" stroke="#111" stroke-width=".7" stroke-linejoin="round"/>`})});
 return o}
// ---------- Square-1 ----------
const sqFace=s=>Math.floor(((s+11)%12)/3);
function sqSolved(){const t=[],b=[]; // corners occupy slot pairs (0,1),(3,4),(6,7),(9,10); edges the slots 2,5,8,11
 for(let s=0;s<12;s++){const k=s%3;t.push({id:k==2?'e'+s:'c'+Math.floor(s/3),f:sqFace(s)});b.push({id:k==2?'E'+s:'C'+Math.floor(s/3),f:sqFace(s)})}
 return{t,b}}
function sqParse(scr){const r=[],re=/\((-?\d+),\s*(-?\d+)\)/g;let m;while(m=re.exec(scr))r.push({a:+m[1],b:+m[2]});return r}
const sh=(x,k)=>x.map((_,i)=>x[((i-k)%12+12)%12]);
function sqApply(st,m){const t=sh(st.t,m.a),u=sh(st.b,m.b);st.t=t.slice(0,6).concat(u.slice(6));st.b=u.slice(0,6).concat(t.slice(6))}
function sqDraw(st,m,u){let t=st.t,b=st.b,ot=0,ob=0;
 if(m){if(u<.7){ot=m.a*30*u/.7;ob=m.b*30*u/.7}else{const c={t:st.t,b:st.b};sqApply(c,m);t=c.t;b=c.b}}
 const pt=(cx,r,a)=>[(cx+r*Math.sin(a*Math.PI/180)).toFixed(1),(50-r*Math.cos(a*Math.PI/180)).toFixed(1)];
 const disc=(cx,ring,off,top)=>{let o=`<circle cx="${cx}" cy="50" r="46" fill="#111"/>`;const used={};
  for(let i=0;i<12;i++){if(used[i])continue;const p=ring[i],q=ring[(i+1)%12],cor=p.id[0].toLowerCase()=='c';let w=30;if(cor&&q.id==p.id){w=60;used[(i+1)%12]=1}
   const a0=i*30+off-(cor?0:0),r=cor?40:33,A=pt(cx,r,a0),B=pt(cx,r,a0+w),big=w>180?1:0;
   o+=`<path d="M${cx} 50L${A[0]} ${A[1]}A${r} ${r} 0 ${big} 1 ${B[0]} ${B[1]}Z" fill="${top?'#f5f5f5':'#fdd835'}" stroke="#111" stroke-width="1" stroke-linejoin="round"/>`;
   const cols=cor?[ring[i].f,ring[(i+1)%12].f]:[p.f];cols.forEach((f,j)=>{const ww=w/cols.length,s0=a0+j*ww,C=pt(cx,r+.8,s0+1),D=pt(cx,r+.8,s0+ww-1);o+=`<path d="M${C[0]} ${C[1]}A${r+.8} ${r+.8} 0 0 1 ${D[0]} ${D[1]}" stroke="${FC[[1,2,8,7][f]]}" stroke-width="5.5" fill="none" stroke-linecap="round"/>`})}
  return o};
 return disc(50,t,ot,true)+disc(150,b,ob,false)+'<path d="M50 0V100M150 0V100" stroke="#7c5cff" stroke-width=".6" stroke-dasharray="2 2" opacity=".5"/>'}
// ---------- Clock ----------
const GR={UL:[0,1,3,4],UR:[1,2,4,5],DL:[3,4,6,7],DR:[4,5,7,8]},PS={UR:['UR'],DR:['DR'],DL:['DL'],UL:['UL'],U:['UL','UR'],R:['UR','DR'],D:['DL','DR'],L:['UL','DL'],ALL:['UL','UR','DL','DR']};
function ckParse(scr){const r=[];let side='f';for(const t of scr.split(/\s+/)){if(t=='y2'){side='b';continue}const m=/^(UR|DR|DL|UL|U|R|D|L|ALL)(\d+)([+-])$/.exec(t);if(!m)continue;const set=new Set();PS[m[1]].forEach(p=>GR[p].forEach(i=>set.add(i)));if(m[1]=='ALL')for(let i=0;i<9;i++)set.add(i);r.push({side,set:[...set],n:(m[3]=='+'?1:-1)*+m[2]})}return r}
const ckSolved=()=>({f:Array(9).fill(0),b:Array(9).fill(0)});
function ckApply(st,m,u){u=u==null?1:u;m.set.forEach(i=>st[m.side][i]+=m.n*u)}
function ckDraw(st,m,u){const t={f:st.f.slice(),b:st.b.slice()};if(m)ckApply(t,m,u);let o='';
 [['f',2,'#2b5fb8'],['b',112,'#7c5cff']].forEach(([k,x0,col])=>{for(let i=0;i<9;i++){const cx=x0+18+(i%3)*29,cy=18+Math.floor(i/3)*29,a=t[k][i]*30*Math.PI/180;
  o+=`<circle cx="${cx}" cy="${cy}" r="12.5" fill="${col}" stroke="#111" stroke-width="1"/><circle cx="${cx}" cy="${cy}" r="1.4" fill="#fff"/><path d="M${cx} ${cy}L${(cx+9*Math.sin(a)).toFixed(1)} ${(cy-9*Math.cos(a)).toFixed(1)}" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="${cx}" cy="${(cy-11).toFixed(1)}" r="1" fill="#e53935"/>`}});
 return o}
// ---------- shared engine ----------
const E={mega:{vb:'0 0 200 100',solved:mgSolved,parse:mgParse,apply:(s,m)=>mgApply(s,m),draw:mgDraw,u:1},
 sq1:{vb:'0 0 200 100',solved:sqSolved,parse:sqParse,apply:sqApply,draw:sqDraw},
 clock:{vb:'0 0 224 98',solved:ckSolved,parse:ckParse,apply:(s,m)=>ckApply(s,m),draw:ckDraw}};
const svg=(e,b)=>`<svg viewBox="${e.vb}" style="width:100%;height:auto;display:block">${b}</svg>`;
window.flatThumb=function(pz,scr){const e=E[pz];if(!e)return'';const st=e.solved();e.parse(scr).forEach(m=>e.apply(st,m));return svg(e,e.draw(st))};
let raf=0;
window.flatAnim=function(scr){cancelAnimationFrame(raf);const pz=db.pz,B=typeof BASE!='undefined'&&BASE[pz]||pz,e=E[B];if(!e)return;const box=document.querySelector('#tc div');if(!box)return;
 const mv=e.parse(scr),st=e.solved(),D=Math.max(25,Math.min(260,2200/Math.max(mv.length,1)));let i=0,t0=null;box.innerHTML=svg(e,e.draw(st));
 const stp=ts=>{if(t0==null)t0=ts;const el=ts-t0,tg=Math.min(mv.length,Math.floor(el/D));while(i<tg){e.apply(st,mv[i]);i++}
  if(!document.body.contains(box))return;
  if(i>=mv.length){box.innerHTML=svg(e,e.draw(st));return}
  box.innerHTML=svg(e,e.draw(st,mv[i],Math.min(1,(el-i*D)/D)));raf=requestAnimationFrame(stp)};
 raf=requestAnimationFrame(stp)};
window.__flat={E,mgBuild,get MG(){return MG}};
})();
