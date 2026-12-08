/* Gudauri Transfers – cookie banner + Google Consent Mode v2. Must load BEFORE the Google tag. */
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
  var T=ru?{m:'Мы используем файлы cookie для аналитики и рекламы. Подробнее — в ',l:'Политике конфиденциальности',h:'/ru/privacy/',a:'Принять',r:'Отклонить'}
          :{m:'We use cookies for analytics and advertising. Read more in our ',l:'Privacy Policy',h:'/privacy/',a:'Accept',r:'Reject'};
  function show(){
    var b=document.createElement('div');b.id='gt-cookie';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookies');
    b.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:620px;margin:0 auto;background:#0d2238;color:#fff;border-radius:14px;padding:16px 18px;font:400 15px/1.5 Manrope,system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.25);display:flex;flex-wrap:wrap;gap:12px;align-items:center';
    b.innerHTML='<span style="flex:1 1 260px">'+T.m+'<a href="'+T.h+'" style="color:#f4b400">'+T.l+'</a>.</span>'+
      '<button data-v="denied" style="background:transparent;color:#fff;border:1px solid #fff;border-radius:10px;padding:9px 16px;font:600 15px Manrope,sans-serif;cursor:pointer">'+T.r+'</button>'+
      '<button data-v="granted" style="background:#f4b400;color:#0d2238;border:0;border-radius:10px;padding:10px 18px;font:700 15px Manrope,sans-serif;cursor:pointer">'+T.a+'</button>';
    b.addEventListener('click',function(e){var v=e.target.getAttribute&&e.target.getAttribute('data-v');if(!v)return;
      try{localStorage.setItem(KEY,v);}catch(x){} apply(v); b.remove();});
    document.body.appendChild(b);
  }
  if(document.body)show();else document.addEventListener('DOMContentLoaded',show);
})();
