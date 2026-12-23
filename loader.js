(function(){
var EMAIL='factory5@acrow.app',$=function(i){return document.getElementById(i)},say=function(t){$('m').textContent=t};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
var ev=null;addEventListener('beforeinstallprompt',function(e){e.preventDefault();ev=e});
$('inst').onclick=function(){if(ev)ev.prompt();else alert('من قائمة المتصفح اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»')};
firebase.initializeApp(window.FB);var auth=firebase.auth();
function login(p){return auth.signInWithEmailAndPassword(EMAIL,p)}
var P=firebase.auth.Auth.Persistence;
function getApp(){return caches.open('enc').then(function(c){return c.match('app.enc?v=2').then(function(h){if(h)return h;return fetch('app.enc?v=2').then(function(r){if(!r.ok)throw new Error('network');c.put('app.enc?v=2',r.clone());return r})})}).then(function(r){return r.arrayBuffer()})}
var early=getApp();early.catch(function(){});
var adminUntil=0;
function sha(t){return crypto.subtle.digest('SHA-256',new TextEncoder().encode('acrow|'+t)).then(function(b){return Array.from(new Uint8Array(b)).join('.')})}
function isAdmin(c){c=String(c||'').trim().replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)});
 return Promise.all([sha(c),firebase.database().ref().child('admin').get()]).then(function(a){var h=a[1].val();return h?h===a[0]:c==='2478'})}
function norm(c){return String(c||'').trim().replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)})}
function okCode(key,c){c=norm(c);return Promise.all([sha(c),firebase.database().ref().child(key).get()]).then(function(a){var h=a[1].val();return h?(h===a[0]||isAdmin(c)):isAdmin(c)})}
function need(fn){if(Date.now()<adminUntil)return fn();var c=prompt('اكتب رمز الإجازات');if(!c)return;
 okCode('leaveCode',c).then(function(ok){if(!ok)return alert('❌ الرمز غلط');adminUntil=Infinity;fn()}).catch(function(){alert('مفيش نت')})}
function setCode(key,label){var n=prompt(label+' الجديد (4 أرقام أو أكتر)');if(!n)return;n=norm(n);if(!/^\d{4,12}$/.test(n))return alert('لازم أرقام بس، 4 على الأقل');
 var u={};sha(n).then(function(h){u[key]=h;return firebase.database().ref().update(u)}).then(function(){alert('تم تغيير '+label+' ✅')}).catch(function(){alert('مفيش نت')})}
function changePw(){var o=prompt('باسورد الدخول الحالي');if(!o)return;var nw=prompt('باسورد الدخول الجديد (6 أو أكتر)');if(!nw)return;if(nw.length<6)return alert('لازم 6 على الأقل');
 login(o).then(function(c){return c.user.updatePassword(nw)}).then(function(){alert('تم تغيير باسورد الدخول ✅')}).catch(function(){alert('الباسورد الحالي غلط أو مفيش نت')})}
function adminMenu(){var c=prompt('اكتب رمز الأدمن');if(!c)return;isAdmin(norm(c)).then(function(ok){if(!ok)return alert('❌ رمز الأدمن غلط');
 var ov=document.createElement('div');ov.id='admOv';ov.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#fff;padding:16px;overflow:auto;direction:rtl';
 [['🔑 تغيير باسورد الدخول',changePw],['🎯 تغيير رمز الحافز',function(){setCode('incCode','رمز الحافز')}],['📅 تغيير رمز الإجازات',function(){setCode('leaveCode','رمز الإجازات')}],['🛡️ تغيير رمز الأدمن',function(){setCode('admin','رمز الأدمن')}],['📄 تنزيل ملف البرنامج (من غير تشفير)',dlApp],['↩ رجوع للبرنامج',function(){ov.remove()}]].forEach(function(x){
  var b=document.createElement('button');b.type='button';b.textContent=x[0];b.style.cssText='display:block;width:100%;padding:16px;margin:10px 0;border:0;border-radius:12px;font-size:18px;font-weight:700;color:#fff;background:#1c4fb8';b.onclick=x[1];ov.appendChild(b)});
 document.body.appendChild(ov)}).catch(function(){alert('مفيش نت')})}
function incUnlock(){var i=$('incPin'),m=$('incPinMsg');if(!i.value)return;m.textContent='لحظة...';
 okCode('incCode',i.value).then(function(ok){if(!ok){m.textContent='❌ الرمز غلط';return}m.textContent='';i.value='';INCUNL=true;incLockApply();$('p-inc').classList.remove('inclocked');incRender()}).catch(function(){m.textContent='مفيش نت'})}
function lvOpen(){var i=$('lvPinIn'),m=$('lvPinMsg');if(!i.value)return;okCode('leaveCode',i.value).then(function(ok){i.value='';if(!ok){m.textContent='❌ الرمز غلط';return}m.textContent='';adminUntil=Infinity;$('leavePermissionReports').classList.remove('lvlocked');$('lvSecLock').style.display='none'}).catch(function(){m.textContent='مفيش نت'})}
function link(){
 addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#incUnlock,#incChg,#lvPinGo,#admCard');if(!t){var g=e.target.closest&&e.target.closest('[data-leave-menu="balance"],#lvBalSave,[data-edit-balance],[data-fp-edit],[data-bk-open],[data-bk="save"],#lvImpGo');if(g&&Date.now()>=adminUntil){e.preventDefault();e.stopImmediatePropagation();need(function(){g.click()})}return}e.preventDefault();e.stopImmediatePropagation();if(t.id==='incUnlock')incUnlock();else if(t.id==='lvPinGo')lvOpen();else adminMenu()},true);
 addEventListener('keydown',function(e){if(e.target.id==='incPin'&&e.key==='Enter'){e.stopImmediatePropagation();incUnlock()}},true);
 setInterval(function(){
  var i=$('incPin');if(i){i.setAttribute('inputmode','text');i.maxLength=40;i.placeholder='رمز الحافز';i.style.setProperty('display','block','important');var g=$('incUnlock');if(g)g.style.setProperty('display','block','important');var p=document.querySelector('#incLock .acpad');if(p)p.style.setProperty('display','none','important')}
  var l=document.querySelector('.accard[data-extra="leave"]');if(l&&!$('admCard')){var x=document.createElement('button');x.type='button';x.className='accard';x.id='admCard';x.innerHTML='<span class="ic" style="background:#6b21a8">🛡️</span><span><b>رمز الأدمن</b><small>تغيير كل الرموز</small></span>';l.parentNode.insertBefore(x,l.nextSibling)}},800);
 function check(){var u=auth.currentUser;if(u)u.getIdToken(true).catch(function(e){if(/token|expired|disabled|not-found/i.test(e.code))auth.signOut().then(function(){location.reload()})})}
 setInterval(check,60000)}
function lockAll(all){var l=$('p-leave'),i=$('p-inc');
 if(all||!l||!l.classList.contains('on'))adminUntil=0;
 if(i&&(all||!i.classList.contains('on'))&&!i.classList.contains('inclocked')){INCUNL=false;incLockApply()}}
function tools(){link();setInterval(lockAll,300);document.addEventListener('visibilitychange',function(){if(document.hidden)lockAll(true)});var st=document.createElement('style');st.textContent='#bulkOv label{background:#fff}#bulkOv label:nth-of-type(even){background:#cfe3ff}';document.head.appendChild(st);
 function tile(id,icon,title,sub,f){var l=document.querySelector('.accard[data-extra="leave"]');if(!l||$(id))return;var c=document.createElement('button');c.type='button';c.className='accard';c.id=id;c.innerHTML='<span class="ic" style="background:#0f766e">'+icon+'</span><span><b>'+title+'</b><small>'+sub+'</small></span>';c.onclick=f;l.parentNode.appendChild(c)}
 setInterval(function(){tile('fsCard','⛶','ملء الشاشة','تكبير العرض',function(){var d=document,e=d.documentElement;if(d.fullscreenElement)d.exitFullscreen();else if(e.requestFullscreen)e.requestFullscreen();else alert('ثبّت التطبيق علشان يفتح بملء الشاشة')});
  tile('outCard','🚪','خروج','تسجيل الخروج',function(){try{localStorage.removeItem('acPwOk')}catch(e){}auth.signOut().then(function(){location.reload()})})},800)}
var enc=function(k){return encodeURIComponent(k).replace(/\./g,'%2E')},dec=decodeURIComponent;
function obj(x){return x&&typeof x==='object'&&!Array.isArray(x)}
function isList(x){return Array.isArray(x)&&x.length&&x.every(function(i){return obj(i)&&i.id!=null})}
function flat(){var o={};Object.keys(localStorage).filter(function(k){return k.indexOf('acrow5')===0}).forEach(function(k){
 var raw=localStorage.getItem(k),v;try{v=JSON.parse(raw)}catch(e){}
 if(k!=='acrow5'||!obj(v)){o[enc(k)]=raw;return}
 Object.keys(v).forEach(function(c){var l=v[c];if(!isList(l)){o[enc(k)+'|'+c]=JSON.stringify(l);return}l.forEach(function(r){o[enc(k)+'|'+c+'|'+enc(r.id)]=JSON.stringify(r)})})});return o}
function apply(ch){var main=null;Object.keys(ch).forEach(function(path){var s=path.split('|'),k=dec(s[0]),val=ch[path];
 if(s.length===1){if(val===null)localStorage.removeItem(k);else localStorage.setItem(k,val);return}
 if(!main){try{main=JSON.parse(localStorage.getItem('acrow5'))}catch(e){}main=main||{}}
if(s.length===2){if(val!==null)main[s[1]]=JSON.parse(val);return}
 var l=main[s[1]]=main[s[1]]||[],id=dec(s[2]),i=l.findIndex(function(r){return String(r.id)===id});
 if(val===null){if(i>=0)l.splice(i,1)}else if(i>=0)l[i]=JSON.parse(val);else l.push(JSON.parse(val))});
 if(main)localStorage.setItem('acrow5',JSON.stringify(main))}
function diff(a,b){var d={};Object.keys(a).forEach(function(k){if(a[k]!==b[k])d[k]=a[k]});Object.keys(b).forEach(function(k){if(!(k in a))d[k]=null});return d}
function bar(t,fn){var b=document.getElementById('syncBar');if(!b){b=document.createElement('button');b.id='syncBar';b.style.cssText='position:fixed;bottom:8px;right:8px;z-index:2147483646;padding:10px 14px;border:0;border-radius:20px;background:#111827;color:#fff;font-size:14px';document.body.appendChild(b)}b.textContent=t;b.onclick=fn}
/* إخفاء رسالة التحديث + الرجوع لنفس المكان بعد الريفريش */
function keep(){
 var K='keepPlace',trail=[];try{trail=JSON.parse(sessionStorage.getItem(K))||[]}catch(e){}
 function sig(){var w=$('acrowWelcome');var f=$('acrowFull');return (f&&!f.hidden?f.getAttribute('data-title'):'')+Array.from(document.querySelectorAll('[id^="p-"].on')).map(function(x){return x.id}).join()+'|'+(w&&w.getClientRects().length?1:0)}
 function txt(el){return (el.textContent||'').replace(/[0-9٠-٩\s]+/g,' ').trim().slice(0,60)}
 function sel(el){if(el.id)return '#'+CSS.escape(el.id);var p=[];while(el&&el!==document.body){if(el.id){p.unshift('#'+CSS.escape(el.id));return p.join('>')}var n=1,s=el;while((s=s.previousElementSibling))n++;p.unshift(el.tagName+':nth-child('+n+')');el=el.parentElement}p.unshift('body');return p.join('>')}
 function save(){try{sessionStorage.setItem(K,JSON.stringify(trail));sessionStorage.setItem(K+'Y',scrollY)}catch(e){}}
 addEventListener('click',function(e){
  for(var x=e.target;x&&x!==document.body;x=x.parentElement){var t=x.textContent||'';if(t.length<60&&t.indexOf('فيه بيانات جديدة')>=0){(function(b){setTimeout(function(){b.style.display='none'},50)})(x);return}}
  if(!e.isTrusted)return;var el=e.target.closest('button,a,[data-extra],[onclick],.accard')||e.target;
  if(/حذف|مسح|حفظ|إرسال|خروج|استعادة|تسجيل (ال)?دخول/.test(txt(el)))return;
  var q=sel(el),name=txt(el),from=sig();
  setTimeout(function(){var to=sig();if(to===from)return;var i=trail.findIndex(function(s){return s.from===to});if(i>=0)trail=trail.slice(0,i);else trail.push({q:q,t:name,from:from,to:to});save()},200)},true);
 var y=+sessionStorage.getItem(K+'Y')||0,steps=trail.slice(),i=0,tries=0;
 function done(){scrollTo(0,y);addEventListener('scroll',function(){try{sessionStorage.setItem(K+'Y',scrollY)}catch(e){}})}
 (function next(){var s=steps[i];if(!s)return setTimeout(done,300);if(sig()===s.to){i++;tries=0;return next()}
  var el=document.querySelector(s.q);if(el&&txt(el)===s.t){el.click();i++;tries=0}else if(++tries>25)return done();setTimeout(next,300)})()}
var APPHTML='';
function dlApp(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([APPHTML],{type:'text/html'}));a.download='app-open.html';document.body.appendChild(a);a.click();a.remove()}
/* تحديد الكل (يومية / معين) تحت تسجيل الدخول بالرقم، وتدوس على الغايب بس */
function bulkAll(){
 var at=document.getElementById('nku');if(!at||document.getElementById('bulkBox'))return;
 function el(t,css,txt){var e=document.createElement(t);if(css)e.style.cssText=css;if(txt)e.textContent=txt;return e}
 var B='display:block;width:100%;padding:15px;margin:6px 0;border:0;border-radius:12px;font-size:19px;font-weight:700;color:#fff;';
 var box=el('div');box.id='bulkBox';
 [['يومية','#16834a'],['معين','#c0272d']].forEach(function(t){var x=el('button',B+'background:'+t[1],'✅ تحديد الكل '+t[0]);x.type='button';x.onclick=function(){open(t[0])};box.appendChild(x)});
 at.parentNode.parentNode.insertBefore(box,at.parentNode.nextSibling);
 function open(tp){
  var d=document.getElementById('d').value,sh=shift;
  if(!d){alert('اختار التاريخ الأول');return}
  var ov=el('div','position:fixed;inset:0;z-index:2147483647;background:#fff;color:#111;overflow:auto;padding:10px;direction:rtl');ov.id='bulkOv';
  var back=el('button',B+'background:#1c4fb8','↩ رجوع من غير حفظ');back.type='button';back.onclick=function(){ov.remove()};ov.appendChild(back);
  ov.appendChild(el('b','display:block;font-size:18px',tp+' - الوردية '+sh+' - '+d));
  ov.appendChild(el('div','margin:4px 0;color:#c0272d;font-weight:700','الكل متعلّم حاضر، دوس على الغايب بس'));
  var q=el('input','width:100%;box-sizing:border-box;padding:12px;font-size:18px;margin:6px 0;color:#111;background:#fff;border:1px solid #888;border-radius:10px');q.placeholder='دوّر بالاسم أو الرقم';ov.appendChild(q);
  var armed=false,items=workers.filter(function(w){return String(w.st||'').trim()!=='منقطع'&&String(w.shift||'1')===String(sh)&&String(w.type||'').trim()===tp}).map(function(w){
   var id=d+'_'+sh+'_'+w.id,p=att.some(function(a){return a.id===id}),a=absn.some(function(x){return x.id===id});
   var it={w:w,id:id,done:p||a,absent:false};
   var row=el('button','display:flex;justify-content:space-between;gap:8px;width:100%;padding:14px 8px;margin:3px 0;border:1px solid #ddd;border-radius:8px;font-size:17px;text-align:right;color:#111');row.type='button';
   var name=el('span','',(w.sn||'')+' - '+w.name),st=el('b');row.appendChild(name);row.appendChild(st);
   function paint(){st.textContent=p?'مسجل حاضر':a?'مسجل غايب':it.absent?'❌ غايب':'✅ حاضر';row.style.background=it.done?'#eee':it.absent?'#ffd6d6':'#e3f6e8'}
   row.onclick=function(){if(it.done)return;it.absent=!it.absent;armed=false;paint();label()};
   paint();ov.appendChild(row);it.row=row;return it});
  q.oninput=function(){var t=q.value.trim().replace(/[٠-٩]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'.indexOf(c)});
   items.forEach(function(i){var hit=/^\d+$/.test(t)?String(i.w.sn)===String(+t):i.w.name.indexOf(t)>=0;i.row.style.display=!t||hit?'flex':'none'})};
  var save=el('button',B+'background:#111827;position:sticky;bottom:0');save.type='button';save.id='bulkSave';ov.appendChild(save);
  function free(abs){return items.filter(function(i){return !i.done&&i.absent===abs})}
  function label(){save.textContent=(armed?'دوس تاني للتأكيد: ':'💾 حفظ: ')+free(false).length+' حاضر، '+free(true).length+' غايب'}
  save.onclick=function(){
   var pres=free(false),abs=free(true);
   if(!pres.length&&!abs.length){alert('مفيش حد جديد يتسجل');return}
   if(!armed){armed=true;label();return}
   abs.forEach(function(i){put('absn',i.id,{wid:i.w.id,name:i.w.name,shift:sh,date:d})});
   pres.forEach(function(i){mark(i.w,{date:d,shift:sh})});
   renderAtt();ov.remove();alert('تم الحفظ: '+pres.length+' حاضر، '+abs.length+' غايب')};
  label();document.body.appendChild(ov);
 }
}
/* يشيل زرارين «أحدد الغايب/الحاضرين بس» ويحط الكود الجديد مكانهم */
function splitBulk(h){
 var i=h.indexOf('id="acrow-bulk-att">');if(i<0)return h;i=h.indexOf('>',i)+1;var j=h.indexOf('</'+'script>',i);
 return h.slice(0,i)+'\n('+bulkAll.toString()+')();\n'+h.slice(j)}
/* بيانات العامل تفضل ظاهرة 7 ثواني حتى لو القايمة اترسمت من جديد */
function holdName(h){
 var R=[[/tmr=setTimeout\(disarm,5000\);\s*return\}/,"var A=window.ACARM,left=A&&A.id===w.id&&A.on===!!on&&A.until>Date.now()?A.until-Date.now():7000;window.ACARM={id:w.id,on:!!on,until:Date.now()+left};tmr=setTimeout(disarm,left);return}"],
  [/clearTimeout\(tmr\);\s*armed=false;(?=\s*if\(on\)\{var id=)/,"clearTimeout(tmr);armed=false;window.ACARM=null;"],
  [/\}\)\(\);(?=\s*var cl=document\.createElement\('div'\);\s*cl\.className='cell')/,"})();if(window.ACARM&&ACARM.id===w.id&&ACARM.on===!!on&&ACARM.until>Date.now())b.onclick();"]];
 for(var k=0;k<R.length;k++){if(!R[k][0].test(h))return h}
 R.forEach(function(r){h=h.replace(r[0],function(){return r[1]})});return h}
/* شاشة الترحيب: الأيقونات ثابتة، والدخول من زرار «تسجيل الدخول» بالباسورد */
function lockWelcome(h){
 var a="document.getElementById('acrowWelcomeGo').onclick=function(){go()};";
 if(h.indexOf(a)<0)return h;
 h=h.replace(a,function(){return "document.getElementById('acrowWelcomeGo').onclick=function(){window.ACLOGIN(go)};"});
 return h.replace('<style id="acrow-welcome-css">',function(m){return m+'#acrowWelcome .wl-tiles,#acrowWelcome .wl-tiles *{pointer-events:none!important}'})}
function remember(){try{localStorage.setItem('acPwOk','1')}catch(e){}}
window.ACLOGIN=function(done){
 var seen=false;try{seen=localStorage.getItem('acPwOk')==='1'}catch(e){}
 if(window.ACTYPED||(seen&&auth.currentUser)){remember();return done()}
 if($('acPw'))return;
 var ov=document.createElement('div');ov.id='acPw';ov.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#02408f;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px;direction:rtl;font-family:sans-serif';
 function el(t,css,txt){var e=document.createElement(t);e.style.cssText='width:100%;max-width:360px;box-sizing:border-box;'+css;if(txt)e.textContent=txt;ov.appendChild(e);return e}
 el('b','color:#fff;font-size:24px;text-align:center','🔒 اكتب الباسورد');
 var i=el('input','padding:16px;font-size:20px;text-align:center;border:0;border-radius:12px;background:#fff;color:#111');i.type='password';
 var ok=el('button','padding:16px;font-size:20px;font-weight:700;border:0;border-radius:12px;background:#c0272d;color:#fff','دخول');ok.type='button';
 var msg=el('div','color:#fff;text-align:center;min-height:24px');
 var back=el('button','padding:12px;font-size:16px;border:1px solid #fff;border-radius:12px;background:transparent;color:#fff','↩ رجوع');back.type='button';back.onclick=function(){ov.remove()};
 function enter(){if(!i.value||ok.disabled)return;ok.disabled=true;msg.textContent='لحظة...';
  login(i.value).then(function(){remember();ov.remove();done()}).catch(function(e){ok.disabled=false;i.value='';msg.textContent=/network/i.test(e&&e.code)?'❌ مفيش نت':'❌ الباسورد غلط'})}
 ok.onclick=enter;i.onkeydown=function(e){if(e.key==='Enter')enter()};
 document.body.appendChild(ov);i.focus()};
function start(html,ref,first){APPHTML=html;html=lockWelcome(holdName(splitBulk(html)));
 var shadow=first||{},seeded=!!first;
 function push(){var d=diff(flat(),shadow);var k=Object.keys(d);if(!k.length)return;var u={};k.forEach(function(x){u['data/'+x]=d[x];if(d[x]===null)delete shadow[x];else shadow[x]=d[x]});ref.update(u).catch(function(){bar('⚠️ الحفظ على النت فشل',push)})}
 document.open();document.write(html);document.close();var wc=document.createElement('style');wc.textContent='@media (min-width:800px) and (orientation:landscape){#acrowWelcome{width:520px!important;max-width:520px!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;overflow:auto!important;box-shadow:0 0 0 100vmax #02408f}#acrowWelcome img{max-width:100%!important}}';document.head.appendChild(wc);setTimeout(function(){tools();keep()},1500);
 
 var ready=false,latest=null;
 function live(ch){apply(ch);var M={w:workers,a:att,p:pend,b:absn};
  Object.keys(ch).forEach(function(path){var x=path.split('|');if(x.length!==3||dec(x[0])!=='acrow5'||!M[x[1]])return;
   var l=M[x[1]],id=dec(x[2]),i=l.findIndex(function(r){return String(r.id)===id});
   if(ch[path]===null){if(i>=0)l.splice(i,1)}else if(i>=0)l[i]=JSON.parse(ch[path]);else l.push(JSON.parse(ch[path]))});
  try{renderAll()}catch(e){}try{renderAtt()}catch(e){}}
 function sync(r){push();var d=diff(r,shadow);if(!Object.keys(d).length)return;shadow=r;live(d)}
 ref.child('data').on('value',function(s){if(!seeded)return;latest=s.val()||{};if(ready)sync(latest)});
 if(seeded)setTimeout(function(){
   var d=diff(shadow,flat());Object.keys(d).forEach(function(k){if(d[k]===null&&k.split('|').length!==3)delete d[k]});
   live(d);ready=true;if(latest)sync(latest);setInterval(push,1000)},2500);
 else setTimeout(function(){bar('⬆️ ارفع بيانات الجهاز ده (أول مرة بس)',function(){
  if(!confirm('استعدت نسختك الكاملة هنا؟ البيانات دي هتبقى بيانات الكل'))return;
  var f=flat(),u={seeded:true,data:f};ref.update(u).then(function(){location.reload()}).catch(function(){alert('فشل الرفع')})})},4000)}
function openApp(){var t0=Date.now(),step='بيحمل';var tm=setInterval(function(){if($('m'))say('⏳ '+step+'... '+Math.round((Date.now()-t0)/1000)+' ثانية');else clearInterval(tm)},500);
 var ref=firebase.database().ref();
 var dataP=ref.child('data').get();dataP.catch(function(){});early.then(function(){step='بيحمل البيانات'});return Promise.all([ref.child('key').get(),ref.child('seeded').get(),early]).then(function(a){
  var raw=Uint8Array.from(atob(a[0].val()),function(c){return c.charCodeAt(0)}),buf=new Uint8Array(a[2]);
  return crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},k,buf.slice(12))}).then(function(pl){
   var z=new Uint8Array(pl),done=(z[0]===31&&z[1]===139)?new Response(new Blob([pl]).stream().pipeThrough(new DecompressionStream('gzip'))).text():Promise.resolve(new TextDecoder().decode(pl));return done.then(function(html){
   if(!a[1].val())return start(html,ref,null);
   step='بيحمل البيانات';return dataP.then(function(s){step='بيفتح البرنامج';var r=s.val()||{};apply(diff(r,flat()));
    return new Promise(function(ok){var q=indexedDB.deleteDatabase('acrow5db');q.onsuccess=q.onerror=q.onblocked=ok}).then(function(){start(html,ref,r)})})})})}).catch(function(e){var c=String(e&&(e.code||e.message)||e);
 var m=/invalid-(login-)?credential|wrong-password|user-not-found|INVALID_LOGIN/i.test(c)?'الإيميل مش متضاف في Users أو الباسورد غير اللي هناك':
 /operation-not-allowed|configuration-not-found/i.test(c)?'فعّل Email/Password في Authentication':
 /permission|denied/i.test(c)?'راجع Rules ودوس Publish':
 /atob|null/i.test(c)?'خانة key مش موجودة في Data':
 /OperationError|DataError|key data/i.test(c)?'قيمة key غلط أو ناقصة':
 /network|offline/i.test(c)?'مفيش نت':'خطأ تاني';
 say('❌ '+m+' ['+c.slice(0,80)+']')})}
var opened=false;function go(){if(!opened){opened=true;openApp()}}
$('go').onclick=function(){say('لحظة...');auth.setPersistence($('rm').checked?P.LOCAL:P.NONE).then(function(){return login($('p').value)}).then(function(){window.ACTYPED=true;go()}).catch(function(){say('❌ الباسورد غلط أو مفيش نت')})};
auth.onAuthStateChanged(function(u){if(u&&!opened&&$('p')&&!$('p').value)u.getIdToken(true).then(go).catch(function(){auth.signOut();say('الباسورد اتغير، اكتب الجديد')})});
})();
