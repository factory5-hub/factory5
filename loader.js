(function(){
var $=function(i){return document.getElementById(i)},say=function(t){$('m').textContent=t};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
var ev=null;addEventListener('beforeinstallprompt',function(e){e.preventDefault();ev=e});
$('inst').onclick=function(){if(ev)ev.prompt();else alert('من قائمة المتصفح اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»')};
firebase.initializeApp(window.FB);var auth=firebase.auth();
var appBytes=0;
function getApp(){var U='app.enc?v=15';
 function net(){return fetch(U,{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('network app.enc '+r.status);
  var copy=r.clone();if(r.body&&r.body.getReader){var rd=copy.body.getReader();(function next(){rd.read().then(function(x){if(x.done)return;appBytes+=x.value.length;next()}).catch(function(){})})()}
  return r.arrayBuffer().then(function(b){appBytes=b.byteLength;caches.open('enc').then(function(c){return c.put(U,new Response(b))}).catch(function(){});return b})})}
 return caches.open('enc').then(function(c){return c.match(U)}).then(function(h){return h?h.arrayBuffer().then(function(b){appBytes=b.byteLength;return b}):net()},net)}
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
function adminMenu(){var c=prompt('اكتب رمز الأدمن');if(!c)return;isAdmin(norm(c)).then(function(ok){if(!ok)return alert('❌ رمز الأدمن غلط');
 var ov=document.createElement('div');ov.id='admOv';ov.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#fff;padding:16px;overflow:auto;direction:rtl';
 [['🎯 تغيير رمز الحافز',function(){setCode('incCode','رمز الحافز')}],['📅 تغيير رمز الإجازات',function(){setCode('leaveCode','رمز الإجازات')}],['🛡️ تغيير رمز الأدمن',function(){setCode('admin','رمز الأدمن')}],['📄 تنزيل ملف البرنامج (من غير تشفير)',dlApp],['↩ رجوع للبرنامج',function(){ov.remove()}]].forEach(function(x){
  var b=document.createElement('button');b.type='button';b.textContent=x[0];b.style.cssText='display:block;width:100%;padding:16px;margin:10px 0;border:0;border-radius:12px;font-size:18px;font-weight:700;color:#fff;background:#1c4fb8';b.onclick=x[1];ov.appendChild(b)});
 document.body.appendChild(ov)}).catch(function(){alert('مفيش نت')})}
function incUnlock(){var i=$('incPin'),m=$('incPinMsg');if(!i.value)return;m.textContent='لحظة...';
 okCode('incCode',i.value).then(function(ok){if(!ok){m.textContent='❌ الرمز غلط';return}m.textContent='';i.value='';INCUNL=true;incLockApply();$('p-inc').classList.remove('inclocked');incRender()}).catch(function(){m.textContent='مفيش نت'})}
function lvOpen(){var i=$('lvPinIn'),m=$('lvPinMsg');if(!i.value)return;okCode('leaveCode',i.value).then(function(ok){i.value='';if(!ok){m.textContent='❌ الرمز غلط';return}m.textContent='';adminUntil=Infinity;$('leavePermissionReports').classList.remove('lvlocked');$('lvSecLock').style.display='none'}).catch(function(){m.textContent='مفيش نت'})}
/* أرشيف الشهور (للأونر بس): Excel لأي شهر، ومسح حضوره وغيابه بالرمز */
function arcRead(){var S={};try{S=JSON.parse(localStorage.getItem('acrow5'))||{}}catch(e){}return {w:S.w||[],a:S.a||[],b:S.b||[],S:S}}
function arcLib(){return window.ExcelJS?Promise.resolve():new Promise(function(ok,no){var s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js';s.onload=ok;s.onerror=function(){s.remove();no()};document.head.appendChild(s)})}
function arcSave(name,text){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.download=name;document.body.appendChild(a);a.click();a.remove()}
function archiveUI(){
  if(ROLE!=='owner')return;var done={},now=new Date(),cur=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
  var v=E('div',FULL,'',document.body);v.id='arcBox';E('button',BTN+';background:#1d4ed8','↩ رجوع',v).onclick=function(){v.remove()};
  E('b','display:block;font-size:20px;margin:8px 0','🗂️ أرشيف الشهور',v);var list=E('div','','',v);
  function month(x){return String((x&&(x.date||x.from))||'').slice(0,7)}
  function draw(){list.textContent='';var d=arcRead(),n={};d.a.forEach(function(x){var m=month(x);if(!n[m])n[m]=[0,0];n[m][0]++});d.b.forEach(function(x){var m=month(x);if(!n[m])n[m]=[0,0];n[m][1]++});
    var leaves=[];try{leaves=JSON.parse(localStorage.getItem('acrow5_leave_done_v1'))||[]}catch(e){}leaves.forEach(function(x){var m=month(x);if(!n[m])n[m]=[0,0]});
    Object.keys(n).filter(function(m){return /^\d{4}-\d\d$/.test(m)}).sort().reverse().forEach(function(m){
      var c=E('div','border:1px solid #ddd;border-radius:12px;padding:10px;margin-bottom:10px','',list);
      E('b','display:block;font-size:18px',Number(m.slice(5))+' / '+m.slice(0,4),c);E('small','display:block;margin:4px 0','حضور: '+n[m][0]+' · غياب: '+n[m][1],c);
      [['📊 المعينين (متعلّم)','معين',false,'#16834a'],['📊 اليومية (متعلّم)','يومية',false,'#16834a'],['📄 المعينين (فاضي)','معين',true,'#1d4ed8'],['📄 اليومية (فاضي)','يومية',true,'#1d4ed8']].forEach(function(q){E('button',BTN+';background:'+q[3],q[0],c).onclick=function(){excel(m,q[2],q[1])}});
      if(m<cur&&(n[m][0]||n[m][1]))E('button',BTN+';background:#c0272d','🗑️ مسح حضور وغياب الشهر',c).onclick=function(){wipe(m)}})}
  function excel(m,blank,kind){arcLib().then(function(){
      var d=arcRead(),days=new Date(+m.slice(0,4),+m.slice(5,7),0).getDate(),W={},L=[],P={};
      d.w.forEach(function(x){W[x.id]=x});
      try{L=JSON.parse(localStorage.getItem('acrow5_leave_done_v1'))||[]}catch(e){}
      try{P=JSON.parse(localStorage.getItem('acrow5_prod'))||{}}catch(e){}
      var book=new ExcelJS.Workbook(),thin={style:'thin',color:{argb:'FF9AA5B1'}};
      function paint(c,argb){c.fill={type:'pattern',pattern:'solid',fgColor:{argb:argb}}}
      function sheet(name,title,head,widths,rows){
        var s=book.addWorksheet(name,{views:[{rightToLeft:true,state:'frozen',ySplit:2}],pageSetup:{paperSize:9,orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0,printTitlesRow:'1:2',margins:{left:.2,right:.2,top:.3,bottom:.3,header:.1,footer:.1}}});
        s.addRow([title]);s.mergeCells(1,1,1,head.length);var t=s.getCell(1,1);t.font={bold:true,size:15,color:{argb:'FFFFFFFF'}};paint(t,'FF1D1B5E');t.alignment={horizontal:'center'};
        s.addRow(head);rows.forEach(function(r){s.addRow(r)});
        widths.forEach(function(w,i){s.getColumn(i+1).width=w});
        for(var r=2;r<=rows.length+2;r++)for(var c=1;c<=head.length;c++){var x=s.getCell(r,c);x.border={top:thin,bottom:thin,left:thin,right:thin};x.alignment={horizontal:'center',vertical:'middle'};
          if(r===2){x.font={bold:true,color:{argb:'FFFFFFFF'}};paint(x,'FFC0272D')}else if(r%2)paint(x,'FFCFE3FF');
          if(r>2&&x.value==='غ')paint(x,'FFF4A6A6');if(r>2&&x.value==='إ')paint(x,'FFFFE28A');if(r>2&&x.value==='½')paint(x,'FFFFC98A')}}
      var title=' — مصنع 5 — شهر '+Number(m.slice(5))+' / '+m.slice(0,4);
      [kind].forEach(function(type){
        var people={};
        function get(x){var k=W[x.wid]||{};if((k.type||x.type)!==type)return null;return people[x.wid]=people[x.wid]||{num:k.num||k.sn||'',name:k.name||x.name||'',prof:k.prof||x.prof||'',day:{},n:0,ab:0,lv:0,ot:0,perm:0}}
        d.a.forEach(function(x){if(month(x)!==m)return;var p=get(x);if(!p)return;var half=x.t==='نصف يوم';p.day[+x.date.slice(8,10)]=half?'½':'ح';p.n+=half?.5:1;p.ot+=+x.ot||0;p.perm+=+x.permHours||0});
        d.b.forEach(function(x){if(month(x)!==m)return;var p=get(x);if(!p)return;var n=+x.date.slice(8,10);if(!p.day[n]){p.day[n]='غ';p.ab++}});
        L.forEach(function(l){if(month(l)!==m||String(l.type)==='إذن')return;Object.keys(people).forEach(function(id){var p=people[id];if(String(p.num)!==String(l.no)&&String((W[id]||{}).sn)!==String(l.no))return;
          var from=+l.from.slice(8,10),to=String(l.to||l.from).slice(0,7)===m?+String(l.to||l.from).slice(8,10):days;for(var n=from;n<=to;n++){if(p.day[n]==='غ'){p.ab--;p.day[n]=''}if(!p.day[n]){p.day[n]='إ';p.lv++}}})});
        var nums=[];for(var i=1;i<=days;i++)nums.push(i);
        var rows=Object.keys(people).map(function(k){return people[k]}).sort(function(a,b){return String(a.name).localeCompare(String(b.name),'ar')}).map(function(p,i){if(blank)return [i+1,p.num,p.name,p.prof].concat(nums.map(function(){return ''}),['','','','','']);return [i+1,p.num,p.name,p.prof].concat(nums.map(function(n){return p.day[n]||''}),[p.n,p.ab,p.lv,p.ot,p.perm])});
        sheet(type,'حضور '+(type==='معين'?'المعينين':'اليومية')+title,['م','الرقم','الاسم','المهنة'].concat(nums,['حضور','غياب','إجازة','إضافي','إذن']),[5,8,28,14].concat(nums.map(function(){return 3.6}),[8,7,7,8,6]),rows)});
      var prod=blank?[]:Object.keys(P).filter(function(k){return k.indexOf(m+'-')===0&&/_(1|2|all)$/.test(k)}).sort().map(function(k){var p=k.split('_');return [p[0],p[1]==='all'?'الكل':p[1],(+P[k]||0)/1000]});
      if(!blank)prod.push(['الإجمالي','',prod.reduce(function(a,r){return a+r[2]},0)]);if(!blank&&P['plan_'+m])prod.push(['خطة الشهر','',+P['plan_'+m]/1000]);
      if(!blank){sheet('الإنتاج','الإنتاج (طن)'+title,['التاريخ','الوردية','الإنتاج (طن)'],[18,12,18],prod);
      sheet('الإجازات','الإجازات'+title,['من','إلى','الرقم','الاسم','النوع','الأيام'],[14,14,9,30,14,8],L.filter(function(x){return !blank&&month(x)===m}).map(function(x){return [x.from,x.to,x.no,x.name,x.type,x.days]}))}
      return book.xlsx.writeBuffer().then(function(buf){arcSave('حضور-مصنع5-'+m+'-'+kind+(blank?'-فاضي':'')+'.xlsx',buf);if(!blank)done[m+kind]=true})
    }).catch(function(e){console.error(e);alert('مقدرتش أعمل ملف Excel، راجع النت')})}
  function wipe(m){
    if(!done[m+'معين']||!done[m+'يومية']){alert('نزّل Excel المعينين واليومية (المتعلّم) الأول، وبعدين امسح.');return}
    var c=prompt('المسح للأونر بالرمز. اكتب رمز الأدمن:');if(!c)return;
    isAdmin(norm(c)).then(function(ok){if(!ok)return alert('❌ الرمز غلط');
      var d=arcRead(),up={},back={a:[],b:[]};
      ['a','b'].forEach(function(k){d[k].forEach(function(x){if(month(x)===m&&x.id){back[k].push(x);up[enc('acrow5')+'|'+k+'|'+enc(x.id)]=null}})});
      if(!confirm('هيتمسح '+back.a.length+' حضور و'+back.b.length+' غياب لشهر '+m+' من كل الأجهزة. متأكد؟'))return;
      arcSave('نسخة-قبل-مسح-'+m+'.json',JSON.stringify(back));
      return firebase.database().ref().child('data').update(up).then(function(){
        var S=arcRead().S;['a','b'].forEach(function(k){S[k]=(S[k]||[]).filter(function(x){return month(x)!==m})});
        localStorage.setItem('acrow5',JSON.stringify(S));location.reload()})
    }).catch(function(){alert('المسح فشل، راجع النت')})}
  draw()}
/* أرقام على المربعات من بره */
var badgesOn=false;
function badges(){
  if(badgesOn)return;badgesOn=true;
  var db=firebase.database().ref(),wait=0,log=[];
  if(!localStorage.getItem('acSeenBase'))localStorage.setItem('acSeenBase',localStorage.getItem('acWhoSeen')||String(Date.now()));
  var st=document.createElement('style');st.textContent='.accard.acHas{position:relative!important}.acNum{position:absolute;top:4px;left:4px;min-width:32px;height:28px;padding:0 8px;box-sizing:border-box;border-radius:14px;background:#c0272d;color:#fff;font:900 16px/28px system-ui,Arial,sans-serif;text-align:center;box-shadow:0 2px 6px #0004;pointer-events:none}';document.head.appendChild(st);
  function put(sel,n){document.querySelectorAll(sel).forEach(function(c){var b=c.querySelector('.acNum');if(!n){if(b)b.remove();return}if(!b){b=document.createElement('span');b.className='acNum';c.appendChild(b);c.classList.add('acHas')}if(b.textContent!==String(n))b.textContent=n})}
  function draw(){var rows=[];try{rows=JSON.parse(localStorage.getItem('acrow5_leave_preview_v1')||'[]')}catch(e){}
    put('.accard[data-extra="approve"],#allCard',rows.filter(function(r){return r&&r.status==='pending'}).length);
    put('#joinCard',ROLE==='owner'?wait:0);
    var base=+localStorage.getItem('acSeenBase')||0,sb={},me=(firebase.auth().currentUser||{}).uid,p={};try{sb=JSON.parse(localStorage.getItem('acSeenBy'))||{}}catch(e){}
    log.forEach(function(x){if(!x)return;var id=x.by+'|'+(x.phone||'');if(x.uid!==me&&x.t>(sb[id]||base))p[id]=1});put('#whoCard',Object.keys(p).length)}
  if(ROLE==='owner')db.child('users').on('value',function(s){wait=Object.values(s.val()||{}).filter(function(u){return u.status==='wait'}).length;draw()});
  db.child('log').limitToLast(100).on('value',function(s){log=Object.values(s.val()||{});draw()});
  setInterval(draw,2000)}
/* اعتماد/رفض الإجازات للأدمن بس */
var apprUntil=0,apprBulk=false;
function apprGuard(){
  addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[data-act="approve"],button[data-act="reject"],#lvBatchComplete');
   if(!b||apprBulk||ROLE==='owner'||Date.now()<apprUntil)return;e.preventDefault();e.stopImmediatePropagation();
   var c=prompt('اعتماد الإجازات للأدمن بس. اكتب رمز الأدمن:');if(!c)return;
   isAdmin(norm(c)).then(function(ok){if(!ok)return alert('❌ رمز الأدمن غلط');apprUntil=Date.now()+120000;b.click()}).catch(function(){alert('مفيش نت')})},true);
  document.addEventListener('visibilitychange',function(){if(document.hidden)apprUntil=0})}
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
function approveAll(){
 var q='button[data-act="approve"]',ids={};[].forEach.call(document.querySelectorAll(q),function(b){ids[b.dataset.id]=1});
 var list=Object.keys(ids);if(!list.length){alert('مفيش إجازات معلقة');return}
 var c=prompt('اعتماد '+list.length+' طلب مرة واحدة. اكتب رمز الأدمن:');if(!c)return;
 isAdmin(c).then(function(ok){if(!ok){alert('الرمز غلط');return}
  list.forEach(function(id){var b=[].filter.call(document.querySelectorAll(q),function(x){return x.dataset.id===id})[0];if(b){apprBulk=true;try{b.click()}finally{apprBulk=false}}});
  alert('تم اعتماد '+list.length+' طلب ✅')})}
function tools(){badges();apprGuard();link();var fs=document.createElement('style');fs.textContent='@media(min-width:901px){#acrowFull{right:calc(var(--ac-nav,250px) + 10px)!important}}#acrowFull .fp-card.bk:nth-of-type(even){background:#cfe3ff!important}';document.head.appendChild(fs);setInterval(lockAll,300);document.addEventListener('visibilitychange',function(){if(document.hidden)lockAll(true)});var st=document.createElement('style');st.textContent='#bulkOv label{background:#fff}#bulkOv label:nth-of-type(even){background:#cfe3ff}';document.head.appendChild(st);
 function tile(id,icon,title,sub,f){var l=document.querySelector('.accard[data-extra="leave"]');if(!l||$(id))return;var c=document.createElement('button');c.type='button';c.className='accard';c.id=id;c.innerHTML='<span class="ic" style="background:#0f766e">'+icon+'</span><span><b>'+title+'</b><small>'+sub+'</small></span>';c.onclick=f;l.parentNode.appendChild(c)}
 setInterval(function(){tile('fsCard','⛶','ملء الشاشة','تكبير العرض',function(){var d=document,e=d.documentElement;if(d.fullscreenElement)d.exitFullscreen();else if(e.requestFullscreen)e.requestFullscreen();else alert('ثبّت التطبيق علشان يفتح بملء الشاشة')});
  tile('whoCard','👤','مين عمل إيه','سجل الخطوات',function(){if(WHO)WHO.onclick()});
  if(ROLE==='owner')tile('joinCard','👥','طلبات الانضمام','قبول أو رفض',function(){if(BOSS)BOSS.onclick()});
  if(ROLE==='owner')tile('arcCard','🗂️','أرشيف الشهور','Excel ومسح',archiveUI);
  tile('allCard','✅','اعتماد كل الإجازات','المعلّقة مرة واحدة',approveAll);
  tile('outCard','🚪','خروج','من البرنامج بس',function(){sessionStorage.removeItem('acrowWelcomeSeen');sessionStorage.removeItem('keepPlace');sessionStorage.removeItem('acSeen');location.reload()})},800)}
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
 box.style.cssText='margin-top:28px;padding-top:14px;border-top:3px dashed #c7cbd6';
 at.parentNode.parentNode.appendChild(box);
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
 return h.replace('<style id="acrow-welcome-css">',function(m){return m+'#acrowWelcome .wl-tiles,#acrowWelcome .wl-tiles *{pointer-events:none!important}'})}
/* زرار «طباعة الكل» وتكبير زراير الإجازة والإذن وإلغاء اليوم */
function printAll(){
 if(!window.ACPRINT){window.ACPRINT=1;document.addEventListener('click',function(e){if(!e.target.closest||!e.target.closest('#lvBatchPreview'))return;
  if(!document.querySelector('.lv-batch-check:checked'))return;
  setTimeout(function(){var m=document.getElementById('lvPrintModal'),f=document.getElementById('lvPrintFrame');if(!f)return;m.style.zIndex='2147483600';f.contentWindow.focus();f.contentWindow.print()},900)})}
 var at=document.getElementById('lvSelectedCount');if(!at||document.getElementById('lvPrintAll'))return;
 var x=document.createElement('button');x.type='button';x.id='lvPrintAll';x.className='b';x.textContent='🖨 طباعة الكل';
 x.style.cssText='font-size:18px;padding:14px 22px;background:#16834a';
 x.onclick=function(){var c=document.querySelectorAll('.lv-batch-check');if(!c.length){alert('مفيش طلبات معتمدة للطباعة');return}
  c.forEach(function(i){i.checked=true});at.textContent='المحدد: '+c.length;document.getElementById('lvBatchPreview').click()};
 at.parentNode.insertBefore(x,at.nextSibling);
}
function extras(h){
 var add='<style>#lvQuickRequest .row>button{font-size:22px!important;padding:22px 16px!important;min-width:230px!important;min-height:72px}</style><script>('+printAll.toString()+')();</'+'script>';
 var i=h.lastIndexOf('</body>');return i<0?h+add:h.slice(0,i)+add+h.slice(i)}
/* مين عمل إيه: اسم ورقم مرة واحدة على الجهاز، وسجل للخطوات (مش بيظهر في الطباعة) */
function who(){try{return JSON.parse(localStorage.getItem('acUser'))}catch(e){return null}}
function parse(t){try{return JSON.parse(t)}catch(e){return null}}
function logChanges(ref,d,old){
 var u=who()||{name:'غير معروف',phone:''},cols={a:'حضور',b:'غياب',p:'معلّق',w:'بيانات عامل'},out=[];
 function add(label,a,b){var r=a||b||{},w=r.name||r.workerName||r.wname||r.empName||r.code||r.wid||'';
  out.push((a?(b?'تعديل ':'تسجيل '):'مسح ')+label+(w?' - '+w:'')+(r.kind?' ('+r.kind+')':'')+(r.date||r.d?' - '+(r.date||r.d):''))}
 Object.keys(d).forEach(function(k){var p=k.split('|'),n=parse(d[k]),o=parse(old[k]);
  if(p.length===3){if(cols[p[1]])add(cols[p[1]],n,o);return}
  if(p.length!==1||!(Array.isArray(n)||Array.isArray(o)))return;
  var label=/cancel|cx/i.test(k)?'إلغاء يوم':/leave|req|perm/i.test(k)?'إجازة / إذن':'';if(!label)return;
  var m={};(o||[]).forEach(function(r){if(r&&r.id!=null)m[r.id]=r});
  (n||[]).forEach(function(r){if(!r||r.id==null)return;var x=m[r.id];delete m[r.id];if(!x||JSON.stringify(x)!==JSON.stringify(r))add(label,r,x)});
  Object.keys(m).forEach(function(i){add(label,null,m[i])})});
 if(out.length>20)out=out.slice(0,20).concat('و '+(out.length-20)+' خطوة كمان');
 out.forEach(function(w){ref.child('log').push({t:Date.now(),uid:(typeof firebase!=='undefined'&&firebase.auth().currentUser||{}).uid||'',by:u.name,phone:u.phone,what:w}).catch(function(){})})}
function whoUI(ref){
 function el(t,css,txt,to){var e=document.createElement(t);e.style.cssText=css;if(txt)e.textContent=txt;if(to)to.appendChild(e);return e}
 var full='position:fixed;inset:0;z-index:2147483647;background:#fff;color:#111;overflow:auto;padding:16px;direction:rtl;font-family:sans-serif';
 var inp='display:block;width:100%;box-sizing:border-box;padding:16px;margin:8px 0;font-size:20px;border:1px solid #888;border-radius:12px;background:#fff;color:#111';
 var btn='display:block;width:100%;padding:14px;margin:8px 0;font-size:19px;border:0;border-radius:12px;background:#1c4fb8;color:#fff';
 setTimeout(function hi(){var u=who();if(!u)return setTimeout(hi,3000);if(!sessionStorage.getItem('acSeen')){sessionStorage.setItem('acSeen','1');ref.child('log').push({t:Date.now(),uid:(firebase.auth().currentUser||{}).uid||'',by:u.name,phone:u.phone,what:'دخول البرنامج'}).catch(function(){})}},1000);
 var st=el('style','','',document.head);st.textContent='@media print{#whoBtn,#whoLog{display:none!important}}';
 var b=el('button','position:fixed;top:8px;left:8px;z-index:2147483000;padding:8px 12px;border:0;border-radius:16px;background:#111827;color:#fff;font-size:14px','');WHO=b;
 b.onclick=function(){var v=el('div',full,'',document.body);v.id='whoLog';el('button',btn,'↩ رجوع',v).onclick=function(){v.remove()};
  var m=el('div','','⏳ بيحمل...',v),badge='display:inline-block;min-width:28px;padding:2px 8px;border-radius:14px;background:#c0272d;color:#fff;font-weight:900;';
  function get(k){return parse(localStorage.getItem(k))||{}}
  function put(k,o){localStorage.setItem(k,JSON.stringify(o))}
  ref.child('log').limitToLast(1000).get().then(function(s){
   var me=(firebase.auth().currentUser||{}).uid,people={},base=+localStorage.getItem('acSeenBase')||0,val=s.val()||{};
   Object.keys(val).forEach(function(k){var x=val[k],id=x.by+'|'+(x.phone||''),g=people[id]=people[id]||{id:id,name:x.by,phone:x.phone||'',list:[]};x.k=k;g.list.push(x);if(ROLE==='owner'&&x.uid===me)g.owner=true});
   Object.keys(people).forEach(function(id){people[id].list.sort(function(a,b){return b.t-a.t})});
   function shown(g){if(ROLE!=='owner')return g.list;var h=get('acLogHidden'),c=get('acLogHide')[g.id]||0;return g.list.filter(function(x){return !h[x.k]&&x.t>c})}
   function unseen(g){var t=get('acSeenBy')[g.id]||base;return shown(g).filter(function(x){return x.uid!==me&&x.t>t})}
   function hide(a){var h=get('acLogHidden');a.forEach(function(x){h[x.k]=1});put('acLogHidden',h)}
   function ask(n){return n&&confirm('هيتمسح '+n+' خطوة من العرض بس، والخطوات نفسها محفوظة. متأكد؟')}
   function all(){return Object.keys(people).reduce(function(r,id){return r.concat(people[id].list)},[])}
   function red(t){return btn+';background:'+(t||'#c0272d')}
   function home(){m.textContent='';var list=Object.keys(people).map(function(id){return people[id]}).filter(function(g){return shown(g).length}).sort(function(a,b){return shown(b)[0].t-shown(a)[0].t});
    if(!list.length)el('div','padding:10px','مفيش خطوات ظاهرة',m);
    var grid=el('div','display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px','',m);
    list.forEach(function(g){var n=unseen(g).length,a=shown(g),c=el('button','position:relative;padding:16px 8px;border:1px solid #ddd;border-radius:14px;background:#f3f6ff;color:#111','',grid);
     if(n)el('span',badge+'position:absolute;top:6px;left:6px',String(n),c);
     el('span','display:block;font-size:34px',g.owner?'👑':'👤',c);el('b','display:block;font-size:18px',g.name,c);el('small','display:block;color:#666',(g.phone?g.phone+' - ':'')+a.length+' خطوة',c);
     el('small','display:block;color:#666','آخر حركة: '+new Date(a[0].t).toLocaleString('ar-EG',{day:'numeric',month:'numeric',hour:'numeric',minute:'2-digit'}),c);
     c.onclick=function(){var nw={};unseen(g).forEach(function(x){nw[x.k]=1});var seen=get('acSeenBy');seen[g.id]=g.list[0].t;put('acSeenBy',seen);person(g,nw)}});
    if(ROLE==='owner'){var vis=all().length;
     if(list.length)el('button',red()+';margin-top:14px','🧹 مسح السجل كله من العرض',m).onclick=function(){var a=list.reduce(function(r,g){return r.concat(shown(g))},[]);if(ask(a.length)){hide(a);home()}};
     if(list.reduce(function(n,g){return n+shown(g).length},0)<vis)el('button',red('#16834a'),'↩ رجّع كل اللي اتمسح',m).onclick=function(){localStorage.removeItem('acLogHidden');localStorage.removeItem('acLogHide');home()}}}
   function person(g,nw){m.textContent='';el('button',red('#666'),'👥 كل الأسماء',m).onclick=home;
    el('b','display:block;font-size:20px;margin:8px 0',g.name+(g.phone?' - '+g.phone:''),m);
    var a=shown(g),boxes=[],owner=ROLE==='owner',day='';
    if(!a.length){el('div','padding:10px','مفيش خطوات ظاهرة',m);return}
    if(owner){el('button',red('#475569'),'☑️ تحديد الكل',m).onclick=function(){var on=boxes.some(function(q){return !q.c.checked});boxes.forEach(function(q){q.c.checked=on})};
     el('button',red(),'🧹 مسح المحدد',m).onclick=function(){var s=boxes.filter(function(q){return q.c.checked}).map(function(q){return q.x});if(!s.length){alert('حدد خطوة الأول');return}if(ask(s.length)){hide(s);person(g,nw)}};
     el('button',red(),'🗑️ مسح سجل '+g.name+' كله',m).onclick=function(){if(ask(a.length)){hide(a);home()}}}
    a.forEach(function(x){var d=new Date(x.t),key=d.toDateString();
     if(key!==day){day=key;var same=a.filter(function(y){return new Date(y.t).toDateString()===key}),hd=el('div','display:flex;justify-content:space-between;align-items:center;background:#1d1b5e;color:#fff;padding:8px 10px;border-radius:10px;margin-top:12px','',m);
      el('b','',d.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'numeric',year:'numeric'})+' ('+same.length+')',hd);
      if(owner)el('button','border:0;border-radius:8px;padding:6px 10px;background:#c0272d;color:#fff','مسح اليوم',hd).onclick=function(){if(ask(same.length)){hide(same);person(g,nw)}}}
     var r=el('label','display:flex;gap:10px;align-items:flex-start;padding:10px;border-bottom:1px solid #ddd'+(nw[x.k]?';background:#fff1f1':''),'',m);
     if(owner){var c=el('input','width:22px;height:22px;flex:none','',r);c.type='checkbox';boxes.push({c:c,x:x})}
     var t=el('div','','',r);if(nw[x.k])el('span',badge+'font-size:12px;margin-left:6px','جديد',t);el('span','',x.what,t);el('small','display:block;color:#666',d.toLocaleTimeString('ar-EG',{hour:'numeric',minute:'2-digit'}),t)})}
   home()})
  .catch(function(e){console.error(e);m.textContent='❌ مقدرتش أقرا السجل: راجع النت أو Rules في Firebase'})}
}
function start(html,ref,first){APPHTML=html;html=extras(lockWelcome(holdName(splitBulk(html))));
 var shadow=first||{},seeded=!!first;
 function push(){var d=diff(flat(),shadow);var k=Object.keys(d);if(!k.length)return;var gone=k.filter(function(x){return d[x]===null&&x.split('|').length===3}).length;if(gone>30&&!window.ACDEL){bar('⛔ الجهاز ده هيمسح '+gone+' سجل، اتوقف الرفع. دوس هنا',function(){if(confirm('متأكد إنك عايز تمسح '+gone+' سجل من عند الكل؟ لو مش متأكد دوس إلغاء واقفل البرنامج'))window.ACDEL=true});return}window.ACDEL=false;logChanges(ref,d,shadow);var u={};k.forEach(function(x){u['data/'+x]=d[x];if(d[x]===null)delete shadow[x];else shadow[x]=d[x]});ref.update(u).catch(function(){bar('⚠️ الحفظ على النت فشل',push)})}
 document.open();document.write(html);document.close();var wc=document.createElement('style');wc.textContent='@media (min-width:800px) and (orientation:landscape){#acrowWelcome{width:520px!important;max-width:520px!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;overflow:auto!important;box-shadow:0 0 0 100vmax #02408f}#acrowWelcome img{max-width:100%!important}}';document.head.appendChild(wc);setTimeout(function(){tools();keep();whoUI(ref);bossUI()},1500);
 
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
function openApp(){var t0=Date.now(),step='بيحمل';var got={file:false,key:false,seeded:false,data:false},mark=function(v){return v?'✅':'⏳'};var tm=setInterval(function(){if($('m'))say('⏳ '+step+'... '+Math.round((Date.now()-t0)/1000)+' ثانية | الملف '+mark(got.file)+' '+(appBytes/1048576).toFixed(1)+' ميجا | المفتاح '+mark(got.key)+' | الإعداد '+mark(got.seeded)+' | البيانات '+mark(got.data));else clearInterval(tm)},500);
 var ref=firebase.database().ref();
 var dataP=ref.child('data').get();dataP.then(function(){got.data=true}).catch(function(){});early.then(function(){got.file=true}).catch(function(){});early.then(function(){step='بيحمل البيانات'});return Promise.all([ref.child('key').get().then(function(x){got.key=true;return x}),ref.child('seeded').get().then(function(x){got.seeded=true;return x}),early]).then(function(a){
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
var WHO,BOSS,opened=false,asked=false,gated=false;
function proceed(u){if(!u||opened)return;if(u.email==='factory5@acrow.app'){auth.signOut().then(function(){say('الباسورد القديم اتلغى، اعمل طلب انضمام')});return}if(!gated){gated=true;gate(u)}}
function go(){if(!opened){opened=true;openApp()}}
/* الأونر والأدمن وطلبات الانضمام بحساب جوجل (الحماية الحقيقية في Rules) */
var OWNER='kareemabdou07@gmail.com',ROLE='';
function E(t,css,txt,to){var e=document.createElement(t);e.style.cssText=css;if(txt)e.textContent=txt;if(to)to.appendChild(e);return e}
var FULL='position:fixed;inset:0;z-index:2147483647;background:#fff;color:#111;overflow:auto;padding:16px;direction:rtl;font-family:sans-serif',
 BTN='display:block;width:100%;box-sizing:border-box;padding:14px;margin:8px 0;font-size:19px;border:0;border-radius:12px;background:#1c4fb8;color:#fff',
 INP='display:block;width:100%;box-sizing:border-box;padding:14px;margin:8px 0;font-size:19px;border:1px solid #888;border-radius:12px;background:#fff;color:#111';
function nkey(t){return norm(t).toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[.#$\[\]\/]/g,'').replace(/\s+/g,' ')}
function nameIndex(all){var o={};Object.keys(all).forEach(function(id){var x=all[id];if(x.status!=='ok'||!/@factory5\.users$/.test(x.email||''))return;var k=nkey(x.name||''),v=x.email.split('@')[0];if(k)o[k]=o[k]&&o[k]!==v?'dup':v});return o}
function ekey(m){return m.trim().toLowerCase().replace(/\./g,',')}
function enter(role,name,phone){ROLE=role;localStorage.setItem('acUser',JSON.stringify({name:name,phone:phone||''}));var x=document.getElementById('joinBox');if(x)x.remove();go()}
function gate(u){
 var db=firebase.database().ref(),me=db.child('users/'+u.uid),name=u.displayName||u.email;
 if(u.email===OWNER)return enter('owner',name);
 if(u.providerData&&u.providerData.some(function(x){return x.providerId==='google.com'})){gated=false;auth.signOut().then(function(){say('⛔ مرفوض. الدخول ده للأونر بس، اعمل طلب انضمام')});return}
 Promise.resolve().then(function(){
  me.on('value',function(s){var v=s.val();
   if(v&&v.status==='ok'){if(!opened)enter('user',v.name,v.phone);return}
   if(opened){location.reload();return}
   var old=document.getElementById('joinBox');if(old)old.remove();
   var b=E('div',FULL,'',document.body);b.id='joinBox';
   if(v){E('b','font-size:22px',v.status==='wait'?'⏳ طلبك اتبعت، مستني القبول':'⛔ طلبك اترفض أو حسابك موقوف',b)}
   else{E('b','font-size:22px','طلب انضمام',b);var n=E('input',INP,'',b);n.placeholder='الاسم';n.value=u.displayName||'';
    var p=E('input',INP,'',b);p.placeholder='رقم التليفون';p.type='tel';if(/@factory5\.users$/.test(u.email))p.value=u.email.split('@')[0];
    E('button',BTN,'إرسال الطلب',b).onclick=function(){if(!n.value.trim()||!p.value.trim()){alert('اكتب الاسم والرقم');return}
     me.set({name:n.value.trim(),phone:p.value.trim(),email:u.email,status:'wait'}).catch(function(){alert('الطلب متبعتش، راجع النت أو Rules')})}}
   E('button',BTN+';background:#666','خروج',b).onclick=function(){auth.signOut().then(function(){location.reload()})}})
 }).catch(function(){say('❌ مقدرتش أتأكد من الحساب، راجع النت أو Rules')})}
function bossUI(){
 if(ROLE!=='owner')return;
 var db=firebase.database().ref();
 var open=E('button','');BOSS=open;
 E('style','','@media print{#bossBtn{display:none!important}}',document.head);
 function fail(){alert('العملية فشلت، راجع النت أو Rules')}
 db.child('users').on('value',function(s){db.child('names').set(nameIndex(s.val()||{})).catch(function(){})});
 open.onclick=function(){var list;
  var v=E('div',FULL,'',document.body);E('button',BTN,'↩ رجوع',v).onclick=function(){db.child('users').off('value',list);v.remove()};
  E('b','font-size:20px','المستخدمين',v);var ul=E('div','','',v);
  list=db.child('users').on('value',function(s){ul.textContent='';var all=s.val()||{};if(!s.exists())ul.textContent='لسه مفيش طلبات';
   Object.keys(all).forEach(function(id){var x=all[id],r=E('div','padding:10px;border-bottom:1px solid #ddd','',ul);
    E('div','',x.name+' - '+x.phone+' - '+x.email+' ('+({wait:'مستني',ok:'مقبول',stop:'موقوف'}[x.status]||x.status)+')',r);
    function act(t,c,st){E('button',BTN+';background:'+c,t,r).onclick=function(){db.child('users/'+id+'/status').set(st).catch(fail)}}if(x.status!=='ok')act('✅ قبول','#16834a','ok');if(x.status!=='stop')act(x.status==='ok'?'⛔ إيقاف':'❌ رفض','#c0272d','stop')})},fail);
 };
}
$('gb').onclick=function(){say('لحظة...');var gp=new firebase.auth.GoogleAuthProvider();gp.setCustomParameters({prompt:'select_account'});asked=false;auth.signInWithPopup(gp).then(function(c){if(String(c.user.email||'').toLowerCase()!==OWNER)return auth.signOut().then(function(){say('⛔ مرفوض. الدخول ده للأونر بس، اعمل طلب انضمام')});say('');asked=true;proceed(c.user)}).catch(function(e){say('❌ الدخول بجوجل فشل: افتح اللينك من Chrome ['+((e&&e.code)||'')+']')})};
/* دخول بالاسم أو رقم التليفون + طلب انضمام */
(function(){
 var join=false,n=$('nm'),p=$('ph'),w=$('pw'),ok=$('ok'),sw=$('sw');
 $('helpBtn').onclick=function(){$('help').hidden=!$('help').hidden};
 sw.onclick=function(){join=!join;$('login').classList.toggle('joining',join);
  $('title').textContent=join?'طلب انضمام':'تسجيل الدخول';$('phl').textContent=join?'رقم تليفونك':'اسمك أو رقم تليفونك';
  $('pwl').textContent=join?'اختار باسورد (8 على الأقل)':'الباسورد';ok.textContent=join?'إرسال الطلب':'دخول';sw.textContent=join?'رجوع':'طلب انضمام';n.value=p.value=w.value='';say('')};
 ok.onclick=function(){
  if(!join&&!p.value&&!w.value&&auth.currentUser){asked=true;say('لحظة...');proceed(auth.currentUser);return}
  asked=true;
  var raw=norm(p.value),ph=raw.replace(/\D/g,''),name=n.value.trim(),isPhone=/^[\d\s+\-]+$/.test(raw);
  if(join){if(!name||!isPhone||ph.length<10||w.value.length<8){say('اكتب اسمك ورقم تليفون صح وباسورد 8 على الأقل');return}}
  else if(!raw||!w.value||(isPhone&&ph.length<10)){say('اكتب اسمك أو رقم تليفونك والباسورد');return}
  say('لحظة...');
  var get=join||isPhone?Promise.resolve(ph):firebase.database().ref().child('names/'+nkey(raw)).get().then(function(s){var v=s.val();if(!v||v==='dup')throw {code:v?'dup':'noname'};return v},function(){throw {code:'noname'}});
  get.then(function(num){var mail=num+'@factory5.users';
   return join?auth.createUserWithEmailAndPassword(mail,w.value).then(function(c){return firebase.database().ref().child('users/'+c.user.uid).set({name:name,phone:num,email:mail,status:'wait'})}):auth.signInWithEmailAndPassword(mail,w.value)})
  .then(function(){say('');proceed(auth.currentUser)}).catch(function(e){var c=(e&&e.code)||'';say('❌ '+(c==='noname'?'الاسم مش لاقيه، ادخل برقم التليفون':c==='dup'?'فيه أكتر من واحد بالاسم ده، ادخل برقم التليفون':/email-already/.test(c)?'الرقم ده متسجل قبل كده، ادخل بالباسورد':/network/.test(c)?'مفيش نت':join?'الطلب متبعتش ['+c+']':'البيانات أو الباسورد غلط'))})};
})();
auth.onAuthStateChanged(function(u){if(!u){gated=false;return}if(asked)proceed(u);else if(u.email!=='factory5@acrow.app'&&!['key','seeded','data'].forEach(function(k){firebase.database().ref().child(k).on('value',function(){},function(){})}))say('✅ الجهاز ده فاكرك. دوس «دخول» من غير ما تكتب حاجة')});
})();
