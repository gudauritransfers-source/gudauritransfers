{
const S=window.SITE||{};
const RU=(document.documentElement.lang||'').indexOf('ru')===0;
const L=RU?{"vt": "Класс:", "pc": "за машину", "bn": "Заказать", "alt1": " для индивидуального трансфера: ", "alt2": " – ", "bt": "Заказать трансфер", "tt": "Тип поездки", "ow": "В одну сторону", "rt": "Туда и обратно −10%", "fr": "Откуда", "to": "Куда", "sw": "Поменять местами", "bnote": "Маршрут через границу, КПП Верхний Ларс.", "how": "Как это работает", "dd": "Дата выезда", "pt": "Время подачи", "rd": "Дата обратно", "rtt": "Время обратно", "car": "Машина", "pax": "Пассажиры", "addr": "Отель или адрес", "ph": "Название отеля, номер рейса", "req": "Узнать фиксированную цену", "sig": "Премиум", "com": "Комфорт", "diff": "Выберите два разных места.", "rtw": "Туда и обратно", "oww": "В одну сторону", "fxb": "Цена по запросу, подтвердим за несколько минут", "fx": "Цена по запросу", "ready": "Заявка готова.", "send": "Отправьте её в WhatsApp", "conf": "– и мы подтвердим фиксированную цену."}:{"vt": "Vehicle type:", "pc": "per car", "bn": "Book now", "alt1": " for a private transfer from ", "alt2": " to ", "bt": "Book your transfer", "tt": "Trip type", "ow": "One way", "rt": "Round trip −10%", "fr": "From", "to": "To", "sw": "Swap from and to", "bnote": "Cross-border route via Upper Lars.", "how": "How it works", "dd": "Departure date", "pt": "Pickup time", "rd": "Return date", "rtt": "Return time", "car": "Car", "pax": "Passengers", "addr": "Hotel or address", "ph": "Hotel name, flight number", "req": "Request my fixed fare", "sig": "Signature", "com": "Comfort", "diff": "Choose two different places.", "rtw": "Round trip", "oww": "One way", "fxb": "Fixed fare on request, confirmed within minutes", "fx": "Fixed fare on request", "ready": "Your request is ready.", "send": "Send it on WhatsApp", "conf": "and we confirm your fixed fare."};
const WA='https://wa.me/995511454434';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let uid=0;
function car(type,dark){
 const id='g'+(uid++),body=dark?['#0a0a0a','#3c3c3c']:['#5c5c5c','#bdbdbd'];
 const P={sedan:{b:'M40 176 L46 150 Q54 138 92 132 L150 126 Q186 96 236 90 L304 90 Q348 92 384 124 L432 134 Q452 140 454 160 L452 176Z',w:'M162 126 Q192 100 236 96 L300 96 Q334 98 364 126Z',x:[118,374],y:178},
  van:{b:'M46 180 L48 148 Q54 132 82 124 L128 108 Q148 76 186 72 L404 72 Q426 72 430 96 L440 180Z',w:'M140 108 Q158 82 186 80 L420 80 Q424 84 424 104 V112 H140Z',x:[118,370],y:182},
  bus:{b:'M30 182 L32 140 Q38 122 62 116 L92 92 Q104 58 136 56 L470 56 Q486 56 486 74 L488 182Z',w:'M104 92 Q114 66 138 64 L478 64 V100 H104Z',x:[100,410],y:184}}[type];
 const wh=P.x.map(x=>`<circle cx="${x}" cy="${P.y}" r="25" fill="#111"/><circle cx="${x}" cy="${P.y}" r="15" fill="#9a9a9a"/><circle cx="${x}" cy="${P.y}" r="5" fill="#333"/>`).join('');
 return `<svg viewBox="0 0 520 230" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${body[1]}"/><stop offset=".45" stop-color="${body[0]}"/><stop offset="1" stop-color="${body[0]}"/></linearGradient></defs><ellipse cx="262" cy="${P.y+22}" rx="220" ry="10" fill="#000" opacity=".15"/><path d="${P.b}" fill="url(#${id})"/><path d="${P.w}" fill="#2a2f33"/><path d="${P.w}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/><path d="M60 ${P.y-24} H440" stroke="#fff" stroke-opacity=".18" stroke-width="2"/>${wh}</svg>`;
}
const CDN='https://cdn.jsdelivr.net/gh/gudauritransfers-source/gudauritransfers@main/cars/';
const photo=k=>k==='std-minivanv'?'/img/fleet/mercedes-v-class-comfort.jpg':CDN+encodeURIComponent('WhatsApp Image 2026-12-05 at '+({'std-sedan':'21.48.34','std-minivan':'21.47.00','std-sprinter':'21.57.48','vip-sedan':'21.51.30','vip-minivan':'21.48.33 2','vip-sprinter':'21.48.33'}[k])+'.jpeg');
const MODELS={
 vip:[['sedan','Mercedes-Benz S-Class','Signature sedan','1–3 passengers','1 ski bag'],['minivan','Mercedes-Benz V-Class','Signature minivan','Up to 5 passengers','Up to 3 ski bags'],['sprinter','Mercedes-Benz Sprinter VIP','Signature group','8–15 passengers','Up to 15 ski bags']],
 std:[['sedan','Comfort sedan','Comfort, 2020–2024','1–3 passengers','1 ski bag'],['minivan','Comfort minivan Vito','Comfort, 2020–2024','4–6 passengers','Up to 5 ski bags'],['minivanv','Comfort minivan V-Class','Comfort, 2020–2024','4–6 passengers','Up to 5 ski bags'],['sprinter','Comfort Sprinter','Comfort, 2020–2024','8–15 passengers','Up to 15 ski bags']]};
if(RU){MODELS.vip=[['sedan','Mercedes-Benz S-Class','Премиум седан','1–3 пассажира','1 лыжный чехол'],['minivan','Mercedes-Benz V-Class','Премиум минивэн','До 5 пассажиров','До 3 лыжных чехлов'],['sprinter','Mercedes-Benz Sprinter VIP','Премиум для групп','8–15 пассажиров','До 15 лыжных чехлов']];MODELS.std=[['sedan','Седан комфорт','Комфорт, 2020–2024','1–3 пассажира','1 лыжный чехол'],['minivan','Минивэн комфорт Vito','Комфорт, 2020–2024','4–6 пассажиров','До 5 лыжных чехлов'],['minivanv','Минивэн комфорт V-Class','Комфорт, 2020–2024','4–6 пассажиров','До 5 лыжных чехлов'],['sprinter','Sprinter комфорт','Комфорт, 2020–2024','8–15 пассажиров','До 15 лыжных чехлов']];}
const DRAW={sedan:'sedan',minivan:'van',minivanv:'van',sprinter:'bus'};
const routes=S.routes||{};
// Price overrides (single place to change fares)
const PRICE_FIX={'tbilisi-airport-to-gudauri':{std:{sedan:180,minivan:300,minivanv:330}}};
for(const k in PRICE_FIX)if(routes[k])for(const t in PRICE_FIX[k])Object.assign(routes[k][t],PRICE_FIX[k][t]);let rk=S.route||Object.keys(routes)[0];let tier='std';

const carsEl=document.getElementById('cars');
function renderCars(){
 if(!carsEl||!routes[rk])return;
 const r=routes[rk];
 document.querySelectorAll('.tabs button[data-tier]').forEach(b=>b.setAttribute('aria-selected',b.dataset.tier===tier));
 const lab=document.getElementById('fleetRoute');if(lab)lab.textContent=r.from+' → '+r.to;
 carsEl.innerHTML=MODELS[tier].filter(m=>r[tier][m[0]]!=null).map(m=>{const f=r[tier][m[0]];return `<article class="car card"><div class="ph">${car(DRAW[m[0]],tier==='vip')}<img src="${photo(tier+'-'+m[0])}" alt="${esc(m[1])}${L.alt1}${esc(r.from)}${L.alt2}${esc(r.to)}" loading="lazy" onerror="this.remove()"></div><h3>${esc(m[1])}</h3><div class="ty">${L.vt} <b>${esc(m[2])}</b></div><ul><li>${esc(m[3])}</li><li>${esc(m[4])}</li></ul><div class="ft"><div class="pr">$${f} <small>${L.pc}</small></div><button class="btn" data-car="${esc(m[1])}" data-t="${tier}" data-c="${m[0]}">${L.bn}</button></div></article>`}).join('');
}
document.querySelectorAll('.tabs button[data-tier]').forEach(b=>b.addEventListener('click',()=>{tier=b.dataset.tier;renderCars()}));
const rsel=document.getElementById('routeSel');
if(rsel){rsel.innerHTML=Object.entries(routes).map(([k,r])=>`<option value="${k}">${esc(r.from)} → ${esc(r.to)}</option>`).join('');rsel.value=rk;rsel.addEventListener('change',()=>{rk=rsel.value;renderCars();const st=START[rk];if(st&&window.bookRoute){const f=document.getElementById('fFrom'),t=document.getElementById('fTo');f.value=st[0];t.value=st[1];f.dispatchEvent(new Event('change'))}})}

const host=document.getElementById('book');
const PL=RU?{tbs:'Аэропорт Тбилиси (TBS)',tbc:'Тбилиси, город',kut:'Аэропорт Кутаиси (KUT)',gud:'Гудаури',bak:'Бакуриани',vla:'Владикавказ, Россия',lar:'Граница Верхний Ларс'}:{tbs:'Tbilisi Airport (TBS)',tbc:'Tbilisi city',kut:'Kutaisi Airport (KUT)',gud:'Gudauri',bak:'Bakuriani',vla:'Vladikavkaz, Russia',lar:'Upper Lars border'};
const PAIR={'gud|tbs':'tbilisi-airport-to-gudauri','gud|tbc':'tbilisi-airport-to-gudauri','gud|kut':'kutaisi-airport-to-gudauri','bak|tbs':'tbilisi-to-bakuriani','bak|tbc':'tbilisi-to-bakuriani','gud|vla':'border','tbs|vla':'border','tbc|vla':'border','gud|lar':'border'};
const START={'tbilisi-to-gudauri':['tbc','gud'],'tbilisi-airport-to-gudauri':['tbs','gud'],'kutaisi-airport-to-gudauri':['kut','gud'],'tbilisi-to-bakuriani':['tbs','bak']};
if(host){
 const opts=Object.entries(PL).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
 host.innerHTML=`<div class="qb card" id="qb"><h2>${L.bt}</h2>
 <div class="seg" role="radiogroup" aria-label="${L.tt}"><button type="button" aria-pressed="true" data-m="ow">${L.ow}</button><button type="button" aria-pressed="false" data-m="rt">${L.rt}</button></div>
 <form id="f" novalidate>
  <div class="full odp"><label>${L.fr}<select id="fFrom">${opts}</select></label><button type="button" class="swap" id="swap" aria-label="${L.sw}">⇄</button><label>${L.to}<select id="fTo">${opts}</select></label></div>
  <div class="full bnote" id="bnote" hidden>${L.bnote} <a href="#border">${L.how}</a></div>
  <label>${L.dd}<input type="date" id="fDate"></label><label>${L.pt}<input type="time" id="fTime"></label>
  <label class="rt-only">${L.rd}<input type="date" id="fRet"></label><label class="rt-only">${L.rtt}<input type="time" id="fRetT"></label>
  <label>${L.car}<select id="fCar"></select></label><label>${L.pax}<input type="number" id="fPax" min="1" max="15" value="2"></label>
  <label class="full">${L.addr}<input id="fAddr" placeholder="${L.ph}"></label>
  <div class="full total" id="total"></div>
  <button class="btn full" type="submit">${L.req}</button><div id="sent" class="full" role="status"></div></form></div>`;
 const $=id=>document.getElementById(id),qb=$('qb'),fF=$('fFrom'),fT=$('fTo'),fC=$('fCar');
 const st=START[S.route]||['tbs','gud'];fF.value=st[0];fT.value=st[1];
 const rkey=()=>PAIR[[fF.value,fT.value].sort().join('|')]||'request';
 const fillCar=()=>{const k=rkey(),r=routes[k];const keep=fC.value;fC.innerHTML=['std','vip'].map(t=>`<optgroup label="${t==='vip'?L.sig:L.com}">`+(r?MODELS[t].filter(m=>r[t][m[0]]!=null).sort((a,b)=>r[t][a[0]]-r[t][b[0]]):MODELS[t]).map(m=>`<option value="${t}|${m[0]}">${esc(m[1])}${r?' – $'+r[t][m[0]]:''}</option>`).join('')+'</optgroup>').join('');if([...fC.options].some(o=>o.value===keep))fC.value=keep;upd()};
 const upd=()=>{const k=rkey(),r=routes[k],rt=qb.classList.contains('rt');$('bnote').hidden=k!=='border';const [t,c]=fC.value.split('|');let h;
  if(fF.value===fT.value)h=L.diff;
  else if(r){const p=r[t][c];h=rt?`${L.rtw} <b>$${Math.round(p*2*.9).toLocaleString('en')}</b> <s>$${(p*2).toLocaleString('en')}</s> ${L.pc}`:`${L.oww} <b>$${p}</b> ${L.pc}`}
  else h=k==='border'?L.fxb:L.fx;
  $('total').innerHTML=h};
 fF.addEventListener('change',fillCar);fT.addEventListener('change',fillCar);fC.addEventListener('change',upd);
 $('swap').addEventListener('click',()=>{const a=fF.value;fF.value=fT.value;fT.value=a;fillCar()});
 host.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{host.querySelectorAll('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));qb.classList.toggle('rt',b.dataset.m==='rt');upd()}));
 const d=new Date(),pad=n=>String(n).padStart(2,'0'),today=`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
 $('fDate').min=today;$('fRet').min=today;$('fDate').addEventListener('change',()=>{$('fRet').min=$('fDate').value||today});
 window.bookRoute=(a,b,rt)=>{fF.value=a;fT.value=b;fillCar();if(rt!==undefined)host.querySelector(`.seg button[data-m="${rt?'rt':'ow'}"]`).click();qb.scrollIntoView({block:'center'})};
 window.pickCar=(t,c)=>{fC.value=t+'|'+c;upd();qb.scrollIntoView({block:'center'})};
 fillCar();
 $('f').addEventListener('submit',e=>{
  e.preventDefault();const v=id=>$(id).value.trim();const rt=qb.classList.contains('rt');
  const msg=RU?`Здравствуйте! Хочу заказать индивидуальный трансфер.\nПоездка: ${rt?'Туда и обратно (−10%)':'В одну сторону'}\nОткуда: ${PL[fF.value]}\nКуда: ${PL[fT.value]}\nВыезд: ${v('fDate')} ${v('fTime')}\n${rt?'Обратно: '+v('fRet')+' '+v('fRetT')+'\n':''}Машина: ${fC.options[fC.selectedIndex].text}\nПассажиры: ${v('fPax')}\nОтель / адрес: ${v('fAddr')}`:`Hello! I would like a private transfer.\nTrip: ${rt?'Round trip (−10%)':'One way'}\nFrom: ${PL[fF.value]}\nTo: ${PL[fT.value]}\nDeparture: ${v('fDate')} ${v('fTime')}\n${rt?'Return: '+v('fRet')+' '+v('fRetT')+'\n':''}Car: ${fC.options[fC.selectedIndex].text}\nPassengers: ${v('fPax')}\nHotel / address: ${v('fAddr')}`;
  const s=$('sent');s.style.display='block';
  s.innerHTML=`${L.ready} <a href="${WA}?text=${encodeURIComponent(msg)}">${L.send}</a> ${L.conf}`;
 });
}
document.querySelectorAll('[data-book]').forEach(b=>b.addEventListener('click',e=>{if(!window.bookRoute)return;e.preventDefault();const [a,c,rt]=b.dataset.book.split(',');window.bookRoute(a,c,rt==='rt')}));
const syncQB=()=>{if(window.syncQB)window.syncQB()};
if(carsEl)carsEl.addEventListener('click',e=>{const b=e.target.closest('button[data-car]');if(!b)return;if(window.pickCar)window.pickCar(b.dataset.t,b.dataset.c);else location.href=WA});
renderCars();
const ap=document.getElementById('aboutPic');if(ap)ap.innerHTML=car('van',true);
document.querySelectorAll('[data-car-art]').forEach(el=>el.insertAdjacentHTML('afterbegin',car(el.dataset.carArt,true)));
}
document.querySelectorAll('[data-cf]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-cf]').forEach(x=>x.setAttribute('aria-selected',x===b));document.querySelectorAll('.cc').forEach(c=>c.hidden=!(b.dataset.cf==='all'||c.dataset.f===b.dataset.cf))}));
document.querySelectorAll('.cc .th').forEach(t=>t.addEventListener('click',()=>{const c=t.closest('.cc');c.querySelector('.cimg>img').src=t.dataset.src;c.querySelectorAll('.th').forEach(x=>x.classList.toggle('on',x===t))}));
document.querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',e=>{if(!window.pickCar)return;e.preventDefault();const [t,c]=b.dataset.pick.split(',');window.pickCar(t,c)}));
