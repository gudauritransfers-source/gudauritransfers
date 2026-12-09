/* Gudauri Transfers - cookie banner + Google Consent Mode v2. Must load BEFORE the Google tag.
   Black & white design (2026-12). Russian text is \u-escaped so it shows correctly whatever charset the server sends. */
(function(){
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);} window.gtag=window.gtag||gtag;
var KEY='gt_consent', saved=null;
try{saved=localStorage.getItem(KEY);}catch(e){}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
function apply(v){var s=v==='granted'?'granted':'denied';
gtag('consent','update',{ad_storage:s,ad_user_data:s,ad_personalization:s,analytics_storage:s});}
if(saved){apply(saved);return;}
var ru=(document.documentElement.lang||'').indexOf('ru')===0;
var T=ru?{m:'\u041c\u044b \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u0435\u043c \u0444\u0430\u0439\u043b\u044b cookie \u0434\u043b\u044f \u0430\u043d\u0430\u043b\u0438\u0442\u0438\u043a\u0438 \u0438 \u0440\u0435\u043a\u043b\u0430\u043c\u044b. \u041f\u043e\u0434\u0440\u043e\u0431\u043d\u0435\u0435 \u2014 \u0432 ',l:'\u041f\u043e\u043b\u0438\u0442\u0438\u043a\u0435 \u043a\u043e\u043d\u0444\u0438\u0434\u0435\u043d\u0446\u0438\u0430\u043b\u044c\u043d\u043e\u0441\u0442\u0438',h:'/ru/privacy/',a:'\u041f\u0440\u0438\u043d\u044f\u0442\u044c',r:'\u041e\u0442\u043a\u043b\u043e\u043d\u0438\u0442\u044c'}
:{m:'We use cookies for analytics and advertising. Read more in our ',l:'Privacy Policy',h:'/privacy/',a:'Accept',r:'Reject'};
function css(){
if(document.getElementById('gt-cookie-css'))return;
var s=document.createElement('style');s.id='gt-cookie-css';
s.textContent=
'#gt-cookie{position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:640px;margin:0 auto;background:#0b0b0b;color:#f2f2f2;border:1px solid #2a2a2a;border-radius:14px;padding:16px 18px;font:400 15px/1.5 Lato,"Helvetica Neue",Arial,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35);display:flex;flex-wrap:wrap;gap:12px;align-items:center}'+
'#gt-cookie .gc-t{flex:1 1 260px}'+
'#gt-cookie a{color:#fff;text-decoration:underline;text-underline-offset:3px}'+
'#gt-cookie .gc-b{display:flex;gap:10px}'+
'#gt-cookie button{min-height:44px;border-radius:8px;padding:0 20px;font:700 15px Lato,"Helvetica Neue",Arial,sans-serif;cursor:pointer}'+
'#gt-cookie .gc-r{background:transparent;color:#fff;border:1px solid #fff}'+
'#gt-cookie .gc-a{background:#fff;color:#111;border:1px solid #fff}'+
'#gt-cookie button:focus-visible{outline:2px solid #fff;outline-offset:3px}'+
'@media(max-width:520px){#gt-cookie{left:8px;right:8px;bottom:8px;padding:14px;font-size:14px}#gt-cookie .gc-b{flex:1 1 100%}#gt-cookie button{flex:1}}';
document.head.appendChild(s);
}
function show(){
css();
var b=document.createElement('div');b.id='gt-cookie';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookies');
b.innerHTML='<span class="gc-t">'+T.m+'<a href="'+T.h+'">'+T.l+'</a>.</span>'+
'<span class="gc-b"><button type="button" class="gc-r" data-v="denied">'+T.r+'</button>'+
'<button type="button" class="gc-a" data-v="granted">'+T.a+'</button></span>';
b.addEventListener('click',function(e){var v=e.target.getAttribute&&e.target.getAttribute('data-v');if(!v)return;
try{localStorage.setItem(KEY,v);}catch(x){} apply(v); b.remove();});
document.body.appendChild(b);
}
if(document.body)show();else document.addEventListener('DOMContentLoaded',show);
})();
