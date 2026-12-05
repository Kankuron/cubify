(function(){try{var sb=document.getElementById('sb'),d=localStorage.getItem('cubify2.bg')||'',r={};try{r=JSON.parse(localStorage.getItem('cubify2.v1'))||{}}catch(e){}
if(d)sb.style.backgroundImage='url("'+d+'")';else if(r.gl===false)sb.style.background=(r.th&&r.th.bg)||'#0b3a8f';else sb.className+=' bl';
document.getElementById('so').style.backgroundColor='rgba(90,90,95,'+((r.ov==null?20:r.ov)/100)+')'}catch(e){}
setTimeout(function(){var e=document.getElementById('splash');e&&e.remove()},1800)})()
