
const $=s=>document.querySelector(s),K='cubify2.v1';
let db={s:[],pz:'3x3',nm:'',gl:true,bl:false,ov:20,gb:22,th:{bg:'#05070d',pn:'#ffffff',tx:'#10234f',ac:'#ffd21f',bt:'#ffffff',ff:'Poppins'}};
try{const r=JSON.parse(localStorage.getItem(K));if(r)db=Object.assign(db,r)}catch(e){}
const sv=()=>{try{localStorage.setItem(K,window.__sOK?'':JSON.stringify(db))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function theme(){const t=db.th,r=document.documentElement.style;['bg','pn','tx','ac','bt'].forEach(k=>r.setProperty('--'+k,t[k]));r.setProperty('--ff',t.ff+',system-ui,sans-serif');const n=parseInt(t.ac.slice(1),16),l=((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11);r.setProperty('--ao',l>140?'#111':'#fff')}
// ---- cube model: 54 stickers with 3D position p and normal n ----
const COL={y1:'#fff','y-1':'#ffd500',z1:'#1fa34a','z-1':'#1d5bd6',x1:'#d62d20','x-1':'#ff7a00'};
const solved=two=>{const s=[];for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++){if(two&&!(x&&y&&z))continue;const p=[x,y,z];for(let a=0;a<3;a++)if(p[a]){const n=[0,0,0];n[a]=p[a];s.push({p,n,c:'xyz'[a]+p[a]})}}return s};
const clone=s=>s.map(e=>({p:[...e.p],n:[...e.n],c:e.c,q:e.q}));
function rot(v,a,t){const c=Math.cos(t),s=Math.sin(t),[x,y,z]=v;return a==0?[x,y*c-z*s,y*s+z*c]:a==1?[x*c+z*s,y,-x*s+z*c]:[x*c-y*s,x*s+y*c,z]}
const MV={R:[0,1,-1],L:[0,-1,1],U:[1,1,-1],D:[1,-1,1],F:[2,1,-1],B:[2,-1,1],M:[0,0,1],S:[2,0,-1]};function inL(e,m){if(m.all)return true;if(e.q){const L=Math.round(e.p[m.a]+(e.q-1)/2),d=m.d||(m.w?2:1);return m.l>0?L>=e.q-d:L<d}const r=Math.round(e.p[m.a]);return m.w?(m.l>0?r>=0:r<=0):r==m.l}
const FN={R:'Right',L:'Left',U:'Top',D:'Bottom',F:'Front',B:'Back',M:'Middle slice',S:'Standing slice'};
const parse=t=>t.replace(/(\d)?([RLUDFB])w/g,(m,d,a)=>(d||'')+a.toLowerCase()).trim().split(/\s+/).map(x=>/^\d/.test(x)?[x.slice(1),+x[0]]:[x,0]).filter(([x])=>x&&(MV[x[0].toUpperCase()]||'xyz'.includes(x[0]))).map(([x,d])=>{const k=x[1]=='2'?2:x[1]=="'"?-1:1;if('xyz'.includes(x[0]))return{a:'xyz'.indexOf(x[0]),l:0,t:-k*Math.PI/2,n:x,f:x[0],k,all:true};const u=x[0].toUpperCase(),m=MV[u];return{a:m[0],l:m[1],t:m[2]*k*Math.PI/2,n:(d||'')+x,f:u,k,w:x[0]!=u,d}});
function apply(st,m){for(const e of st)if(inL(e,m)){const sn=e.q&&e.q%2==0?v=>Math.round(v*2)/2:Math.round;e.p=rot(e.p,m.a,m.t).map(sn);e.n=rot(e.n,m.a,m.t).map(Math.round)}}
const after=(scr,pz)=>{const s=NN[pz]?solvedN(NN[pz]):solved(pz=='2x2');parse(scr).forEach(m=>apply(s,m));return s};
function norm(st){for(const r of ['',"x","x2","x'","z","z'"])for(let k=0;k<4;k++){const c=clone(st);parse(r+' '+'y '.repeat(k)).forEach(m=>apply(c,m));if(c.every(e=>e.p.filter(v=>v).length>1||e.c==='xyz'[e.n.findIndex(v=>v)]+e.n.find(v=>v)))return c}return st}
const cenKey=st=>st.filter(e=>e.p.filter(v=>v).length==1).map(e=>e.c+'@'+e.p.join()+'|'+e.n.join()).sort().join(';');
const caseOf=(alg,two)=>{const mv=parse(alg);let T=solved(two);
 if(two)mv.filter(m=>m.all).forEach(m=>apply(T,m));
 else{const X=solved(false);mv.forEach(m=>apply(X,m));const want=cenKey(X);let hit=null; // how the alg itself turns the centres (x, y, z, wide moves, slices)
  for(const r of ['',"x","x2","x'","z","z'"]){for(let k=0;k<4&&!hit;k++){const c=solved(false);parse(r+' '+'y '.repeat(k)).forEach(m=>apply(c,m));if(cenKey(c)==want)hit=c}if(hit)break}
  if(hit)T=hit}
 mv.slice().reverse().forEach(m=>apply(T,{...m,t:-m.t}));return norm(T)}; // the start state ends exactly solved, even when the alg turns the whole cube
function draw(st,an,o){o=o||{};const K=o.n?3/o.n:o.two?.75:1,W=o.n?3/o.n:o.two?1.5:1,out=[],stat=an&&o.cache&&o.cache.key===an.key?o.cache.items:null,ns=an&&o.cache&&!stat?[]:null;
 for(const e of st){if(o.top&&e.p[1]<1)continue;const a0=e.n.findIndex(v=>v),T=[0,1,2].filter(i=>i!=a0),mv=an&&inL(e,an),Q=v=>mv?rot(v,an.a,an.t):v;
  if(stat&&!mv)continue;const nr=Q(e.n);if(nr[0]+nr[1]+nr[2]<.02)continue;
  const cs=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([u,w])=>{const q=e.p.map(v=>v*K);q[a0]+=.5*W*e.n[a0];q[T[0]]+=.44*W*u;q[T[1]]+=.44*W*w;return Q(q)}),c=Q(e.p.map((v,i)=>v*K+.5*W*e.n[i]));
  (mv||!ns?out:ns).push([c[0]+c[1]+c[2],cs.map(q=>((q[0]-q[2])*.866).toFixed(2)+','+(-q[1]+(q[0]+q[2])*.5).toFixed(2)).join(' '),COL[e.c]])}
 if(an){const seen={};for(const e of st){const k=e.p.join();if(seen[k])continue;seen[k]=1;const mv=inL(e,an),Q=v=>mv?rot(v,an.a,an.t):v;if(stat&&!mv)continue;
  for(let a0=0;a0<3;a0++)for(const sg of[1,-1]){const n=[0,0,0];n[a0]=sg;const nr=Q(n);if(nr[0]+nr[1]+nr[2]<.02)continue;const T=[0,1,2].filter(i=>i!=a0),
   cs=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([u,w])=>{const q=e.p.map(v=>v*K);q[a0]+=.5*W*sg;q[T[0]]+=.5*W*u;q[T[1]]+=.5*W*w;return Q(q)}),c=Q(e.p.map((v,i)=>v*K+.5*W*n[i]));
   (mv||!ns?out:ns).push([c[0]+c[1]+c[2]-.05,cs.map(q=>((q[0]-q[2])*.866).toFixed(2)+','+(-q[1]+(q[0]+q[2])*.5).toFixed(2)).join(' '),'#1a1a1a'])}}}
 if(stat)out.push(...stat);else if(ns){o.cache.items=ns;o.cache.key=an.key;out.push(...ns)}
 out.sort((a,b)=>a[0]-b[0]);
 return`<svg viewBox="${o.top?'-2.9 -3.2 5.8 4.5':'-2.9 -3.3 5.8 6.6'}">`+(o.top||an?'':'<polygon points="0,-3 2.6,-1.5 2.6,1.5 0,3 -2.6,1.5 -2.6,-1.5" fill="#1a1a1a"/>')+out.map(q=>`<polygon points="${q[1]}" fill="${q[2]}" stroke="#1a1a1a" stroke-width=".07" stroke-linejoin="round"/>`).join('')+'</svg>'}
const PN={'2x2':'2×2','3x3':'3×3','4x4':'4×4','5x5':'5×5',pyra:'Pyraminx',skewb:'Skewb','6x6':'6×6','7x7':'7×7',mega:'Megaminx',clock:'Clock',sq1:'Square-1','3oh':'3×3 One-Handed','3bld':'3×3 Blindfolded',fmc:'3×3 Fewest Moves','4bld':'4×4 Blindfolded','5bld':'5×5 Blindfolded'};
const BASE={'3oh':'3x3','3bld':'3x3',fmc:'3x3','4bld':'4x4','5bld':'5x5'},NOPREV=new Set(['mega','clock','sq1']);
const NN={'4x4':4,'5x5':5,'6x6':6,'7x7':7},TAU=Math.PI*2,fam=pz=>pz=='pyra'?'py':pz=='skewb'?'sk':'cu';
function solvedN(n){const g=[...Array(n)].map((_,i)=>i-(n-1)/2),ex=(n-1)/2,st=[];for(const x of g)for(const y of g)for(const z of g){const p=[x,y,z];for(let a=0;a<3;a++)if(Math.abs(p[a])==ex){const nn=[0,0,0];nn[a]=Math.sign(p[a]);st.push({p:[...p],n:nn,c:'xyz'[a]+nn[a],q:n})}}return st}
// small vector helpers
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],vsub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],nv=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},cen=pts=>[0,1,2].map(i=>pts.reduce((t,p)=>t+p[i],0)/pts.length);
function rod(v,k,th){const c=Math.cos(th),s=Math.sin(th),x=cr(k,v),d=dot(k,v)*(1-c);return[v[0]*c+x[0]*s+k[0]*d,v[1]*c+x[1]*s+k[1]*d,v[2]*c+x[2]*s+k[2]*d]}
// ---- Pyraminx ----
const r3=Math.sqrt(8)/3,PV={U:[0,1,0],L:[-r3*.866,-1/3,r3*.5],R:[r3*.866,-1/3,r3*.5],B:[0,-1/3,-r3]};
const PF=[[['U','L','R'],'#1fa34a'],[['U','R','B'],'#d62d20'],[['U','B','L'],'#1d5bd6'],[['L','R','B'],'#ffd500']];
function pySolved(){const s=[];for(const[vs,col]of PF){const[A,B,C]=vs.map(k=>PV[k]),P=(i,j)=>A.map((a,t)=>a+(B[t]-a)*i/3+(C[t]-a)*j/3),tri=(a,b,c)=>s.push({pts:[a,b,c],col});
 for(let i=0;i<3;i++)for(let j=0;i+j<3;j++){tri(P(i,j),P(i+1,j),P(i,j+1));if(i+j<2)tri(P(i+1,j),P(i+1,j+1),P(i,j+1))}}return s}
const pyClone=st=>st.map(s=>({pts:s.pts.map(p=>[...p]),col:s.col})),pyParse=t=>t.trim().split(/\s+/).filter(x=>/^[ULRBulrb]/.test(x)).map(x=>({k:x[0].toUpperCase(),dep:x[0]==x[0].toUpperCase()?2:1,dir:x[1]=="'"?-1:1}));
function pyApply(st,m,ang){const ax=nv(PV[m.k]);for(const s of st){const sl=Math.floor((1-dot(cen(s.pts),ax))/(4/9)+1e-6);if(sl<m.dep)s.pts=s.pts.map(p=>rod(p,ax,ang))}}
function pyDraw(st){const f=nv([.05,.9,.3]),r=nv([f[1],-f[0],0]),u=cr(f,r),o=[];
 for(const s of st){const c=cen(s.pts);let n=cr(vsub(s.pts[1],s.pts[0]),vsub(s.pts[2],s.pts[0]));if(dot(n,c)<0)n=n.map(v=>-v);if(dot(n,f)<.02)continue;
  const sh=k=>s.pts.map(p=>{const q=c.map((cv,i)=>cv+(p[i]-cv)*k);return(dot(q,r)*3.3).toFixed(2)+','+(-dot(q,u)*3.3+.2).toFixed(2)}).join(' ');
  o.push([dot(c,f),sh(1.12),'#1a1a1a'],[dot(c,f)+.001,sh(.86),s.col])}
 o.sort((a,b)=>a[0]-b[0]);return'<svg viewBox="-2.9 -3.3 5.8 6.6">'+o.map(q=>`<polygon points="${q[1]}" fill="${q[2]}" stroke="#1a1a1a" stroke-width=".05" stroke-linejoin="round"/>`).join('')+'</svg>'}
// ---- Skewb (fixed corner notation: R, L, U, B turn the corners DBR, DFL, UBL, DBL) ----
const SKA={R:[1,-1,-1],L:[-1,-1,1],U:[-1,1,-1],B:[-1,-1,-1]};
function skSolved(){const s=[];for(const[n,c]of[[[1,0,0],'x1'],[[-1,0,0],'x-1'],[[0,1,0],'y1'],[[0,-1,0],'y-1'],[[0,0,1],'z1'],[[0,0,-1],'z-1']]){const a=n.findIndex(v=>v),T=[0,1,2].filter(i=>i!=a),P=(u,v)=>{const q=[0,0,0];q[a]=n[a];q[T[0]]=u;q[T[1]]=v;return q};
 s.push({pts:[P(1,0),P(0,1),P(-1,0),P(0,-1)],n:[...n],c});for(const[u,v]of[[1,1],[1,-1],[-1,-1],[-1,1]])s.push({pts:[P(u,v),P(0,v),P(u,0)],n:[...n],c})}return s}
const skClone=st=>st.map(s=>({pts:s.pts.map(p=>[...p]),n:[...s.n],c:s.c})),skParse=t=>t.trim().split(/\s+/).filter(x=>/^[RLUB]/.test(x)).map(x=>({k:x[0],dir:x[1]=="'"?-1:1}));
function skApply(st,m,ang){const ax=nv(SKA[m.k]);for(const s of st)if(dot(cen(s.pts),ax)>0){s.pts=s.pts.map(p=>rod(p,ax,ang));s.n=rod(s.n,ax,ang)}}
function skDraw(st,mv){const o=[],P=q=>((q[0]-q[2])*.866*1.5).toFixed(2)+','+((-q[1]+(q[0]+q[2])*.5)*1.5).toFixed(2);
 if(mv){const k=SKA[mv.k],h=[];for(let i=0;i<3;i++){const j=(i+1)%3,l=(i+2)%3;for(const xj of[1,-1]){const q=[0,0,0];q[j]=xj;q[l]=-k[j]*k[l]*xj;h.push(q)}}
  const kk=nv(k),b1=nv(cr(kk,[1,.3,.2])),b2=cr(kk,b1);h.sort((a,b)=>Math.atan2(dot(a,b2),dot(a,b1))-Math.atan2(dot(b,b2),dot(b,b1)));o.push([-9,h.map(P).join(' '),'#1a1a1a'])}
 for(const s of st){if(s.n[0]+s.n[1]+s.n[2]<.02)continue;const c=cen(s.pts),sh=k=>s.pts.map(p=>P(c.map((cv,i)=>cv+(p[i]-cv)*k))).join(' ');o.push([c[0]+c[1]+c[2],sh(1.08),'#1a1a1a'],[c[0]+c[1]+c[2]+.001,sh(.9),COL[s.c]])}
 o.sort((a,b)=>a[0]-b[0]);return'<svg viewBox="-2.9 -3.3 5.8 6.6">'+(mv?'':'<polygon points="0,-3 2.6,-1.5 2.6,1.5 0,3 -2.6,1.5 -2.6,-1.5" fill="#1a1a1a"/>')+o.map(q=>`<polygon points="${q[1]}" fill="${q[2]}" stroke="#1a1a1a" stroke-width=".05" stroke-linejoin="round"/>`).join('')+'</svg>'}
const cache={};const thumb=(s,pz)=>{pz=pz||db.pz;pz=BASE[pz]||pz;if(NOPREV.has(pz)&&typeof flatThumb=='function'&&s)return flatThumb(pz,s);if(NOPREV.has(pz)&&typeof puzIcon=='function')return puzIcon(pz,96);const k=pz+s;if(cache[k])return cache[k];const F=fam(pz);let v;
 if(F=='py'){const c=pySolved();pyParse(s).forEach(m=>pyApply(c,m,-m.dir*TAU/3));v=pyDraw(c)}
 else if(F=='sk'){const c=skSolved();skParse(s).forEach(m=>skApply(c,m,-m.dir*TAU/3));v=skDraw(c)}
 else v=draw(after(s,pz),null,{two:pz=='2x2',n:NN[pz]});
 return cache[k]=v};
// flat top-layer diagram for OLL / PLL cards (the 3D cube only appears after tapping a card)
function drawTop(st,mode,two){const K=two?.75:1,W=two?1.5:1,h=.5*W;let o='<rect x="-1.62" y="-1.62" width="3.24" height="3.24" rx=".12" fill="#1a1a1a"/>';
 for(const e of st){if(e.p[1]<1)continue;const x=e.p[0]*K,z=e.p[2]*K,n=e.n;let r;
  if(n[1]==1)r=[x-.46*W,z-.46*W,.92*W,.92*W];else if(n[0])r=[x+n[0]*(h+.24)-.14,z-.46*W,.28,.92*W];else if(n[2])r=[x-.46*W,z+n[2]*(h+.24)-.14,.92*W,.28];else continue;
  const top=n[1]==1,f=mode=='oll'?(e.c=='y1'?'#ffd500':'#2b2b2b'):mode=='full'?COL[e.c]:(top?'#ffd500':COL[e.c]);
  o+=`<rect x="${r[0].toFixed(2)}" y="${r[1].toFixed(2)}" width="${r[2].toFixed(2)}" height="${r[3].toFixed(2)}" rx=".07" fill="${f}"/>`}
 return'<svg viewBox="-2.1 -2.1 4.2 4.2">'+o+'</svg>'}
// ---- time helpers ----
const eff=s=>s.pen==='dnf'?Infinity:s.t+(s.pen===2?2000:0);
const fmt=ms=>{if(ms==null)return'–';if(!isFinite(ms))return'DNF';const c=Math.floor(ms/10),s=Math.floor(c/100)%60,m=Math.floor(c/6000);return(m?m+':'+String(s).padStart(2,'0'):s)+'.'+String(c%100).padStart(2,'0')};
function curSes(z){return(db.act&&db.act[z])||'d'}
const listAll=(f,p)=>db.s.filter(s=>s.pz==(p||db.pz)&&(!f||f(s))).sort((x,y)=>x.ts-y.ts);
const list=(f,p)=>{const z=p||db.pz,a=curSes(z),k=new Set((db.sess||[]).filter(x=>x.pz==z).map(x=>x.id));return db.s.filter(s=>s.pz==z&&((s.ses&&k.has(s.ses))?s.ses:'d')==a&&(!f||f(s))).sort((x,y)=>x.ts-y.ts)};
const isToday=s=>new Date(s.ts).toDateString()==new Date().toDateString();
function avg(a,n){if(a.length<n)return null;const v=a.slice(-n).map(eff),k=Math.ceil(n*.05);if(v.filter(x=>x===Infinity).length>k)return Infinity;const s=v.sort((x,y)=>x-y).slice(k,n-k);return s.reduce((p,c)=>p+c,0)/s.length}
function bavg(a,n){ // best average of n: slides one sorted window along the solves instead of re-sorting every window
 if(a.length<n)return null;const k=Math.ceil(n*.05),v=a.map(eff),w=v.slice(0,n).sort((x,y)=>x-y);let b=null;
 const at=x=>{let lo=0,hi=w.length;while(lo<hi){const m=(lo+hi)>>1;if(w[m]<x)lo=m+1;else hi=m}return lo};
 for(let i=n;;i++){let x;if(w[n-k-1]===Infinity)x=Infinity;else{let t=0;for(let j=k;j<n-k;j++)t+=w[j];x=t/(n-2*k)}
  if(b===null||x<b)b=x;if(i>=v.length)break;w.splice(at(v[i-n]),1);w.splice(at(v[i]),0,v[i])}
 return b}
const pb=a=>{const f=a.map(eff).filter(isFinite);return f.length?Math.min(...f):null};
const mean=a=>{const f=a.map(eff).filter(isFinite);return f.length?f.reduce((p,c)=>p+c,0)/f.length:null};
function scramble(p){const rnd=a=>a[Math.floor(Math.random()*a.length)],o=[];
 if(BASE[p]&&p!='fmc')return scramble(BASE[p]);if(p=='fmc')return"R' U' F "+scramble('3x3')+" R' U' F";
 if(p=='6x6'||p=='7x7'){const n=p=='6x6'?80:100,ax=[['R','L'],['U','D'],['F','B']];let l=-1;for(let i=0;i<n;i++){let a;do a=Math.floor(Math.random()*3);while(a==l);l=a;let f=rnd(ax[a]),r=Math.random();f=r<.35?f:r<.7?f+'w':'3'+f+'w';o.push(f+rnd(['',"'",'2']))}return o.join(' ')}
 if(p=='mega'){for(let r=0;r<7;r++){const s=[];for(let i=0;i<10;i++)s.push((i%2?'D':'R')+rnd(['++','--']));s.push(rnd(['U',"U'"]));o.push(s.join(' '))}return o.join('\n')}
 if(p=='clock'){const g=()=>['UR','DR','DL','UL','U','R','D','L','ALL'].map(k=>k+Math.floor(Math.random()*7)+rnd(['+','-'])).join(' ');return g()+' y2 '+g()+' '+['UR','DR','DL','UL'].filter(()=>Math.random()<.5).join(' ')}
 if(p=='sq1'){const L=b=>[1,1,11,2,2,12,3,3,13,4,4,14].map(x=>x+b),ro=(x,k)=>x.map((_,i)=>x[(i-k+12)%12]),ok=x=>x[11]!=x[0]&&x[5]!=x[6];let top=L(0),bot=L(20);for(let i=0;i<12;i++){let a,b,t,u;do{a=Math.floor(Math.random()*12)-5;b=Math.floor(Math.random()*12)-5;t=ro(top,a);u=ro(bot,b)}while((!a&&!b)||!ok(t)||!ok(u));top=t.slice(0,6).concat(u.slice(6));bot=u.slice(0,6).concat(t.slice(6));o.push('('+a+','+b+')/')}return o.join(' ')}
 if(p=='pyra'||p=='skewb'){const set=p=='pyra'?['U','L','R','B']:['R','L','U','B'];let l='';for(let i=0;i<10;i++){let m;do m=rnd(set);while(m==l);l=m;o.push(m+rnd(['',"'"]))}
  if(p=='pyra')['u','l','r','b'].forEach(t=>{if(Math.random()<.5)o.push(t+rnd(['',"'"]))});return o.join(' ')}
 const big=p=='4x4'||p=='5x5',n={'2x2':9,'3x3':20,'4x4':40,'5x5':60}[p],ax=[['R','L'],['U','D'],['F','B']];let l=-1;
 for(let i=0;i<n;i++){let a;do a=Math.floor(Math.random()*3);while(a==l);l=a;let f=rnd(ax[a]);if(big&&Math.random()<.4)f+='w';o.push(f+rnd(['',"'",'2']))}return o.join(' ')}


// ---- lag guard for the heavy blur: if scrolling stutters twice, step the blur down (40 > 24 > 14 > off) ----
const GCAPS=[40,24,14,0];let gcap=40,gBad=0,gJ=0,gN=0,gT=0,gOn=0,gLast=0;
try{const v=localStorage.getItem('cubify2.gcap');if(v!==null&&GCAPS.includes(+v))gcap=+v}catch(e){}
const gSave=()=>{try{gcap==40?localStorage.removeItem('cubify2.gcap'):localStorage.setItem('cubify2.gcap',gcap)}catch(e){}};
const gMsg=()=>gcap==40?'':(gcap?'Blur was lowered to '+gcap+'px automatically because scrolling lagged. Move the slider to try again.':'Blur was switched off automatically because scrolling lagged. Move the slider or toggle blur to try again.');
function gReset(){gcap=40;gBad=0;gSave();const m=document.getElementById('gmsg');if(m)m.textContent=''}
function gDown(){const n=GCAPS.find(c=>c<gcap);if(n===undefined)return;gcap=n;gBad=0;gSave();applyBg();const m=document.getElementById('gmsg');if(m)m.textContent=gMsg()}
function gTick(t){if(gLast){gN++;if(t-gLast>42)gJ++}gLast=t;
 if(performance.now()<gT)requestAnimationFrame(gTick);
 else{gOn=0;gLast=0;if(gN>=18){if(gJ/gN>.3){if(++gBad>=2)gDown()}else gBad=0}gN=gJ=0}}
addEventListener('scroll',()=>{const b=document.body;if(!b||!b.classList.contains('blur')||!b.classList.contains('glass')||b.classList.contains('lag')||b.classList.contains('focus')||document.hidden)return;
 gT=performance.now()+450;if(!gOn){gOn=1;gLast=0;requestAnimationFrame(gTick)}},{passive:true,capture:true});
// ---- personal-best celebration (single, Ao5, Ao12, Ao50, Ao100, Ao500, Ao1000) ----
const PBN=[['Ao5',5],['Ao12',12],['Ao50',50],['Ao100',100],['Ao500',500],['Ao1000',1000]],pbCache={};
function pbWatch(s){setTimeout(()=>{try{
 const a=list(null,s.pz),n=a.length;if(n<2||a[n-1].id!==s.id)return;
 const prev=a.slice(0,-1),hit=[],e=eff(s);
 if(isFinite(e)){const b=pb(prev);if(b!=null&&e<b)hit.push('Single '+fmt(e))}
 for(const[l,k]of PBN){if(n<k+1)continue;const c=avg(a,k);if(c==null||!isFinite(c))continue;
  const key=s.pz+'|'+k,pk=prev[prev.length-1],pc=pbCache[key];
  const b=k>=100&&pc&&pc.k===(prev.length+'|'+pk.id+'|'+eff(pk))?pc.b:bavg(prev,k);
  if(k>=100)pbCache[key]={k:n+'|'+s.id+'|'+e,b:b==null||c<b?c:b};
  if(b!=null&&c<b)hit.push(l+' '+fmt(c))}
 if(hit.length)celebrate(hit)}catch(x){}},80)}
function celebrate(hit){
 const old=document.getElementById('pbn');if(old)old.remove();
 const d=document.createElement('div');d.id='pbn';d.innerHTML='<b>\u{1F389} New PB!</b><span>'+hit.map(esc).join(' \u00b7 ')+'</span>';document.body.appendChild(d);setTimeout(()=>d.remove(),3800);
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const prevC=document.getElementById('cf');if(prevC)prevC.remove();
 const c=document.createElement('canvas');c.id='cf';const W=c.width=innerWidth,H=c.height=innerHeight;document.body.appendChild(c);
 const x=c.getContext('2d'),cols=['#d62d20','#ff7a00','#ffd500','#1fa34a','#1d5bd6','#ffffff'],P=[],R=Math.random;
 const mk=(px,py,vx,vy)=>({x:px,y:py,vx,vy,w:5+R()*6,h:3+R()*5,c:cols[R()*6|0],a:R()*6.28,va:(R()-.5)*.45,t:R()*.4});
 for(let i=0;i<60;i++){P.push(mk(W*.05,H*.7,3+R()*8,-(10+R()*12)),mk(W*.95,H*.7,-(3+R()*8),-(10+R()*12)))}
 for(let i=0;i<70;i++)P.push(mk(R()*W,-20-R()*H*.4,(R()-.5)*3,2+R()*3));
 const t0=performance.now();
 (function f(now){const T=(now-t0)/1000;x.clearRect(0,0,W,H);
  if(T>3.4||document.body.classList.contains('focus')){c.remove();return}
  const fade=T>2.6?Math.max(0,1-(T-2.6)/.8):1;x.globalAlpha=fade;
  for(const p of P){p.vy+=.34;p.vx*=.992;p.vy*=.992;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;
   x.save();x.translate(p.x,p.y);x.rotate(p.a);x.scale(1,Math.cos(p.a*1.7+p.t*6));x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()}
  requestAnimationFrame(f)})(t0);
}
// ---- tabs / pills ----
const TABS=[['timer','Timer'],['hist','History'],['stats','Analytics'],['daily','Daily Ao5'],['algs','Algorithms'],['lb','Leaderboard'],['set','Settings']];
let tab='timer';
$('#tabs').innerHTML=TABS.map(t=>`<button data-t="${t[0]}"${t[0]=='timer'?' class="on"':''}>${t[1]}</button>`).join('');
let tabT=0;$('#tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;tab=b.dataset.t;document.body.classList.toggle('tt',tab=='timer'||tab=='daily');tm=$('#time');
 const old=document.querySelector('.p.on'),nw=$('#p-'+tab);document.querySelectorAll('nav button').forEach(x=>x.classList.remove('on'));b.classList.add('on');b.scrollIntoView({inline:'center',behavior:'smooth',block:'nearest'});
 clearTimeout(tabT);document.querySelectorAll('.p').forEach(x=>{if(x!==old&&x!==nw)x.classList.remove('on','out')});
 if(old&&old!==nw){old.classList.remove('on');old.classList.add('out');tabT=setTimeout(()=>{old.classList.remove('out');nw.classList.add('on');render()},150)}else{nw.classList.add('on');render()}};
function pills(el,opts,get,set){el.innerHTML=opts.map(o=>`<button data-v="${o[0]}" class="${get()==o[0]?'on':''}">${o[1]}</button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(b){set(b.dataset.v);render()}}}
const PZ=[['2x2','2×2'],['3x3','3×3'],['4x4','4×4'],['5x5','5×5'],['pyra','Pyraminx'],['skewb','Skewb'],['6x6','6×6'],['7x7','7×7'],['mega','Megaminx'],['clock','Clock'],['sq1','Square-1'],['3oh','3×3 One-Handed'],['3bld','3×3 Blindfolded'],['fmc','3×3 Fewest Moves'],['4bld','4×4 Blindfolded'],['5bld','5×5 Blindfolded']];let sub={s:'all',g:'all',a:'Beginner',b:'F2L (intuitive)'};
// ---- timer ----
let st='idle',hold=0,rdy=0,t0=0,ht=0,ign=0,last=null,cur='';
let tm=$('#time');
// ---- smooth drawing: reuse the same SVG nodes every frame (no flicker) and use cached images for lists ----
const SVGNS='http://www.w3.org/2000/svg';
function paint(box,svg){const vb=(svg.match(/viewBox="([^"]*)"/)||[])[1]||'-2.9 -3.3 5.8 6.6',sw=(svg.match(/stroke-width="([\d.]+)"/)||[])[1]||'.07';let el=box.firstElementChild;
 if(!el||el.tagName!='svg'||!el.firstChild||el.firstChild.tagName!='g'){box.innerHTML='<svg xmlns="'+SVGNS+'" viewBox="'+vb+'"><g stroke="#1a1a1a" stroke-linejoin="round"></g></svg>';el=box.firstElementChild}
 const g=el.firstChild,mvg=!svg.includes('points="0,-3 2.6');if(el.getAttribute('viewBox')!=vb)el.setAttribute('viewBox',vb);const sv2=sw;if(g.getAttribute('stroke-width')!=sv2)g.setAttribute('stroke-width',sv2);const sr='auto';if(g.getAttribute('shape-rendering')!=sr)g.setAttribute('shape-rendering',sr);
 const re=/<polygon points="([^"]*)" fill="([^"]*)"/g,ch=g.children;let m,i=0;
 while((m=re.exec(svg))){let n=ch[i];if(!n){n=document.createElementNS(SVGNS,'polygon');g.appendChild(n)}if(n.getAttribute('points')!=m[1])n.setAttribute('points',m[1]);if(n.getAttribute('fill')!=m[2])n.setAttribute('fill',m[2]);i++}
 while(ch.length>i)g.lastChild.remove()}
const ic=new Map();function toImg(svg){let r=ic.get(svg);if(!r){r='<img class="ti" decoding="async" draggable="false" alt="" src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg','<svg xmlns="'+SVGNS+'"'))+'">';ic.set(svg,r)}return r}
const imgs=h=>h.replace(/<svg[\s\S]*?<\/svg>/g,m=>toImg(m));
let sa=0;
function animScr(scr){cancelAnimationFrame(sa);document.body.classList.add('anim');const pz=db.pz,F=fam(pz),box=$('#tc div');let mv,c,dr,ap;
 if(F=='cu'){const n=NN[pz],two=pz=='2x2';mv=parse(scr);c=n?solvedN(n):solved(two);const ac={};dr=a=>draw(c,a&&{a:a.m.a,l:a.m.l,w:a.m.w,t:a.m.t*a.u,key:a.i},{two,n,cache:ac});ap=m=>apply(c,m)}
 else if(F=='py'){mv=pyParse(scr);c=pySolved();dr=a=>{if(!a)return pyDraw(c);const t=pyClone(c);pyApply(t,a.m,-a.m.dir*TAU/3*a.u);return pyDraw(t)};ap=m=>pyApply(c,m,-m.dir*TAU/3)}
 else{mv=skParse(scr);c=skSolved();dr=a=>{if(!a)return skDraw(c);const t=skClone(c);skApply(t,a.m,-a.m.dir*TAU/3*a.u);return skDraw(t,a.m)};ap=m=>skApply(c,m,-m.dir*TAU/3)}
 const D=1800/Math.max(mv.length,1);let i=0,t0=null;paint(box,dr(null));
 const stp=ts=>{if(t0==null)t0=ts;const el=ts-t0,tg=Math.min(mv.length,Math.floor(el/D));while(i<tg){ap(mv[i]);i++}
  if(i>=mv.length){paint(box,dr(null));document.body.classList.remove('anim');return}paint(box,dr({m:mv[i],u:Math.min(1,(el-i*D)/D),i}));sa=requestAnimationFrame(stp)};
 sa=requestAnimationFrame(stp)}
function net2d(s,pz){const two=pz=='2x2',n=two?2:(NN[pz]||3),ex=two?1:(n-1)/2,k=two?2:1,st=after(s,pz),z=8,g=2,fw=n*z,I=v=>Math.round((v+ex)/k);
 const FP={y1:[1,0],'x-1':[0,1],z1:[1,1],x1:[2,1],'z-1':[3,1],'y-1':[1,2]};let o='';
 for(const f in FP)o+=`<rect x="${FP[f][0]*(fw+g)-.5}" y="${FP[f][1]*(fw+g)-.5}" width="${fw+1}" height="${fw+1}" rx="1.4" fill="#1a1a1a"/>`;
 for(const e of st){const ai=[0,1,2].find(q=>Math.round(e.n[q])!=0),f='xyz'[ai]+Math.sign(Math.round(e.n[ai])),[fx,fy]=FP[f],x=I(e.p[0]),y=I(e.p[1]),zz=I(e.p[2]);let c,r;
  if(f=='y1'){c=x;r=zz}else if(f=='y-1'){c=x;r=n-1-zz}else if(f=='z1'){c=x;r=n-1-y}else if(f=='z-1'){c=n-1-x;r=n-1-y}else if(f=='x1'){c=n-1-zz;r=n-1-y}else{c=zz;r=n-1-y}
  o+=`<rect x="${(fx*(fw+g)+c*z+.35).toFixed(2)}" y="${(fy*(fw+g)+r*z+.35).toFixed(2)}" width="${z-.7}" height="${z-.7}" rx="1" fill="${COL[e.c]}"/>`}
 return`<svg viewBox="-1 -1 ${4*fw+3*g+2} ${3*fw+2*g+2}" style="width:100%;height:auto;display:block">${o}</svg>`}
function setScr(s){cur=s;$('#scr').textContent=s;const pv=db.pvm||'3d',B=BASE[db.pz]||db.pz,flat=NOPREV.has(B);cancelAnimationFrame(sa);document.body.classList.remove('anim');
 if(pv=='off'){$('#tc').innerHTML='';return}
 if(pv=='2d'){let h;if(flat&&typeof flatThumb=='function')h=flatThumb(B,s);else if(fam(B)=='cu')h=net2d(s,B);else h=thumb(s);
  $('#tc').innerHTML='<div style="width:'+(flat||fam(B)=='cu'?'min(260px,72vw)':'min(140px,36vw)')+';margin:0 auto">'+h+'</div>';return}
 $('#tc').innerHTML='<div style="width:'+(flat?'min(260px,72vw)':'min(140px,36vw)')+';margin:0 auto">'+thumb(s)+'</div>';
 if(!flat)animScr(s);else if(typeof flatAnim=='function')flatAnim(s)}
function newScr(){setScr(scramble(db.pz))}
function loop(){if(st=='run'){tm.textContent=fmt(performance.now()-t0);requestAnimationFrame(loop)}}
let fo=0; // the screen only goes blank after the finger has been held for 0.5 seconds (or when the solve starts), so a quick tap shows nothing
function down(){if(st=='run'){stop();ign=1;setTimeout(()=>ign=0,350);return}hold=1;rdy=0;tm.style.color='#e03131';clearTimeout(ht);ht=setTimeout(()=>{if(hold){rdy=1;tm.style.color='#2f9e44'}},300);clearTimeout(fo);fo=setTimeout(()=>{if(hold)document.body.classList.add('focus')},500)}
function up(){if(ign){ign=0;return}if(!hold)return;hold=0;clearTimeout(ht);clearTimeout(fo);tm.style.color='';if(rdy){st='run';t0=performance.now();document.body.classList.add('focus');$('#pb').innerHTML='';$('#hint').textContent='Tap to stop';loop()}else document.body.classList.remove('focus')}
function stop(){const t=Math.round(performance.now()-t0);st='idle';document.body.classList.remove('focus');if(tab=='daily'){dstop(t);return}const s={id:Date.now()+'-'+Math.random().toString(36).slice(2,5),t,ts:Date.now(),pz:db.pz,pen:0,scr:cur,note:'',ses:curSes(db.pz)};db.s.push(s);sv();last=s.id;tm.textContent=fmt(t);$('#hint').textContent='Hold anywhere until green, release to start, tap to stop';newScr();render();pbWatch(s)}
const SKIP='nav,button,select,input,textarea,a,label,summary,#md';const live=()=>(tab=='timer'&&db.inp!='type')||(tab=='daily'&&db.da.cur);
document.addEventListener('pointerdown',e=>{if(!live()||$('#md').classList.contains('on'))return;if(st!='run'&&e.target.closest(SKIP))return;if(e.pointerType=='mouse'&&e.button)return;down()});
addEventListener('pointerup',()=>up());
addEventListener('pointercancel',()=>{if(hold&&rdy){up();return}if(hold){hold=0;clearTimeout(ht);clearTimeout(fo);tm.style.color='';document.body.classList.remove('focus')}ign=0});addEventListener('contextmenu',e=>{if(tab=='timer'||tab=='daily')e.preventDefault()});
addEventListener('keydown',e=>{if(!live()||e.target.matches('input,textarea,select'))return;if(st=='run'){stop();ign=1;return}if(e.code=='Space'&&!e.repeat){e.preventDefault();down()}});
addEventListener('keyup',e=>{if(!live())return;if(e.code=='Space'){e.preventDefault();up()}else ign=0});
function trashAdd(s){db.trash=db.trash||[];db.trash.unshift(Object.assign({},s,{dts:Date.now()}));db.trash.length=Math.min(db.trash.length,200)}
function act(id,a){const s=db.s.find(x=>x.id==id);if(!s)return;if(a=='p2')s.pen=s.pen===2?0:2;else if(a=='dnf')s.pen=s.pen==='dnf'?0:'dnf';else if(a=='del'){trashAdd(s);db.s=db.s.filter(x=>x.id!=id);if(last==id)last=null;sel=null}devEdit(s,a=='del');sv();if(last==id&&a!='del')tm.textContent=fmt(eff(s));render()}
const acts=id=>`<button class="btn g" data-a="p2" data-id="${id}">+2</button><button class="btn g" data-a="dnf" data-id="${id}">DNF</button><button class="btn g" data-a="del" data-id="${id}">Delete</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.id,b.dataset.a)});
$('#rc').onclick=e=>{const b=e.target.closest('[data-rs]');if(b)openSolve(b.dataset.rs)};
// ---- history ----
let sel=null,lim=100;
let htk=0;function hist(){const q=$('#hq').value.toLowerCase(),so=$('#hs').value,k=s=>isFinite(eff(s))?eff(s):9e15;
 const a=list(s=>!q||s.scr.toLowerCase().includes(q)||(s.note||'').toLowerCase().includes(q));
 a.sort(so=='new'?(x,y)=>y.ts-x.ts:so=='old'?(x,y)=>x.ts-y.ts:so=='fast'?(x,y)=>k(x)-k(y):(x,y)=>k(y)-k(x));
 const card=s=>`<div class="h" data-sel="${s.id}"><div class="th">${toImg(thumb(s.scr,s.pz))}</div><b>${fmt(eff(s))}${s.pen===2?'+':''}</b>${s.note?'<small>📝 note</small>':''}</div>`,L=a.slice(0,lim),tok=++htk;
 $('#hl').innerHTML=(a.length?'':'<div class="c">No solves match. Time some solves on the Timer tab.</div>')+'<div class="hg" id="hgi">'+L.slice(0,24).map(card).join('')+'</div>'+(a.length>lim?'<button class="btn" id="more" style="width:100%;margin-top:10px">Show more</button>':'');
 let n=24;const more=()=>{if(tok!==htk||n>=L.length)return;const g=$('#hgi');if(!g)return;g.insertAdjacentHTML('beforeend',L.slice(n,n+24).map(card).join(''));n+=24;requestAnimationFrame(more)};requestAnimationFrame(more)}
$('#hl').onclick=e=>{if(e.target.id=='more'){lim+=100;hist();return}const h=e.target.closest('[data-sel]');if(h)openSolve(h.dataset.sel)};
let nt;function closeS(){clearTimeout(nt);sv();document.body.classList.remove('pm');const m=$('#md');if(m.classList.contains('out'))return;m.classList.add('out');setTimeout(()=>{if(m.classList.contains('out'))m.classList.remove('on','sm','out')},190);render()}
$('#md').onclick=e=>{if(e.target.id=='md'&&$('#md').classList.contains('sm'))closeS()};
function openSolve(id){const s=db.s.find(x=>x.id==id);if(!s)return;let ar=0;
 const show=()=>{$('#mc').innerHTML=`<div style="width:100px;margin:auto">${thumb(s.scr,s.pz)}</div><div style="font-size:32px;font-weight:700">${s.pen==='dnf'?'DNF':fmt(eff(s))}${s.pen===2?'<small> +2</small>':''}</div><div class="mu">${new Date(s.ts).toLocaleString([], {dateStyle:'medium',timeStyle:'short'})} · ${s.pz}</div><div style="font-size:12px;margin:6px 0;word-break:break-word">${esc(s.scr)}</div><div class="row" style="justify-content:center"><button class="btn${s.pen===2?'':' g'}" data-p="p2">+2</button><button class="btn${s.pen==='dnf'?'':' g'}" data-p="dnf">DNF</button><button class="btn g" data-p="retry">Retry</button><button class="btn g" data-p="del">${ar?'Tap again':'Delete'}</button></div><div class="row" style="margin:10px 0 0"><input type="text" id="et" placeholder="Change time, e.g. 9.87" style="flex:1"><button class="btn" data-p="time">Set</button></div><div class="mu" id="em"></div><textarea id="nt" style="margin:10px 0 12px" placeholder="Notes or reconstruction, e.g. cross: D' R2 F ...">${esc(s.note||'')}</textarea><button class="btn g" data-p="close">Close</button>`};
 show();document.body.classList.add('pm');$('#md').classList.remove('on');$('#md').classList.add('on','sm');
 $('#mc').oninput=e=>{if(e.target.id=='nt'){s.note=e.target.value;clearTimeout(nt);nt=setTimeout(sv,600)}};
 $('#mc').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const a=b.dataset.p;
  if(a=='p2')s.pen=s.pen===2?0:2;
  else if(a=='dnf')s.pen=s.pen==='dnf'?0:'dnf';
  else if(a=='del'){if(!ar){ar=1;show();setTimeout(()=>{ar=0},4000);return}trashAdd(s);db.s=db.s.filter(x=>x.id!=id);if(last==id)last=null;devEdit(s,true);sv();closeS();return}
  else if(a=='retry'){db.pz=s.pz;sv();clearTimeout(nt);sv();document.body.classList.remove('pm');$('#md').classList.remove('on','sm');$('#tabs [data-t=timer]').click();setScr(s.scr);return}
  else if(a=='time'){const t=pt($('#et').value);if(t==null){$('#em').textContent='Enter a time like 9.87 or 1:02.50';return}if(t==='dnf')s.pen='dnf';else s.t=t}
  else if(a=='close'){closeS();return}
  devEdit(s,false);sv();show()}}
$('#hq').oninput=()=>{lim=100;hist()};$('#hs').onchange=()=>hist();
// ---- stats / graphs / daily ----
const kc=(l,v)=>`<div class="k kk"><span class="mu">${l}</span><b>${v}</b></div>`;
function allCards(a){const N=[5,12,25,50,100,500,1000],h=t=>`<h3 style="grid-column:1/-1;margin:6px 0 0;color:var(--bt)">${t}</h3>`;return h('Best')+kc('Single',fmt(pb(a)))+N.map(n=>kc('Ao'+n,fmt(bavg(a,n)))).join('')+h('Current')+N.map(n=>kc('Ao'+n,fmt(avg(a,n)))).join('')+kc('Mean',fmt(mean(a)))+kc('Solves',a.length)}
const cards=a=>[['Best single',fmt(pb(a))],['Best Ao5',fmt(bavg(a,5))],['Best Ao12',fmt(bavg(a,12))],['Best Ao100',fmt(bavg(a,100))],['Current Ao5',fmt(avg(a,5))],['Current Ao12',fmt(avg(a,12))],['Mean',fmt(mean(a))],['Solves',a.length]].map(c=>`<div class="k kk"><span class="mu">${c[0]}</span><b>${c[1]}</b></div>`).join('');
function chart(a){const v=a.slice(-200);const f=v.map(eff).filter(isFinite);if(f.length<2)return'<div class="mu">Needs at least 2 timed solves.</div>';
 const mx=Math.max(...f),mn=Math.min(...f),sp=(mx-mn)||1,X=i=>(46+i*(440/(v.length-1))).toFixed(1),Y=x=>(176-((x-mn)/sp)*160).toFixed(1);
 const pts=v.map((s,i)=>isFinite(eff(s))?`<circle cx="${X(i)}" cy="${Y(eff(s))}" r="2.6" fill="#2f6fed"/>`:'').join('');
 const ln=v.map((s,i)=>i>=4&&avg(v.slice(0,i+1),5)!=null&&isFinite(avg(v.slice(0,i+1),5))?X(i)+','+Y(avg(v.slice(0,i+1),5)):'').filter(Boolean).join(' ');
 return`<svg viewBox="0 0 500 220" width="100%"><g stroke="#8883" ><line x1="46" y1="16" x2="490" y2="16"/><line x1="46" y1="96" x2="490" y2="96"/><line x1="46" y1="176" x2="490" y2="176"/></g><g fill="currentColor" font-size="10"><text x="2" y="19">${fmt(mx)}</text><text x="2" y="99">${fmt((mx+mn)/2)}</text><text x="2" y="179">${fmt(mn)}</text><text x="230" y="205">Solve number (oldest → newest)</text></g>${pts}<polyline points="${ln}" fill="none" stroke="#f08c00" stroke-width="2.4"/></svg><div class="row mu"><span>● solve time</span><span style="color:#f08c00">— rolling Ao5</span><span>Time in seconds</span></div>`}
function days(){const m={};list().forEach(s=>{const d=new Date(s.ts).toLocaleDateString('en-CA');(m[d]=m[d]||[]).push(s)});return Object.keys(m).sort().map(d=>{const a=m[d];let b=null,w=null;for(let i=5;i<=a.length;i++){const x=avg(a.slice(i-5,i),5);if(x!==null&&(b===null||x<b)){b=x;w=a.slice(i-5,i)}}return{d,a,b,w}})}
db.da=db.da||{cur:null,hist:[]};
function dstop(t){const d=db.da.cur;d.sol.push({t,pen:0,scr:d.scr[d.sol.length]});
 if(d.sol.length==5){const a=avg(d.sol.map(x=>({t:x.t,pen:x.pen})),5);db.da.hist.push({ts:Date.now(),pz:d.pz,sol:d.sol,ao5:isFinite(a)?a:null});db.da.cur=null}
 sv();daily()}
function daily(){const da=db.da,c=da.cur,H=da.hist.filter(h=>h.pz==db.pz).slice().reverse();let h='';
 if(!c)h=`<div class="c" style="text-align:center"><div class="mu">DAILY AO5 · ${PN[db.pz]}</div><div style="margin:8px 0">Five solves, each with its own scramble. Start whenever you like. These solves are kept separate from your timer history.</div><button class="btn" id="dgo">Start Daily Ao5</button></div>`;
 else{const i=c.sol.length;h=`<div class="c" style="text-align:center"><div class="mu">DAILY AO5 · ${PN[c.pz]} · SOLVE ${i+1} OF 5</div><div id="dtime" style="font-size:clamp(56px,16vw,100px);font-weight:700;line-height:1.05">${i?fmt(c.sol[i-1].t):'0.00'}</div><div style="letter-spacing:.04em;margin:6px 0">${esc(c.scr[i])}</div><div style="width:min(170px,45vw);margin:0 auto">${thumb(c.scr[i],c.pz)}</div><div class="mu" style="margin:6px 0">Hold anywhere until green, release to start, tap to stop</div>${c.sol.map((s,k)=>`<div class="dr"><span>${k+1} <code>${esc(s.scr)}</code></span><b>${fmt(s.t)}</b></div>`).join('')}<button class="btn g" id="dx" style="margin-top:8px">Cancel attempt</button></div>`}
 const mx=Math.max(1,...H.filter(x=>x.ao5!=null).map(x=>x.ao5));
 h+='<div class="c"><h3>Progress · '+PN[db.pz]+'</h3>'+(H.length?H.map((x,i)=>{const pv=H[i+1],dl=pv&&x.ao5!=null&&pv.ao5!=null?x.ao5-pv.ao5:null;return`<details class="dr" style="display:block"><summary style="cursor:pointer;display:flex;justify-content:space-between;gap:8px"><span>${new Date(x.ts).toLocaleString([], {dateStyle:'medium',timeStyle:'short'})}</span><b>${x.ao5==null?'DNF':fmt(x.ao5)}${dl==null?'':` <small style="color:${dl<=0?'#2f9e44':'#e03131'}">${dl<=0?'▼':'▲'} ${fmt(Math.abs(dl))}</small>`}</b></summary><div class="bar" style="width:${x.ao5==null?6:Math.max(6,x.ao5/mx*100)}%;margin:6px 0"></div>${x.sol.map((s,k)=>`<div class="mu">${k+1}. <code>${esc(s.scr)}</code> — ${fmt(s.t)}</div>`).join('')}</details>`}).join(''):'<div class="mu">No finished Daily Ao5 yet. Finish five solves to see your progress here.</div>')+'</div>';
 $('#dc').innerHTML=h;tm=$('#dtime')||$('#time');
 if($('#dgo'))$('#dgo').onclick=()=>{db.da.cur={pz:db.pz,scr:[0,1,2,3,4].map(()=>scramble(db.pz)),sol:[]};sv();daily()};
 if($('#dx'))$('#dx').onclick=()=>{db.da.cur=null;sv();daily()}}
// ---- algorithms ----
const ALG={'Beginner':{
'F2L (intuitive)':[['Pair on top, insert right',"U R U' R'",'Step 1'],['Pair on top, insert left',"U' L' U L",'Step 1'],['Easy right insert',"R U R'",'Step 2'],['Easy left insert',"L' U' L",'Step 2'],['Sexy move',"R U R' U'",'Tool'],['Sledgehammer',"R' F R F'",'Tool']],
'OLL (2-look)':[['Edges: line',"F R U R' U' F'",'Look 1'],['Edges: L-shape',"F U R U' R' F'",'Look 1'],['Edges: dot',"F R U R' U' F' f R U R' U' f'",'Look 1'],['H',"R U2 R' U' R U R' U' R U' R'",'OLL 21'],['Pi',"R U2 R2 U' R2 U' R2 U2 R",'OLL 22'],['U (headlights)',"R2 D R' U2 R D' R' U2 R'",'OLL 23'],['T',"r U R' U' r' F R F'",'OLL 24'],['L',"F R' F' r U R U' r'",'OLL 25'],['Anti-Sune',"R U2 R' U' R U' R'",'OLL 26'],['Sune',"R U R' U R U2 R'",'OLL 27']],
'PLL (2-look)':[["Corners: Jb perm", "R U R' F' R U R' U' R' F R2 U' R'", "Look 1"], ["Edges: Ua", "R U' R U R U R U' R' U' R2", "Look 2"], ["Edges: Ub", "R2 U R U R' U' R' U' R' U R'", "Look 2"], ["Edges: H", "M2' U M2' U2 M2' U M2'", "Look 2"], ["Edges: Z", "M' U M2' U M2' U M' U2 M2'", "Look 2"]]},
'Advanced':{'F2L (41)':[["F2L 1", "U R U' R'", "Front-right slot"], ["F2L 2", "y' R' U' R", "Front-right slot"], ["F2L 3", "y' U' R' U R", "Front-right slot"], ["F2L 4", "R U R'", "Front-right slot"], ["F2L 5", "U' R U R' U2 R U' R'", "Front-right slot"], ["F2L 6", "U' R U2 R' U2 R U' R'", "Front-right slot"], ["F2L 7", "y' U R' U' R U2 R' U R", "Front-right slot"], ["F2L 8", "y' U R' U2 R U2 R' U R", "Front-right slot"], ["F2L 9", "y' U R' U' R U' R' U' R", "Front-right slot"], ["F2L 10", "U' R U2 R' y' U R' U' R", "Front-right slot"], ["F2L 11", "y' U R' U R U' R' U' R", "Front-right slot"], ["F2L 12", "U' R U R' U R U R'", "Front-right slot"], ["F2L 13", "y' U R' U2 R Dw' R U R'", "Front-right slot"], ["F2L 14", "U' R U' R' U R U R'", "Front-right slot"], ["F2L 15", "y' R' U R U' y U' R U R'", "Front-right slot"], ["F2L 16", "R U2 R' U' R U R'", "Front-right slot"], ["F2L 17", "R U' R' U d R' U' R", "Front-right slot"], ["F2L 18", "y' R' U2 R U R' U' R", "Front-right slot"], ["F2L 19", "U R U2 R' U R U' R'", "Front-right slot"], ["F2L 20", "U2 R U R' U R U' R'", "Front-right slot"], ["F2L 21", "y' U' R' U2 R U' R' U R", "Front-right slot"], ["F2L 22", "y' U2 R' U' R U' R' U R", "Front-right slot"], ["F2L 23", "R U R' U2 R U R' U' R U R'", "Front-right slot"], ["F2L 24", "y' R' U' R U2 R' U' R U R' U' R", "Front-right slot"], ["F2L 25", "y U' L' U L d R U' R'", "Front-right slot"], ["F2L 26", "R U' R' U R U' R'", "Front-right slot"], ["F2L 27", "y' R' U' R U R' U' R", "Front-right slot"], ["F2L 28", "U R U' R' F R' F' R", "Front-right slot"], ["F2L 29", "y' R' U R U' R' U R", "Front-right slot"], ["F2L 30", "R U R' U' R U R'", "Front-right slot"], ["F2L 31", "R U' R' y' R' U2 R", "Front-right slot"], ["F2L 32", "U' R U' R' U2 R U' R'", "Front-right slot"], ["F2L 33", "U' R U R' d R' U' R", "Front-right slot"], ["F2L 34", "R U R' U' R U R' U' R U R'", "Front-right slot"], ["F2L 35", "U' R U2 R' U R U R'", "Front-right slot"], ["F2L 36", "y' U R' U' R d' R U R'", "Front-right slot"], ["F2L 37", "R U' R' U' R U R' U2 R U' R'", "Front-right slot"], ["F2L 38", "R U' R' U y' R' U' R U' R' U' R", "Front-right slot"], ["F2L 39", "R U' R' Dw R' U2 R U2 R' U R", "Front-right slot"], ["F2L 40", "R U' R' U R U2 R' U R U' R'", "Front-right slot"], ["F2L 41", "R U' R' U d R' U' R U' R' U R", "Front-right slot"]],
'OLL (57)':[["OLL 1", "R U2 R2 F R F' U2 R' F R F'", "No edges oriented"], ["OLL 2", "F R U R' U' F' f R U R' U' f'", "No edges oriented"], ["OLL 3", "f R U R' U' f' U' F R U R' U' F'", "No edges oriented"], ["OLL 4", "f R U R' U' f' U F R U R' U' F'", "No edges oriented"], ["OLL 5", "l' U2 L U L' U l", "Square"], ["OLL 6", "r U2 R' U' R U' r'", "Square"], ["OLL 7", "r U R' U R U2 r'", "Small lightning"], ["OLL 8", "l' U' L U' L' U2 l", "Small lightning"], ["OLL 9", "R U R' U' R' F R2 U R' U' F'", "Fish"], ["OLL 10", "R U R' U R' F R F' R U2 R'", "Fish"], ["OLL 11", "r U R' U R' F R F' R U2 r'", "Small lightning"], ["OLL 12", "F R U R' U' F' U F R U R' U' F'", "Small lightning"], ["OLL 13", "F U R U2 R' U' R U R' F'", "Knight move"], ["OLL 14", "R' F R U R' F' R F U' F'", "Knight move"], ["OLL 15", "l' U' l L' U' L U l' U l", "Knight move"], ["OLL 16", "r U r' R U R' U' r U' r'", "Knight move"], ["OLL 17", "R U R' U R' F R F' U2 R' F R F'", "No edges oriented"], ["OLL 18", "r U R' U R U2 r2 U' R U' R' U2 r", "No edges oriented"], ["OLL 19", "r' R U R U R' U' r R2 F R F'", "No edges oriented"], ["OLL 20", "M U R U R' U' M2 U R U' r'", "No edges oriented"], ["OLL 21", "R U R' U R U' R' U R U2 R'", "All edges ok"], ["OLL 22", "R U2 R2 U' R2 U' R2 U2 R", "All edges ok"], ["OLL 23", "R2 D R' U2 R D' R' U2 R'", "All edges ok"], ["OLL 24", "r U R' U' r' F R F'", "All edges ok"], ["OLL 25", "F' r U R' U' r' F R", "All edges ok"], ["OLL 26", "R U2 R' U' R U' R'", "All edges ok"], ["OLL 27", "R U R' U R U2 R'", "All edges ok"], ["OLL 28", "r U R' U' M U R U' R'", "Corners ok"], ["OLL 29", "R U R' U' R U' R' F' U' F R U R'", "Awkward"], ["OLL 30", "F U R U2 R' U' R U2 R' U' F'", "Awkward"], ["OLL 31", "R' U' F U R U' R' F' R", "P shape"], ["OLL 32", "R U B' U' R' U R B R'", "P shape"], ["OLL 33", "R' U' F' U F R", "T shape"], ["OLL 34", "R U R' U' R' F R F'", "C shape"], ["OLL 35", "R U R2 U' R' F R U R U' F'", "Fish"], ["OLL 36", "R U2 R2 F R F' R U2 R'", "W shape"], ["OLL 37", "L' U' L U' L' U L U L F' L' F", "Fish"], ["OLL 38", "F R' F' R U R U' R'", "W shape"], ["OLL 39", "R U R' U R U' R' U' R' F R F'", "Big lightning"], ["OLL 40", "L F' L' U' L U F U' L'", "Big lightning"], ["OLL 41", "R' F R U R' U' F' U R", "Awkward"], ["OLL 42", "R U R' U R U2 R' F R U R' U' F'", "Awkward"], ["OLL 43", "R' U' R U' R' U2 R F R U R' U' F'", "P shape"], ["OLL 44", "F U R U' R' F'", "P shape"], ["OLL 45", "F R U R' U' F'", "T shape"], ["OLL 46", "R' U' R' F R F' U R", "C shape"], ["OLL 47", "R' U' R' F R F' R' F R F' U R", "Small L"], ["OLL 48", "F R U R' U' R U R' U' F'", "Small L"], ["OLL 49", "r U' r2 U r2 U r2 U' r", "Small L"], ["OLL 50", "r' U r2 U' r2 U' r2 U r'", "Small L"], ["OLL 51", "f R U R' U' R U R' U' f'", "I shape"], ["OLL 52", "R U R' U R U' B U' B' R'", "I shape"], ["OLL 53", "r' U' R U' R' U R U' R' U2 r", "Small L"], ["OLL 54", "r U R' U R U' R' U R U2 r'", "Small L"], ["OLL 55", "R U2 R2 U' R U' R' U2 F R F'", "I shape"], ["OLL 56", "F R U R' U' R F' r U R' U' r'", "I shape"], ["OLL 57", "R U R' U' M' U R U' r'", "Corners ok"]],
'PLL (21)':[["Aa perm", "x R' U R' D2 R U' R' D2 R2", "PLL"], ["Ab perm", "R2 B2 R F R' B2 R F' R", "PLL"], ["E perm", "x' R U' R' D R U R' D' R U R' D R U' R' D'", "PLL"], ["F perm", "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R", "PLL"], ["Ga perm", "R2 U R' U R' U' R U' R2 D U' R' U R D'", "PLL"], ["Gb perm", "R' U' R U D' R2 U R' U R U' R U' R2 D", "PLL"], ["Gc perm", "R2 U' R U' R U R' U R2 D' U R U' R' D", "PLL"], ["Gd perm", "R U R' U' D R2 U' R U' R' U R' U R2 D'", "PLL"], ["H perm", "M2' U M2' U2 M2' U M2'", "PLL"], ["Ja perm", "R' U L' U2 R U' R' U2 R L", "PLL"], ["Jb perm", "R U R' F' R U R' U' R' F R2 U' R'", "PLL"], ["Na perm", "R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'", "PLL"], ["Nb perm", "R' U R U' R' F' U' F R U R' F R' F' R U' R", "PLL"], ["Ra perm", "R U' R' U' R U R D R' U' R D' R' U2 R'", "PLL"], ["Rb perm", "R' U2 R U2 R' F R U R' U' R' F' R2", "PLL"], ["T perm", "R U R' U' R' F R2 U' R' U' R U R' F'", "PLL"], ["Ua perm", "R U' R U R U R U' R' U' R2", "PLL"], ["Ub perm", "R2 U R U R' U' R' U' R' U R'", "PLL"], ["V perm", "R' U R' U' y R' F' R2 U' R' U R' F R F", "PLL"], ["Y perm", "F R U' R' U' R U R' F' R U R' U' R' F R F'", "PLL"], ["Z perm", "M' U M2' U M2' U M' U2 M2'", "PLL"]]},
'2×2':{"OLL (7)": [["H", "R U R' U R U' R' U R U2 R'", "Ortega OLL"], ["Pi", "R U2 R2 U' R2 U' R2 U2 R", "Ortega OLL"], ["U", "R2 D R' U2 R D' R' U2 R'", "Ortega OLL"], ["T", "R U R' U' R' F R F'", "Ortega OLL"], ["L", "F R' F' R U R U' R'", "Ortega OLL"], ["Anti-Sune", "R U2 R' U' R U' R'", "Ortega OLL"], ["Sune", "R U R' U R U2 R'", "Ortega OLL"]], "PLL": [["Adjacent swap (T)", "R U R' U' R' F R2 U' R' U' R U R' F'", "Adjacent"], ["Adjacent swap (Jb)", "R U R' F' R U R' U' R' F R2 U' R'", "Adjacent"], ["Adjacent swap (short)", "R U2 R' U' R U2 L' U R' U' L", "Adjacent"], ["Diagonal swap (Y)", "F R U' R' U' R U R' F' R U R' U' R' F R F'", "Diagonal"]], "CLL (42)": [["CLL case 1", "R F' U' F R' U' R", "Sune / Anti-Sune"], ["CLL case 2", "R U R' U R U2 R'", "Sune / Anti-Sune"], ["CLL case 3", "R U2 R' U' R U' R'", "Sune / Anti-Sune"], ["CLL case 4", "R' F R F' R U R'", "Sune / Anti-Sune"], ["CLL case 5", "F R' F' R U2 R U2 R'", "Sune / Anti-Sune"], ["CLL case 6", "F' U F R' U2 R' U2 R", "Sune / Anti-Sune"], ["CLL case 7", "R U2 R' U2 R' F R F'", "Sune / Anti-Sune"], ["CLL case 8", "R' F2 R U2 R U' R' F", "Sune / Anti-Sune"], ["CLL case 9", "R F' U2 F R' U2 R U R2", "Sune / Anti-Sune"], ["CLL case 10", "R' F R2 F' R U2 R' U' R2", "Sune / Anti-Sune"], ["CLL case 11", "R2 F R U2 F U2 R' F' R2", "Sune / Anti-Sune"], ["CLL case 12", "R2 F R U2 F' U2 R' F' R2", "Sune / Anti-Sune"], ["CLL case 13", "R F R F' U' R'", "U / T / L"], ["CLL case 14", "F R' F' U' R' U R", "U / T / L"], ["CLL case 15", "F' U F U R U' R'", "U / T / L"], ["CLL case 16", "F' U' F U R U R'", "U / T / L"], ["CLL case 17", "R U2 F R F' U2 R'", "U / T / L"], ["CLL case 18", "R F' U F R2 U2 R U R'", "U / T / L"], ["CLL case 19", "R F2 R2 U R U' R F2 R'", "U / T / L"], ["CLL case 20", "R U2 R F2 R' U2 R F2 R2", "U / T / L"], ["CLL case 21", "R U2 R U F' U2 F U' R2", "U / T / L"], ["CLL case 22", "R' U F' R U' R' F2 U2 R", "U / T / L"], ["CLL case 23", "R' U R' F U' R U F2 R2", "U / T / L"], ["CLL case 24", "R' U2 R' U' F R2 F' U R2", "U / T / L"], ["CLL case 25", "R2 F2 R' U2 R F2 R' U2 R'", "U / T / L"], ["CLL case 26", "R2 U R' U' R2 U' F' U2 F", "U / T / L"], ["CLL case 27", "R2 U' R U R2 U F R2 F'", "U / T / L"], ["CLL case 28", "R2 U' R U2 R' U2 R U' R2", "U / T / L"], ["CLL case 29", "R U R' F2 U' R U' R' U F2", "U / T / L"], ["CLL case 30", "R U' R' F2 U R U2 R' U F'", "U / T / L"], ["CLL case 31", "R2 U2 R' U2 R2", "H / Pi"], ["CLL case 32", "R2 F R2 F2 U2 F R2", "H / Pi"], ["CLL case 33", "R U F2 U R2 U' F2 U2 R'", "H / Pi"], ["CLL case 34", "R U' R2 U R2 U R2 U' R", "H / Pi"], ["CLL case 35", "R U2 F2 U R2 U' F2 U' R'", "H / Pi"], ["CLL case 36", "R2 U R2 F' U2 F R2 U' R2", "H / Pi"], ["CLL case 37", "F R2 U2 F R2 F U' R' U' R2", "H / Pi"], ["CLL case 38", "F U' R' F' R U2 F' R U2 R'", "H / Pi"], ["CLL case 39", "R U' R F U2 R2 F R' U' R", "H / Pi"], ["CLL case 40", "R U' R' F U2 R2 F R U' R", "H / Pi"], ["CLL case 41", "R2 F2 R' U' R F2 R' U R'", "Adjacent / Diagonal swap"], ["CLL case 42", "R U' R' U' F2 U' R U R' U F2", "Adjacent / Diagonal swap"]], "EG-1 (43)": [["EG-1 case 1", "F R' U2 F2 R' F", "Sune / Anti-Sune"], ["EG-1 case 2", "F' R F2 U2 R F'", "Sune / Anti-Sune"], ["EG-1 case 3", "F U2 F U' F2 R U2 R'", "Sune / Anti-Sune"], ["EG-1 case 4", "F' U R' U2 R' F2 U R'", "Sune / Anti-Sune"], ["EG-1 case 5", "F2 U F R' U2 F2 U' R'", "Sune / Anti-Sune"], ["EG-1 case 6", "F2 U R' U R' U F' R2", "Sune / Anti-Sune"], ["EG-1 case 7", "R U F2 U2 R F' U' F2", "Sune / Anti-Sune"], ["EG-1 case 8", "R U' F2 R U2 R U' F", "Sune / Anti-Sune"], ["EG-1 case 9", "R U2 R' F2 U F' U2 F'", "Sune / Anti-Sune"], ["EG-1 case 10", "R2 F U' R U' R U' F2", "Sune / Anti-Sune"], ["EG-1 case 11", "R U2 R2 F2 U' R F' U R", "Sune / Anti-Sune"], ["EG-1 case 12", "R' U' F R' U F2 R2 U2 R'", "Sune / Anti-Sune"], ["EG-1 case 13", "F U2 R' F2 R U2 F'", "U / T / L"], ["EG-1 case 14", "F2 U' F' U2 F' U2 F'", "U / T / L"], ["EG-1 case 15", "F U' R2 U F U' F2 R", "U / T / L"], ["EG-1 case 16", "F' R2 F' R2 F' U' F2 R2", "U / T / L"], ["EG-1 case 17", "F' U R2 U' R' F U2 R'", "U / T / L"], ["EG-1 case 18", "R U F' U2 F' U' F R2", "U / T / L"], ["EG-1 case 19", "R U2 F' R U R2 U' F", "U / T / L"], ["EG-1 case 20", "R' F' U R2 U R F' R2", "U / T / L"], ["EG-1 case 21", "R' U' R2 U F' R2 U R'", "U / T / L"], ["EG-1 case 22", "R' U2 R' F2 U2 R' U' F2", "U / T / L"], ["EG-1 case 23", "R2 F R' U' R2 U' F R", "U / T / L"], ["EG-1 case 24", "R2 F' U F U2 F U' R'", "U / T / L"], ["EG-1 case 25", "R2 F2 U' F' U2 F' R2 F'", "U / T / L"], ["EG-1 case 26", "F' R U2 R' F' U2 R U R'", "U / T / L"], ["EG-1 case 27", "R U F2 U' F U' R2 U R2", "U / T / L"], ["EG-1 case 28", "R U2 R F2 U' F' R U' R", "U / T / L"], ["EG-1 case 29", "R U2 R' F R U' R2 F' R", "U / T / L"], ["EG-1 case 30", "R' U R' F U F2 R' U2 R'", "U / T / L"], ["EG-1 case 31", "R U R2 F' R2 U R'", "H / Pi"], ["EG-1 case 32", "F R U2 F2 R' F2 R' F'", "H / Pi"], ["EG-1 case 33", "F U' R U' R' F U' F2", "H / Pi"], ["EG-1 case 34", "F' R U' F R2 U' F' R'", "H / Pi"], ["EG-1 case 35", "F' R U' R' U F' U2 F'", "H / Pi"], ["EG-1 case 36", "R U' R F' R' F R2 F", "H / Pi"], ["EG-1 case 37", "R' U' R' F2 U F' R F'", "H / Pi"], ["EG-1 case 38", "F U' R U2 R2 F' R U F'", "H / Pi"], ["EG-1 case 39", "R F U R2 F R' F2 U2 R'", "H / Pi"], ["EG-1 case 40", "R U2 F' U F R F' R F", "H / Pi"], ["EG-1 case 41", "R U' F U2 F' U R'", "Adjacent / Diagonal swap"], ["EG-1 case 42", "R2 U F2 U2 R2 U R2", "Adjacent / Diagonal swap"], ["EG-1 case 43", "R' U F' R2 F R' F' R2 F2", "Adjacent / Diagonal swap"]], "PBL (Ortega)": [["Top no bar / Bottom no bar", "R2 F2 R2", "PBL"], ["Top no bar / Bottom bar", "F U' R F2 R' F R'", "PBL"], ["Top no bar / Bottom bar #2", "F' U R' U2 R U' F", "PBL"], ["Top bar / Bottom bar", "F2 U F2 U2 R2 U F2", "PBL"], ["Top bar / Bottom bar #2", "F2 U R2 U2 F2 U R2", "PBL"], ["Top no bar / Bottom bar #3", "R F' R F2 R' U F'", "PBL"], ["Top no bar / Bottom bar #4", "R U' F U2 F' U R'", "PBL"], ["Top bar / Bottom no bar", "R U' R F2 R' U R'", "PBL"], ["Top bar / Bottom bar #3", "R2 U F2 U2 R2 U R2", "PBL"], ["Top bar / Bottom bar #4", "R2 U R2 U2 F2 U F2", "PBL"], ["Top solved / Bottom bar", "R' F U' R2 U F' R' F2 R2", "PBL"], ["Top solved / Bottom bar #2", "R' U F' R2 F R' F' R2 F2", "PBL"], ["Top solved / Bottom bar #3", "R2 F2 R' F' R F2 R' U F'", "PBL"], ["Top solved / Bottom bar #4", "R2 F2 R' U' F U2 F' U R'", "PBL"], ["Top bar / Bottom solved", "R2 F2 R' U' R F2 R' U R'", "PBL"], ["Top solved / Bottom no bar", "R U' R U R' F2 R' U' R' U F2", "PBL"], ["Top no bar / Bottom solved", "R U' R' U' F2 U' R U R' U F2", "PBL"]]}};
const flip=st=>{const c=clone(st);parse('x2').forEach(m=>apply(c,m));return c};
function cardView(alg){const tw=sub.a=='2×2',st=caseOf(alg,tw),b=sub.b;
 if(b.startsWith('OLL'))return drawTop(st,'oll',tw);if(b.startsWith('PLL'))return drawTop(st,'pll',tw);
 if(tw&&b.startsWith('CLL'))return drawTop(st,'full',true);
 if(tw)return'<div style="display:flex;gap:4px"><div style="flex:1">'+drawTop(st,'full',true)+'</div><div style="flex:1">'+drawTop(flip(st),'full',true)+'</div></div>';
 return draw(st,null,{two:tw})}
function algs(){const S=ALG[sub.a];pills($('#as'),Object.keys(ALG).map(k=>[k,k]),()=>sub.a,v=>{sub.a=v;sub.b=Object.keys(ALG[v])[0]||''});
 const ks=Object.keys(S);$('#as2').style.display=ks.length?'':'none';if(ks.length){if(!S[sub.b])sub.b=ks[0];pills($('#as2'),ks.map(k=>[k,k]),()=>sub.b,v=>sub.b=v)}
 const L=ks.length?S[sub.b]:[];
 if(!L.length){$('#ag').innerHTML='<div class="c" style="grid-column:1/-1">Not added yet. This set is coming in the next update.</div>';return}
 $('#ag').innerHTML=L.map((x,i)=>`<div class="al" data-alg="${i}"><div style="margin:auto;max-width:${sub.a=='2×2'&&/^(EG|PBL)/.test(sub.b)?'175px':'120px'}">${imgs(cardView(x[1]))}</div><b>${x[0]}</b><small>${x[2]}</small></div>`).join('')}
$('#ag').onclick=e=>{const b=e.target.closest('[data-alg]');if(!b)return;const x=ALG[sub.a][sub.b][b.dataset.alg];openAlg(x[0],x[1],x[2])};
let pl={run:0,raf:0};
function openAlg(name,alg,tag){const TW=sub.a=='2×2',mv=parse(alg),s0=caseOf(alg,TW);let c=clone(s0),i=0,t0=null,sp=1,on=0;
 $('#mc').innerHTML=`<h3>${name} <span class="mu">${tag||''}</span></h3><div id="av" style="width:min(210px,58vw);margin:auto"></div><div id="ad" style="min-height:40px;font-weight:600;margin:6px 0"></div><div>${mv.map((m,j)=>`<span class="chip" id="ch${j}">${m.n}</span>`).join('')}</div><div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="pp">▶ Play</button><button class="btn g" id="rs">⟲</button><select id="spd"><option value=".5">Very slow</option><option value="1" selected>Slow</option><option value="2">Normal</option><option value="4">Fast</option></select><button class="btn g" id="cl">Close</button></div>`;
 $('#md').classList.add('on','sm');
 const say=j=>{document.querySelectorAll('.chip').forEach((q,k)=>q.classList.toggle('on',k==j));const m=mv[j];$('#ad').textContent=m?`${j+1}/${mv.length}: ${m.all?'Turn the whole cube ('+m.f+')':FN[m.f]+('MS'.includes(m.f)?'':' face')+(m.w?' and middle slice':'')} ${m.k==2?'half turn (180°)':m.k<0?'counter-clockwise':'clockwise'}`:'Done. The cube is solved.'};
 const CC={},show=an=>paint($('#av'),draw(c,an,{two:TW,cache:CC}));show();say(0);
 const reset=()=>{CC.key=null;cancelAnimationFrame(pl.raf);on=0;c=clone(s0);i=0;t0=null;$('#pp').textContent='▶ Play';show();say(0)};
 const step=ts=>{if(!on)return;if(t0==null)t0=ts;const m=mv[i],D=1800/sp,u=Math.min(1,(ts-t0)/D),e=u<.5?2*u*u:1-2*(1-u)*(1-u);
  show({a:m.a,l:m.l,w:m.w,all:m.all,t:m.t*e,key:i});say(i);
  if(ts-t0>=D+300/sp){apply(c,m);i++;t0=null;if(i>=mv.length){on=0;show();say(i);$('#pp').textContent='▶ Replay';i=-1;return}}
  pl.raf=requestAnimationFrame(step)};
 $('#pp').onclick=()=>{if(i==-1)reset();on=!on;$('#pp').textContent=on?'⏸ Pause':'▶ Play';if(on){t0=null;pl.raf=requestAnimationFrame(step)}};
 $('#rs').onclick=reset;$('#spd').onchange=e=>sp=+e.target.value;$('#cl').onclick=()=>{cancelAnimationFrame(pl.raf);on=0;closeS()}}
// ---- settings ----
const PRE={'Cube Clash blue':{bg:'#0b3a8f',pn:'#ffffff',tx:'#10234f',ac:'#ffd21f',bt:'#ffffff'},Midnight:{bg:'#0f0f12',pn:'#1b1b22',tx:'#f2f2f2',ac:'#f5c518',bt:'#f2f2f2'},Light:{bg:'#eef2fb',pn:'#ffffff',tx:'#10234f',ac:'#2f6fed',bt:'#10234f'}};
const CN={bg:'Background',pn:'Cards',tx:'Card text',ac:'Buttons / accent',bt:'Text on background'};

// ---- import: Cubify CSV, csTimer JSON / text, other CSV with a header, plain time lists ----
function splitCSV(l){const o=[];let c='',q=false;for(let i=0;i<l.length;i++){const ch=l[i];if(q){if(ch=='"'&&l[i+1]=='"'){c+='"';i++}else if(ch=='"')q=false;else c+=ch}else if(ch=='"')q=true;else if(ch==','){o.push(c);c=''}else c+=ch}o.push(c);return o}
const impPz=v=>{v=String(v||'').toLowerCase().replace(/[×\s]/g,m=>m==' '?'':'x').replace(/^(\d)x\1x\1$/,'$1x$1');return v&&PZ.some(p=>p[0]==v)?v:''};
const impPen=v=>{v=String(v||'').trim().toLowerCase();return /dnf/.test(v)?'dnf':/^\+?2(\.0+)?$|\+2/.test(v)?2:0};
const impTs=v=>{v=String(v||'').replace(/"/g,'').trim();if(!v)return 0;if(/^\d+(\.\d+)?$/.test(v)){const n=+v;return n>1e12?n:n>1e9?n*1000:0}const d=Date.parse(v);return isNaN(d)?0:d};
function parseImport(txt){
 txt=txt.replace(/^﻿/,'').trim();const out=[];if(!txt)return out;
 if(txt[0]=='{'){try{const j=JSON.parse(txt);Object.keys(j).filter(k=>/^session/i.test(k)).forEach(k=>(j[k]||[]).forEach(r=>{const tm=r[0]||[0,0],pn=tm[0];out.push({t:tm[1]||0,pen:pn<0?'dnf':pn>0?2:0,scr:r[1]||'',note:r[2]||'',ts:r[3]?r[3]*1000:0})}));return out}catch(e){}}
 const lines=txt.split(/\r?\n/).filter(l=>l.trim());
 const f0=lines[0];
 if(f0.includes(',')&&!f0.includes(';')&&/[a-z]/i.test(f0.replace(/"/g,'').split(',')[0])&&!/^\s*"?\d+[:.]?\d*"?\s*,/.test(f0)){ // CSV with a header row
  const h=splitCSV(f0).map(x=>x.trim().toLowerCase().replace(/[^a-z0-9]+/g,'_')),ix=(...n)=>{for(const k of n){const i=h.indexOf(k);if(i>=0)return i}return -1};
  const iRaw=ix('raw_time_s','raw_time','time_s','time','solve_time','result','seconds'),iFin=ix('final_time_s','final_time'),iMs=ix('ms','time_ms','raw_time_ms'),iPen=ix('penalty','pen'),iTs=ix('solved_at','date','timestamp','time_stamp','datetime','created_at'),iScr=ix('scramble','scr'),iPz=ix('puzzle','event','cube','puzzle_type'),iNote=ix('note','notes','comment');
  if(iRaw<0&&iFin<0&&iMs<0)return out;
  for(const l of lines.slice(1)){const c=splitCSV(l);let pen=iPen>=0?impPen(c[iPen]):0,t,dn=false;
   if(iMs>=0&&c[iMs]!==''){t=Math.round(+c[iMs])}
   else{const rv=iRaw>=0?c[iRaw]:'';let x=pt(String(rv||''));if(x==null||(x=='dnf'&&iFin>=0)){x=iFin>=0?pt(String(c[iFin]||'')):x;if(x!=null&&x!='dnf'&&pen===2)x-=2000}if(x==null)continue;if(x=='dnf'){dn=true;t=0}else t=x}
   if(dn)pen='dnf';if(!dn&&(!isFinite(t)||t<0))continue;
   out.push({t,pen,scr:iScr>=0?(c[iScr]||'').trim():'',note:iNote>=0?(c[iNote]||'').trim():'',ts:iTs>=0?impTs(c[iTs]):0,pz:iPz>=0?impPz(c[iPz]):''})}
  return out}
 for(const l of lines){const p=l.includes(';')?l.split(';'):[l];const t=pt(p[0]);if(t==null)continue;
  const scr=(p[1]||'').replace(/"/g,'').trim(),scrOk=/^[RLUDFBrludfbxyzMSEw2'\s]+$/.test(scr)||/^[ULRBulrb'\s]+$/.test(scr);
  out.push({t:t=='dnf'?0:t,pen:t=='dnf'?'dnf':0,scr:scrOk?scr:'',note:'',ts:impTs(p[2])})}
 return out}
function doImport(txt){
 const rows=parseImport(txt);if(!rows.length)return 'Nothing readable found. Check that this is a Cubify CSV, a csTimer export, or a list of times.';
 // A row is a copy of a saved solve when the puzzle, scramble and second of the date match and the time differs by at most 10 ms
 // (some exports round to hundredths). Rows without a date match by puzzle, penalty, scramble and time. Each saved solve can be matched only once,
 // so two real solves with the same time both stay, and importing a file twice adds nothing.
 const A=new Map(),B=new Map(),push=(m,k,t)=>{(m.get(k)||m.set(k,[]).get(k)).push(t)};
 db.s.forEach(x=>{push(A,[x.pz,x.pen,x.scr].join('|'),x.t);push(B,[x.pz,x.scr,Math.floor(x.ts/1000)].join('|'),x.t)});
 const take=(m,k,t,tol)=>{const a=m.get(k);if(!a)return false;let bi=-1,bd=1e9;a.forEach((v,i)=>{const d=Math.abs(v-t);if(d<=tol&&d<bd){bd=d;bi=i}});if(bi<0)return false;a.splice(bi,1);return true};
 const base=Date.now()-rows.length*1000,stamp=Date.now().toString(36);let added=0,have=0;
 rows.forEach((r,i)=>{r.pz=r.pz||db.pz;
  const dup=r.ts?take(B,[r.pz,r.scr,Math.floor(r.ts/1000)].join('|'),r.t,10):take(A,[r.pz,r.pen,r.scr].join('|'),r.t,0);
  if(dup){have++;return}
  db.s.push({id:'i'+stamp+'-'+i,t:r.t,ts:r.ts||base+i*1000,pz:r.pz,pen:r.pen,scr:r.scr,note:r.note||''});added++});
 sv();last=null;render();
 return 'Found '+rows.length+' solves: '+added+' added, '+have+' already in the app.'}
function exp(){return db.s.filter(s=>s.pz==db.pz).sort((a,b)=>a.ts-b.ts).map(s=>`"${s.pen==='dnf'?'DNF':fmt(eff(s))}"; "${s.scr}"; "${new Date(s.ts).toISOString()}"`).join('\n')}
function pt(s){s=s.replace(/"/g,'').trim();if(/dnf/i.test(s))return'dnf';const m=s.split(':'),x=parseFloat(m.pop());return isNaN(x)?null:Math.round(((m.length?+m[0]:0)*60+x)*1000)}
// ---- background picture, overlay and parallax ----
const KB='cubify2.bg';
function applyBg(){let d='';try{d=localStorage.getItem(KB)||''}catch(e){}const b=$('#bg'),r=document.documentElement.style;b.style.backgroundImage=d?`url(${d})`:'';b.className=d?'img':'blobs';
 document.body.classList.toggle('glass',!!db.gl);document.body.classList.toggle('blur',!!db.bl);document.body.classList.toggle('hasbg',!!d||!!db.gl);r.setProperty('--ov',db.ov/100);r.setProperty('--gb',db.gb+'px');r.setProperty('--gbe',Math.min(db.gb,gcap)+'px');document.body.classList.toggle('lag',!gcap)}
let pxx=0,pyy=0,ptk=0;function par(){ptk=0;const lx=innerWidth*.06,ly=innerHeight*.06,cl=(v,m)=>Math.max(-m,Math.min(m,v));$('#bg').style.transform=`translate3d(${cl(pxx,lx).toFixed(1)}px,${cl(pyy,ly).toFixed(1)}px,0) scale(1.05)`} // never slide further than the spare edge of the scaled picture
addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){pxx=(e.clientX/innerWidth-.5)*-20;pyy=(e.clientY/innerHeight-.5)*-20;if(!ptk){ptk=1;requestAnimationFrame(par)}}});
function bgFile(f){const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{const r=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*r;c.height=im.height*r;c.getContext('2d').drawImage(im,0,0,c.width,c.height);
 try{localStorage.setItem(KB,c.toDataURL('image/jpeg',.82));$('#bgm').textContent='Picture saved in this browser.'}catch(x){$('#bgm').textContent='Picture too large to store in this browser.'}URL.revokeObjectURL(u);applyBg()};im.src=u}
function sett(){$('#p-set').innerHTML=`<div class="c"><h3>Background and liquid glass</h3><label class="row" style="justify-content:space-between">Liquid glass style<input type="checkbox" id="gl" ${db.gl?'checked':''}></label><label class="row" style="justify-content:space-between">Real blur (can lag on some phones)<input type="checkbox" id="gbl" ${db.bl?'checked':''}></label><div class="mu" style="margin:6px 0 10px">Frosted glass cards with depth. With no picture, an animated glass gradient is used.</div><div class="row"><input type="file" id="bgf" accept="image/*" style="flex:1;min-width:0"><button class="btn g" id="bgr">Remove picture</button></div><div class="mu" id="bgm" style="margin:6px 0"></div><label>Gray overlay <span id="ovv">${db.ov}%</span><input type="range" id="ovr" min="0" max="70" value="${db.ov}" style="width:100%"></label><label>Glass blur <span id="gbv">${db.gb}px</span><input type="range" id="gbr" min="4" max="40" value="${db.gb}" style="width:100%"></label><div class="mu" id="gmsg">${gMsg()}</div><div class="mu">The picture stays in this browser only. It is resized and never uploaded.</div></div>
<div class="c" id="btc"></div>`+`<div class="c"><h3>Colors and font</h3><div class="row" style="margin-bottom:10px">${Object.keys(PRE).map(n=>`<button class="btn g" data-pre="${n}">${n}</button>`).join('')}</div><div class="colors">${Object.keys(CN).map(k=>`<label>${CN[k]}<input type="color" data-col="${k}" value="${db.th[k]}"></label>`).join('')}<label>Font<select id="ff">${[['Poppins','Poppins'],["'Pixelify Sans'",'Pixel'],['system-ui','System'],["'Courier New'",'Mono']].map(f=>`<option value="${f[0]}"${db.th.ff==f[0]?' selected':''}>${f[1]}</option>`).join('')}</select></label></div></div>
<div class="c"><h3>Account</h3><input type="text" id="nm" placeholder="Your name" value="${esc(db.nm)}"><div class="mu" style="margin:8px 0">No password and no server. Make a backup code, then paste it on another phone or browser to bring your solves, Daily Ao5 history and settings across. Restoring adds missing solves and never deletes yours. Anyone who has the code can read your solves, so keep it private.</div><div class="row"><button class="btn" id="bkc">Copy backup code</button><button class="btn g" id="bkd">Save as file</button><button class="btn g" id="bkr">Restore from code</button></div><textarea id="bkt" style="margin-top:8px" placeholder="Backup code appears here. To restore, paste a code here and tap Restore."></textarea><input type="file" id="bkf" accept=".txt,text/plain" style="margin-top:6px;width:100%"><div class="mu" id="bko" style="margin-top:6px"></div></div>
<div class="c"><h3>Profile and account</h3><div class="mu">Tap the round avatar at the top left to edit your profile, sign in or create an account.</div></div>
<div class="c"><h3>Export (${db.pz})</h3><button class="btn" id="ex">Show my solves</button> <button class="btn g" id="cp">Copy</button><textarea id="ot" readonly placeholder="Format: &quot;time&quot;; &quot;scramble&quot;; &quot;date&quot;"></textarea></div>
<div class="c"><h3>Import (${db.pz})</h3><div class="mu" style="margin-bottom:8px">Reads Cubify CSV, csTimer (JSON or text export), other CSV files with a header row, and plain lists of times. Repeated times are kept. Importing the same file twice adds nothing.</div><input type="file" id="imf" accept=".csv,.txt,.json,text/*" style="margin-bottom:8px"><textarea id="it" placeholder="Choose a file above, or paste the contents here"></textarea><button class="btn" id="im">Import</button> <button class="btn g" id="imfix">Remove broken 0.00 imports</button> <div class="mu" id="ims" style="margin-top:6px"></div></div>
<div class="c"><h3>Data</h3><button class="btn g" id="clr">Delete all solves</button></div>`;
 $('#p-set').oninput=e=>{const k=e.target.dataset.col;if(k){db.th[k]=e.target.value;theme();sv()}if(e.target.id=='nm'){db.nm=e.target.value;sv()}};
 $('#ff').onchange=e=>{db.th.ff=e.target.value;theme();sv()};
 $('#gl').onchange=e=>{db.gl=e.target.checked;sv();applyBg()};$('#gbl').onchange=e=>{db.bl=e.target.checked;gReset();sv();applyBg()};$('#ovr').oninput=e=>{db.ov=+e.target.value;$('#ovv').textContent=db.ov+'%';sv();applyBg()};$('#gbr').oninput=e=>{db.gb=+e.target.value;gReset();$('#gbv').textContent=db.gb+'px';sv();applyBg()};
 $('#bgr').onclick=()=>{try{localStorage.removeItem(KB)}catch(e){}$('#bgm').textContent='Picture removed.';applyBg()};$('#bgf').onchange=e=>{if(e.target.files[0])bgFile(e.target.files[0])};
 $('#ex').onclick=()=>$('#ot').value=exp()||'';$('#cp').onclick=()=>{$('#ot').select();try{navigator.clipboard.writeText($('#ot').value)}catch(e){document.execCommand('copy')}};
 $('#imf').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('#ims').textContent='Reading '+f.name+'…';$('#it').value=await f.text();$('#ims').textContent=f.name+' loaded. Tap Import.'};
 $('#im').onclick=()=>{$('#ims').textContent=doImport($('#it').value)};
 $('#imfix').onclick=()=>{const n=db.s.length;db.s=db.s.filter(x=>!(x.t===0&&x.pen===0&&x.note==='imported'));sv();last=null;$('#ims').textContent=(n-db.s.length)+' broken imports removed.'}
 btUI();let ar=0;$('#clr').onclick=e=>{if(!ar){ar=1;e.target.textContent='Tap again to delete everything';setTimeout(()=>{ar=0;e.target.textContent='Delete all solves'},4000);return}db.s=[];sv();last=null;ar=0;e.target.textContent='Delete all solves'};
 $('#p-set').onclick=e=>{const b=e.target.closest('[data-pre]');if(b){Object.assign(db.th,PRE[b.dataset.pre]);theme();sv();sett()}}}
// ---- render ----
function render(){const a=list();
 if(tab=='timer'){pills($('#pz'),PZ,()=>db.pz,v=>{db.pz=v;sv();last=null;tm.textContent='0.00';newScr()});$('#tq').innerHTML=[['Best',fmt(pb(a))],['Ao5',fmt(avg(a,5))],['Ao12',fmt(avg(a,12))],['Ao1000',fmt(avg(a,1000))],['Best Ao5',fmt(bavg(a,5))],['Ao100',fmt(avg(a,100))],['Ao50',fmt(avg(a,50))],['Mean',fmt(mean(a)),`<small class="mu" style="width:100%">${a.length} solve${a.length==1?'':'s'}</small>`]].map(c=>`<div class="k kk"><span class="mu">${c[0]}</span><b>${c[1]}</b>${c[2]||''}</div>`).join('');$('#pb').innerHTML=last&&db.s.some(s=>s.id==last)?acts(last):'';
  const rv=a.slice(-5).reverse();$('#rc').innerHTML='<div class="rh"><b>Recent solves</b><span class="mu">tap one to edit</span></div>'+(rv.length?'<div class="rs">'+rv.map((x,i)=>`<button class="rb${i?'':' new'}" data-rs="${x.id}"><small class="mu">#${a.length-i}</small><b>${x.pen==='dnf'?'DNF':fmt(eff(x))+(x.pen===2?'+':'')}</b></button>`).join('')+'</div>':'<div class="mu">No solves yet. Hold anywhere on the timer to start.</div>')}
 if(tab=='hist'){pills($('#hz'),PZ,()=>db.pz,v=>{db.pz=v;sv();last=null;newScr()});hist()}
 if(tab=='stats'&&window.anRender)anRender();
 if(tab=='daily'){pills($('#dz'),PZ,()=>db.pz,v=>{db.pz=v;sv();newScr()});daily()}
 if(tab=='algs')algs();if(tab=='lb')lbView()
 if(tab=='set')sett()}
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)};
async function mkCode(){const j=JSON.stringify({v:1,nm:db.nm,s:db.s,da:db.da,th:db.th,ov:db.ov,gb:db.gb,gl:db.gl,bl:db.bl});
 if(window.CompressionStream){const st=new Blob([j]).stream().pipeThrough(new CompressionStream('gzip'));return'CF2:'+b64(new Uint8Array(await new Response(st).arrayBuffer()))}
 return'CF1:'+b64(new TextEncoder().encode(j))}
async function rdCode(c){c=c.trim();const k=c.slice(0,4),raw=Uint8Array.from(atob(c.slice(4)),x=>x.charCodeAt(0));let j;
 if(k=='CF2:'){const st=new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'));j=await new Response(st).text()}else if(k=='CF1:')j=new TextDecoder().decode(raw);else throw 0;return JSON.parse(j)}
document.addEventListener('click',async e=>{const id=e.target.id;if(!/^bk[cdr]$/.test(id))return;const msg=t=>{const o=$('#bko');if(o)o.textContent=t};
 if(id=='bkc'){const c=await mkCode();$('#bkt').value=c;try{await navigator.clipboard.writeText(c);msg('Code copied. It holds '+db.s.length+' solves.')}catch(x){$('#bkt').select();msg('Select the code and copy it.')}}
 if(id=='bkd'){const c=await mkCode(),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([c],{type:'text/plain'}));a.download='cubify-backup.txt';a.click();msg('Saved cubify-backup.txt')}
 if(id=='bkr'){try{const o=await rdCode($('#bkt').value);if(!o||!Array.isArray(o.s))throw 0;const have=new Set(db.s.map(s=>s.id));let n=0;
  o.s.forEach(s=>{if(s&&s.id&&typeof s.t=='number'&&s.ts&&s.pz&&!have.has(s.id)){db.s.push(s);n++}});
  if(o.da&&Array.isArray(o.da.hist)){const h=new Set(db.da.hist.map(x=>x.ts));o.da.hist.forEach(x=>{if(x&&!h.has(x.ts))db.da.hist.push(x)})}
  if(o.nm)db.nm=o.nm;if(o.th)Object.assign(db.th,o.th);['ov','gb','gl','bl'].forEach(k=>{if(o[k]!==undefined)db[k]=o[k]});sv();theme();applyBg();sett();
  $('#bko').textContent=n+' new solves added.'}catch(x){msg('That code is not valid. Paste the whole code.')}}});
document.addEventListener('change',e=>{if(e.target.id=='bkf'){const f=e.target.files[0];if(f)f.text().then(t=>{$('#bkt').value=t.trim();$('#bko').textContent='File loaded. Tap Restore from code.'})}});
let sbc=null,accMsg='';const smsg=t=>{accMsg=t;const o=$('#sbo');if(o)o.textContent=t};
const SB_URL='https://hfwlkfjjrprornmvznjr.supabase.co',SB_KEY='sb_publishable_Ojl0SKrgW-ZGLTNwhp2zUw_ovnNOMcQ';
const sbFetch=(u,o)=>{o=Object.assign({},o||{});delete o.signal;if(o.headers&&!Array.isArray(o.headers)&&typeof o.headers.forEach=='function'){const h={};o.headers.forEach((v,k)=>{h[k]=v});o.headers=h}if(typeof u!='string'&&u&&u.url)u=u.url;return fetch(u,o)};
function sbInit(){const U=SB_URL||db.sbu,Kk=SB_KEY||db.sbk;if(!U||!Kk){smsg('Enter your Supabase URL and anon key first.');return null}if(!window.supabase){smsg('Could not load Supabase. Check your internet connection.');return null}if(!sbc)sbc=window.supabase.createClient(U,Kk,{global:{fetch:sbFetch}});return sbc}
function sbMerge(cl){const sy=new Set(db.sy||[]),loc=new Map(db.s.map(s=>[s.id,s])),cld=new Map((cl.s||[]).map(s=>[s.id,s])),out=[];
 loc.forEach((s,id)=>{if(cld.has(id)||!sy.has(id))out.push(s)});cld.forEach((s,id)=>{if(!loc.has(id)&&!sy.has(id))out.push(s)});
 const h=new Map();[...((cl.da&&cl.da.hist)||[]),...db.da.hist].forEach(x=>{if(x&&x.ts)h.set(x.ts,x)});
 if(!sy.size){if(cl.th)Object.assign(db.th,cl.th);if(cl.nm&&!db.nm)db.nm=cl.nm;if(cl.sess){db.sess=db.sess||[];cl.sess.forEach(x=>{if(!db.sess.some(y=>y.id==x.id&&y.pz==x.pz))db.sess.push(x)})}if(cl.pf)db.pf=Object.assign({},db.pf,cl.pf)}
 db.s=out;db.da.hist=[...h.values()].sort((a,b)=>a.ts-b.ts)}
// ---- Wi-Fi sync: solves the ESP32 timer uploaded to the cloud ("Sync to cloud" on the timer) ----
// Same identity as the Bluetooth path (timer name + timer's own number), so a solve that arrives both ways is kept once.
async function wifiPull(c,u){
 const rows=[];
 for(let from=0;;from+=1000){
  const r=await c.from('timer_solves').select('device,solve_id,ms,penalty,puzzle,scramble,ts,deleted').eq('user_id',u.id).order('device').order('solve_id').range(from,from+999);
  if(r.error)throw r.error;rows.push(...r.data);if(r.data.length<1000)break}
 const idx=new Map(db.s.filter(x=>x.dv&&x.did!=null).map(x=>[x.dv+':'+x.did,x])),tomb=new Set(btdb.tomb||[]);
 let add=0,upd=0,del=0;
 rows.forEach(m=>{
  const dv=m.device||'esp32',key=dv+':'+m.solve_id,s=idx.get(key);
  if(m.deleted){if(s){db.s=db.s.filter(x=>x!==s);if(last==s.id)last=null;del++}if(!tomb.has(key)){tomb.add(key);btdb.tomb.push(key)}return}
  if(tomb.has(key)||typeof m.ms!=='number'||m.ms<0)return;
  const pen=penIn(m.penalty);
  if(!s){const t=m.ts?Date.parse(m.ts):NaN;
   db.s.push({id:'d'+dv+'-'+m.solve_id,t:m.ms,ts:isFinite(t)?t:Date.now(),pz:SPZ.has(m.puzzle)?m.puzzle:db.pz,pen,scr:m.scramble||'',note:'',dv,did:m.solve_id,rev:1,et:0});add++}
  else if((s.rev||1)<=1&&s.pen!==pen){s.pen=pen;upd++}});
 if(add||upd||del){bsv();sv()}
 return{add,upd,del,total:rows.length}}
let lastSbAt=0;
async function sbSync(){const c=sbInit();if(!c)return;let m='';try{const u=(await c.auth.getUser()).data.user;if(!u){smsg('Sign in first.');return}
 const r=await c.from('cubify_data').select('data').eq('user_id',u.id).maybeSingle();if(r.error)throw r.error;
 sbMerge((r.data&&r.data.data)||{});let wm='';try{const w0=await wifiPull(c,u);if(w0&&(w0.add||w0.upd||w0.del))wm=' Timer (Wi-Fi): '+w0.add+' new'+(w0.upd?', '+w0.upd+' changed':'')+(w0.del?', '+w0.del+' removed':'')+'.'}catch(x){wm=' Timer solves not read: '+(/timer_solves|relation|schema cache/i.test((x&&x.message)||'')?'the timer_solves table is missing or not readable (see the setup SQL)':nerr(x))+'.'}theme();
 const w=await c.from('cubify_data').upsert({user_id:u.id,data:{v:1,nm:db.nm,sess:db.sess,pf:Object.assign({},db.pf,{img:undefined,url:undefined,fresh:undefined}),s:db.s,da:{hist:db.da.hist},th:db.th,ov:db.ov,gb:db.gb,gl:db.gl,bl:db.bl},updated_at:new Date().toISOString()});if(w.error)throw w.error;
 db.sy=db.s.map(s=>s.id);sv();m='Synced '+db.s.length+' solves at '+new Date().toLocaleTimeString()+'.'+wm;lastSbAt=Date.now();try{await lbPush(c,u)}catch(x){m+='. Leaderboard not updated: '+(x.message||x)}}catch(x){m='Sync failed: '+nerr(x)}
 if(tab=='set')sett();else render();smsg(m)}

document.addEventListener('change',e=>{if(e.target.id=='sbu'||e.target.id=='sbk'){db[e.target.id]=e.target.value.trim();sbc=null;sv()}});
document.addEventListener('visibilitychange',()=>{if(!db.sbs||!sbc)return;if(document.hidden)sbSync();else if(Date.now()-lastSbAt>30000&&st==='idle')sbSync()});
sub.l={z:'3x3',k:'single_ms'};let lbT=0;const nerr=x=>/fetch|network/i.test((x&&x.message)||'')?'Cannot reach Supabase from '+location.host+'. The Claude preview blocks it, so open your own hosted site.':((x&&x.message)||x);
const wkStart=d=>{const x=new Date(d===undefined?Date.now():d);x.setUTCHours(0,0,0,0);x.setUTCDate(x.getUTCDate()-((x.getUTCDay()+6)%7));return x}; // Monday 00:00 UTC, the same for everybody
const wkKey=()=>wkStart().toISOString().slice(0,10);
const wkLeft=()=>{const ms=Math.max(0,wkStart().getTime()+6048e5-Date.now()),d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4);return d?d+'d '+h+'h':h+'h '+m+'m'};
const wkMissing=x=>/PGRST205|42P01|schema cache|does not exist/i.test(((x&&(x.code+' '+x.message))||'')+'');
let lastLbPush=0;
async function lbPush(c,u){const un=accName(u),now=new Date().toISOString();let err=null;
 try{const rows=[];[['3x3']].forEach(p=>{const z=p[0],a=listAll(null,z),b=pb(a);if(b==null)return;const fm=a.map(eff).filter(isFinite);const x5=bavg(a,5),x12=bavg(a,12);rows.push({user_id:u.id,username:un,pz:z,single_ms:Math.round(b),ao5_ms:x5!=null&&isFinite(x5)?Math.round(x5):null,ao12_ms:x12!=null&&isFinite(x12)?Math.round(x12):null,mean_ms:fm.length?Math.round(fm.reduce((s,v)=>s+v,0)/fm.length):null,solves:a.length,updated_at:now})});
  if(rows.length){let w=await c.from('cubify_lb').upsert(rows,{onConflict:'user_id,pz'});if(w.error&&/mean_ms|solves/.test(w.error.message||''))w=await c.from('cubify_lb').upsert(rows.map(r=>{const o=Object.assign({},r);delete o.mean_ms;delete o.solves;return o}),{onConflict:'user_id,pz'});if(w.error)throw w.error}}catch(x){err=x}
 try{const w0=wkStart().getTime(),a=listAll(s=>s.ts>=w0,'3x3');
  if(a.length){const f=a.map(eff).filter(isFinite),x5=bavg(a,5),x12=bavg(a,12);
   const w=await c.from('cubify_lb_week').upsert([{user_id:u.id,username:un,pz:'3x3',week_start:wkKey(),single_ms:f.length?Math.round(Math.min(...f)):null,ao5_ms:x5!=null&&isFinite(x5)?Math.round(x5):null,ao12_ms:x12!=null&&isFinite(x12)?Math.round(x12):null,solves:a.length,updated_at:now}],{onConflict:'user_id,pz,week_start'});if(w.error)throw w.error}}catch(x){err=err||x}
 if(err)throw err}
async function lbView(){const S=sub.l,el=$('#p-lb'),tk=++lbT;S.w=S.w||'week';if(S.w!='week'&&S.k=='solves')S.k='single_ms';
 el.innerHTML='<div class="mu" style="margin:0 0 8px;text-align:center">3×3 leaderboard</div><div class="pills" id="lw"></div><div class="pills" id="lk"></div><div class="c" id="lbx">Loading...</div><div class="row"><button class="btn" id="lbup">Update my scores</button></div><div class="mu" id="lbm" style="margin-top:6px">Scores come from the times you sync. Sign in under Settings to appear here. The week runs Monday to Sunday (UTC).</div>';
 pills($('#lw'),[['week','This week'],['all','All time']],()=>S.w,v=>S.w=v);
 pills($('#lk'),S.w=='week'?[['single_ms','Single'],['ao5_ms','Ao5'],['ao12_ms','Ao12'],['solves','Solves']]:[['single_ms','Single'],['ao5_ms','Ao5'],['ao12_ms','Ao12']],()=>S.k,v=>S.k=v);
 const c=sbInit();if(!c){$('#lbx').textContent='Leaderboard is not connected.';return}
 try{const ses=(await c.auth.getSession()).data.session;if(tk!==lbT)return;
  if(ses&&Date.now()-lastLbPush>60000){lastLbPush=Date.now();try{await lbPush(c,ses.user)}catch(x){if(!wkMissing(x))console.warn(x)}if(tk!==lbT)return}
  const wk=S.w=='week',q=wk?c.from('cubify_lb_week').select('user_id,username,'+S.k).eq('pz',S.z).eq('week_start',wkKey()):c.from('cubify_lb').select('user_id,username,'+S.k).eq('pz',S.z);
  const r=await q.not(S.k,'is',null).order(S.k,{ascending:S.k!='solves'}).limit(50);if(tk!==lbT)return;if(r.error)throw r.error;await lbProf(c,r.data.map(x=>x.user_id));if(tk!==lbT)return;
  const my=ses?ses.user.id:null,med=['🥇','🥈','🥉'],val=x=>S.k=='solves'?x[S.k]:fmt(x[S.k]);
  const head=wk?'<div class="mu" style="margin:0 0 6px">Week of '+wkStart().toLocaleDateString(undefined,{day:'numeric',month:'short',timeZone:'UTC'})+' · resets in '+wkLeft()+'</div>':'';
  $('#lbx').innerHTML=head+(r.data.length?r.data.map((x,i)=>`<div class="dr"${x.user_id==my?' style="font-weight:700"':''}><span>${i<3?'<span class="lbm">'+med[i]+'</span>':'<span class="lbm" style="font-size:14px;text-align:center">'+(i+1)+'</span>'} ${lbAv(x.user_id)}<span class="lbn" data-u="${x.user_id}">${esc(x.username)}</span>${x.user_id==my?' (you)':''}</span><b>${val(x)}</b></div>`).join(''):(wk?'No scores this week yet. Solve a few times, then open this tab while signed in.':'No scores yet for this puzzle. Be the first: sign in and sync.'))}
 catch(x){if(tk===lbT)$('#lbx').textContent=wkMissing(x)&&S.w=='week'?'The weekly board is not set up yet. Run supabase-weekly-leaderboard.sql once in the Supabase SQL Editor, then reopen this tab.':'Leaderboard error: '+nerr(x)}}
document.addEventListener('click',async e=>{if(e.target.id!='lbup')return;const c=sbInit(),m=t=>{const o=$('#lbm');if(o)o.textContent=t};if(!c)return;try{const u=(await c.auth.getUser()).data.user;if(!u){m('Sign in under Settings first.');return}await lbPush(c,u);await lbView();m('Scores updated.')}catch(x){m('Failed: '+(x.message||x))}});
theme();applyBg();newScr();render();if(db.sbs)setTimeout(()=>sbSync(),1500);
addEventListener('resize',()=>document.documentElement.style.setProperty('--th',$('#tabs').offsetHeight+'px'));
document.documentElement.style.setProperty('--th',$('#tabs').offsetHeight+'px');
function closeS(){clearTimeout(nt);sv();document.body.classList.remove('pm');const m=$('#md');if(m.classList.contains('out'))return;m.classList.add('out');setTimeout(()=>{if(m.classList.contains('out'))m.classList.remove('on','sm','out')},300);setTimeout(()=>{if(tab!='algs')render()},320)}
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;tab=b.dataset.t;document.body.classList.toggle('tt',tab=='timer'||tab=='daily');tm=$('#time');
 const old=document.querySelector('.p.on'),nw=$('#p-'+tab);document.querySelectorAll('nav button').forEach(x=>x.classList.remove('on'));b.classList.add('on');b.scrollIntoView({inline:'center',behavior:'smooth',block:'nearest'});
 clearTimeout(tabT);document.querySelectorAll('.p').forEach(x=>{if(x!==old&&x!==nw)x.classList.remove('on','out')});
 if(old&&old!==nw){old.classList.remove('on');old.classList.add('out');tabT=setTimeout(()=>{old.classList.remove('out');render();nw.classList.add('on')},220)}else{render();nw.classList.add('on')}};
document.addEventListener('change',e=>{if(e.target.id=='gl'||e.target.id=='gbl'){document.body.classList.add('sw');setTimeout(()=>document.body.classList.remove('sw'),200)}},true);


// ================= Bluetooth timers: GAN smart timers and the recorder (the ESP32 timer is Wi-Fi only) =================
// Bluetooth state lives in its own storage key, NOT in db, so cloud sync and backup codes never carry it to another phone.
const KBT='cubify2.bt';let btdb={id:'',name:'',gan:'',ganName:'',qy:'',qyName:'',dev:'',pin:'',lastCs:0,pe:[],tomb:[]};
try{Object.assign(btdb,JSON.parse(localStorage.getItem(KBT))||{})}catch(e){}
const bsv=()=>{try{localStorage.setItem(KBT,JSON.stringify(btdb))}catch(e){}};
// ---- Bluetooth backend: native plugin in the Android app, Web Bluetooth in Chrome ----
const CAPJS=window.Capacitor,BLE=CAPJS&&CAPJS.Plugins&&CAPJS.Plugins.BluetoothLe;
const NATIVE=!!(BLE&&CAPJS.isNativePlatform&&CAPJS.isNativePlatform());
const uuid16=n=>"0000"+n.toString(16).padStart(4,"0")+"-0000-1000-8000-00805f9b34fb";
const NUS="6e400001-b5a3-f393-e0a9-e50e24dcca9e",NUS_RX="6e400002-b5a3-f393-e0a9-e50e24dcca9e",NUS_TX="6e400003-b5a3-f393-e0a9-e50e24dcca9e";
const GAN_SVC=uuid16(0xfff0),GAN_CHR=uuid16(0xfff5);
const toHex=u=>Array.from(u).map(b=>b.toString(16).padStart(2,"0")).join(" ");
const fromHex=h=>{const m=String(h||"").replace(/[^0-9a-fA-F]/g,""),o=new Uint8Array(m.length>>1);for(let i=0;i<o.length;i++)o[i]=parseInt(m.substr(i*2,2),16);return o};
const BT={devs:{},srv:{},ls:{},inited:false,
 avail(){return NATIVE||!!navigator.bluetooth},
 async init(){if(NATIVE&&!BT.inited){await BLE.initialize({androidNeverForLocation:false});BT.inited=true}},
 async pick(o){await BT.init();o=o||{};
  if(NATIVE){const r=await BLE.requestDevice({services:o.services||[],namePrefix:o.namePrefix||undefined,optionalServices:o.optional||[]}),d=r.device||r;return{id:d.deviceId,name:d.name||""}}
  const f=o.services&&o.services.length?{filters:[{services:o.services}]}:o.namePrefix?{filters:[{namePrefix:o.namePrefix}]}:{acceptAllDevices:true};
  const d=await navigator.bluetooth.requestDevice(Object.assign(f,{optionalServices:(o.optional||[]).concat(o.services||[])}));BT.devs[d.id]=d;return{id:d.id,name:d.name||""}},
 clear(id){(BT.ls[id]||[]).forEach(h=>{try{h.remove()}catch(e){}});BT.ls[id]=[]},
 async connect(id,onDisc){await BT.init();BT.clear(id);
  if(NATIVE){BT.ls[id].push(await BLE.addListener("disconnected|"+id,()=>{BT.clear(id);onDisc&&onDisc()}));await BLE.connect({deviceId:id,timeout:10000});return}
  const d=BT.devs[id];if(!d)throw new Error("pick the device again");
  d.addEventListener("gattserverdisconnected",()=>onDisc&&onDisc(),{once:true});BT.srv[id]=await d.gatt.connect()},
 async ch(id,svc,chr){const s=await BT.srv[id].getPrimaryService(svc);return s.getCharacteristic(chr)},
 async notify(id,svc,chr,cb){
  if(NATIVE){BT.ls[id]=BT.ls[id]||[];BT.ls[id].push(await BLE.addListener("notification|"+id+"|"+svc+"|"+chr,e=>cb(fromHex(e.value))));await BLE.startNotifications({deviceId:id,service:svc,characteristic:chr});return}
  const c=await BT.ch(id,svc,chr);await c.startNotifications();c.addEventListener("characteristicvaluechanged",e=>{const v=e.target.value;cb(new Uint8Array(v.buffer.slice(v.byteOffset,v.byteOffset+v.byteLength)))})},
 async write(id,svc,chr,u){
  if(NATIVE){await BLE.write({deviceId:id,service:svc,characteristic:chr,value:Array.from(u).map(b=>b.toString(16).padStart(2,"0")).join("")});return}
  const c=await BT.ch(id,svc,chr);await(c.writeValueWithResponse?c.writeValueWithResponse(u):c.writeValue(u))},
 async read(id,svc,chr){
  if(NATIVE){const r=await BLE.read({deviceId:id,service:svc,characteristic:chr});return fromHex(r.value)}
  const v=await(await BT.ch(id,svc,chr)).readValue();return new Uint8Array(v.buffer.slice(v.byteOffset,v.byteOffset+v.byteLength))},
 async services(id){
  if(NATIVE){const r=await BLE.getServices({deviceId:id});return(r.services||[]).map(s=>({uuid:s.uuid,chars:(s.characteristics||[]).map(c=>({uuid:c.uuid,props:c.properties||{}}))}))}
  const out=[];for(const s of await BT.srv[id].getPrimaryServices()){let cs=[];try{cs=await s.getCharacteristics()}catch(e){}out.push({uuid:s.uuid,chars:cs.map(c=>({uuid:c.uuid,props:c.properties}))})}return out},
 async disconnect(id){try{if(NATIVE){await BLE.disconnect({deviceId:id})}else if(BT.devs[id]&&BT.devs[id].gatt.connected)BT.devs[id].gatt.disconnect()}catch(e){}}
};
// ---- messages shown on the settings card ----
const BM={esp:'',gan:'',qy:''};let btLogText='';
const btSay=(k,t)=>{BM[k]=t;const e=document.getElementById(k=='esp'?'btes':k=='qy'?'btqy':'btgn');if(e)e.textContent=t};
function btLog(t){btLogText+=t+'\n';const e=document.getElementById('btlog');if(e){e.value=btLogText;e.scrollTop=e.scrollHeight}}
let btRq=0;const later=()=>{if(!btRq)btRq=requestAnimationFrame(()=>{btRq=0;render()})};
// ---- live display from a hardware timer (ESP32 or GAN): same look as the phone timer ----
let dRun=0,dStopAt=0,dseq=-1;
function devState(status,ms,scr){
 if(st!=='idle'||hold)return; // the phone timer is busy
 if((status==='holding'||status==='running')&&tab!=='timer'&&tab!=='daily'){const tb=document.querySelector('#tabs button[data-t="timer"]');if(tb)tb.click()} // the timer on the phone comes to the front when the real timer starts
 const T=$('#time');if(!T)return;
 if(scr&&scr!==cur)setScr(scr);
 cancelAnimationFrame(dRun);
 if(status==='holding'){document.body.classList.add('focus');T.style.color='#e03131';T.textContent='0.00'}
 else if(status==='ready'){document.body.classList.add('focus');T.style.color='#2f9e44'}
 else if(status==='running'||status==='inspecting'){document.body.classList.add('focus');T.style.color='';const b=performance.now()-(ms||0),f=()=>{T.textContent=fmt(performance.now()-b);dRun=requestAnimationFrame(f)};f()}
 else if(status==='stopped'){document.body.classList.remove('focus');T.style.color='';T.textContent=fmt(ms||0);dStopAt=Date.now()}
 else{document.body.classList.remove('focus');T.style.color=''}
}
// ---- ESP32 timer: Wi-Fi only. Its solves arrive through the cloud (wifiPull above). ----
const penOut=s=>s.pen==='dnf'?'DNF':s.pen===2?'+2':'none',penIn=p=>p==='DNF'?'dnf':p==='+2'?2:0;
const SPZ=new Set(PZ.map(p=>p[0]));
// Edits made here to a timer solve stay in the app (they are not sent back to the timer). A delete is remembered so the solve does not come back.
function devEdit(s,del){if(!s||!s.dv||s.did==null||s.dv==='gan')return;
 s.rev=(s.rev||1)+1;s.et=Date.now();const key=s.dv+':'+s.did;if(del&&!btdb.tomb.includes(key))btdb.tomb.push(key);bsv()}
// ---- GAN Smart Timer / GAN Halo ----
// Packet as far as known (UNTESTED on a real timer): FE <len> 01 <state> [min sec msLo msHi when stopped] <crc16>. Every packet is also copied to the recorder box.
const gan={live:false,want:false,run:false,id:''};
const GS={GET_SET:1,HANDS_OFF:2,RUNNING:3,STOPPED:4,IDLE:5,HANDS_ON:6,FINISHED:7};
function ganRx(u){
 btLog('GAN '+toHex(u));
 if(u.length<4||u[0]!==0xFE||u[2]!==1)return;
 const s=u[3];
 if(s===GS.HANDS_ON)devState('holding');
 else if(s===GS.GET_SET)devState('ready');
 else if(s===GS.IDLE||s===GS.HANDS_OFF){if(!gan.run)devState('idle')}
 else if(s===GS.RUNNING){gan.run=true;devState('running',0)}
 else if(s===GS.STOPPED&&u.length>=8&&gan.run){gan.run=false; // a repeated STOPPED after reconnecting is ignored: only a solve we saw start is saved
  const ms=u[4]*60000+u[5]*1000+(u[6]|(u[7]<<8));devState('stopped',ms);ganSave(ms)}
}
function ganSave(ms,dv){
 if(tab==='daily'&&db.da.cur){dstop(ms);return}
 const s={id:Date.now()+'-'+Math.random().toString(36).slice(2,5),t:ms,ts:Date.now(),pz:db.pz,pen:0,scr:cur,note:'',dv:dv||'gan'};
 db.s.push(s);sv();last=s.id;const T=$('#time');if(T)T.textContent=fmt(ms);newScr();render();pbWatch(s)}
async function ganConnect(mode){
 try{
  let id=btdb.gan,name=btdb.ganName||'GAN timer';
  if(mode||!id||(!NATIVE&&!BT.devs[id])){btSay('gan','Looking for the timer…');
   const d=await BT.pick(mode==='all'?{optional:[GAN_SVC]}:{namePrefix:'GAN',optional:[GAN_SVC]});id=d.id;name=d.name||name;btdb.gan=id;btdb.ganName=name;bsv()}
  gan.want=true;gan.id=id;gan.run=false;
  await BT.connect(id,()=>{gan.live=false;gan.run=false;btSay('gan','Timer disconnected.'+(gan.want&&NATIVE?' Reconnecting…':''));devState('idle');if(gan.want&&NATIVE)setTimeout(()=>gan.want&&!gan.live&&ganConnect(false),3000)});
  await BT.notify(id,GAN_SVC,GAN_CHR,ganRx);
  gan.live=true;btSay('gan','Connected: '+name+'. Hands on the pads to start.')
 }catch(e){gan.live=false;btSay('gan',e&&e.name==='NotFoundError'?'No device chosen.':'Could not connect: '+(e&&e.message||e));
  if(gan.want&&NATIVE&&!(e&&e.name==='NotFoundError'))setTimeout(()=>gan.want&&!gan.live&&ganConnect(false),4000)}
}
// ---- QiYi Smart Timer (reverse-engineered from a real Bluetooth log; AES-128 with a fixed key) ----
const QY_SVC="0000fd50-0000-1000-8000-00805f9b34fb",QY_W="00000001-0000-1001-8001-00805f9b07d0",QY_R="00000002-0000-1001-8001-00805f9b07d0";
const AESX=(()=>{
 const sb=new Uint8Array(256),isb=new Uint8Array(256);let p=1,q=1;
 do{p=(p^(p<<1)^(p&0x80?0x11b:0))&255;q^=q<<1;q^=q<<2;q^=q<<4;q&=255;if(q&0x80)q^=0x09;
  const r=(x,n)=>((x<<n)|(x>>(8-n)))&255,x=q^r(q,1)^r(q,2)^r(q,3)^r(q,4);sb[p]=x^0x63;isb[x^0x63]=p}while(p!==1);
 sb[0]=0x63;isb[0x63]=0;
 const xt=a=>((a<<1)^(a&0x80?0x1b:0))&255,mul=(a,b)=>{let r=0;while(b){if(b&1)r^=a;a=xt(a);b>>=1}return r};
 function expand(key){const w=Array.from(key);let rc=1;for(let i=16;i<176;i+=4){let t=w.slice(i-4,i);
  if(i%16===0){t=[sb[t[1]]^rc,sb[t[2]],sb[t[3]],sb[t[0]]];rc=xt(rc)}for(let j=0;j<4;j++)w[i+j]=w[i-16+j]^t[j]}return w}
 const SHIFT=[0,5,10,15,4,9,14,3,8,13,2,7,12,1,6,11],ISHIFT=[0,13,10,7,4,1,14,11,8,5,2,15,12,9,6,3];
 return{
  enc(key,blk){const w=expand(key);let s=Array.from(blk).map((b,i)=>b^w[i]);
   for(let r=1;r<=10;r++){s=SHIFT.map(i=>sb[s[i]]);
    if(r<10){const o=[];for(let c=0;c<4;c++){const a=s.slice(c*4,c*4+4);
     o.push(xt(a[0])^(xt(a[1])^a[1])^a[2]^a[3],a[0]^xt(a[1])^(xt(a[2])^a[2])^a[3],a[0]^a[1]^xt(a[2])^(xt(a[3])^a[3]),(xt(a[0])^a[0])^a[1]^a[2]^xt(a[3]))}s=o}
    s=s.map((b,i)=>b^w[r*16+i])}return s},
  dec(key,blk){const w=expand(key);let s=Array.from(blk).map((b,i)=>b^w[160+i]);
   for(let r=9;r>=0;r--){s=ISHIFT.map(i=>isb[s[i]]);s=s.map((b,i)=>b^w[r*16+i]);
    if(r>0){const o=[];for(let c=0;c<4;c++){const a=s.slice(c*4,c*4+4);
     o.push(mul(a[0],14)^mul(a[1],11)^mul(a[2],13)^mul(a[3],9),mul(a[0],9)^mul(a[1],14)^mul(a[2],11)^mul(a[3],13),mul(a[0],13)^mul(a[1],9)^mul(a[2],14)^mul(a[3],11),mul(a[0],11)^mul(a[1],13)^mul(a[2],9)^mul(a[3],14))}s=o}}
   return s}}
})();
const QY_KEY=new Uint8Array(16).fill(0x77);
// Trace of the last QiYi connection, kept in storage so it survives a crash and is shown in the Recorder box next time.
const QYT='cubify2.qytrace';let qyTraceOld='';try{qyTraceOld=localStorage.getItem(QYT)||''}catch(e){}
function qyTrace(s){try{localStorage.setItem(QYT,(localStorage.getItem(QYT)||'').slice(-2500)+new Date().toLocaleTimeString()+' '+s+'\n')}catch(e){}}
addEventListener('error',e=>qyTrace('ERROR '+(e.message||'')+' @'+(e.lineno||'')+':'+(e.colno||'')));
addEventListener('unhandledrejection',e=>qyTrace('REJECTED '+((e.reason&&(e.reason.message||e.reason))||'')));
if(qyTraceOld)btLogText+='Trace of the last QiYi connection (before the app closed):\n'+qyTraceOld+'\n';
function crc16m(b){let c=0xffff;for(const x of b){c^=x;for(let i=0;i<8;i++)c=c&1?(c>>1)^0xa001:c>>1}return c}
const be32=(a,i)=>((a[i]<<24)|(a[i+1]<<16)|(a[i+2]<<8)|a[i+3])>>>0;
const qy={live:false,want:false,id:'',name:'',enc:[],need:0,lastKey:'',q:Promise.resolve(),run:false};
function qyPack(seq,ack,cmd,payload){ // -> array of BLE chunks (Uint8Array)
 const m=[seq>>>24&255,seq>>>16&255,seq>>>8&255,seq&255,ack>>>24&255,ack>>>16&255,ack>>>8&255,ack&255,cmd>>8&255,cmd&255,payload.length>>8&255,payload.length&255,...payload];
 const c=crc16m(m);m.push(c>>8,c&255); // CRC-16/MODBUS, high byte first
 while(m.length%16)m.push(1);
 let e=[];for(let i=0;i<m.length;i+=16)e=e.concat(AESX.enc(QY_KEY,m.slice(i,i+16)));
 const out=[];for(let i=0;i<e.length;i+=16)out.push(Uint8Array.from(i===0?[0,e.length+1,0x40,0,...e.slice(0,16)]:[i>>4,...e.slice(i,i+16)]));
 return out}
function qySend(seq,ack,cmd,payload){if(!qy.live&&cmd!==1)return;const ch=qyPack(seq,ack,cmd,payload);
 qy.q=qy.q.then(async()=>{for(const c of ch){qyTrace('write '+c.length+'b');await BT.write(qy.id,QY_SVC,QY_W,c);qyTrace('write ok')}}).catch(e=>btLog('QY write failed: '+(e&&e.message||e)))}
function qyMac(){const m=/^([0-9A-F]{2}:){5}[0-9A-F]{2}$/i.test(qy.id)?qy.id:'';
 if(m)return m.split(':').map(h=>parseInt(h,16));
 const n=/^QY-(?:Timer|Adapter).*-([0-9A-F]{4})$/i.exec(qy.name||'');
 return[0xcc,/^QY-Adapter/i.test(qy.name)?0xa8:0xa1,0,0,n?parseInt(n[1].slice(0,2),16):0,n?parseInt(n[1].slice(2),16):0]}
function qyHello(){ // this header is the one a real QY-Timer-V2 accepted in the recorded log
 const h=[0,0,0,0,0,33,8,0,1,5,90];
 qySend(1,0,1,h.concat(qyMac().reverse()))}
function qyRx(u){
 qyTrace('rx chunk '+u.length);
 if(u[0]===0){qy.need=u[1]-1;qy.enc=Array.from(u.subarray(4))}else if(qy.need)qy.enc=qy.enc.concat(Array.from(u.subarray(1)));else return;
 if(qy.enc.length<qy.need)return;
 const e=qy.enc.slice(0,qy.need);qy.need=0;qy.enc=[];if(e.length%16)return;
 let m=[];for(let i=0;i<e.length;i+=16)m=m.concat(AESX.dec(QY_KEY,e.slice(i,i+16)));
 if(m.length<14)return;const seq=be32(m,0),ack=be32(m,4),cmd=(m[8]<<8)|m[9],len=(m[10]<<8)|m[11];
 if(12+len+2>m.length)return;
 const body=m.slice(0,12+len),crc=(m[12+len]<<8)|m[13+len];
 if(crc16m(body)!==crc){btLog('QY bad checksum, message ignored');return}
 qyTrace('rx cmd '+cmd.toString(16)+' len '+len);btLog('QY '+cmd.toString(16)+' '+toHex(m.slice(12,12+len)));
 if(cmd!==0x1003)return;
 const pl=m.slice(12,12+len);
 for(let i=0;i+4<=pl.length;){const id=pl[i],ty=pl[i+1],l=(pl[i+2]<<8)|pl[i+3],d=pl.slice(i+4,i+4+l);i+=4+l;
  if(id===4&&ty===4&&d.length>=5){const st=d[0],ms=be32(d,1); // 0 idle, 1 hands on, 2 ready, 3 running
   if(st===1)devState('holding');else if(st===2)devState('ready');else if(st===3){qy.run=true;devState('running',ms)}
   else if(st===0&&!qy.run)devState('idle')}
  else if(id===1&&ty===1&&d.length>=8){const n=be32(d,0),ms=be32(d,4),key=n+':'+ms;
   qySend((ack+1)>>>0,seq,0x1003,[0]); // acknowledge the record
   if(key!==qy.lastKey){qy.lastKey=key;qy.run=false;devState('stopped',ms);ganSave(ms,'qiyi')}}}}
async function qyConnect(mode){
 try{
  try{localStorage.removeItem(QYT)}catch(e){}qyTrace('start');
  let id=btdb.qy,name=btdb.qyName||'QiYi timer';
  if(mode||!id||(!NATIVE&&!BT.devs[id])){btSay('qy','Looking for the timer…');
   const d=await BT.pick({optional:[QY_SVC]}); // shows every nearby device: the name filter missed this timer on some phones
   id=d.id;name=d.name||name;btdb.qy=id;btdb.qyName=name;bsv()}
  qy.want=true;qy.id=id;qy.name=name;qy.run=false;qy.need=0;qy.enc=[];qyTrace('picked '+id+' '+name);
  await BT.connect(id,()=>{qy.live=false;qy.run=false;btSay('qy','Timer disconnected.'+(qy.want&&NATIVE?' Reconnecting…':''));devState('idle');if(qy.want&&NATIVE)setTimeout(()=>qy.want&&!qy.live&&qyConnect(false),3000)});
  qyTrace('connected');await BT.notify(id,QY_SVC,QY_R,qyRx);qyTrace('notifications on');
  qy.live=true;qyHello();qyTrace('hello queued');btSay('qy','Connected: '+name+'. Hands on the pads to start.')
 }catch(e){qy.live=false;btSay('qy',e&&e.name==='NotFoundError'?'No device chosen.':'Could not connect: '+(e&&e.message||e));
  if(qy.want&&NATIVE&&!(e&&e.name==='NotFoundError'))setTimeout(()=>qy.want&&!qy.live&&qyConnect(false),4000)}
}
// ---- Recorder: logs everything any Bluetooth device sends (for QiYi and other timers) ----
let recDev=null;
const REC_SVC=[0x1800,0x1801,0x180a,0x180f,0xfff0,0xffe0,0xffe5,0xffd0,0xffc0,0xff00,0xfee0,0xfee7,0xfe59,0xae00,0xaa00,0xa000,0xfd50].map(uuid16).concat([NUS]);
async function recScan(){
 if(!BT.avail()){btLog('Bluetooth is not available here.');return}
 try{const d=await BT.pick({optional:REC_SVC});recDev=d.id;btLog('Device: '+(d.name||'(no name)')+'  id '+d.id);
  await BT.connect(d.id,()=>btLog('Disconnected from the device.'));
  const svcs=await BT.services(d.id);if(!svcs.length)btLog('No services found. Try the nRF Connect app.');
  for(const s of svcs){btLog('Service '+s.uuid);
   for(const c of s.chars){btLog('  Characteristic '+c.uuid+' ['+Object.keys(c.props).filter(k=>c.props[k]).join(',')+']');
    if(c.props.read){try{btLog('    read: '+toHex(await BT.read(d.id,s.uuid,c.uuid)))}catch(e){btLog('    read failed: '+(e.message||e))}}
    if(c.props.notify||c.props.indicate){try{await BT.notify(d.id,s.uuid,c.uuid,u=>btLog('    DATA '+c.uuid.slice(4,8)+': '+toHex(u)));btLog('    listening for data')}catch(e){btLog('    could not listen: '+(e.message||e))}}}}
  btLog('Now use the timer: hands on, get ready, start a solve, stop it, then reset. Everything it sends appears here.')
 }catch(e){btLog(e&&e.name==='NotFoundError'?'No device chosen.':'Error: '+(e&&e.message||e))}
}
// ---- Settings card ----
function btUI(){const el=document.getElementById('btc');if(!el)return;
 const where=NATIVE?'in the Android app':'in this browser';
 el.innerHTML=`<h3>Bluetooth timers (GAN and others)</h3><div class="mu" style="margin-bottom:10px">${BT.avail()?'Bluetooth is available '+where+'.':'Bluetooth is not available here. Use the Android app, or Chrome on Android on your own website (not inside a preview).'}</div>
<b>ESP32 timer</b><div class="mu" style="margin:4px 0 14px">The ESP32 timer now uses Wi-Fi only. Tap "Sync to cloud" on the timer, then sign in to your online account below and sync here.</div>
<b>GAN smart timer</b><div class="mu" style="margin:4px 0 8px">GAN Smart Timer or GAN Halo. Touch the pads to wake it first. The timer measures, the app saves the time.</div>
<div class="row"><button class="btn" id="btg1">Connect GAN timer</button><button class="btn g" id="btg2">Show all devices</button><button class="btn g" id="btg0">Disconnect</button></div>
<div class="mu" id="btgn" style="margin:6px 0 14px">${esc(BM.gan||(btdb.ganName?'Saved: '+btdb.ganName:'Not connected'))}</div>
<b>QiYi smart timer</b><div class="mu" style="margin:4px 0 8px">Wake the timer first. The timer measures, the app shows the time and saves it. Not tested on every QiYi model.</div>
<div class="row"><button class="btn" id="btq1">Connect QiYi timer</button><button class="btn g" id="btq2">Show all devices</button><button class="btn g" id="btq0">Disconnect</button></div>
<div class="mu" id="btqy" style="margin:6px 0 14px">${esc(BM.qy||(btdb.qyName?'Saved: '+btdb.qyName:'Not connected'))}</div>
<b>Recorder (other timers)</b><div class="mu" style="margin:4px 0 8px">Writes down everything a Bluetooth device sends, so support for it can be added. Record a few solves, copy the text and send it.</div>
<div class="row"><button class="btn" id="btr1">Scan and record</button><button class="btn g" id="btr0">Disconnect</button><button class="btn g" id="btrc">Copy</button></div>
<textarea id="btlog" rows="8" readonly placeholder="The record appears here">${esc(btLogText)}</textarea>`;
 $('#btq1').onclick=()=>qyConnect('pick');$('#btq2').onclick=()=>qyConnect('all');
 $('#btq0').onclick=()=>{qy.want=false;qy.live=false;if(qy.id)BT.disconnect(qy.id);btSay('qy','Disconnected.');devState('idle')};
 $('#btg1').onclick=()=>ganConnect('pick');$('#btg2').onclick=()=>ganConnect('all');
 $('#btg0').onclick=()=>{gan.want=false;gan.live=false;if(gan.id)BT.disconnect(gan.id);btSay('gan','Disconnected.');devState('idle')};
 $('#btr1').onclick=recScan;$('#btr0').onclick=()=>{if(recDev)BT.disconnect(recDev)};
 $('#btrc').onclick=async()=>{const e=$('#btlog');try{await navigator.clipboard.writeText(e.value);btLog('Copied.')}catch(x){e.select();btLog('Select the text and copy it by hand.')}};
}
// reconnect by itself when the app opens (Android app only; Chrome needs a tap)
if(NATIVE){if(btdb.gan){gan.want=true;setTimeout(()=>ganConnect(false),2500)}if(btdb.qy){qy.want=true;setTimeout(()=>qyConnect(false),3500)}}

// Solving state: move the big timer to the vertical center of the screen, and back to its place on standby
(()=>{let was=false,el=null;
 const center=()=>{el=tm;if(!el)return;el.style.transform='';const r=el.getBoundingClientRect();el.style.transform='translateY('+Math.round(innerHeight/2-(r.top+r.height/2))+'px)'};
 const reset=()=>{document.querySelectorAll('#time,#dtime').forEach(x=>x.style.transform='');el=null};
 new MutationObserver(()=>{const on=document.body.classList.contains('focus');if(on===was)return;was=on;on?center():reset()}).observe(document.body,{attributes:true,attributeFilter:['class']});
 addEventListener('resize',()=>{if(was&&el)center()});
})();
