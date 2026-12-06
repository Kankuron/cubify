/* Cubify intro: self-contained. Add <script src="js/intro.js"></script> right after <body>.
   Skip flag: localStorage 'cubify_skip_intro'. Preview anyway with ?intro in the address. */
(function(){
var st=document.createElement('style');st.textContent="\n#cbi{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;\n background:radial-gradient(ellipse 60% 45% at 50% 42%,rgba(59,130,246,.20),rgba(5,7,15,0) 70%),\n linear-gradient(to bottom,#05070f 0,#05070f 52%,#06130f 52%,#05070f 100%);\n font-family:system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;color:#e8ecf8;transition:opacity .5s;cursor:pointer;opacity:0}\n#cbi.on{opacity:1}\n#cbi svg{width:min(52vw,210px);height:auto;overflow:visible;margin-bottom:6px;position:relative;z-index:2}\n#cbi .name{font-weight:800;font-size:clamp(44px,12vw,64px);letter-spacing:1px;line-height:1.15;height:1.15em;white-space:nowrap;text-shadow:0 0 22px rgba(147,197,253,.35)}\n#cbi .name span{opacity:0;display:inline-block;transform:translateY(8px);transition:opacity .18s,transform .18s}\n#cbi .name span.on{opacity:1;transform:none}\n#cbi .name .y{color:#facc15;text-shadow:0 0 22px rgba(250,204,21,.35)}\n#cbi .load{display:flex;align-items:center;gap:8px;margin-top:20px;font-size:13px;font-weight:600;color:#b6bfd6;opacity:0;transition:opacity .4s}\n#cbi .load i{width:12px;height:12px;border-radius:50%;border:2px solid #475069;border-top-color:#facc15;animation:cs .8s linear infinite}\n@keyframes cs{to{transform:rotate(360deg)}}\n#cbi .tip{margin-top:12px;font-size:11px;color:#6b7390;opacity:0;transition:opacity .4s;text-align:center;padding:0 24px}\n#cbi .credit{margin-top:6px;font-size:12px;letter-spacing:.3px;color:#8b93ad;opacity:0;transition:opacity .4s}\n#cbi .foot{position:absolute;bottom:26px;left:0;right:0;display:flex;gap:12px;align-items:center;justify-content:center;font-size:11px;color:#8b93ad;opacity:0;transition:opacity .4s}\n#cbi .foot button{font:inherit;color:#e8ecf8;background:#0c1224;border:1px solid #2a3350;border-radius:99px;padding:6px 12px;cursor:pointer}\n#cbi .show{opacity:1}\n";document.head.appendChild(st);
var d=document.createElement('div');d.id='cbi';d.innerHTML="\n<div id=\"stack\" style=\"display:flex;flex-direction:column;align-items:center;will-change:transform\">\n<svg id=\"cs\" viewBox=\"100 40 312 390\" role=\"img\" aria-label=\"Cubify\"><title>Cubify</title>\n<g id=\"cube\" stroke=\"#05070f\" stroke-width=\"4\" stroke-linejoin=\"round\">\n<polygon id=\"bl\" fill=\"#3B82F6\"/><polygon id=\"tp\" fill=\"#111827\"/><g id=\"stk\"></g><polygon id=\"dr\" fill=\"#EF4444\"/>\n</g></svg>\n<div class=\"name\" id=\"nm\"></div>\n<div class=\"credit\" id=\"cr\">made by: @jungmaku</div>\n<div class=\"load\" id=\"ld\"><i></i>Loading your solves\u2026</div>\n<div class=\"tip\" id=\"tp2\">Your times are saved on this device \u00b7 Sign in to sync</div>\n</div>\n<div class=\"foot\" id=\"ft\"><span>Click anywhere to skip</span><button id=\"nox\">Don't show this intro again</button></div>\n";document.body.appendChild(d);
function cubifyIntro(done){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches){var r=document.getElementById('cbi');r&&r.remove();done&&done();return}
  try{if(!/[?&]intro/.test(location.search)&&sessionStorage.getItem('cubify_intro_seen')){document.getElementById('cbi').remove();done&&done();return}sessionStorage.setItem('cubify_intro_seen','1')}catch(e){}
  if(!/[?&]intro/.test(location.search)){try{if(localStorage.getItem('cubify_skip_intro')){done&&done();document.getElementById('cbi').remove();return}}catch(e){}}
  const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg',root=$('cbi');
  const F=[256,400],Lb=[169.4,350],Rb=[342.6,350],Fp=[256,300],Rp=[342.6,250],Bp=[256,200],Lp=[169.4,250];
  const HB=76; // height of the base; the lid sits on top of it
  const pt=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
  const up=(p,d)=>[p[0],p[1]-d];
  const back=t=>{const c=1.7;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
  const clamp=x=>Math.max(0,Math.min(1,x)),ease=t=>1-Math.pow(1-t,3);
  const bounce=t=>{const n=7.5625,d=2.75;if(t<1/d)return n*t*t;if(t<2/d)return n*(t-=1.5/d)*t+.75;if(t<2.5/d)return n*(t-=2.25/d)*t+.9375;return n*(t-=2.625/d)*t+.984375};
  const P=(u,v)=>[Fp[0]+u*(Rp[0]-Fp[0])+v*(Lp[0]-Fp[0]),Fp[1]+u*(Rp[1]-Fp[1])+v*(Lp[1]-Fp[1])];
  const cells=[];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    const g=.06,cc=P((i+.5)/3,(j+.5)/3),q=[[i/3+g,j/3+g],[(i+1)/3-g,j/3+g],[(i+1)/3-g,(j+1)/3-g],[i/3+g,(j+1)/3-g]].map(a=>P(a[0],a[1]));
    const el=document.createElementNS(NS,'polygon');el.setAttribute('fill','#FACC15');el.setAttribute('stroke','#FACC15');el.setAttribute('stroke-width','3');
    $('stk').appendChild(el);cells.push({el,q,c:cc,d:(i+j)*70});
  }
  // letters
  const word=[['c',0],['u',0],['b',0],['ı',0],['f',0],['y',0]],spans=word.map(w=>{const s=document.createElement('span');s.textContent=w[0];if(w[1])s.className='y';$('nm').appendChild(s);return s});
  requestAnimationFrame(()=>root.classList.add('on'));
  let finished=false;
  function finish(){if(finished)return;finished=true;root.style.opacity=0;setTimeout(()=>{root.remove();done&&done()},500)}
  root.addEventListener('click',finish);
  $('nox').addEventListener('click',e=>{e.stopPropagation();try{localStorage.setItem('cubify_skip_intro','1')}catch(x){}finish()});
  const io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;let T=null,Y=null;
  function target(){
    const sv=$('cs'),r=sv.getBoundingClientRect(),k0=r.width/312,cx=(256-100)*k0,cy=(300-40)*k0;
    const sp=spans[3].getBoundingClientRect(),cs=getComputedStyle($('nm')),fs=parseFloat(cs.fontSize);
    const c=document.createElement('canvas').getContext('2d');c.font=cs.fontWeight+' '+fs+'px '+cs.fontFamily;const m=c.measureText('ı');
    const base=sp.top+(fs*1.15-(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent))/2+m.fontBoundingBoxAscent;
    const kk=(.38*fs)/(173.2*k0),dotCy=base-m.actualBoundingBoxAscent-.12*fs-100*k0*kk;
    return{dx:sp.left+sp.width/2-(r.left+cx),dy:dotCy-(r.top+cy),k:kk,cx:cx,cy:cy};
  }
  const t0=performance.now();let typed=0,shown=false;
  function frame(now){
    if(finished)return;
    const t=now-t0;
    // original build: blue face rises, top + stickers pop, red flap swings shut
    const h=ease(clamp((t-200)/500));
    $('bl').setAttribute('points',pt([Lb,F,[F[0],F[1]-100*h],[Lb[0],Lb[1]-100*h]]));
    $('tp').setAttribute('points',pt([Fp,Rp,Bp,Lp]));
    $('tp').setAttribute('opacity',clamp((t-400)/200));
    cells.forEach(k=>{const sc=back(clamp((t-500-k.d)/350));
      k.el.setAttribute('points',pt(k.q.map(p=>[k.c[0]+(p[0]-k.c[0])*sc,k.c[1]+(p[1]-k.c[1])*sc])))});
    const door=clamp((t-400)/300),sw=ease(clamp((t-1100)/700));
    const ph=(100*(1-sw))*Math.PI/180;
    const v=[86.6*(Math.cos(ph)+Math.sin(ph)),50*(Math.sin(ph)-Math.cos(ph))];
    $('dr').setAttribute('points',pt([F,[F[0]+v[0]*door,F[1]+v[1]*door],[F[0]+v[0]*door,F[1]+v[1]*door-100*door],[F[0],F[1]-100*door]]));
    // type the name
    const want=Math.min(6,Math.max(0,Math.floor((t-2000)/130)));
    while(typed<want){spans[typed].classList.add('on');typed++}
    // after typing, the cube shrinks into the dot of the i
    if(t>2950&&!T)T=target();
    const mv=T?io(clamp((t-3000)/800)):0;
    if(T){const sv=$('cs');sv.style.transformOrigin=T.cx+'px '+T.cy+'px';
      sv.style.transform='translate('+(T.dx*mv).toFixed(1)+'px,'+(T.dy*mv).toFixed(1)+'px) scale('+(1+(T.k-1)*mv).toFixed(4)+')';
      $('tp').setAttribute('fill',mv>0?'#FACC15':'#111827');$('tp').setAttribute('fill-opacity',mv>0?mv:1);
      cells.forEach(c=>c.el.setAttribute('opacity',1-mv))}
    // once the cube is the dot, slide the whole wordmark to the middle of the screen
    if(t>3800&&Y===null){const r=$('nm').getBoundingClientRect();Y=innerHeight*.46-(r.top+r.height/2)}
    if(Y!==null)$('stack').style.transform='translateY('+(Y*io(clamp((t-3800)/700))).toFixed(1)+'px)';
    if(t>3000&&!shown){shown=true;$('ld').classList.add('show');$('tp2').classList.add('show');$('cr').classList.add('show');$('ft').classList.add('show')}
    if(t>6000){finish();return}
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
cubifyIntro();
})();
