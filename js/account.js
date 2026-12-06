/* Accounts: real email, name change once per 7 days, password reset by emailed code, show/hide password. */
let accProf=null,accMode='in',accStage=0,accEm='';
const accName=u=>(accProf&&accProf.username)||(u&&u.user_metadata&&u.user_metadata.username)||((u&&u.email)||'').split('@')[0];
const accEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),accUser=v=>/^[a-z0-9_.-]{3,20}$/.test(v);
const accHost=()=>$('#pfo #acc')||$('#acc2');
const accV=id=>(($('#'+id)||{}).value||'').trim();
const accIn=(id,ph,ac,t)=>`<input type="${t||'text'}" id="${id}" placeholder="${ph}" autocomplete="${ac}" autocapitalize="none" style="width:100%;margin-bottom:6px">`;
const accPw=(id,ph,ac)=>`<div class="row" style="flex-wrap:nowrap;margin-bottom:6px"><input type="password" id="${id}" placeholder="${ph}" autocomplete="${ac}" style="flex:1"><button type="button" class="btn g" data-eye="${id}" aria-label="Show or hide password">👁</button></div>`;
const accWait=()=>{const t=accProf&&accProf.username_changed_at;return t?Math.max(0,Math.ceil((new Date(t).getTime()+6048e5-Date.now())/864e5)):0};
async function accLoad(c,u){try{const r=await c.from('profiles').select('username,username_changed_at').eq('user_id',u.id).maybeSingle();if(r.data)accProf=r.data}catch(e){}}
async function accRender(){
 if(!accHost())return;const c=sbInit();let u=null;try{if(c)u=(await c.auth.getUser()).data.user}catch(e){}
 if(u&&!accProf)await accLoad(c,u);const el=accHost();if(!el)return;let h='';
 if(u){const w=accWait(),old=/@cubify\.app$/i.test(u.email||'');
  h+=`<div class="mu" style="margin-bottom:6px">Signed in as <b>${esc(accName(u))}</b>${old?'':' · '+esc(u.email||'')}</div>`+accIn('accn','New name (3-20 characters)','off')
  +`<div class="row"><button class="btn g" id="accnb"${w?' disabled':''}>Change name</button><span class="mu">${w?'Available again in '+w+' day'+(w>1?'s':''):'You can change your name once every 7 days.'}</span></div>`
  +'<div class="mu" style="margin:10px 0 6px">Change password</div>'+accPw('accp','New password (8+ characters)','new-password')+'<button class="btn g" id="accpw">Update password</button>'+($('#pfo #acc')?'':'<button class="btn g" id="accprof" style="margin-left:6px">Edit profile</button>')
  +(old?'<div class="mu" style="margin:10px 0 6px">Add a real email to enable password reset.</div>'+accIn('acce','you@example.com','email','email')+'<button class="btn g" id="acceb">Send confirmation</button>':'')
  +'<div class="row" style="margin-top:10px"><button class="btn" id="sbsy">Sync now</button><button class="btn g" id="sbout">Sign out</button></div>'}
 else if(accMode=='up')h+=accIn('acce','Email','email','email')+accIn('accn','Username (3-20 characters)','username')+accPw('accp','Password (8+ characters)','new-password')+'<div class="row"><button class="btn" id="accup">Create account</button></div>';
 else if(accMode=='rs')h+=accIn('acce','Account email','email','email')+(accStage?accIn('accc','Code from the email','one-time-code')+accPw('accp','New password (8+ characters)','new-password')+'<div class="row"><button class="btn" id="accrs">Set new password</button><button class="btn g" id="accgo">Back</button></div>':'<div class="row"><button class="btn" id="accsd">Email me a code</button><button class="btn g" id="accgo">Back</button></div>');
 else h+=accIn('acce','Email or username','username')+accPw('accp','Password','current-password')+'<div class="row"><button class="btn" id="sbin">Log in</button><button class="btn g" id="accfg">Forgot password</button></div>';
 el.innerHTML=h+`<div class="mu" id="sbo" style="margin-top:8px">${esc(accMsg)}</div>`;if(accEm&&$('#acce')&&!u)$('#acce').value=accEm}
document.addEventListener('click',async e=>{
 const b=e.target.closest&&e.target.closest('button');if(!b)return;
 if(b.dataset.eye){const i=$('#'+b.dataset.eye);if(i)i.type=i.type=='password'?'text':'password';return}
 const id=b.id;if(!/^(acc|sbin|sbsy|sbout)/.test(id))return;
 const go=m=>{accEm=accV('acce').toLowerCase()||accEm;accMode=m;accStage=0;accMsg='';accRender()};
 if(id=='accnew')return go('up');if(id=='accfg')return go('rs');if(id=='accgo')return go('in');
 if(id=='accprof')return pfOpen();
 const c=sbInit();if(!c)return;
 try{
  const em=accV('acce').toLowerCase(),pw=($('#accp')||{}).value||'';
  if(id=='accup'){const un=accV('accn').toLowerCase();
   if(!accEmail(em))return smsg('Enter a valid email.');if(!accUser(un))return smsg('Username: 3-20 letters, numbers, dots, dashes or underscores.');if(pw.length<8)return smsg('Password needs 8+ characters.');
   const t=await c.from('profiles').select('user_id').eq('username',un).limit(1);if(t.data&&t.data.length)return smsg('That username is taken.');
   const r=await c.auth.signUp({email:em,password:pw,options:{data:{username:un}}});if(r.error)throw r.error;
   if(!r.data.session){accMode='in';accEm=em;return smsg('Check your email and tap the confirmation link, then sign in.')}
   db.sbs=1;sv();smsg('Account created. Syncing...');await sbSync()}
  else if(id=='sbin'){const mail=em.includes('@')?em:em+'@cubify.app';if(!em||!pw)return smsg('Enter your email (or username) and password.');
   const r=await c.auth.signInWithPassword({email:mail,password:pw});if(r.error)throw r.error;db.sbs=1;sv();smsg('Signed in. Syncing...');await sbSync()}
  else if(id=='accsd'){if(!accEmail(em))return smsg('Enter the email of your account.');const r=await c.auth.resetPasswordForEmail(em);if(r.error)throw r.error;accEm=em;accStage=1;accMsg='If that email has an account, a code was sent. Enter it below.';accRender()}
  else if(id=='accrs'){if(pw.length<8)return smsg('Password needs 8+ characters.');
   const r=await c.auth.verifyOtp({email:accEm||em,token:accV('accc'),type:'recovery'});if(r.error)throw r.error;
   const w=await c.auth.updateUser({password:pw});if(w.error)throw w.error;db.sbs=1;sv();accMode='in';smsg('Password updated. Syncing...');await sbSync()}
  else if(id=='accnb'){const n=accV('accn').toLowerCase();if(!accUser(n))return smsg('Name: 3-20 letters, numbers, dots, dashes or underscores.');
   const r=await c.rpc('change_username',{new_name:n});if(r.error)throw r.error;accProf={username:r.data,username_changed_at:new Date().toISOString()};accMsg='Name changed to '+r.data+'.';accRender()}
  else if(id=='accpw'){if(pw.length<8)return smsg('Password needs 8+ characters.');const r=await c.auth.updateUser({password:pw});if(r.error)throw r.error;smsg('Password updated.')}
  else if(id=='acceb'){if(!accEmail(em))return smsg('Enter a valid email.');const r=await c.auth.updateUser({email:em});if(r.error)throw r.error;smsg('Confirmation sent to '+em+'. Tap the link in that email.')}
  else if(id=='sbsy'){smsg('Syncing...');await sbSync()}
  else if(id=='sbout'){await c.auth.signOut();db.sbs=0;db.sy=[];accProf=null;sv();accMsg='Signed out. Your solves stay on this device.';accRender()}
 }catch(x){smsg(x.message||'Something went wrong.')}});
const _sett=sett;sett=function(){_sett();accRender()};
const _sync=sbSync;sbSync=async function(){const c=sbInit();if(c){try{const u=(await c.auth.getUser()).data.user;if(u)await accLoad(c,u)}catch(e){}}return _sync()};
