(function(){
var EMAIL='factory5@acrow.app',$=function(i){return document.getElementById(i)},say=function(t){$('m').textContent=t};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
var ev=null;addEventListener('beforeinstallprompt',function(e){e.preventDefault();ev=e});
$('inst').onclick=function(){if(ev)ev.prompt();else alert('من قائمة المتصفح اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»')};
firebase.initializeApp(window.FB);var auth=firebase.auth();auth.setPersistence(firebase.auth.Auth.Persistence.NONE);
function login(p){return auth.signInWithEmailAndPassword(EMAIL,p)}
$('ch').onclick=function(){var nw=$('nw').value;if(nw.length<6)return say('الجديد لازم 6 حروف على الأقل');
 login($('o').value).then(function(c){return c.user.updatePassword(nw)}).then(function(){say('تم تغيير الباسورد ✅')}).catch(function(){say('الباسورد الحالي غلط أو مفيش نت')})};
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
 document.open();document.write(html);document.close();
 ref.child('data').on('value',function(s){if(!seeded)return;var r=s.val()||{},d=diff(r,shadow);if(!Object.keys(d).length)return;push();apply(d);shadow=r;bar('🔄 فيه بيانات جديدة، دوس للتحديث (وادخل الباسورد)',function(){location.reload()})});
 if(seeded)setInterval(function(){if(!document.getElementById('syncBar'))push()},3000);
 else setTimeout(function(){bar('⬆️ ارفع بيانات الجهاز ده (أول مرة بس)',function(){
  if(!confirm('استعدت نسختك الكاملة هنا؟ البيانات دي هتبقى بيانات الكل'))return;
  var f=flat(),u={seeded:true,data:f};ref.update(u).then(function(){location.reload()}).catch(function(){alert('فشل الرفع')})})},4000)}
$('go').onclick=function(){say('لحظة...');login($('p').value).then(function(){
 var ref=firebase.database().ref();
 return Promise.all([ref.child('key').get(),ref.child('seeded').get(),fetch('app.enc').then(function(r){return r.arrayBuffer()})]).then(function(a){
  var raw=Uint8Array.from(atob(a[0].val()),function(c){return c.charCodeAt(0)}),buf=new Uint8Array(a[2]);
  return crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},k,buf.slice(12))}).then(function(pl){
   var html=new TextDecoder().decode(pl);
   if(!a[1].val())return start(html,ref,null);
   return ref.child('data').get().then(function(s){var r=s.val()||{};apply(diff(r,flat()));
    return new Promise(function(ok){var q=indexedDB.deleteDatabase('acrow5db');q.onsuccess=q.onerror=q.onblocked=ok}).then(function(){start(html,ref,r)})})})})})
 .catch(function(e){say('الباسورد غلط أو الإعداد ناقص أو مفيش نت')})};
})();
