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
function need(fn){if(Date.now()<adminUntil)return fn();var c=prompt('اكتب رمز الأدمن');if(!c)return;
 isAdmin(c).then(function(ok){if(!ok)return alert('❌ رمز الأدمن غلط');adminUntil=Infinity;fn()}).catch(function(){alert('مفيش نت')})}
function changeAdmin(){var o=prompt('رمز الأدمن الحالي');if(!o)return;isAdmin(o).then(function(ok){if(!ok)return alert('❌ الرمز غلط');var n=prompt('رمز الأدمن الجديد (4 أو أكتر)');if(!n||n.trim().length<4)return alert('لازم 4 على الأقل');
 return sha(n.trim()).then(function(h){return firebase.database().ref().update({admin:h})}).then(function(){adminUntil=0;alert('تم تغيير رمز الأدمن ✅')})}).catch(function(){alert('مفيش نت')})}
function changePw(){need(function(){var o=prompt('باسورد الدخول الحالي');if(!o)return;var nw=prompt('باسورد الدخول الجديد (6 أو أكتر)');if(!nw)return;if(nw.length<6)return alert('لازم 6 على الأقل');
 login(o).then(function(c){return c.user.updatePassword(nw)}).then(function(){alert('تم تغيير باسورد الدخول ✅')}).catch(function(){alert('الباسورد الحالي غلط أو مفيش نت')})})}
function incUnlock(){var i=$('incPin'),m=$('incPinMsg');if(!i.value)return;m.textContent='لحظة...';
 isAdmin(i.value).then(function(ok){if(!ok){m.textContent='❌ الرمز غلط';return}m.textContent='';i.value='';INCUNL=true;incLockApply();$('p-inc').classList.remove('inclocked');incRender()}).catch(function(){m.textContent='مفيش نت'})}
function link(){
 addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#incUnlock,#incChg,#pwCard,#admCard');if(!t){var g=e.target.closest&&e.target.closest('[data-leave-menu="balance"],#lvBalSave,[data-edit-balance],[data-fp-edit],[data-bk-open],[data-bk="save"],#lvImpGo');if(g&&Date.now()>=adminUntil){e.preventDefault();e.stopImmediatePropagation();need(function(){g.click()})}return}e.preventDefault();e.stopImmediatePropagation();if(t.id==='incUnlock')incUnlock();else if(t.id==='pwCard')changePw();else changeAdmin()},true);
 addEventListener('keydown',function(e){if(e.target.id==='incPin'&&e.key==='Enter'){e.stopImmediatePropagation();incUnlock()}},true);
 setInterval(function(){
  var i=$('incPin');if(i){i.setAttribute('inputmode','text');i.maxLength=40;i.placeholder='رمز الأدمن';i.style.setProperty('display','block','important');var g=$('incUnlock');if(g)g.style.setProperty('display','block','important');var p=document.querySelector('#incLock .acpad');if(p)p.style.setProperty('display','none','important')}
  var l=document.querySelector('.accard[data-extra="leave"]');if(l&&!$('pwCard')){var c=document.createElement('button');c.type='button';c.className='accard';c.id='pwCard';c.innerHTML='<span class="ic" style="background:#1c4fb8">🔑</span><span><b>تغيير الباسورد</b><small>باسورد دخول البرنامج</small></span>';l.parentNode.insertBefore(c,l.nextSibling);var x=c.cloneNode();x.id='admCard';x.innerHTML='<span class="ic" style="background:#6b21a8">🛡️</span><span><b>رمز الأدمن</b><small>الحافز والأرصدة</small></span>';l.parentNode.insertBefore(x,c.nextSibling)}},800);
 function check(){var u=auth.currentUser;if(u)u.getIdToken(true).catch(function(e){if(/token|expired|disabled|not-found/i.test(e.code))auth.signOut().then(function(){location.reload()})})}
 setInterval(check,60000)}
function lockAll(all){var l=$('p-leave'),i=$('p-inc');
 if(all||!l||!l.classList.contains('on'))adminUntil=0;
 if(i&&(all||!i.classList.contains('on'))&&!i.classList.contains('inclocked')){INCUNL=false;incLockApply()}}
function tools(){link();setInterval(lockAll,300);document.addEventListener('visibilitychange',function(){if(document.hidden)lockAll(true)});var m=document.createElement('div');m.style.cssText='position:fixed;bottom:70px;right:8px;z-index:2147483646;display:flex;flex-direction:column;gap:6px;direction:rtl';
 function btn(t,f){var b=document.createElement('button');b.type='button';b.textContent=t;b.style.cssText='padding:10px 14px;border:0;border-radius:20px;background:#1c4fb8;color:#fff;font-size:14px;font-weight:700';b.onclick=f;m.appendChild(b);return b}
 var list=[btn('⛶ ملء الشاشة',function(){var d=document,e=d.documentElement;if(d.fullscreenElement)d.exitFullscreen();else if(e.requestFullscreen)e.requestFullscreen();else alert('الموبايل ده مش بيدعم ملء الشاشة، ثبّت التطبيق')}),
 btn('🔑 تغيير الباسورد',changePw),
 btn('🚪 خروج',function(){auth.signOut().then(function(){location.reload()})})];
 list.forEach(function(b){b.style.display='none'});
 var g=btn('⚙️',function(){list.forEach(function(b){b.style.display=b.style.display==='none'?'block':'none'})});g.style.alignSelf='flex-end';
 document.body.appendChild(m)}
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
function start(html,ref,first){
 var shadow=first||{},seeded=!!first;
 function push(){var d=diff(flat(),shadow);var k=Object.keys(d);if(!k.length)return;var u={};k.forEach(function(x){u['data/'+x]=d[x];if(d[x]===null)delete shadow[x];else shadow[x]=d[x]});ref.update(u).catch(function(){bar('⚠️ الحفظ على النت فشل',push)})}
 document.open();document.write(html);document.close();setTimeout(tools,1500);
 ref.child('data').on('value',function(s){if(!seeded)return;var r=s.val()||{},d=diff(r,shadow);if(!Object.keys(d).length)return;push();apply(d);shadow=r;bar('🔄 فيه بيانات جديدة، دوس للتحديث ',function(){location.reload()})});
 if(seeded)setInterval(function(){if(!document.getElementById('syncBar'))push()},3000);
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
