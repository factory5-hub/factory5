!function(f){typeof module!='undefined'&&typeof exports=='object'?module.exports=f():typeof define!='undefined'&&define.amd?define(f):(typeof self!='undefined'?self:this).fflate=f()}(function(){var _e={};"use strict";var t=(typeof module!='undefined'&&typeof exports=='object'?function(_f){"use strict";var e,t=";var __w=require('worker_threads');__w.parentPort.on('message',function(m){onmessage({data:m})}),postMessage=function(m,t){__w.parentPort.postMessage(m,t)},close=process.exit;self=global";try{e=require("worker_threads").Worker}catch(e){}exports.default=e?function(r,n,o,a,s){var u=!1,i=new e(r+t,{eval:!0}).on("error",(function(e){return s(e,null)})).on("message",(function(e){return s(null,e)})).on("exit",(function(e){e&&!u&&s(Error("exited with code "+e),null)}));return i.postMessage(o,a),i.terminate=function(){return u=!0,e.prototype.terminate.call(i)},i}:function(e,t,r,n,o){setImmediate((function(){return o(Error("async operations unsupported - update to Node 12+ (or Node 10-11 with the --experimental-worker CLI flag)"),null)}));var a=function(){};return{terminate:a,postMessage:a}};return _f}:function(_f){"use strict";var e={};_f.default=function(r,t,s,a,n){var o=new Worker(e[t]||(e[t]=URL.createObjectURL(new Blob([r+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return o.onmessage=function(e){var r=e.data,t=r.$e$;if(t){var s=Error(t[0]);s.code=t[1],s.stack=t[2],n(s,null)}else n(null,r)},o.postMessage(s,a),o};return _f})({}),n=Uint8Array,r=Uint16Array,e=Int32Array,i=new n([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),o=new n([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),s=new n([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),a=function(t,n){for(var i=new r(31),o=0;o<31;++o)i[o]=n+=1<<t[o-1];var s=new e(i[30]);for(o=1;o<30;++o)for(var a=i[o];a<i[o+1];++a)s[a]=a-i[o]<<5|o;return{b:i,r:s}},u=a(i,2),h=u.b,f=u.r;h[28]=258,f[258]=28;for(var l=a(o,0),c=l.b,p=l.r,v=new r(32768),d=0;d<32768;++d){var g=(43690&d)>>1|(21845&d)<<1;v[d]=((65280&(g=(61680&(g=(52428&g)>>2|(13107&g)<<2))>>4|(3855&g)<<4))>>8|(255&g)<<8)>>1}var y=function(t,n,e){for(var i=t.length,o=0,s=new r(n);o<i;++o)t[o]&&++s[t[o]-1];var a,u=new r(n);for(o=1;o<n;++o)u[o]=u[o-1]+s[o-1]<<1;if(e){a=new r(1<<n);var h=15-n;for(o=0;o<i;++o)if(t[o])for(var f=o<<4|t[o],l=n-t[o],c=u[t[o]-1]++<<l,p=c|(1<<l)-1;c<=p;++c)a[v[c]>>h]=f}else for(a=new r(i),o=0;o<i;++o)t[o]&&(a[o]=v[u[t[o]-1]++]>>15-t[o]);return a},m=new n(288);for(d=0;d<144;++d)m[d]=8;for(d=144;d<256;++d)m[d]=9;for(d=256;d<280;++d)m[d]=7;for(d=280;d<288;++d)m[d]=8;var b=new n(32);for(d=0;d<32;++d)b[d]=5;var w=y(m,9,0),x=y(m,9,1),z=y(b,5,0),k=y(b,5,1),M=function(t){for(var n=t[0],r=1;r<t.length;++r)t[r]>n&&(n=t[r]);return n},S=function(t,n,r){var e=n/8|0;return(t[e]|t[e+1]<<8)>>(7&n)&r},A=function(t,n){var r=n/8|0;return(t[r]|t[r+1]<<8|t[r+2]<<16)>>(7&n)},T=function(t){return(t+7)/8|0},D=function(t,r,e){return(null==r||r<0)&&(r=0),(null==e||e>t.length)&&(e=t.length),new n(t.subarray(r,e))};_e.FlateErrorCode={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,ExtraFieldTooLong:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14};var C=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],I=function(t,n,r){var e=Error(n||C[t]);if(e.code=t,Error.captureStackTrace&&Error.captureStackTrace(e,I),!r)throw e;return e},U=function(t,r,e,a){var u=t.length,f=a?a.length:0;if(!u||r.f&&!r.l)return e||new n(0);var l=!e,p=l||2!=r.i,v=r.i;l&&(e=new n(3*u));var d=function(t){var r=e.length;if(t>r){var i=new n(Math.max(2*r,t));i.set(e),e=i}},g=r.f||0,m=r.p||0,b=r.b||0,w=r.l,z=r.d,C=r.m,U=r.n,F=8*u;do{if(!w){g=S(t,m,1);var E=S(t,m+1,3);if(m+=3,!E){var Z=t[(J=T(m)+4)-4]|t[J-3]<<8,q=J+Z;if(q>u){v&&I(0);break}p&&d(b+Z),e.set(t.subarray(J,q),b),r.b=b+=Z,r.p=m=8*q,r.f=g;continue}if(1==E)w=x,z=k,C=9,U=5;else if(2==E){var O=S(t,m,31)+257,G=S(t,m+10,15)+4,L=O+S(t,m+5,31)+1;m+=14;for(var H=new n(L),j=new n(19),N=0;N<G;++N)j[s[N]]=S(t,m+3*N,7);m+=3*G;var P=M(j),B=(1<<P)-1,Y=y(j,P,1);for(N=0;N<L;){var J,K=Y[S(t,m,B)];if(m+=15&K,(J=K>>4)<16)H[N++]=J;else{var Q=0,R=0;for(16==J?(R=3+S(t,m,3),m+=2,Q=H[N-1]):17==J?(R=3+S(t,m,7),m+=3):18==J&&(R=11+S(t,m,127),m+=7);R--;)H[N++]=Q}}var V=H.subarray(0,O),W=H.subarray(O);C=M(V),U=M(W),w=y(V,C,1),z=y(W,U,1)}else I(1);if(m>F){v&&I(0);break}}p&&d(b+131072);for(var X=(1<<C)-1,$=(1<<U)-1,_=m;;_=m){var tt=(Q=w[A(t,m)&X])>>4;if((m+=15&Q)>F){v&&I(0);break}if(Q||I(2),tt<256)e[b++]=tt;else{if(256==tt){_=m,w=null;break}var nt=tt-254;tt>264&&(nt=S(t,m,(1<<(it=i[N=tt-257]))-1)+h[N],m+=it);var rt=z[A(t,m)&$],et=rt>>4;if(rt||I(3),m+=15&rt,W=c[et],et>3){var it=o[et];W+=A(t,m)&(1<<it)-1,m+=it}if(m>F){v&&I(0);break}p&&d(b+131072);var ot=b+nt;if(b<W){var st=f-W,at=Math.min(W,ot);for(st+b<0&&I(3);b<at;++b)e[b]=a[st+b]}for(;b<ot;++b)e[b]=e[b-W]}}r.l=w,r.p=_,r.b=b,r.f=g,w&&(g=1,r.m=C,r.d=z,r.n=U)}while(!g);return b!=e.length&&l?D(e,0,b):e.subarray(0,b)},F=function(t,n,r){var e=n/8|0;t[e]|=r<<=7&n,t[e+1]|=r>>8},E=function(t,n,r){var e=n/8|0;t[e]|=r<<=7&n,t[e+1]|=r>>8,t[e+2]|=r>>16},Z=function(t,e){for(var i=[],o=0;o<t.length;++o)t[o]&&i.push({s:o,f:t[o]});var s=i.length,a=i.slice();if(!s)return{t:N,l:0};if(1==s){var u=new n(i[0].s+1);return u[i[0].s]=1,{t:u,l:1}}i.sort((function(t,n){return t.f-n.f})),i.push({s:-1,f:25001});var h=i[0],f=i[1],l=0,c=1,p=2;for(i[0]={s:-1,f:h.f+f.f,l:h,r:f};c!=s-1;)h=i[i[l].f<i[p].f?l++:p++],f=i[l!=c&&i[l].f<i[p].f?l++:p++],i[c++]={s:-1,f:h.f+f.f,l:h,r:f};var v=a[0].s;for(o=1;o<s;++o)a[o].s>v&&(v=a[o].s);var d=new r(v+1),g=q(i[c-1],d,0);if(g>e){o=0;var y=0,m=g-e,b=1<<m;for(a.sort((function(t,n){return d[n.s]-d[t.s]||t.f-n.f}));o<s;++o){var w=a[o].s;if(!(d[w]>e))break;y+=b-(1<<g-d[w]),d[w]=e}for(y>>=m;y>0;){var x=a[o].s;d[x]<e?y-=1<<e-d[x]++-1:++o}for(;o>=0&&y;--o){var z=a[o].s;d[z]==e&&(--d[z],++y)}g=e}return{t:new n(d),l:g}},q=function(t,n,r){return-1==t.s?Math.max(q(t.l,n,r+1),q(t.r,n,r+1)):n[t.s]=r},O=function(t){for(var n=t.length;n&&!t[--n];);for(var e=new r(++n),i=0,o=t[0],s=1,a=function(t){e[i++]=t},u=1;u<=n;++u)if(t[u]==o&&u!=n)++s;else{if(!o&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(o),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(o);s=1,o=t[u]}return{c:e.subarray(0,i),n:n}},G=function(t,n){for(var r=0,e=0;e<n.length;++e)r+=t[e]*n[e];return r},L=function(t,n,r){var e=r.length,i=T(n+2);t[i]=255&e,t[i+1]=e>>8,t[i+2]=255^t[i],t[i+3]=255^t[i+1];for(var o=0;o<e;++o)t[i+o+4]=r[o];return 8*(i+4+e)},H=function(t,n,e,a,u,h,f,l,c,p,v){F(n,v++,e),++u[256];for(var d=Z(u,15),g=d.t,x=d.l,k=Z(h,15),M=k.t,S=k.l,A=O(g),T=A.c,D=A.n,C=O(M),I=C.c,U=C.n,q=new r(19),H=0;H<T.length;++H)++q[31&T[H]];for(H=0;H<I.length;++H)++q[31&I[H]];for(var j=Z(q,7),N=j.t,P=j.l,B=19;B>4&&!N[s[B-1]];--B);var Y,J,K,Q,R=p+5<<3,V=G(u,m)+G(h,b)+f,W=G(u,g)+G(h,M)+f+14+3*B+G(q,N)+2*q[16]+3*q[17]+7*q[18];if(c>=0&&R<=V&&R<=W)return L(n,v,t.subarray(c,c+p));if(F(n,v,1+(W<V)),v+=2,W<V){Y=y(g,x,0),J=g,K=y(M,S,0),Q=M;var X=y(N,P,0);for(F(n,v,D-257),F(n,v+5,U-1),F(n,v+10,B-4),v+=14,H=0;H<B;++H)F(n,v+3*H,N[s[H]]);v+=3*B;for(var $=[T,I],_=0;_<2;++_){var tt=$[_];for(H=0;H<tt.length;++H)F(n,v,X[rt=31&tt[H]]),v+=N[rt],rt>15&&(F(n,v,tt[H]>>5&127),v+=tt[H]>>12)}}else Y=w,J=m,K=z,Q=b;for(H=0;H<l;++H){var nt=a[H];if(nt>255){var rt;E(n,v,Y[257+(rt=nt>>18&31)]),v+=J[rt+257],rt>7&&(F(n,v,nt>>23&31),v+=i[rt]);var et=31&nt;E(n,v,K[et]),v+=Q[et],et>3&&(E(n,v,nt>>5&8191),v+=o[et])}else E(n,v,Y[nt]),v+=J[nt]}return E(n,v,Y[256]),v+J[256]},j=new e([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),N=new n(0),P=function(t,s,a,u,h,l){var c=l.z||t.length,v=new n(u+c+5*(1+Math.ceil(c/7e3))+h),d=v.subarray(u,v.length-h),g=l.l,y=7&(l.r||0);if(s){y&&(d[0]=l.r>>3);for(var m=j[s-1],b=m>>13,w=8191&m,x=(1<<a)-1,z=l.p||new r(32768),k=l.h||new r(x+1),M=Math.ceil(a/3),S=2*M,A=function(n){return(t[n]^t[n+1]<<M^t[n+2]<<S)&x},C=new e(25e3),I=new r(288),U=new r(32),F=0,E=0,Z=l.i||0,q=0,O=l.w||0,G=0;Z+2<c;++Z){var N=A(Z),P=32767&Z,B=k[N];if(z[P]=B,k[N]=P,O<=Z){var Y=c-Z;if((F>7e3||q>24576)&&(Y>423||!g)){y=H(t,d,0,C,I,U,E,q,G,Z-G,y),q=F=E=0,G=Z;for(var J=0;J<286;++J)I[J]=0;for(J=0;J<30;++J)U[J]=0}var K=2,Q=0,R=w,V=P-B&32767;if(Y>2&&N==A(Z-V))for(var W=Math.min(b,Y)-1,X=Math.min(32767,Z),$=Math.min(258,Y);V<=X&&--R&&P!=B;){if(t[Z+K]==t[Z+K-V]){for(var _=0;_<$&&t[Z+_]==t[Z+_-V];++_);if(_>K){if(K=_,Q=V,_>W)break;var tt=Math.min(V,_-2),nt=0;for(J=0;J<tt;++J){var rt=Z-V+J&32767,et=rt-z[rt]&32767;et>nt&&(nt=et,B=rt)}}}V+=(P=B)-(B=z[P])&32767}if(Q){C[q++]=268435456|f[K]<<18|p[Q];var it=31&f[K],ot=31&p[Q];E+=i[it]+o[ot],++I[257+it],++U[ot],O=Z+K,++F}else C[q++]=t[Z],++I[t[Z]]}}for(Z=Math.max(Z,O);Z<c;++Z)C[q++]=t[Z],++I[t[Z]];y=H(t,d,g,C,I,U,E,q,G,Z-G,y),g||(l.r=7&y|d[y/8|0]<<3,y-=7,l.h=k,l.p=z,l.i=Z,l.w=O)}else{for(Z=l.w||0;Z<c+g;Z+=65535){var st=Z+65535;st>=c&&(d[y/8|0]=g,st=c),y=L(d,y+1,t.subarray(Z,st))}l.i=c}return D(v,0,u+T(y)+h)},B=function(){for(var t=new Int32Array(256),n=0;n<256;++n){for(var r=n,e=9;--e;)r=(1&r&&-306674912)^r>>>1;t[n]=r}return t}(),Y=function(){var t=-1;return{p:function(n){for(var r=t,e=0;e<n.length;++e)r=B[255&r^n[e]]^r>>>8;t=r},d:function(){return~t}}},J=function(){var t=1,n=0;return{p:function(r){for(var e=t,i=n,o=0|r.length,s=0;s!=o;){for(var a=Math.min(s+2655,o);s<a;++s)i+=e+=r[s];e=(65535&e)+15*(e>>16),i=(65535&i)+15*(i>>16)}t=e,n=i},d:function(){return(255&(t%=65521))<<24|(65280&t)<<8|(255&(n%=65521))<<8|n>>8}}},K=function(t,r,e,i,o){if(!o&&(o={l:1},r.dictionary)){var s=r.dictionary.subarray(-32768),a=new n(s.length+t.length);a.set(s),a.set(t,s.length),t=a,o.w=s.length}return P(t,null==r.level?6:r.level,null==r.mem?o.l?Math.ceil(1.5*Math.max(8,Math.min(13,Math.log(t.length)))):20:12+r.mem,e,i,o)},Q=function(t,n){var r={};for(var e in t)r[e]=t[e];for(var e in n)r[e]=n[e];return r},R=function(t,n,r){for(var e=t(),i=""+t,o=i.slice(i.indexOf("[")+1,i.lastIndexOf("]")).replace(/\s+/g,"").split(","),s=0;s<e.length;++s){var a=e[s],u=o[s];if("function"==typeof a){n+=";"+u+"=";var h=""+a;if(a.prototype)if(-1!=h.indexOf("[native code]")){var f=h.indexOf(" ",8)+1;n+=h.slice(f,h.indexOf("(",f))}else for(var l in n+=h,a.prototype)n+=";"+u+".prototype."+l+"="+a.prototype[l];else n+=h}else r[u]=a}return n},V=[],W=function(t){var n=[];for(var r in t)t[r].buffer&&n.push((t[r]=new t[r].constructor(t[r])).buffer);return n},X=function(n,r,e,i){if(!V[e]){for(var o="",s={},a=n.length-1,u=0;u<a;++u)o=R(n[u],o,s);V[e]={c:R(n[a],o,s),e:s}}var h=Q({},V[e].e);return(0,t.default)(V[e].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+r+"}",e,h,W(h),i)},$=function(){return[n,r,e,i,o,s,h,c,x,k,v,C,y,M,S,A,T,D,I,U,Tt,it,ot]},_=function(){return[n,r,e,i,o,s,f,p,w,m,z,b,v,j,N,y,F,E,Z,q,O,G,L,H,T,D,P,K,kt,it]},tt=function(){return[pt,gt,ct,Y,B]},nt=function(){return[vt,dt]},rt=function(){return[yt,ct,J]},et=function(){return[mt]},it=function(t){return postMessage(t,[t.buffer])},ot=function(t){return t&&{out:t.size&&new n(t.size),dictionary:t.dictionary}},st=function(t,n,r,e,i,o){var s=X(r,e,i,(function(t,n){s.terminate(),o(t,n)}));return s.postMessage([t,n],n.consume?[t.buffer]:[]),function(){s.terminate()}},at=function(t){return t.ondata=function(t,n){return postMessage([t,n],[t.buffer])},function(n){n.data.length?(t.push(n.data[0],n.data[1]),postMessage([n.data[0].length])):t.flush()}},ut=function(t,n,r,e,i,o,s){var a,u=X(t,e,i,(function(t,r){t?(u.terminate(),n.ondata.call(n,t)):Array.isArray(r)?1==r.length?(n.queuedSize-=r[0],n.ondrain&&n.ondrain(r[0])):(r[1]&&u.terminate(),n.ondata.call(n,t,r[0],r[1])):s(r)}));u.postMessage(r),n.queuedSize=0,n.push=function(t,r){n.ondata||I(5),a&&n.ondata(I(4,0,1),null,!!r),n.queuedSize+=t.length,u.postMessage([t,a=r],[t.buffer])},n.terminate=function(){u.terminate()},o&&(n.flush=function(){u.postMessage([])})},ht=function(t,n){return t[n]|t[n+1]<<8},ft=function(t,n){return(t[n]|t[n+1]<<8|t[n+2]<<16|t[n+3]<<24)>>>0},lt=function(t,n){return ft(t,n)+4294967296*ft(t,n+4)},ct=function(t,n,r){for(;r;++n)t[n]=r,r>>>=8},pt=function(t,n){var r=n.filename;if(t[0]=31,t[1]=139,t[2]=8,t[8]=n.level<2?4:9==n.level?2:0,t[9]=3,0!=n.mtime&&ct(t,4,Math.floor(new Date(n.mtime||Date.now())/1e3)),r){t[3]=8;for(var e=0;e<=r.length;++e)t[e+10]=r.charCodeAt(e)}},vt=function(t){31==t[0]&&139==t[1]&&8==t[2]||I(6,"invalid gzip data");var n=t[3],r=10;4&n&&(r+=2+(t[10]|t[11]<<8));for(var e=(n>>3&1)+(n>>4&1);e>0;e-=!t[r++]);return r+(2&n)},dt=function(t){var n=t.length;return(t[n-4]|t[n-3]<<8|t[n-2]<<16|t[n-1]<<24)>>>0},gt=function(t){return 10+(t.filename?t.filename.length+1:0)},yt=function(t,n){var r=n.level,e=0==r?0:r<6?1:9==r?3:2;if(t[0]=120,t[1]=e<<6|(n.dictionary&&32),t[1]|=31-(t[0]<<8|t[1])%31,n.dictionary){var i=J();i.p(n.dictionary),ct(t,2,i.d())}},mt=function(t,n){return(8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31)&&I(6,"invalid zlib data"),(t[1]>>5&1)==+!n&&I(6,"invalid zlib data: "+(32&t[1]?"need":"unexpected")+" dictionary"),2+(t[1]>>3&4)};function bt(t,n){return"function"==typeof t&&(n=t,t={}),this.ondata=n,t}var wt=function(){function t(t,r){if("function"==typeof t&&(r=t,t={}),this.ondata=r,this.o=t||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new n(98304),this.o.dictionary){var e=this.o.dictionary.subarray(-32768);this.b.set(e,32768-e.length),this.s.i=32768-e.length}}return t.prototype.p=function(t,n){this.ondata(K(t,this.o,0,0,this.s),n)},t.prototype.push=function(t,r){this.ondata||I(5),this.s.l&&I(4);var e=t.length+this.s.z;if(e>this.b.length){if(e>2*this.b.length-32768){var i=new n(-32768&e);i.set(this.b.subarray(0,this.s.z)),this.b=i}var o=this.b.length-this.s.z;this.b.set(t.subarray(0,o),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(t.subarray(o),32768),this.s.z=t.length-o+32768,this.s.i=32766,this.s.w=32768}else this.b.set(t,this.s.z),this.s.z+=t.length;this.s.l=1&r,(this.s.z>this.s.w+8191||r)&&(this.p(this.b,r||!1),this.s.w=this.s.i,this.s.i-=2)},t.prototype.flush=function(){this.ondata||I(5),this.s.l&&I(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},t}();_e.Deflate=wt;var xt=function(){return function(t,n){ut([_,function(){return[at,wt]}],this,bt.call(this,t,n),(function(t){var n=new wt(t.data);onmessage=at(n)}),6,1)}}();function zt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[_],(function(t){return it(kt(t.data[0],t.data[1]))}),0,r)}function kt(t,n){return K(t,n||{},0,0)}_e.AsyncDeflate=xt,_e.deflate=zt,_e.deflateSync=kt;var Mt=function(){function t(t,r){"function"==typeof t&&(r=t,t={}),this.ondata=r;var e=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:e?e.length:0},this.o=new n(32768),this.p=new n(0),e&&this.o.set(e)}return t.prototype.e=function(t){if(this.ondata||I(5),this.d&&I(4),this.p.length){if(t.length){var r=new n(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}}else this.p=t},t.prototype.c=function(t){this.s.i=+(this.d=t||!1);var n=this.s.b,r=U(this.p,this.s,this.o);this.ondata(D(r,n,this.s.b),this.d),this.o=D(r,this.s.b-32768),this.s.b=this.o.length,this.p=D(this.p,this.s.p/8|0),this.s.p&=7},t.prototype.push=function(t,n){this.e(t),this.c(n)},t}();_e.Inflate=Mt;var St=function(){return function(t,n){ut([$,function(){return[at,Mt]}],this,bt.call(this,t,n),(function(t){var n=new Mt(t.data);onmessage=at(n)}),7,0)}}();function At(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[$],(function(t){return it(Tt(t.data[0],ot(t.data[1])))}),1,r)}function Tt(t,n){return U(t,{i:2},n&&n.out,n&&n.dictionary)}_e.AsyncInflate=St,_e.inflate=At,_e.inflateSync=Tt;var Dt=function(){function t(t,n){this.c=Y(),this.l=0,this.v=1,wt.call(this,t,n)}return t.prototype.push=function(t,n){this.c.p(t),this.l+=t.length,wt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){var r=K(t,this.o,this.v&&gt(this.o),n&&8,this.s);this.v&&(pt(r,this.o),this.v=0),n&&(ct(r,r.length-8,this.c.d()),ct(r,r.length-4,this.l)),this.ondata(r,n)},t.prototype.flush=function(){wt.prototype.flush.call(this)},t}();_e.Gzip=Dt,_e.Compress=Dt;var Ct=function(){return function(t,n){ut([_,tt,function(){return[at,wt,Dt]}],this,bt.call(this,t,n),(function(t){var n=new Dt(t.data);onmessage=at(n)}),8,1)}}();function It(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[_,tt,function(){return[Ut]}],(function(t){return it(Ut(t.data[0],t.data[1]))}),2,r)}function Ut(t,n){n||(n={});var r=Y(),e=t.length;r.p(t);var i=K(t,n,gt(n),8),o=i.length;return pt(i,n),ct(i,o-8,r.d()),ct(i,o-4,e),i}_e.AsyncGzip=Ct,_e.AsyncCompress=Ct,_e.gzip=It,_e.compress=It,_e.gzipSync=Ut,_e.compressSync=Ut;var Ft=function(){function t(t,n){this.v=1,this.r=0,Mt.call(this,t,n)}return t.prototype.push=function(t,r){if(Mt.prototype.e.call(this,t),this.r+=t.length,this.v){var e=this.p.subarray(this.v-1),i=e.length>3?vt(e):4;if(i>e.length){if(!r)return}else this.v>1&&this.onmember&&this.onmember(this.r-e.length);this.p=e.subarray(i),this.v=0}Mt.prototype.c.call(this,r),!this.s.f||this.s.l||r||(this.v=T(this.s.p)+9,this.s={i:0},this.o=new n(0),this.push(new n(0),r))},t}();_e.Gunzip=Ft;var Et=function(){return function(t,n){var r=this;ut([$,nt,function(){return[at,Mt,Ft]}],this,bt.call(this,t,n),(function(t){var n=new Ft(t.data);n.onmember=function(t){return postMessage(t)},onmessage=at(n)}),9,0,(function(t){return r.onmember&&r.onmember(t)}))}}();function Zt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[$,nt,function(){return[qt]}],(function(t){return it(qt(t.data[0],t.data[1]))}),3,r)}function qt(t,r){var e=vt(t);return e+8>t.length&&I(6,"invalid gzip data"),U(t.subarray(e,-8),{i:2},r&&r.out||new n(dt(t)),r&&r.dictionary)}_e.AsyncGunzip=Et,_e.gunzip=Zt,_e.gunzipSync=qt;var Ot=function(){function t(t,n){this.c=J(),this.v=1,wt.call(this,t,n)}return t.prototype.push=function(t,n){this.c.p(t),wt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){var r=K(t,this.o,this.v&&(this.o.dictionary?6:2),n&&4,this.s);this.v&&(yt(r,this.o),this.v=0),n&&ct(r,r.length-4,this.c.d()),this.ondata(r,n)},t.prototype.flush=function(){wt.prototype.flush.call(this)},t}();_e.Zlib=Ot;var Gt=function(){return function(t,n){ut([_,rt,function(){return[at,wt,Ot]}],this,bt.call(this,t,n),(function(t){var n=new Ot(t.data);onmessage=at(n)}),10,1)}}();function Lt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[_,rt,function(){return[Ht]}],(function(t){return it(Ht(t.data[0],t.data[1]))}),4,r)}function Ht(t,n){n||(n={});var r=J();r.p(t);var e=K(t,n,n.dictionary?6:2,4);return yt(e,n),ct(e,e.length-4,r.d()),e}_e.AsyncZlib=Gt,_e.zlib=Lt,_e.zlibSync=Ht;var jt=function(){function t(t,n){Mt.call(this,t,n),this.v=t&&t.dictionary?2:1}return t.prototype.push=function(t,n){if(Mt.prototype.e.call(this,t),this.v){if(this.p.length<6&&!n)return;this.p=this.p.subarray(mt(this.p,this.v-1)),this.v=0}n&&(this.p.length<4&&I(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),Mt.prototype.c.call(this,n)},t}();_e.Unzlib=jt;var Nt=function(){return function(t,n){ut([$,et,function(){return[at,Mt,jt]}],this,bt.call(this,t,n),(function(t){var n=new jt(t.data);onmessage=at(n)}),11,0)}}();function Pt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[$,et,function(){return[Bt]}],(function(t){return it(Bt(t.data[0],ot(t.data[1])))}),5,r)}function Bt(t,n){return U(t.subarray(mt(t,n&&n.dictionary),-4),{i:2},n&&n.out,n&&n.dictionary)}_e.AsyncUnzlib=Nt,_e.unzlib=Pt,_e.unzlibSync=Bt;var Yt=function(){function t(t,n){this.o=bt.call(this,t,n)||{},this.G=Ft,this.I=Mt,this.Z=jt}return t.prototype.i=function(){var t=this;this.s.ondata=function(n,r){t.ondata(n,r)}},t.prototype.push=function(t,r){if(this.ondata||I(5),this.s)this.s.push(t,r);else{if(this.p&&this.p.length){var e=new n(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length)}else this.p=t;this.p.length>2&&(this.s=31==this.p[0]&&139==this.p[1]&&8==this.p[2]?new this.G(this.o):8!=(15&this.p[0])||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(this.o):new this.Z(this.o),this.i(),this.s.push(this.p,r),this.p=null)}},t}();_e.Decompress=Yt;var Jt=function(){function t(t,n){Yt.call(this,t,n),this.queuedSize=0,this.G=Et,this.I=St,this.Z=Nt}return t.prototype.i=function(){var t=this;this.s.ondata=function(n,r,e){t.ondata(n,r,e)},this.s.ondrain=function(n){t.queuedSize-=n,t.ondrain&&t.ondrain(n)}},t.prototype.push=function(t,n){this.queuedSize+=t.length,Yt.prototype.push.call(this,t,n)},t}();function Kt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),31==t[0]&&139==t[1]&&8==t[2]?Zt(t,n,r):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?At(t,n,r):Pt(t,n,r)}function Qt(t,n){return 31==t[0]&&139==t[1]&&8==t[2]?qt(t,n):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?Tt(t,n):Bt(t,n)}_e.AsyncDecompress=Jt,_e.decompress=Kt,_e.decompressSync=Qt;var Rt=function(t,r,e,i){for(var o in t){var s=t[o],a=r+o,u=i;Array.isArray(s)&&(u=Q(i,s[1]),s=s[0]),s instanceof n?e[a]=[s,u]:(e[a+="/"]=[new n(0),u],Rt(s,a,e,i))}},Vt="undefined"!=typeof TextEncoder&&new TextEncoder,Wt="undefined"!=typeof TextDecoder&&new TextDecoder,Xt=0;try{Wt.decode(N,{stream:!0}),Xt=1}catch(t){}var $t=function(t){for(var n="",r=0;;){var e=t[r++],i=(e>127)+(e>223)+(e>239);if(r+i>t.length)return{s:n,r:D(t,r-1)};i?3==i?(e=((15&e)<<18|(63&t[r++])<<12|(63&t[r++])<<6|63&t[r++])-65536,n+=String.fromCharCode(55296|e>>10,56320|1023&e)):n+=String.fromCharCode(1&i?(31&e)<<6|63&t[r++]:(15&e)<<12|(63&t[r++])<<6|63&t[r++]):n+=String.fromCharCode(e)}},_t=function(){function t(t){this.ondata=t,Xt?this.t=new TextDecoder:this.p=N}return t.prototype.push=function(t,r){if(this.ondata||I(5),r=!!r,this.t)return this.ondata(this.t.decode(t,{stream:!0}),r),void(r&&(this.t.decode().length&&I(8),this.t=null));this.p||I(4);var e=new n(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length);var i=$t(e),o=i.s,s=i.r;r?(s.length&&I(8),this.p=null):this.p=s,this.ondata(o,r)},t}();_e.DecodeUTF8=_t;var tn=function(){function t(t){this.ondata=t}return t.prototype.push=function(t,n){this.ondata||I(5),this.d&&I(4),this.ondata(nn(t),this.d=n||!1)},t}();function nn(t,r){if(r){for(var e=new n(t.length),i=0;i<t.length;++i)e[i]=t.charCodeAt(i);return e}if(Vt)return Vt.encode(t);var o=t.length,s=new n(t.length+(t.length>>1)),a=0,u=function(t){s[a++]=t};for(i=0;i<o;++i){if(a+5>s.length){var h=new n(a+8+(o-i<<1));h.set(s),s=h}var f=t.charCodeAt(i);f<128||r?u(f):f<2048?(u(192|f>>6),u(128|63&f)):f>55295&&f<57344?(u(240|(f=65536+(1047552&f)|1023&t.charCodeAt(++i))>>18),u(128|f>>12&63),u(128|f>>6&63),u(128|63&f)):(u(224|f>>12),u(128|f>>6&63),u(128|63&f))}return D(s,0,a)}function rn(t,n){if(n){for(var r="",e=0;e<t.length;e+=16384)r+=String.fromCharCode.apply(null,t.subarray(e,e+16384));return r}if(Wt)return Wt.decode(t);var i=$t(t),o=i.s;return(r=i.r).length&&I(8),o}_e.EncodeUTF8=tn,_e.strToU8=nn,_e.strFromU8=rn;var en=function(t){return 1==t?3:t<6?2:9==t?1:0},on=function(t,n){return n+30+ht(t,n+26)+ht(t,n+28)},sn=function(t,n,r){var e=ht(t,n+28),i=rn(t.subarray(n+46,n+46+e),!(2048&ht(t,n+8))),o=n+46+e,s=ft(t,n+20),a=r&&4294967295==s?an(t,o):[s,ft(t,n+24),ft(t,n+42)],u=a[0],h=a[1],f=a[2];return[ht(t,n+10),u,h,i,o+ht(t,n+30)+ht(t,n+32),f]},an=function(t,n){for(;1!=ht(t,n);n+=4+ht(t,n+2));return[lt(t,n+12),lt(t,n+4),lt(t,n+20)]},un=function(t){var n=0;if(t)for(var r in t){var e=t[r].length;e>65535&&I(9),n+=e+4}return n},hn=function(t,n,r,e,i,o,s,a){var u=e.length,h=r.extra,f=a&&a.length,l=un(h);ct(t,n,null!=s?33639248:67324752),n+=4,null!=s&&(t[n++]=20,t[n++]=r.os),t[n]=20,n+=2,t[n++]=r.flag<<1|(o<0&&8),t[n++]=i&&8,t[n++]=255&r.compression,t[n++]=r.compression>>8;var c=new Date(null==r.mtime?Date.now():r.mtime),p=c.getFullYear()-1980;if((p<0||p>119)&&I(10),ct(t,n,p<<25|c.getMonth()+1<<21|c.getDate()<<16|c.getHours()<<11|c.getMinutes()<<5|c.getSeconds()>>1),n+=4,-1!=o&&(ct(t,n,r.crc),ct(t,n+4,o<0?-o-2:o),ct(t,n+8,r.size)),ct(t,n+12,u),ct(t,n+14,l),n+=16,null!=s&&(ct(t,n,f),ct(t,n+6,r.attrs),ct(t,n+10,s),n+=14),t.set(e,n),n+=u,l)for(var v in h){var d=h[v],g=d.length;ct(t,n,+v),ct(t,n+2,g),t.set(d,n+4),n+=4+g}return f&&(t.set(a,n),n+=f),n},fn=function(t,n,r,e,i){ct(t,n,101010256),ct(t,n+8,r),ct(t,n+10,r),ct(t,n+12,e),ct(t,n+16,i)},ln=function(){function t(t){this.filename=t,this.c=Y(),this.size=0,this.compression=0}return t.prototype.process=function(t,n){this.ondata(null,t,n)},t.prototype.push=function(t,n){this.ondata||I(5),this.c.p(t),this.size+=t.length,n&&(this.crc=this.c.d()),this.process(t,n||!1)},t}();_e.ZipPassThrough=ln;var cn=function(){function t(t,n){var r=this;n||(n={}),ln.call(this,t),this.d=new wt(n,(function(t,n){r.ondata(null,t,n)})),this.compression=8,this.flag=en(n.level)}return t.prototype.process=function(t,n){try{this.d.push(t,n)}catch(t){this.ondata(t,null,n)}},t.prototype.push=function(t,n){ln.prototype.push.call(this,t,n)},t}();_e.ZipDeflate=cn;var pn=function(){function t(t,n){var r=this;n||(n={}),ln.call(this,t),this.d=new xt(n,(function(t,n,e){r.ondata(t,n,e)})),this.compression=8,this.flag=en(n.level),this.terminate=this.d.terminate}return t.prototype.process=function(t,n){this.d.push(t,n)},t.prototype.push=function(t,n){ln.prototype.push.call(this,t,n)},t}();_e.AsyncZipDeflate=pn;var vn=function(){function t(t){this.ondata=t,this.u=[],this.d=1}return t.prototype.add=function(t){var r=this;if(this.ondata||I(5),2&this.d)this.ondata(I(4+8*(1&this.d),0,1),null,!1);else{var e=nn(t.filename),i=e.length,o=t.comment,s=o&&nn(o),a=i!=t.filename.length||s&&o.length!=s.length,u=i+un(t.extra)+30;i>65535&&this.ondata(I(11,0,1),null,!1);var h=new n(u);hn(h,0,t,e,a,-1);var f=[h],l=function(){for(var t=0,n=f;t<n.length;t++)r.ondata(null,n[t],!1);f=[]},c=this.d;this.d=0;var p=this.u.length,v=Q(t,{f:e,u:a,o:s,t:function(){t.terminate&&t.terminate()},r:function(){if(l(),c){var t=r.u[p+1];t?t.r():r.d=1}c=1}}),d=0;t.ondata=function(e,i,o){if(e)r.ondata(e,i,o),r.terminate();else if(d+=i.length,f.push(i),o){var s=new n(16);ct(s,0,134695760),ct(s,4,t.crc),ct(s,8,d),ct(s,12,t.size),f.push(s),v.c=d,v.b=u+d+16,v.crc=t.crc,v.size=t.size,c&&v.r(),c=1}else c&&l()},this.u.push(v)}},t.prototype.end=function(){var t=this;2&this.d?this.ondata(I(4+8*(1&this.d),0,1),null,!0):(this.d?this.e():this.u.push({r:function(){1&t.d&&(t.u.splice(-1,1),t.e())},t:function(){}}),this.d=3)},t.prototype.e=function(){for(var t=0,r=0,e=0,i=0,o=this.u;i<o.length;i++)e+=46+(h=o[i]).f.length+un(h.extra)+(h.o?h.o.length:0);for(var s=new n(e+22),a=0,u=this.u;a<u.length;a++){var h;hn(s,t,h=u[a],h.f,h.u,-h.c-2,r,h.o),t+=46+h.f.length+un(h.extra)+(h.o?h.o.length:0),r+=h.b}fn(s,t,this.u.length,e,r),this.ondata(null,s,!0),this.d=2},t.prototype.terminate=function(){for(var t=0,n=this.u;t<n.length;t++)n[t].t();this.d=2},t}();function dn(t,r,e){e||(e=r,r={}),"function"!=typeof e&&I(7);var i={};Rt(t,"",i,r);var o=Object.keys(i),s=o.length,a=0,u=0,h=s,f=Array(s),l=[],c=function(){for(var t=0;t<l.length;++t)l[t]()},p=function(t,n){xn((function(){e(t,n)}))};xn((function(){p=e}));var v=function(){var t=new n(u+22),r=a,e=u-a;u=0;for(var i=0;i<h;++i){var o=f[i];try{var s=o.c.length;hn(t,u,o,o.f,o.u,s);var l=30+o.f.length+un(o.extra),c=u+l;t.set(o.c,c),hn(t,a,o,o.f,o.u,s,u,o.m),a+=16+l+(o.m?o.m.length:0),u=c+s}catch(t){return p(t,null)}}fn(t,a,f.length,e,r),p(null,t)};s||v();for(var d=function(t){var n=o[t],r=i[n],e=r[0],h=r[1],d=Y(),g=e.length;d.p(e);var y=nn(n),m=y.length,b=h.comment,w=b&&nn(b),x=w&&w.length,z=un(h.extra),k=0==h.level?0:8,M=function(r,e){if(r)c(),p(r,null);else{var i=e.length;f[t]=Q(h,{size:g,crc:d.d(),c:e,f:y,m:w,u:m!=n.length||w&&b.length!=x,compression:k}),a+=30+m+z+i,u+=76+2*(m+z)+(x||0)+i,--s||v()}};if(m>65535&&M(I(11,0,1),null),k)if(g<16e4)try{M(null,kt(e,h))}catch(t){M(t,null)}else l.push(zt(e,h,M));else M(null,e)},g=0;g<h;++g)d(g);return c}function gn(t,r){r||(r={});var e={},i=[];Rt(t,"",e,r);var o=0,s=0;for(var a in e){var u=e[a],h=u[0],f=u[1],l=0==f.level?0:8,c=(M=nn(a)).length,p=f.comment,v=p&&nn(p),d=v&&v.length,g=un(f.extra);c>65535&&I(11);var y=l?kt(h,f):h,m=y.length,b=Y();b.p(h),i.push(Q(f,{size:h.length,crc:b.d(),c:y,f:M,m:v,u:c!=a.length||v&&p.length!=d,o:o,compression:l})),o+=30+c+g+m,s+=76+2*(c+g)+(d||0)+m}for(var w=new n(s+22),x=o,z=s-o,k=0;k<i.length;++k){var M;hn(w,(M=i[k]).o,M,M.f,M.u,M.c.length);var S=30+M.f.length+un(M.extra);w.set(M.c,M.o+S),hn(w,o,M,M.f,M.u,M.c.length,M.o,M.m),o+=16+S+(M.m?M.m.length:0)}return fn(w,o,i.length,z,x),w}_e.Zip=vn,_e.zip=dn,_e.zipSync=gn;var yn=function(){function t(){}return t.prototype.push=function(t,n){this.ondata(null,t,n)},t.compression=0,t}();_e.UnzipPassThrough=yn;var mn=function(){function t(){var t=this;this.i=new Mt((function(n,r){t.ondata(null,n,r)}))}return t.prototype.push=function(t,n){try{this.i.push(t,n)}catch(t){this.ondata(t,null,n)}},t.compression=8,t}();_e.UnzipInflate=mn;var bn=function(){function t(t,n){var r=this;n<32e4?this.i=new Mt((function(t,n){r.ondata(null,t,n)})):(this.i=new St((function(t,n,e){r.ondata(t,n,e)})),this.terminate=this.i.terminate)}return t.prototype.push=function(t,n){this.i.terminate&&(t=D(t,0)),this.i.push(t,n)},t.compression=8,t}();_e.AsyncUnzipInflate=bn;var wn=function(){function t(t){this.onfile=t,this.k=[],this.o={0:yn},this.p=N}return t.prototype.push=function(t,r){var e=this;if(this.onfile||I(5),this.p||I(4),this.c>0){var i=Math.min(this.c,t.length),o=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(o,!this.c):this.k[0].push(o),(t=t.subarray(i)).length)return this.push(t,r)}else{var s=0,a=0,u=void 0,h=void 0;this.p.length?t.length?((h=new n(this.p.length+t.length)).set(this.p),h.set(t,this.p.length)):h=this.p:h=t;for(var f=h.length,l=this.c,c=l&&this.d,p=function(){var t,n=ft(h,a);if(67324752==n){s=1,u=a,v.d=null,v.c=0;var r=ht(h,a+6),i=ht(h,a+8),o=2048&r,c=8&r,p=ht(h,a+26),d=ht(h,a+28);if(f>a+30+p+d){var g=[];v.k.unshift(g),s=2;var y,m=ft(h,a+18),b=ft(h,a+22),w=rn(h.subarray(a+30,a+=30+p),!o);4294967295==m?(t=c?[-2]:an(h,a),m=t[0],b=t[1]):c&&(m=-1),a+=d,v.c=m;var x={name:w,compression:i,start:function(){if(x.ondata||I(5),m){var t=e.o[i];t||x.ondata(I(14,"unknown compression type "+i,1),null,!1),(y=m<0?new t(w):new t(w,m,b)).ondata=function(t,n,r){x.ondata(t,n,r)};for(var n=0,r=g;n<r.length;n++)y.push(r[n],!1);e.k[0]==g&&e.c?e.d=y:y.push(N,!0)}else x.ondata(null,N,!0)},terminate:function(){y&&y.terminate&&y.terminate()}};m>=0&&(x.size=m,x.originalSize=b),v.onfile(x)}return"break"}if(l){if(134695760==n)return u=a+=12+(-2==l&&8),s=3,v.c=0,"break";if(33639248==n)return u=a-=4,s=3,v.c=0,"break"}},v=this;a<f-4&&"break"!==p();++a);if(this.p=N,l<0){var d=h.subarray(0,s?u-12-(-2==l&&8)-(134695760==ft(h,u-16)&&4):a);c?c.push(d,!!s):this.k[+(2==s)].push(d)}if(2&s)return this.push(h.subarray(a),r);this.p=h.subarray(a)}r&&(this.c&&I(13),this.p=null)},t.prototype.register=function(t){this.o[t.compression]=t},t}();_e.Unzip=wn;var xn="function"==typeof queueMicrotask?queueMicrotask:"function"==typeof setTimeout?setTimeout:function(t){t()};function zn(t,r,e){e||(e=r,r={}),"function"!=typeof e&&I(7);var i=[],o=function(){for(var t=0;t<i.length;++t)i[t]()},s={},a=function(t,n){xn((function(){e(t,n)}))};xn((function(){a=e}));for(var u=t.length-22;101010256!=ft(t,u);--u)if(!u||t.length-u>65558)return a(I(13,0,1),null),o;var h=ht(t,u+8);if(h){var f=h,l=ft(t,u+16),c=4294967295==l||65535==f;if(c){var p=ft(t,u-12);(c=101075792==ft(t,p))&&(f=h=ft(t,p+32),l=ft(t,p+48))}for(var v=r&&r.filter,d=function(r){var e=sn(t,l,c),u=e[0],f=e[1],p=e[2],d=e[3],g=e[4],y=on(t,e[5]);l=g;var m=function(t,n){t?(o(),a(t,null)):(n&&(s[d]=n),--h||a(null,s))};if(!v||v({name:d,size:f,originalSize:p,compression:u}))if(u)if(8==u){var b=t.subarray(y,y+f);if(p<524288||f>.8*p)try{m(null,Tt(b,{out:new n(p)}))}catch(t){m(t,null)}else i.push(At(b,{size:p},m))}else m(I(14,"unknown compression type "+u,1),null);else m(null,D(t,y,y+f));else m(null,null)},g=0;g<f;++g)d()}else a(null,{});return o}function kn(t,r){for(var e={},i=t.length-22;101010256!=ft(t,i);--i)(!i||t.length-i>65558)&&I(13);var o=ht(t,i+8);if(!o)return{};var s=ft(t,i+16),a=4294967295==s||65535==o;if(a){var u=ft(t,i-12);(a=101075792==ft(t,u))&&(o=ft(t,u+32),s=ft(t,u+48))}for(var h=r&&r.filter,f=0;f<o;++f){var l=sn(t,s,a),c=l[0],p=l[1],v=l[2],d=l[3],g=l[4],y=on(t,l[5]);s=g,h&&!h({name:d,size:p,originalSize:v,compression:c})||(c?8==c?e[d]=Tt(t.subarray(y,y+p),{out:new n(v)}):I(14,"unknown compression type "+c):e[d]=D(t,y,y+p))}return e}_e.unzip=zn,_e.unzipSync=kn;return _e});
;
/* تخزين البيانات الكبيرة مضغوطة على الجهاز، عشان تستحمل سنة */
(function(){
 var P=Storage.prototype,rg=P.getItem,rs=P.setItem,MARK='\u0001Z1',cache={};
 function pack(s){var b=fflate.deflateSync(fflate.strToU8(s),{level:1}),out=[String.fromCharCode(b.length>>>16,b.length&65535)],a=[],acc=0,n=0;
  for(var i=0;i<b.length;i++){acc=(acc<<8)|b[i];n+=8;if(n>=15){n-=15;a.push(((acc>>>n)&32767)+32);acc&=(1<<n)-1;if(a.length===8192){out.push(String.fromCharCode.apply(null,a));a=[]}}}
  if(n)a.push(((acc<<(15-n))&32767)+32);out.push(String.fromCharCode.apply(null,a));return MARK+out.join('')}
 function unpack(v){var p=MARK.length,len=v.charCodeAt(p)*65536+v.charCodeAt(p+1),b=new Uint8Array(len),acc=0,n=0,j=0;
  for(var i=p+2;i<v.length&&j<len;i++){acc=(acc<<15)|(v.charCodeAt(i)-32);n+=15;while(n>=8&&j<len){n-=8;b[j++]=(acc>>>n)&255}acc&=(1<<n)-1}
  return fflate.strFromU8(fflate.inflateSync(b))}
 P.getItem=function(k){var v=rg.call(this,k);if(v===null||v.lastIndexOf(MARK,0)!==0)return v;var c=cache[k];if(c&&c.z===v)return c.s;var s=unpack(v);cache[k]={z:v,s:s};return s};
 P.setItem=function(k,s){s=String(s);if(this!==window.localStorage||String(k).indexOf('acrow')!==0||s.length<200000)return rs.call(this,k,s);var c=cache[k];if(c&&c.s===s&&rg.call(this,k)===c.z)return;var z=pack(s);rs.call(this,k,z);cache[k]={z:z,s:s}};
})();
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
 [['🎯 تغيير رمز الحافز',function(){setCode('incCode','رمز الحافز')}],['📅 تغيير رمز الإجازات',function(){setCode('leaveCode','رمز الإجازات')}],['🛡️ تغيير رمز الأدمن والاعتماد',function(){setCode('admin','رمز الأدمن')}],['📄 تنزيل ملف البرنامج (من غير تشفير)',dlApp],['↩ رجوع للبرنامج',function(){ov.remove()}]].forEach(function(x){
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
/* شاشة الاعتماد: كل الإجازات في مكان واحد، وتتفتح برمز الأدمن */
function apprScreen(){
  var last=null;
  /* رصيد العامل المتبقي واللي أخده */
  function bal(r){var cn=window.acrowCn||function(x){return String(x||'').trim()};
    var b=(window.acrowBal?window.acrowBal().rows:[]).filter(function(x){return String(x.sn)===cn(r.no)})[0];
    if(!b||String(r.group||'معين')!=='معين')return '<div style="color:#64748b">مفيش رصيد إجازات للعامل ده</div>';
    function v(n){return n===null||n===undefined?'غير مسجل':'<b dir="ltr">'+(Math.round(n*100)/100)+'</b>'}
    var used=[['اعتيادي',b.ordTaken],['عارضة',b.casTaken],['مرضي (يوم)',b.sick],['سنوية',b.annual],['إذن (مرة)',b.perm],['نصف يوم (مرة)',b.half]].map(function(x){return x[0]+': <b>'+(x[1]||0)+'</b>'}).join(' · ');
    return '<div style="background:#eef6ff;border-radius:10px;padding:8px;margin-top:8px"><div style="font-size:17px">المتبقي — اعتيادي: '+v(b.ro)+' · عارضة: '+v(b.rc)+' · مرحّل: '+v(b.rk)+'</div><div style="font-size:14px;color:#475569">اللي اتاخد السنة دي — '+used+'</div></div>'}
  function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
  function rows(){try{return JSON.parse(localStorage.getItem('acrow5_leave_preview_v1'))||[]}catch(e){return []}}
  function close(){var o=document.getElementById('apOv');if(o)o.remove();apprUntil=0}
  function act(id,what){var f=document.getElementById('lvFilter');if(f&&f.value!=='everything'){f.value='everything';f.dispatchEvent(new Event('change',{bubbles:true}))}
    var b=[].filter.call(document.querySelectorAll('#lvList button[data-act="'+what+'"]'),function(x){return x.dataset.id===id})[0];
    if(!b)return false;apprBulk=true;try{b.click()}finally{apprBulk=false}return true}
  function draw(){var o=document.getElementById('apOv');if(!o)return;var y=o.scrollTop,all=rows().slice().reverse();
    var wait=all.filter(function(r){return r.status==='pending'&&!r.archived}),other=all.filter(function(r){return wait.indexOf(r)<0});
    var B='border:0;border-radius:10px;padding:13px;font-size:17px;font-weight:700;color:#fff;cursor:pointer;';
    function card(r,p){return '<div style="border:2px solid '+(p?'#c0272d':'#cbd5e1')+';border-radius:12px;padding:12px;margin:8px 0;line-height:1.8"><b>'+esc(r.name)+' — '+esc(r.no)+'</b><br>'+esc(r.type)+' · من '+esc(r.from)+' إلى '+esc(r.to)+' · '+(r.type==='إذن'?esc(r.permissionHours||0)+' ساعة':esc(r.days)+' يوم')+(r.reason?'<br>السبب: '+esc(r.reason):'')+
      (p?'<div style="display:flex;gap:8px;margin-top:8px"><button type="button" data-ap="approve" data-id="'+esc(r.id)+'" style="'+B+'flex:2;background:#16834a">✅ اعتماد</button><button type="button" data-ap="reject" data-id="'+esc(r.id)+'" style="'+B+'flex:1;background:#c0272d">رفض</button></div>':'<br><b style="color:'+(r.status==='rejected'?'#b42318':'#16834a')+'">'+(r.status==='rejected'?'مرفوضة':r.status==='approved'?'معتمدة ✅':'مؤرشفة')+'</b>')+bal(r)+'</div>'}
    o.innerHTML='<div style="max-width:640px;margin:auto"><button type="button" data-ap="close" style="'+B+'width:100%;background:#1c1b5e">↩ رجوع للبرنامج</button>'+(last?'<div style="border:3px solid #16834a;border-radius:12px;padding:12px;margin-top:10px;line-height:1.8"><b>✅ اتعتمدت إجازة '+esc(last.name)+' — '+esc(last.no)+'</b>'+bal(last)+'</div>':'')+'<h3>مستنية الاعتماد ('+wait.length+')</h3>'+
      (wait.length>1?'<button type="button" data-ap="all" style="'+B+'width:100%;background:#1c4fb8">✅ اعتماد الكل</button>':'')+
      (wait.map(function(r){return card(r,true)}).join('')||'<p>مفيش إجازات مستنية.</p>')+'<h3>باقي الإجازات ('+other.length+')</h3>'+other.map(function(r){return card(r,false)}).join('')+'</div>';o.scrollTop=y}
  function show(){close();last=null;var o=document.createElement('div');o.id='apOv';o.dir='rtl';o.style.cssText='position:fixed;inset:0;z-index:2147483646;background:#fff;color:#111;overflow:auto;padding:12px';
    o.onclick=function(e){var t=e.target.closest('[data-ap]');if(!t)return;var a=t.dataset.ap,ok=true;if(a==='close')return close();last=null;
      if(a==='all'){var w=rows().filter(function(r){return r.status==='pending'&&!r.archived});w.forEach(function(r){ok=act(r.id,'approve')&&ok})}
      else{var one=rows().filter(function(r){return String(r.id)===t.dataset.id})[0];ok=act(t.dataset.id,a);if(ok&&a==='approve')last=one}
      if(!ok)alert('فيه طلب ماتنفذش. اقفل البرنامج وافتحه وجرّب تاني.');draw();if(last)o.scrollTop=0};
    document.body.appendChild(o);draw()}
  addEventListener('click',function(e){if(!(e.target.closest&&e.target.closest('[data-extra="approve"],#leaveApprovalShortcut,#leaveApprovalShortcutPage')))return;
    e.preventDefault();e.stopImmediatePropagation();var c=prompt('اكتب رمز الاعتماد:');if(!c)return;
    isAdmin(norm(c)).then(function(ok){if(ok)show();else alert('❌ الرمز غلط')}).catch(function(){alert('مفيش نت')})},true);
  document.addEventListener('visibilitychange',function(){if(document.hidden)close()})}
/* سجل الإجازات: كل رصيد وكل إجازة، وحذف الإجازة يرجّع أيامها للرصيد */
function leaveLog(){
  function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
  function get(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
  function cn(x){return window.acrowCn?window.acrowCn(x):String(x||'').trim()}
  function n(v){return v===null||v===undefined?'—':'<b dir="ltr">'+(Math.round(v*100)/100)+'</b>'}
  var B='border:0;border-radius:8px;padding:9px 14px;font-size:15px;font-weight:700;color:#fff;cursor:pointer;';
  function list(){
    var bal=get('acrow5_leave_balances_v1',{}),rem=window.acrowBal?window.acrowBal().rows:[],W={},seen={};
    function w(no,name){var k=cn(no);W[k]=W[k]||{no:k,name:name||'',bal:[],lv:[]};if(!W[k].name)W[k].name=name||'';return W[k]}
    Object.keys(bal).forEach(function(k){var e=bal[k];if(k.indexOf('معين|')===0)w(k.split('|')[1],e.name).bal.push(e)});
    get('acrow5_leave_done_v1',[]).concat(get('acrow5_leave_preview_v1',[])).forEach(function(r){if(!r||!r.id||seen[r.id]||String(r.group||'معين')!=='معين')return;seen[r.id]=1;w(r.no,r.name).lv.push(r)});
    return Object.keys(W).sort(function(a,b){return Number(a)-Number(b)}).map(function(k){var x=W[k];x.rem=rem.filter(function(r){return String(r.sn)===k})[0];if(x.rem&&!x.name)x.name=x.rem.w.name;return x})}
  function effect(x,r){
    if(r.status==='pending')return 'مستنية الاعتماد';if(r.status==='rejected')return 'مرفوضة';
    if(['اعتيادية','عارضة','إلغاء اليوم','بالخصم'].indexOf(r.type)<0)return 'مابتتخصمش من الرصيد';
    var f=function(t){return x.bal.filter(function(e){return e.type===t})[0]},e=r.type==='عارضة'?f('عارضة'):(f('اعتيادية')||f('مرحّل'));
    if(!e)return 'مفيش رصيد مسجل للنوع ده';
    return window.acrowCounts&&window.acrowCounts(r,e.asOf,e.updatedAt)?'مخصومة — الحذف يرجّع أيامها':'محسوبة قبل كتابة الرصيد — الحذف مش هيغيّر الرقم'}
  function draw(){var o=document.getElementById('lgOv');if(!o)return;var box=o.querySelector('#lgBody'),q=o.querySelector('#lgFind').value.trim();
    box.innerHTML=list().filter(function(x){return !q||x.no===q||x.name.indexOf(q)>=0}).map(function(x){var r=x.rem||{};
      return '<div style="border:2px solid #1c1b5e;border-radius:12px;padding:10px;margin:10px 0;line-height:1.8"><b>'+esc(x.name)+' — '+esc(x.no)+'</b>'+
       (x.bal.length?'<div style="background:#eaf3ff;border-radius:8px;padding:8px">المتبقي — اعتيادي: '+n(r.ro)+' · عارضة: '+n(r.rc)+' · مرحّل: '+n(r.rk)+'<br><small>الرصيد المكتوب: '+x.bal.map(function(e){return esc(e.type)+' '+esc(e.amount)+' ('+esc(e.asOf)+')'}).join(' · ')+'</small><br><button type="button" data-delbal="'+esc(x.no)+'" style="'+B+'background:#7f1d1d">🗑 حذف الرصيد</button></div>':'<div style="color:#64748b">مالوش رصيد مسجل</div>')+
       x.lv.sort(function(a,b){return String(b.from).localeCompare(String(a.from))}).map(function(v,i){return '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;background:'+(i%2?'#fff1dc':'#eaf3ff')+';border-radius:8px;padding:8px;margin-top:4px"><span>'+esc(v.type)+' · '+esc(v.from)+(v.to&&v.to!==v.from?' إلى '+esc(v.to):'')+' · '+(v.type==='إذن'?'إذن':esc(v.days)+' يوم')+'<br><small>'+effect(x,v)+'</small></span><button type="button" data-dellv="'+esc(v.id)+'" style="'+B+'background:#c0272d">🗑 حذف</button></div>'}).join('')+'</div>'}).join('')||'<p>مفيش حاجة في السجل.</p>'}
  function close(){var o=document.getElementById('lgOv');if(o)o.remove()}
  function show(){close();var o=document.createElement('div');o.id='lgOv';o.dir='rtl';o.style.cssText='position:fixed;inset:0;z-index:2147483646;background:#fff;color:#111;overflow:auto;padding:12px';
    o.innerHTML='<div style="max-width:640px;margin:auto"><button type="button" data-lgx="1" style="'+B+'width:100%;background:#1c1b5e">↩ رجوع للبرنامج</button><h3>📒 سجل الإجازات</h3><input id="lgFind" placeholder="ابحث بالاسم أو الكود" style="width:100%;box-sizing:border-box;padding:12px;font-size:16px"><div id="lgBody"></div></div>';
    o.oninput=draw;o.onclick=function(e){var t=e.target.closest('button');if(!t)return;if(t.dataset.lgx)return close();
      if(t.dataset.dellv){if(!confirm('تحذف الإجازة دي؟ لو كانت مخصومة أيامها هترجع للرصيد.'))return;window.acrowDeleteLeave(t.dataset.dellv)}
      else if(t.dataset.delbal){if(!confirm('تحذف الرصيد المسجل للعامل ده؟ الإجازات نفسها هتفضل.'))return;window.acrowDeleteBalance(t.dataset.delbal)}
      draw()};
    document.body.appendChild(o);draw()}
  addEventListener('click',function(e){if(!(e.target.closest&&e.target.closest('.lgOpen')))return;e.preventDefault();e.stopImmediatePropagation();
    var c=prompt('اكتب رمز الأدمن:');if(!c)return;isAdmin(norm(c)).then(function(ok){if(ok)show();else alert('❌ الرمز غلط')}).catch(function(){alert('مفيش نت')})},true);
  document.addEventListener('visibilitychange',function(){if(document.hidden)close()});
  setInterval(function(){var p=document.getElementById('p-leave');if(p&&!document.getElementById('lgBtn'))add(p,'lgBtn');
    var s=document.querySelector('#acrowFull [data-bk="apply"]');if(s&&!document.getElementById('lgBtn2'))add(s.parentNode.parentNode,'lgBtn2',s.parentNode)},800);
  function add(host,id,after){var b=document.createElement('button');b.type='button';b.id=id;b.className='lgOpen';b.textContent='📒 سجل الإجازات';b.style.cssText=B+'width:100%;margin:6px 0;padding:12px;background:#0b3d91';
    host.insertBefore(b,after?after.nextSibling:host.firstChild)}
}
function apprGuard(){apprScreen();leaveLog();
  addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[data-act="approve"],button[data-act="reject"],#lvBatchComplete');
   if(!b||apprBulk||Date.now()<apprUntil)return;e.preventDefault();e.stopImmediatePropagation();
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
function apply(ch){var main=null,maps={},gone={};Object.keys(ch).forEach(function(path){var s=path.split('|'),k=dec(s[0]),val=ch[path];
 if(s.length===1){if(val===null)localStorage.removeItem(k);else localStorage.setItem(k,val);return}
 if(!main){try{main=JSON.parse(localStorage.getItem('acrow5'))}catch(e){}main=main||{}}
 if(s.length===2){if(val!==null){main[s[1]]=JSON.parse(val);delete maps[s[1]]}return}
 var l=main[s[1]]=main[s[1]]||[],id=dec(s[2]),m=maps[s[1]];if(!m){m=maps[s[1]]=new Map();for(var j=l.length-1;j>=0;j--)m.set(String(l[j].id),j)}
 var i=m.get(id);if(val===null){if(i!==undefined){(gone[s[1]]=gone[s[1]]||new Set()).add(id);m.delete(id)}}else if(i!==undefined)l[i]=JSON.parse(val);else{m.set(id,l.length);l.push(JSON.parse(val))}});
 Object.keys(gone).forEach(function(c){main[c]=main[c].filter(function(r){return !gone[c].has(String(r.id))})});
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
/* إجازة رسمية: دوسة على اليوم في أي كشف تلوّنه زي الجمعة والسبت، ودوسة تانية تشيله */
function holidays(){
  if(window.ACHOL)return;window.ACHOL=1;
  var KEY='acrow5_holidays',DAYS=['احد','اثنين','ثلاثاء','اربعاء','خميس','جمعه','سبت'],wins=[];
  function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
  function head(c){var t=(c.textContent||'').replace(/[\s\u200e\u200f\-\/|،.()]+/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)});
    var m=t.match(/^(\d{1,2})?(?:ال)?(احد|اثنين|ثلاثاء|اربعاء|خميس|جمعه|سبت)(\d{1,2})?$/);if(!m||!(m[1]||m[3]))return null;
    return {d:+(m[1]||m[3]),w:DAYS.indexOf(m[2])}}
  function month(t){
    for(var el=t;el;el=el.parentElement){var s=el.textContent||'',m=s.match(/(?:^|[^\d\/])(0?[1-9]|1[0-2])\s*\/\s*(20\d\d)(?!\d)/);
      if(m)return [+m[2],+m[1]];m=s.match(/(20\d\d)-(0[1-9]|1[0-2])/);if(m)return [+m[1],+m[2]]}
    return null}
  /* التاريخ الصح: الشهر اللي يوم الأسبوع فيه مطابق (علشان الكشوف اللي بين شهرين) */
  function iso(ym,h){var o=[0,-1,1];for(var i=0;i<3;i++){var x=new Date(ym[0],ym[1]-1+o[i],h.d);
    if(x.getDate()===h.d&&x.getDay()===h.w)return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+h.d).slice(-2)}return null}
  function grid(t){var g=[],R=t.rows;for(var r=0;r<R.length;r++){g[r]=g[r]||[];var c=0;
    for(var i=0;i<R[r].cells.length;i++){var x=R[r].cells[i];while(g[r][c])c++;
      for(var a=0;a<x.rowSpan;a++)for(var b=0;b<x.colSpan;b++){g[r+a]=g[r+a]||[];g[r+a][c+b]=x}c+=x.colSpan}}return g}
  function restore(c){if(!c.hasAttribute('data-hol'))return;var s=c.getAttribute('data-hol');
    if(s)c.setAttribute('style',s);else c.removeAttribute('style');c.removeAttribute('data-hol')}
  function common(list){var n={},best='';list.forEach(function(v){n[v]=(n[v]||0)+1;if(!best||n[v]>n[best])best=v});return best}
  function paintTable(t,H){
    if(t.querySelector('table'))return;var g=grid(t),ym=null;
    for(var r=0;r<g.length;r++){
      var cols=[];(g[r]||[]).forEach(function(c,i){var h=c&&c.colSpan===1&&head(c);if(h)cols.push({i:i,c:c,h:h})});
      if(cols.length<5)continue;ym=ym||month(t);if(!ym)return;
      var win=t.ownerDocument.defaultView,off=cols.filter(function(k){return k.h.w>=5});
      cols.forEach(function(k){if(k.h.w<5){var d=iso(ym,k.h);if(d){k.c.setAttribute('data-holday',d);k.c.style.cursor='pointer';k.c.style.userSelect='none'}}});
      for(var y=r;y<g.length;y++){
        var row=g[y]||[],bg=function(c){return win.getComputedStyle(c).backgroundColor};
        var ref=common(off.map(function(k){return row[k.i]}).filter(Boolean).map(bg));
        var normal=common(cols.filter(function(k){var c=row[k.i];return k.h.w<5&&c&&!c.hasAttribute('data-hol')}).map(function(k){return bg(row[k.i])}));
        if(!ref||ref==='rgba(0, 0, 0, 0)')ref=y===r?'#ffe58a':'#fff4b0';
        cols.forEach(function(k){var c=row[k.i];if(!c||k.h.w>=5||c.colSpan>1)return;
          var d=iso(ym,k.h);if(!d||!H[d]){restore(c);return}
          if(c.hasAttribute('data-hol'))return;
          /* خانة متعلّمة حضور أو غياب بلون مختلف تفضل زي ما هي */
          if(y>r&&c.textContent.trim()&&bg(c)!==normal)return;
          c.setAttribute('data-hol',c.getAttribute('style')||'');
          c.style.setProperty('background',ref,'important');
          c.style.setProperty('-webkit-print-color-adjust','exact','important');
          c.style.setProperty('print-color-adjust','exact','important')})}
      return}}
  function tap(e){
    var c=e.target&&(e.target.nodeType===1?e.target:e.target.parentElement);c=c&&c.closest('[data-holday]');if(!c)return;
    var d=c.getAttribute('data-holday'),M=load();if(M[d])delete M[d];else M[d]=1;
    localStorage.setItem(KEY,JSON.stringify(M));run()}
  function scan(w,H){
    var doc;try{doc=w.document;if(!doc||!doc.body)return}catch(e){return}
    /* بنركّب المستمع كل مرة: لو الكشف اتكتب من جديد المستمع القديم بيتمسح (ونفس الدالة مش بتتكرر) */
    doc.addEventListener('click',tap,true);
    Array.prototype.forEach.call(doc.querySelectorAll('table'),function(t){paintTable(t,H)});
    Array.prototype.forEach.call(doc.querySelectorAll('iframe'),function(f){if(f.contentWindow)scan(f.contentWindow,H)})}
  function run(){var H=load();scan(window,H);wins=wins.filter(function(w){return !w.closed});wins.forEach(function(w){scan(w,H)})}
  var open=window.open;window.open=function(){var w=open.apply(window,arguments);if(w)wins.push(w);return w};
  window.addEventListener('beforeprint',run);setInterval(run,500);run()}
function extras(h){
 var add='<style>#lvQuickRequest .row>button{font-size:22px!important;padding:22px 16px!important;min-width:230px!important;min-height:72px}</style><script>('+printAll.toString()+')();('+holidays.toString()+')();</'+'script>';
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
/* تعديلات على ملف البرنامج بعد فك التشفير: تطبيق الأرصدة، الخصم أول الاعتماد، باركود أكبر */
function patchApp(h){
  var miss=0;
  function rep(a,b){var i=h.indexOf(a);if(i<0){miss++;return}h=h.slice(0,i)+b+h.slice(i+a.length)}
  /* طبّق على الكل: الصفر يعتبر خانة فاضية */
  rep("(!fillEmpty||inp.value.trim()===''))","(!fillEmpty||inp.value.trim()===''||num(inp.value)===0))");
  rep("> املا الخانات الفاضية بس</label>","> املا الخانات الفاضية والأصفار بس</label>");
  rep("من بكرة بيتخصم منه أي إجازة جديدة بس،","أي إجازة تعتمدها بعد الحفظ بتتخصم فورًا،");
  /* الخصم: إجازة اتعتمدت بعد حفظ الرصيد تتخصم حتى لو تاريخها يوم الحفظ أو قبله */
  rep("window.acrowBal=function(){","window.acrowCounts=function(r,base,upd){var f=String(r.from||'');if(!base)return f.slice(0,4)===window.acrowYear();return f>base||!!(upd&&r.approvedAt&&String(r.approvedAt)>String(upd)&&f.slice(0,4)===base.slice(0,4))};\n window.acrowBal=function(){");
  rep("return mineAll.filter(function(r){return r.type===t&&(base?String(r.from||'')>base:String(r.from||'').slice(0,4)===window.acrowYear())})",
      "var e=(t==='عارضة')?c:((a&&a.asOf)?a:gb(sn,w.num,'مرحّل')),upd=e&&e.updatedAt;return mineAll.filter(function(r){return r.type===t&&window.acrowCounts(r,base,upd)})");
  rep("&&(baseO?String(r.from||'')>baseO:String(r.from||'').slice(0,4)===window.acrowYear())&&String(r.from||'')<=exp",
      "&&window.acrowCounts(r,baseO,((a&&a.asOf)?a:(cr||{})).updatedAt)&&String(r.from||'')<=exp");
  rep("return e&&e.asOf?String(e.asOf):''};","return e&&e.asOf?String(e.asOf):''};\n  const updFor=(no,type,group)=>{const t=type==='إلغاء اليوم'||type==='بالخصم'?'اعتيادية':type;let e=entryFor(no,t,group);if((!e||!e.asOf)&&t==='اعتيادية')e=entryFor(no,'مرحّل',group);return e&&e.updatedAt};");
  var i=h.indexOf('const usedFor=(no,type,group)=>{'),j=h.indexOf('const carryInfo',i);if(j<0)j=i+900;
  if(i>0){var seg=h.slice(i,j),old="(base?String(r.from||'')>base:String(r.from||'').slice(0,4)===yr)";if(seg.indexOf(old)<0)miss++;h=h.slice(0,i)+seg.replace(old,function(){return "window.acrowCounts(r,base,updFor(no,type,group))"})+h.slice(j)}else miss++;
  rep("(base?String(r.from||'')>base:String(r.from||'').slice(0,4)===yr)&&String(r.from||'')<=exp","window.acrowCounts(r,base,updFor(no,'اعتيادية',group))&&String(r.from||'')<=exp");
  /* باركود أكبر: ٩ في الصفحة بدل ١٢ */
  rep("Math.ceil(rows.length/12)","Math.ceil(rows.length/9)");
  rep("if(big){per=12;cols=3}var lines=big?4:","if(big){per=9;cols=3}var lines=big?3:");
  rep("padW=big?70:","padW=big?30:");
  rep("(12 في الصفحة)","(9 في الصفحة)");
  /* فئات القوة: الدوسة تنزّل الإكسل، وملوّن سطر وسطر */
  rep("function open(){scope='all';preview=false;split=true;render()}","function open(){scope='all';preview=false;split=true;render();xlsx('download')}");
  /* التعديلات دي جوه باني الإكسل بتاع فئات القوة بس (فيه باني تاني في البرنامج) */
  var cut=h.indexOf('function buildX(sheets)'),before=h.slice(0,cut);h=h.slice(cut);
  var sf='<fill><patternFill patternType="solid"><fgColor rgb="',sg='"/><bgColor indexed="64"/></patternFill></fill>';
  rep('<fills count="3">','<fills count="5">');
  rep('FF1B1F5E"/><bgColor indexed="64"/></patternFill></fill>','FF1B1F5E'+sg+sf+'FFEAF3FF'+sg+sf+'FFFFF1DC'+sg);
  var side=function(n){return '<'+n+' style="thin"><color rgb="FF999999"/></'+n+'>'};
  rep('<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>','<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border>'+side('left')+side('right')+side('top')+side('bottom')+'<diagonal/></border></borders>');
  var xf=function(f){return '<xf numFmtId="0" fontId="0" fillId="'+f+'" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>'};
  rep('<cellXfs count="3">','<cellXfs count="5">');
  rep('applyFont="1"/></cellXfs>','applyFont="1"/>'+xf(3)+xf(4)+'</cellXfs>');
  rep("ri===0?1:(sh.totalLast&&ri===sh.rows.length-1?2:0)","ri===0?1:(sh.totalLast&&ri===sh.rows.length-1?2:(ri%2?3:4))");
  h=before+h;
  /* دوال الحذف لسجل الإجازات، جوه نفس الجزء اللي بيحفظ الإجازات */
  rep("window.acrowReloadBalances=function(){","window.acrowDeleteLeave=function(id){try{rows=JSON.parse(localStorage.getItem(key)||'[]');done=JSON.parse(localStorage.getItem(doneKey)||'[]')}catch(e){return}rows=rows.filter(function(r){return String(r.id)!==String(id)});done=done.filter(function(r){return String(r.id)!==String(id)});saveDone();save();try{render();buildAnnualLeave()}catch(e){}};\n window.acrowDeleteBalance=function(no){window.acrowReloadBalances();Object.keys(balances).forEach(function(k){var p=k.split('|');if(p[0]==='معين'&&cn(p[1])===cn(no))delete balances[k]});saveBalances();window.acrowReloadBalances()};\n window.acrowReloadBalances=function(){");
  /* حفظ كل الأرصدة مايعيدش كتابة رقم ماتغيّرش، علشان حذف الإجازة يفضل يرجّع أيامها */
  rep("v=num(inp&&inp.value);if(v===null)return;bal['معين|'","v=num(inp&&inp.value);if(v===null)return;if(inp.value===inp.defaultValue&&bal['معين|'+sn+'|'+f[1]])return;bal['معين|'");
  /* كشف الأذونات: يقرا الأذونات المعتمدة من الطلبات مش من الحضور بس، ويعرض أيام نص اليوم */
  rep("var rows=[],seen={};W.forEach(function(w){var k=String(w.id);",
   "var half={},wait=[],ids={},AW=Array.isArray(window.workers)?window.workers:[],J=function(k){try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return []}};"+
   "J('acrow5_leave_done_v1').concat(J('acrow5_leave_preview_v1')).forEach(function(r){if(!r||!r.id||ids[r.id]||String(r.from||'').slice(0,7)!==m)return;var p=r.type==='إذن',h=r.type==='نصف يوم'||r.kind==='نصف يوم'||Number(r.days)===0.5;if(!p&&!h)return;"+
   "if(r.status==='pending'){ids[r.id]=1;if((String(r.group||'معين')==='معين')===(TY==='معين'))wait.push(r.name);return}if(r.status!=='approved')return;ids[r.id]=1;"+
   "var c=window.acrowCn?window.acrowCn(r.no):String(r.no),w=AW.filter(function(x){return String(x.sn)===c})[0]||AW.filter(function(x){return String(x.num)===String(r.no)})[0];"+
   "if(w?W.indexOf(w)<0:(String(r.group||'معين')==='معين')!==(TY==='معين'))return;var k=w?String(w.id):String(r.name),d=+String(r.from).slice(8,10);"+
   "if(!by[k])by[k]={name:w?w.name:r.name,days:[]};var list=p?by[k].days:(half[k]=half[k]||[]);if(list.indexOf(d)<0)list.push(d)});"+
   "var dm=function(a){return a.sort(function(x,y){return x-y}).map(function(d){return d+'/'+Number(m.slice(5,7))})};"+
   "var rows=[],seen={};W.forEach(function(w){var k=String(w.id);");
  rep("c:b?b.days.length:0,days:b?b.days.sort(function(x,y){return x-y}):[]})","c:b?b.days.length:0,days:b?dm(b.days):[],half:dm(half[k]||[])})");
  rep("c:by[k].days.length,days:by[k].days.sort(function(x,y){return x-y})})","c:by[k].days.length,days:dm(by[k].days),half:dm(half[k]||[])})");
  rep("(over?' | تعدّوا: '+over:'');","(over?' | تعدّوا: '+over:'')+(wait.length?' | مستنية الاعتماد (مش محسوبة): '+wait.join('، '):'');");
  rep("<th>أيام الإذن</th>","<th>أيام الإذن</th><th>أيام نص اليوم</th>");
  rep("(r.days.length?r.days.join(' ، '):'—')+'</td>","(r.days.length?r.days.join(' ، '):'—')+'</td><td>'+(r.half.length?r.half.join(' ، '):'—')+'</td>");
  rep("' إذن'+(r.days.length?' (أيام: '+r.days.join('، ')+')':'')","' إذن'+(r.days.length?' (أيام: '+r.days.join('، ')+')':'')+(r.half.length?' — نص يوم: '+r.half.join('، '):'')");
  if(miss)console.warn('patchApp: '+miss);window.ACMISS=miss;
  return h}
function start(html,ref,first){html=patchApp(html);APPHTML=html;html=extras(lockWelcome(holdName(splitBulk(html))));
 var shadow=first||{},seeded=!!first;
 var lastSig=null;
 function sig(){return Object.keys(localStorage).filter(function(k){return k.indexOf('acrow5')===0}).sort().map(function(k){return k+'\u0002'+localStorage.getItem(k)}).join('\u0003')}
 function push(){var now=sig();if(now===lastSig)return;var d=diff(flat(),shadow);lastSig=now;var k=Object.keys(d);if(!k.length)return;var gone=k.filter(function(x){return d[x]===null&&x.split('|').length===3}).length;if(gone>30&&!window.ACDEL){lastSig=null;bar('⛔ الجهاز ده هيمسح '+gone+' سجل، اتوقف الرفع. دوس هنا',function(){if(confirm('متأكد إنك عايز تمسح '+gone+' سجل من عند الكل؟ لو مش متأكد دوس إلغاء واقفل البرنامج'))window.ACDEL=true});return}window.ACDEL=false;logChanges(ref,d,shadow);var u={};k.forEach(function(x){u['data/'+x]=d[x];if(d[x]===null)delete shadow[x];else shadow[x]=d[x]});ref.update(u).catch(function(){lastSig=null;bar('⚠️ الحفظ على النت فشل',push)})}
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
