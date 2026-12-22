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
  tile('outCard','🚪','خروج','تسجيل الخروج',function(){auth.signOut().then(function(){location.reload()})})},800)}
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
/* تحديد الحاضر/الغايب: زرارين، وجوه كل واحد معين أو يومية */
function splitBulk(h){
 var i=h.indexOf('id="acrow-bulk-att"');if(i<0)return h;var j=h.indexOf('</'+'script>',i),c=h.slice(i,j);
 var choose="function choose(m){var ov=el('div','position:fixed;inset:0;z-index:2147483647;background:#fff;color:#111;padding:16px;direction:rtl');ov.id='bulkOv';ov.appendChild(el('b','display:block;font-size:19px',m?'أحدد الغايب بس':'أحدد الحاضر بس'));[['معين','#c0272d'],['يومية','#16834a'],['','#1c4fb8']].forEach(function(t){var x=el('button',B+'background:'+t[1],t[0]||'↩ رجوع للبرنامج');x.type='button';x.onclick=function(){ov.remove();if(t[0])open(m,t[0])};ov.appendChild(x)});document.body.appendChild(ov)}b1.onclick=function(){choose(true)};b2.onclick=function(){choose(false)};";
 var num="var nk=el('input','width:100%;box-sizing:border-box;padding:14px;font-size:22px;text-align:center;margin:6px 0;color:#111;background:#fff;border:2px solid #c0272d;border-radius:10px');nk.id='bulkNum';nk.placeholder='اكتب الرقم';nk.setAttribute('inputmode','numeric');var nb=el('button',B+'background:#c0272d',absMode?'علّمه غايب':'علّمه حاضر');nb.type='button';var msg=el('div','font-weight:700;margin:4px 0;line-height:1.7');function go(){var toks=nk.value.replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).split(/[^0-9]+/).filter(Boolean);nk.value='';var out=toks.map(function(t){var same=function(w){return String(w.sn)===String(+t)};var it=items.filter(function(i){return same(i.w)})[0];if(!it){var w=workers.filter(function(w){return same(w)&&String(w.st||'').trim()!=='منقطع'})[0];return w?'❌ '+t+' - '+w.name+' ('+w.type+'، الوردية '+(w.shift||'1')+') مش في القايمة دي':'❌ الرقم '+t+' مش موجود'}if(it.c.disabled)return '⚠️ '+t+' - '+it.w.name+' مسجل قبل كده';it.c.checked=true;it.c.onchange();return '✓ '+t+' - '+it.w.name});if(out.length){msg.textContent='';out.forEach(function(x){msg.appendChild(el('div','',x))})}nk.focus()}nb.onclick=go;nk.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();go()}};[nk,nb,msg].forEach(function(x){ov.insertBefore(x,q)});";
 var R=[["function open(absMode){","function open(absMode,tp){"],["===String(sh)","===String(sh)&&String(w.type||'').trim()===tp"],["' - الوردية '+sh","' - '+tp+' - الوردية '+sh"],["b1.onclick=function(){open(true)};b2.onclick=function(){open(false)};",choose],["var save=el('button'",num+"var save=el('button'"]];
 for(var k=0;k<R.length;k++){if(c.indexOf(R[k][0])<0)return h;c=c.replace(R[k][0],function(){return R[k][1]})}
 return h.slice(0,i)+c+h.slice(j)}
/* بيانات العامل تفضل ظاهرة 7 ثواني حتى لو القايمة اترسمت من جديد */
function holdName(h){
 var R=[[/tmr=setTimeout\(disarm,5000\);\s*return\}/,"var A=window.ACARM,left=A&&A.id===w.id&&A.on===!!on&&A.until>Date.now()?A.until-Date.now():7000;window.ACARM={id:w.id,on:!!on,until:Date.now()+left};tmr=setTimeout(disarm,left);return}"],
  [/clearTimeout\(tmr\);\s*armed=false;(?=\s*if\(on\)\{var id=)/,"clearTimeout(tmr);armed=false;window.ACARM=null;"],
  [/\}\)\(\);(?=\s*var cl=document\.createElement\('div'\);\s*cl\.className='cell')/,"})();if(window.ACARM&&ACARM.id===w.id&&ACARM.on===!!on&&ACARM.until>Date.now())b.onclick();"]];
 for(var k=0;k<R.length;k++){if(!R[k][0].test(h))return h}
 R.forEach(function(r){h=h.replace(r[0],function(){return r[1]})});return h}
function start(html,ref,first){APPHTML=html;html=holdName(splitBulk(html));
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
$('go').onclick=function(){say('لحظة...');auth.setPersistence($('rm').checked?P.LOCAL:P.NONE).then(function(){return login($('p').value)}).then(go).catch(function(){say('❌ الباسورد غلط أو مفيش نت')})};
auth.onAuthStateChanged(function(u){if(u&&!opened&&$('p')&&!$('p').value)u.getIdToken(true).then(go).catch(function(){auth.signOut();say('الباسورد اتغير، اكتب الجديد')})});
})();
