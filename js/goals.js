(function(){
/* Inspection, change vs previous, session goals, progress windows, PB tags. */
db.insp=db.insp||'off';db.inspv=db.inspv==null?1:db.inspv;db.goals=Object.assign({n:50,x:10,c:20,a:9},db.goals||{});
let ins=0,insT0=0,insSaid={},pendPen=null,gEdit=0;
const say=t=>{try{if(db.inspv&&window.speechSynthesis){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(t))}}catch(e){}};
const dl=document.createElement('div');dl.id='dlt';$('#time').after(dl);
function insLoop(){if(!ins)return;if(tab!='timer'){ins=0;return}
 const e=(performance.now()-insT0)/1000;
 if(e>=8&&!insSaid[8]){insSaid[8]=1;say('8 seconds')}
 if(e>=12&&!insSaid[12]){insSaid[12]=1;say('12 seconds')}
 tm.textContent=e<15?String(Math.ceil(15-e)):e<17?'+2':'DNF';
 if(!hold)tm.style.color=e>=12?'#e8590c':'';
 requestAnimationFrame(insLoop)}
const _up=up,_stop=stop,_render=render,_an=window.anRender;
up=function(){
 if(!ign&&hold&&rdy&&st!='run'){
  if(ins){const e=performance.now()-insT0;pendPen=e>17000?'dnf':e>15000?2:null;ins=0;dl.innerHTML='';const r=_up();return r}
  if(tab=='timer'&&db.insp=='on'&&db.inp!='type'){hold=0;clearTimeout(ht);clearTimeout(fo);tm.style.color='';document.body.classList.add('focus');ins=1;insT0=performance.now();insSaid={};dl.innerHTML='';$('#hint').textContent='Inspection: hold, then release to start';insLoop();return}}
 const r=_up();if(ins&&st!='run')document.body.classList.add('focus');if(st=='run')dl.innerHTML='';return r};
stop=function(){const wasT=tab=='timer';_stop();
 if(wasT&&tab=='timer'){const s=db.s.find(x=>x.id==last);if(s){
  if(pendPen!=null){s.pen=pendPen;sv();tm.textContent=s.pen==='dnf'?'DNF':fmt(eff(s))+'+';render()}
  const a=list(null,s.pz),i=a.findIndex(x=>x.id==s.id),p=a[i-1];let h=s.pen===2?'<span class="pn">+2</span>':'';dl.className='';
  if(p&&isFinite(eff(s))&&isFinite(eff(p))){const d=eff(s)-eff(p);dl.className=d>0?'up':'dn';h+='('+(d>0?'+':'\u2212')+fmt(Math.abs(d))+')'}
  dl.innerHTML=h}}
 pendPen=null};
function goalsPaint(){const rc=$('#rc');if(!rc)return;let g=$('#goals');if(!g){g=document.createElement('div');g.id='goals';g.className='c';rc.after(g)}
 const G=db.goals,a=list(),td=a.filter(s=>new Date(s.ts).toDateString()==new Date().toDateString()),sb=td.filter(s=>eff(s)<G.x*1000).length,b5=bavg(a,5),
 bar=(l,r,t)=>`<div class="gl"><div class="glh"><span>${l}</span><b>${t}</b></div><div class="gb"><i style="width:${Math.round(Math.max(0,Math.min(1,r))*100)}%"></i></div></div>`;
 if(gEdit){const f=(k,l)=>`<label>${l}<input type="number" min="1" step="any" inputmode="decimal" data-gi="${k}" value="${G[k]}"></label>`;
  g.innerHTML=`<h3>Edit goals</h3><div class="gf">${f('n','Solves per day')}${f('x','Count solves under (s)')}${f('c','How many under that')}${f('a','Best Ao5 goal (s)')}</div><div class="row" style="margin-top:10px"><button class="btn" data-gk="save">Save</button><button class="btn g" data-gk="cancel">Cancel</button></div>`;return}
 const ok5=b5!=null&&b5<=G.a*1000;
 g.innerHTML=`<div class="rh"><b>Today's goals</b><button class="btn g" data-gk="edit" style="padding:4px 10px;font-size:12px">Edit goals</button></div>`+
 bar('Solves today',td.length/G.n,td.length+'/'+G.n)+bar('Solves under '+G.x+' s',sb/G.c,sb+'/'+G.c)+bar('Best Ao5 goal '+G.a+' s',b5?G.a*1000/b5:0,(b5?fmt(b5):'–')+' / '+G.a+'s'+(ok5?' \u2713':''))};
render=function(){_render.apply(this,arguments);goalsPaint()};
function anExtra(){const el=$('#an');if(!el||!el.firstChild)return;const o=el.querySelector('#pw');if(o)o.remove();
 const a=list(),st2=v=>{const f=v.map(eff).filter(isFinite);return f.length?{m:f.reduce((x,y)=>x+y,0)/f.length,b:Math.min(...f),s:Math.sqrt(f.reduce((x,y)=>x+(y-f.reduce((p,q)=>p+q,0)/f.length)**2,0)/f.length)}:null};
 const rows=[12,50,100,500].filter(n=>a.length>=n).map(n=>{const c=st2(a.slice(-n)),p=a.length>=2*n?st2(a.slice(-2*n,-n)):null;if(!c)return'';const d=p?c.m-p.m:null;
  return`<div class="pwr"><b>${n}</b><span>${fmt(c.m)}</span><span>${fmt(c.b)}</span><span>\u03c3 ${(c.s/1000).toFixed(2)}</span><span class="${d==null?'':d<0?'gd':'bd'}">${d==null?'–':(d<0?'\u2212':'+')+fmt(Math.abs(d))}</span></div>`}).join('');
 const card=document.createElement('div');card.className='c w';card.id='pw';
 card.innerHTML='<h3>Progress windows</h3><div class="mu">Your last N solves in this session. Green means faster than the N before.</div><div class="pwr hd"><span>LAST</span><span>MEAN</span><span>BEST</span><span>SPREAD</span><span>VS BEFORE</span></div>'+(rows||'<div class="mu" style="padding:8px 0">Need at least 12 solves.</div>');
 const hs=[...el.querySelectorAll('.c.w h3')],h=hs.find(x=>/Highlights/.test(x.textContent));if(h)h.closest('.c').before(card);else el.append(card);
 const ch=hs.find(x=>/getting faster/.test(x.textContent)),b=pb(a);if(ch&&b!=null&&isFinite(b)&&!ch.querySelector('.pbt'))ch.insertAdjacentHTML('beforeend','<span class="pbt">PB '+fmt(b)+'</span>')}
window.anRender=function(){_an.apply(this,arguments);try{anExtra()}catch(e){}};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-gk],[data-ins],[data-insv]');if(!t)return;const d=t.dataset;
 if(d.ins){db.insp=d.ins;sv();sett();return}if(d.insv!=null){db.inspv=+d.insv;sv();sett();return}
 if(d.gk=='edit')gEdit=1;else if(d.gk=='cancel')gEdit=0;else if(d.gk=='save'){document.querySelectorAll('#goals [data-gi]').forEach(i=>{const v=parseFloat(i.value);if(v>0)db.goals[i.dataset.gi]=v});sv();gEdit=0}
 goalsPaint()});
goalsPaint();

})();
