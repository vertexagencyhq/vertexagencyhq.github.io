/* ===== VERTEX AGENCY SITE SETTINGS — edit these values ===== */
const VERTEX_CONFIG={
  whatsapp:'447463058242',
  instagram:{url:'https://www.instagram.com/vertexag12',label:'@vertexag12'},
  tiktok:{url:'https://tiktok.com/@lithoraagency0',label:'@lithoraagency0'},
  holidayOffer:{
    active:true,          // set to false to hide the offer everywhere on the site
    endDate:'2027-01-31'            // optional, e.g. '2027-01-06'. After this date the offer hides itself.
  }
};
/* ============================================================ */
{
const C=VERTEX_CONFIG,WA='https://wa.me/'+C.whatsapp;

/* holiday offer on/off */
const today=new Date();const ymd=today.getFullYear()+'-'+String(today.getMonth()+1).padStart(2,'0')+'-'+String(today.getDate()).padStart(2,'0');
const offerOn=C.holidayOffer.active&&!(C.holidayOffer.endDate&&ymd>C.holidayOffer.endDate);
document.querySelectorAll('[data-offer]').forEach(el=>{el.hidden=!offerOn});
if(!offerOn)document.querySelectorAll('option[data-offer-opt]').forEach(o=>o.remove());

/* social labels/links from settings */
document.querySelectorAll('[data-ig]').forEach(a=>a.href=C.instagram.url);
document.querySelectorAll('[data-tt]').forEach(a=>a.href=C.tiktok.url);
document.querySelectorAll('[data-ig-label]').forEach(e=>e.textContent=C.instagram.label);
document.querySelectorAll('[data-tt-label]').forEach(e=>e.textContent=C.tiktok.label);

/* mobile menu */
const menu=document.getElementById('menu'),links=document.getElementById('links');
if(menu){menu.addEventListener('click',()=>{const o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o);menu.setAttribute('aria-label',o?'Close menu':'Open menu')});
links.addEventListener('click',e=>{if(e.target.closest('a')){links.classList.remove('open');menu.setAttribute('aria-expanded','false')}});}

/* dropdown menus: click/tap and keyboard */
document.querySelectorAll('.dd>button').forEach(b=>{b.addEventListener('click',e=>{const li=b.parentElement;const o=!li.classList.contains('open');document.querySelectorAll('.dd.open').forEach(x=>{if(x!==li){x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded','false')}});li.classList.toggle('open',o);b.setAttribute('aria-expanded',o)})});
document.addEventListener('click',e=>{if(!e.target.closest('.dd'))document.querySelectorAll('.dd.open').forEach(x=>{x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded','false')})});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.dd.open').forEach(x=>{x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded','false');x.firstElementChild.focus()})});

/* testimonial slider */
const tg=document.getElementById('tgrid');
if(tg){
  const sp=document.getElementById('sPrev'),sn=document.getElementById('sNext'),sd=document.getElementById('sDots');
  const all=[...tg.querySelectorAll('.tcard')];let vis=all;
  const off=c=>c.offsetLeft-tg.offsetLeft-4;
  const cur=()=>{let b=0,bd=1e9;vis.forEach((c,i)=>{const d=Math.abs(off(c)-tg.scrollLeft);if(d<bd){bd=d;b=i}});return b};
  const go=i=>{i=Math.max(0,Math.min(vis.length-1,i));tg.scrollTo({left:off(vis[i]),behavior:'smooth'})};
  const sync=()=>{const i=cur();[...sd.children].forEach((d,k)=>d.setAttribute('aria-current',k===i));sp.disabled=tg.scrollLeft<8;sn.disabled=tg.scrollLeft+tg.clientWidth>=tg.scrollWidth-8};
  const mk=()=>{vis=all.filter(c=>!c.hidden);sd.innerHTML=vis.map((c,i)=>'<button type="button" aria-label="Go to result '+(i+1)+'"></button>').join('');[...sd.children].forEach((d,k)=>d.addEventListener('click',()=>go(k)));sync()};
  sp.addEventListener('click',()=>go(cur()-1));sn.addEventListener('click',()=>go(cur()+1));
  tg.addEventListener('scroll',()=>{clearTimeout(tg._t);tg._t=setTimeout(sync,60)});
  tg.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(cur()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur()-1)}});
  document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));const f=b.dataset.f;all.forEach(c=>c.hidden=!(f==='all'||c.dataset.k===f));tg.scrollLeft=0;mk()}));
  const ro=new ResizeObserver(sync);ro.observe(tg);mk();
}

/* client reviews: filter + slider */
document.querySelectorAll('.reviews').forEach(sec=>{
  const g=sec.querySelector('.rgrid'),cards=[...g.children],p=sec.querySelector('[id$="Prev"]'),n=sec.querySelector('[id$="Next"]');
  const step=()=>{const c=cards.find(x=>!x.hidden);return c?c.getBoundingClientRect().width+20:300};
  const sync=()=>{p.disabled=g.scrollLeft<8;n.disabled=g.scrollLeft+g.clientWidth>=g.scrollWidth-8};
  p.addEventListener('click',()=>g.scrollBy({left:-step(),behavior:'smooth'}));n.addEventListener('click',()=>g.scrollBy({left:step(),behavior:'smooth'}));
  g.addEventListener('scroll',()=>{clearTimeout(g._t);g._t=setTimeout(sync,60)});
  g.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();n.click()}if(e.key==='ArrowLeft'){e.preventDefault();p.click()}});
  sec.querySelectorAll('[data-rf]').forEach(b=>b.addEventListener('click',()=>{sec.querySelectorAll('[data-rf]').forEach(x=>x.setAttribute('aria-pressed',x===b));const f=b.dataset.rf;cards.forEach(c=>c.hidden=!(f==='all'||c.dataset.t.split(' ').includes(f)));g.scrollLeft=0;sync()}));
  const ro=new ResizeObserver(sync);ro.observe(g);sync();
});

/* lightbox */
const lb=document.getElementById('lb');
if(lb){
  const im=document.getElementById('lbimg'),x=document.getElementById('lbx');let last=null;
  const close=()=>{lb.classList.remove('open');document.body.style.overflow='';if(last)last.focus()};
  document.querySelectorAll('button.media').forEach(s=>s.addEventListener('click',()=>{last=s;const i=s.querySelector('img');im.src=i.src;im.alt=i.alt;lb.classList.add('open');document.body.style.overflow='hidden';x.focus()}));
  x.addEventListener('click',close);lb.addEventListener('click',e=>{if(e.target===lb)close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lb.classList.contains('open'))close()});
}

/* project brief forms -> WhatsApp */
document.querySelectorAll('form.brief').forEach(bf=>{
  const q=k=>bf.querySelector('[data-f="'+k+'"]');const bs=q('send');
  const upd=()=>{const v=k=>q(k).value.trim();const n=v('name');
    let t='Hi Vertex Agency'+(n?', my name is '+n:'')+'.\nBusiness type: '+v('type')+'\nMain goal: '+v('goal');
    if(v('msg'))t+='\n\n'+v('msg');bs.href=WA+'?text='+encodeURIComponent(t)};
  bf.addEventListener('input',upd);bf.addEventListener('change',upd);bf.addEventListener('submit',e=>e.preventDefault());upd();
});

/* free store review -> WhatsApp */
const fbu=document.getElementById('fbUrl');
document.querySelectorAll('#fbForm').forEach(f=>{const u=f.querySelector('input'),s=f.querySelector('a');
  const upd=()=>{s.href=WA+'?text='+encodeURIComponent("Hi Vertex Agency, I'd like my free store video review. My store link is: "+u.value.trim())};
  u.addEventListener('input',upd);f.addEventListener('submit',e=>{e.preventDefault();s.click()});upd()});

/* hero grid lines */
const g=document.getElementById('hgrid');
if(g){let s='';for(let x=0;x<=520;x+=52)s+='<line x1="'+x+'" y1="0" x2="'+x+'" y2="470"/>';for(let y=14;y<=470;y+=52)s+='<line x1="0" y1="'+y+'" x2="520" y2="'+y+'"/>';g.innerHTML=s}

document.querySelectorAll('[data-year]').forEach(e=>e.textContent=today.getFullYear());
}
/* checklist counter */
(function(){const b=document.querySelectorAll('[data-ck]');if(!b.length)return;const c=document.getElementById('ckCount'),f=document.getElementById('ckFill');const u=()=>{const n=[...b].filter(x=>x.checked).length;c.textContent=n;f.style.width=(n/b.length*100)+'%'};b.forEach(x=>x.addEventListener('change',u));u()})();
/* sign-up forms + pop-up */
(function(){
const setPlan=(sel,pl)=>{if(!sel)return;if(!pl){return}const o=[...sel.options].find(o=>o.value.toLowerCase().startsWith(pl.toLowerCase()+' '));if(o)sel.value=o.value};
document.querySelectorAll('form.suform').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
const fd=new FormData(f),L=['Hi Vertex Agency, I would like to sign up as a client.',''];
for(let [k,v] of fd.entries()){if(k==='Business name')L.push('','*My business*');if(k==='Budget (USD)')L.push('','*My plan*');if(k==='Full name')L.push('*About me*');
 if(k==='Agreed to terms'){L.push('','I agree to your Terms and Conditions and Privacy Policy.');continue}
 let t=String(v).trim();if(k==='Budget (USD)'&&t){k='Budget';t='$'+Number(t).toLocaleString('en-US')}if(t)L.push((k==='email'?'Email':k)+': '+t)}
const url='https://wa.me/'+VERTEX_CONFIG.whatsapp+'?text='+encodeURIComponent(L.join('\n'));
const w=window.open(url,'_blank');if(w){try{w.opener=null}catch(_){}}else{location.href=url}
const d=f.querySelector('.sudone');if(d){d.hidden=false;const a=d.querySelector('.sulink');if(a)a.href=url}
}));
const pf=document.getElementById('suForm');if(pf)setPlan(document.getElementById('suPlan'),new URLSearchParams(location.search).get('plan'));if(pf){const bv=new URLSearchParams(location.search).get('budget'),bi=document.getElementById('suBudget');if(bv&&bi)bi.value=bv}if(pf){const g=new URLSearchParams(location.search).get('goal'),gs=pf.querySelector('[name="Main goal"]');if(g&&gs){const o=[...gs.options].find(o=>o.text===g);if(o)gs.value=o.value||o.text}}
const m=document.getElementById('suModal');if(!m)return;
const box=m.querySelector('.sumbox');let last=null;
const open=(pl)=>{last=document.activeElement;const sel=document.getElementById('mPlan');if(pl)setPlan(sel,pl);m.hidden=false;document.documentElement.classList.add('sulock');requestAnimationFrame(()=>m.classList.add('on'));setTimeout(()=>{const f=m.querySelector('input:not([type=hidden]):not(.hp)');f&&f.focus({preventScroll:true})},60)};
const close=()=>{m.classList.remove('on');document.documentElement.classList.remove('sulock');setTimeout(()=>{m.hidden=true},200);last&&last.focus&&last.focus()};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="get-started.html"]');if(!a||e.metaKey||e.ctrlKey)return;e.preventDefault();const u=new URL(a.getAttribute('href'),location.href);
const menu=document.getElementById('links');if(menu&&menu.classList.contains('open')){const mb=document.getElementById('menu');mb&&mb.click()}
open(u.searchParams.get('plan'));const bv=u.searchParams.get('budget'),bi=document.getElementById('mBudget');if(bi)bi.value=bv||'';const g=u.searchParams.get('goal'),gs=document.querySelector('#mForm [name="Main goal"]');if(g&&gs){const o=[...gs.options].find(o=>o.text===g);if(o)gs.value=o.value||o.text}});
document.getElementById('suClose').addEventListener('click',close);
m.addEventListener('click',e=>{if(e.target===m)close()});
document.addEventListener('keydown',e=>{if(m.hidden)return;if(e.key==='Escape')close();if(e.key==='Tab'){const f=[...box.querySelectorAll('a[href],button:not([disabled]),input:not([type=hidden]):not(.hp),select,textarea')].filter(x=>x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
if(location.hash==='#signup')open();
})();
/* holiday offer pop-up + corner teaser */
(function(){
const p=document.getElementById('ofPop');if(!p)return;
const H=VERTEX_CONFIG.holidayOffer;if(!H.active||!H.endDate)return;
const end=new Date(H.endDate+'T23:59:59');if(new Date()>end)return;
const get=k=>{try{return localStorage.getItem(k)}catch(_){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(_){}};
const box=p.querySelector('.ofbox'),tz=document.getElementById('ofTease');let open=false,last=null,tick=null,auto=false;
const left=()=>{let t=Math.max(0,end-new Date());const d=Math.floor(t/864e5);t-=d*864e5;const h=Math.floor(t/36e5);t-=h*36e5;const m=Math.floor(t/6e4);const s=Math.floor((t-m*6e4)/1e3);return{d,h,m,s}};
const pad=n=>String(n).padStart(2,'0');
const upd=()=>{const L=left();document.getElementById('ofD').textContent=L.d;document.getElementById('ofH').textContent=pad(L.h);document.getElementById('ofM').textContent=pad(L.m);document.getElementById('ofS').textContent=pad(L.s);
 const tl=document.getElementById('ofTLeft');if(tl)tl.textContent=L.d>0?(L.d+(L.d===1?' day':' days')+' left'):(pad(L.h)+':'+pad(L.m)+':'+pad(L.s)+' left')};
const sget=k=>{try{return sessionStorage.getItem(k)}catch(_){return null}},sset=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(_){}};
const showTease=()=>{if(!tz||sget('vxTeaseOff'))return;upd();tz.hidden=false;requestAnimationFrame(()=>tz.classList.add('on'));if(!tick)tick=setInterval(upd,1000)};
const hideTease=()=>{if(!tz)return;tz.classList.remove('on');setTimeout(()=>{tz.hidden=true},250)};
const show=()=>{if(open)return;const su=document.getElementById('suModal');if(su&&!su.hidden){timer=setTimeout(show,4000);return}
 open=true;stopWatch();last=document.activeElement;hideTease();upd();if(!tick)tick=setInterval(upd,1000);
 p.hidden=false;document.documentElement.classList.add('sulock');requestAnimationFrame(()=>p.classList.add('on'));
 set('vxOfferSeen',String(Date.now()));setTimeout(()=>box.focus({preventScroll:true}),60)};
const hide=(claimed)=>{open=false;p.classList.remove('on');document.documentElement.classList.remove('sulock');setTimeout(()=>{p.hidden=true},200);last&&last.focus&&last.focus();
 if(claimed===true){set('vxOfferState','claimed');hideTease()}else{if(get('vxOfferState')!=='claimed')set('vxOfferState','dismissed');setTimeout(showTease,350)}};
let timer=null;const y0=window.scrollY||0;const onScroll=e=>{if(timer)return;if(e&&e.type==='scroll'&&Math.abs((window.scrollY||0)-y0)<40)return;timer=setTimeout(show,7000)};
const stopWatch=()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('wheel',onScroll);window.removeEventListener('touchmove',onScroll);clearTimeout(timer)};
const state=get('vxOfferState'),seen=get('vxOfferSeen');
// first visit: pop up 7 seconds after the visitor starts scrolling. Once seen, it only opens again from the corner teaser.
if(state==='claimed'){}else if(seen||state==='dismissed'){showTease()}else{window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('wheel',onScroll,{passive:true});window.addEventListener('touchmove',onScroll,{passive:true})}
document.getElementById('ofClose').addEventListener('click',()=>hide());
document.getElementById('ofNo').addEventListener('click',()=>hide());
p.addEventListener('click',e=>{if(e.target===p)hide()});
document.addEventListener('keydown',e=>{if(!p.hidden&&e.key==='Escape')hide()});
document.querySelectorAll('[data-offer-open]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();show()}));
if(tz){document.getElementById('ofTOpen').addEventListener('click',show);document.getElementById('ofTX').addEventListener('click',()=>{sset('vxTeaseOff','1');hideTease()})}
document.getElementById('ofForm').addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(e.target);
const L=['Hi Vertex Agency, I would like to claim the 30% holiday discount (ends 31 January 2027).',''];
for(const [k,v] of fd.entries()){const t=String(v).trim();if(t)L.push(k+': '+t)}
const url='https://wa.me/'+VERTEX_CONFIG.whatsapp+'?text='+encodeURIComponent(L.join('\n'));
const w=window.open(url,'_blank');if(w){try{w.opener=null}catch(_){}}else{location.href=url}hide(true)});
})();
/* client videos: sound on every play, a fresh start on replay, and only one playing at a time */
(function(){const vs=[...document.querySelectorAll('.vfvid video')];if(!vs.length)return;
vs.forEach(v=>{v.muted=false;v.volume=1;
 v.addEventListener('play',()=>{v.muted=false;if(v.volume===0)v.volume=1;vs.forEach(o=>{if(o!==v&&!o.paused)o.pause()})});
 v.addEventListener('ended',()=>{const t=v.getAttribute('src');v.removeAttribute('src');v.load();v.setAttribute('src',t);v.load()});
});})();
/* plan slider dots (phones) */
(function(){document.querySelectorAll('.plans').forEach(row=>{const sw=row.nextElementSibling;if(!sw||!sw.classList.contains('pswipe'))return;const dots=sw.querySelector('.pdots'),cards=[...row.querySelectorAll('.plan')];
dots.innerHTML=cards.map(()=>'<i></i>').join('');const ds=[...dots.children];
const upd=()=>{const mid=row.scrollLeft+row.clientWidth/2;let best=0,bd=1e9;cards.forEach((c,i)=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(d<bd){bd=d;best=i}});ds.forEach((d,i)=>d.classList.toggle('on',i===best));const h=sw.querySelector('.phint');if(h)h.style.visibility=best===cards.length-1?'hidden':'visible'};
row.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});
// start on the most popular plan on phones
if(matchMedia('(max-width:760px)').matches){const pop=row.querySelector('.plan.pop');if(pop)row.scrollLeft=pop.offsetLeft-(row.clientWidth-pop.offsetWidth)/2}
upd()})})();
/* horizontal sliders: arrows + dots */
(function(){document.querySelectorAll('.hs').forEach(row=>{const nav=row.nextElementSibling;if(!nav||!nav.classList.contains('hsnav'))return;
const items=[...row.children],dots=nav.querySelector('.hsdots'),pv=nav.querySelector('.prev'),nx=nav.querySelector('.next');
dots.innerHTML=items.map(()=>'<i></i>').join('');const ds=[...dots.children];
const step=()=>Math.max(items[0].offsetWidth+parseFloat(getComputedStyle(row).columnGap||18),row.clientWidth*0.8);
const upd=()=>{const max=row.scrollWidth-row.clientWidth-2;let cur=0,bd=1e9;const rl=row.getBoundingClientRect().left+parseFloat(getComputedStyle(row).paddingLeft||0);items.forEach((c,i)=>{const d=Math.abs(c.getBoundingClientRect().left-rl);if(d<bd){bd=d;cur=i}});if(row.scrollLeft>=max)cur=items.length-1;
 ds.forEach((d,i)=>d.classList.toggle('on',i===cur));pv.disabled=row.scrollLeft<=2;nx.disabled=row.scrollLeft>=max;nav.style.display=row.scrollWidth<=row.clientWidth+4?'none':''};
pv.addEventListener('click',()=>row.scrollBy({left:-step(),behavior:'smooth'}));nx.addEventListener('click',()=>row.scrollBy({left:step(),behavior:'smooth'}));
row.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});addEventListener('resize',upd);upd()})})();
/* goal picker tabs */
(function(){const list=document.querySelector('.gtabs');if(!list)return;const tabs=[...list.querySelectorAll('.gtab')];
const pick=(t,focus)=>{tabs.forEach(x=>{const on=x===t;x.classList.toggle('on',on);x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;const p=document.getElementById(x.getAttribute('aria-controls'));if(p){p.hidden=!on;p.classList.toggle('on',on)}});
 if(focus)t.focus();if(matchMedia('(max-width:860px)').matches)t.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})};
tabs.forEach((t,i)=>{t.addEventListener('click',()=>pick(t));t.addEventListener('keydown',e=>{const k=e.key;let n=null;if(k==='ArrowDown'||k==='ArrowRight')n=tabs[(i+1)%tabs.length];if(k==='ArrowUp'||k==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];if(k==='Home')n=tabs[0];if(k==='End')n=tabs[tabs.length-1];if(n){e.preventDefault();pick(n,true)}})});
// warm up the other pictures once the section is close, so switching is instant
const io='IntersectionObserver' in window?new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){document.querySelectorAll('.gpanel img[loading=lazy]').forEach(i=>{const im=new Image();im.src=i.currentSrc||i.src});io.disconnect()}},{rootMargin:'400px'}):null;io&&io.observe(list)})();

/* goal picker: visitor enters their own budget */
(function(){document.querySelectorAll('form.gbud').forEach(f=>{const inp=f.querySelector('input'),err=f.querySelector('.gberr'),chips=[...f.querySelectorAll('.gchips button')];
chips.forEach(c=>c.addEventListener('click',()=>{inp.value=c.dataset.v;chips.forEach(x=>x.classList.toggle('on',x===c));err.hidden=true;inp.focus()}));
inp.addEventListener('input',()=>{chips.forEach(x=>x.classList.toggle('on',x.dataset.v===inp.value));err.hidden=true});
f.addEventListener('submit',e=>{e.preventDefault();const v=Math.round(Number(inp.value));if(!v||v<1){err.hidden=false;inp.focus();return}
 const a=document.createElement('a');a.href='get-started.html?goal='+encodeURIComponent(f.dataset.goal)+'&budget='+v;a.hidden=true;document.body.appendChild(a);a.click();a.remove()})})})();
