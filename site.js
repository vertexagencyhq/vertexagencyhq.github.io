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
// first visit: pop up 20 seconds after the visitor arrives (waits if another pop-up is open). Once seen, it only opens again from the corner teaser.
const busyNow=()=>[...document.querySelectorAll('#suModal,#fvPop,#exitPop')].some(m=>m&&!m.hidden);
const tryShow=()=>{if(busyNow()){timer=setTimeout(tryShow,5000);return}show()};
if(state==='claimed'){}else if(seen||state==='dismissed'){showTease()}else{timer=setTimeout(tryShow,20000)}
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
const io='IntersectionObserver' in window?new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){document.querySelectorAll('.gpanel img[loading=lazy]').forEach(i=>{const im=new Image();im.src=i.src});io.disconnect()}},{rootMargin:'400px'}):null;io&&io.observe(list)})();
/* goal picker: visitor enters their own budget */
(function(){document.querySelectorAll('form.gbud').forEach(f=>{const inp=f.querySelector('input'),err=f.querySelector('.gberr'),chips=[...f.querySelectorAll('.gchips button')];
chips.forEach(c=>c.addEventListener('click',()=>{inp.value=c.dataset.v;chips.forEach(x=>x.classList.toggle('on',x===c));err.hidden=true;inp.focus()}));
inp.addEventListener('input',()=>{chips.forEach(x=>x.classList.toggle('on',x.dataset.v===inp.value));err.hidden=true});
f.addEventListener('submit',e=>{e.preventDefault();const v=Math.round(Number(inp.value));if(!v||v<1){err.hidden=false;inp.focus();return}
const a=document.createElement('a');a.href='get-started.html?goal='+encodeURIComponent(f.dataset.goal)+'&budget='+v;a.hidden=true;document.body.appendChild(a);a.click();a.remove()})})})();
/* free store audit */
(function(){const A=document.getElementById('audit');if(!A)return;
const $=id=>document.getElementById(id),s1=$('aStep1'),s2=$('aStep2'),s3=$('aStep3');
const QS=[['reviews','Customer reviews on product pages','trust','Product pages are missing customer reviews'],['ship','Delivery costs shown early','trust','Delivery costs appear too late in checkout'],
['mobile','Easy to buy on a phone','conv','The mobile buying experience needs work'],['cart','Abandoned cart emails','conv','No abandoned cart emails to win back lost sales'],
['social','Posting on social media weekly','mkt','Social media is not bringing in steady traffic'],['track','Tracking set up','mkt','Tracking is missing, so you cannot see what works']];
let url='',host='',psi=null,psiP=null;
const show=s=>{[s1,s2,s3].forEach(x=>{x.hidden=x!==s;x.classList.toggle('on',x===s)});const top=A.getBoundingClientRect().top+scrollY-90;if(Math.abs(scrollY-top)>200)scrollTo({top,behavior:'smooth'})};
const norm=v=>{v=v.trim();if(!v)return null;if(!/^https?:\/\//i.test(v))v='https://'+v;try{const u=new URL(v);if(!u.hostname.includes('.'))return null;return u}catch(_){return null}};
const runPSI=u=>{const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),55000);
const q='https://www.googleapis.com/pagespeedonline/v5/runPagespeed?strategy=mobile&category=performance&category=seo&category=best-practices&url='+encodeURIComponent(u);
return fetch(q,{signal:ctl.signal}).then(r=>r.ok?r.json():Promise.reject(r.status)).then(j=>{clearTimeout(t);const c=j.lighthouseResult&&j.lighthouseResult.categories;if(!c)throw 0;
const a=j.lighthouseResult.audits||{},fails=Object.values(a).filter(x=>x&&x.score!==null&&x.score<0.5&&x.scoreDisplayMode==='numeric'||x&&x.score===0&&x.scoreDisplayMode==='binary').map(x=>x.title).slice(0,8);
return {perf:Math.round(c.performance.score*100),seo:Math.round(c.seo.score*100),bp:Math.round((c['best-practices']||{score:0}).score*100),fails}}).catch(()=>{clearTimeout(t);return null})};
s1.addEventListener('submit',e=>{e.preventDefault();const u=norm($('aUrl').value);if(!u){$('aErr1').hidden=false;$('aUrl').focus();return}$('aErr1').hidden=true;
url=u.origin+u.pathname.replace(/\/$/,'');host=u.hostname.replace(/^www\./,'');psi=null;$('aLive').classList.remove('done','fail');$('aLiveTxt').textContent='Testing '+host+' for speed and SEO…';
psiP=runPSI(u.href).then(r=>{psi=r;$('aLive').classList.add(r?'done':'fail');$('aLiveTxt').textContent=r?'Speed and SEO test finished for '+host:'Live test unavailable right now. Our team will check speed by hand.';return r});
show(s2);setTimeout(()=>{const f=s2.querySelector('input');f&&f.focus({preventScroll:true})},350)});
$('aUrl').addEventListener('input',()=>$('aErr1').hidden=true);
s2.addEventListener('change',()=>$('aErr2').hidden=true);
s2.addEventListener('submit',async e=>{e.preventDefault();const fd=new FormData(s2);if(QS.some(q=>!fd.get(q[0]))){$('aErr2').hidden=false;return}
const btn=s2.querySelector('.abtn');if(!psi&&psiP){btn.disabled=true;btn.textContent='Finishing your store test…';await Promise.race([psiP,new Promise(r=>setTimeout(r,20000))]);btn.disabled=false;btn.innerHTML='See my results →'}
const val=a=>a==='yes'?100:a==='unsure'?40:0,ans={};QS.forEach(q=>ans[q[0]]=fd.get(q[0]));
const avg=keys=>Math.round(keys.reduce((t,k)=>t+val(ans[k]),0)/keys.length);
const cats=[];if(psi){cats.push(['Speed',psi.perf]);cats.push(['SEO',psi.seo])}
cats.push(['Trust',avg(['reviews','ship'])],['Conversion',avg(['mobile','cart'])],['Marketing',avg(['social','track'])]);
const score=Math.round(cats.reduce((t,c)=>t+c[1],0)/cats.length);
const issues=QS.filter(q=>ans[q[0]]!=='yes').map(q=>q[3]);if(psi){if(psi.perf<90)issues.unshift('Homepage loads slowly on phones');if(psi.seo<90)issues.unshift('SEO basics missing on your homepage');psi.fails.forEach(f=>issues.push(f))}
const n=Math.max(issues.length,1);
$('aStore').textContent=host;$('aScore').textContent=score;$('aRing').style.setProperty('--p',score);$('aRing').dataset.lvl=score>=80?'good':score>=55?'mid':'low';
$('aVerdict').textContent=score>=80?'Good, with room to grow':score>=55?'Decent, but sales are slipping through':'Your store is likely losing sales';
$('aSum').textContent='We found '+n+' thing'+(n>1?'s':'')+' worth fixing. Your full report shows exactly what and how.';
$('aCats').innerHTML=cats.map(([k,v])=>`<div class="acat"><span>${k}</span><div class="abar"><i style="width:${v}%" data-lvl="${v>=80?'good':v>=55?'mid':'low'}"></i></div><b>${v}</b></div>`).join('')+(psi?'':'<div class="acat muted"><span>Speed &amp; SEO</span><div class="abar"><i style="width:0"></i></div><b>🔒</b></div>');
const shown=issues.length?issues:['A few smaller improvements'];
$('aList').innerHTML=shown.slice(0,6).map((t,i)=>`<div class="aitem"><span class="ab">${i<2?'High':'Medium'}</span><span class="at">${t.replace(/[<>&]/g,'')}</span><span class="ax">How to fix it, step by step…</span></div>`).join('');
$('aCount').textContent=n+' finding'+(n>1?'s':'')+' locked in your report';
const L=['Hi Vertex Agency, I just ran the free store audit on your website. Please send my full report.','','Store: '+url,'Platform: '+$('aPlat').value,'Score: '+score+'/100'];
cats.forEach(([k,v])=>L.push(k+': '+v+'/100'));if(!psi)L.push('Speed & SEO: please check by hand');
L.push('','My answers:');QS.forEach(q=>L.push('• '+q[1]+': '+(ans[q[0]]==='unsure'?'Not sure':ans[q[0]]==='yes'?'Yes':'No')));
$('aUnlock').href='https://wa.me/'+VERTEX_CONFIG.whatsapp+'?text='+encodeURIComponent(L.join('\n'));
show(s3)});
$('aAgain').addEventListener('click',()=>{s1.reset();s2.reset();show(s1);$('aUrl').focus({preventScroll:true})});
})();
/* Fiverr links: hand visitors a ready first message (Fiverr can't be pre-filled) */
(function(){const p=document.getElementById('fvPop');if(!p)return;const url='https://www.fiverr.com/s/r3EZVlx',ta=document.getElementById('fvMsg'),done=document.getElementById('fvDone');let last=null;
const open=()=>{last=document.activeElement;done.hidden=true;p.hidden=false;document.documentElement.classList.add('sulock');requestAnimationFrame(()=>p.classList.add('on'));setTimeout(()=>{ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length)},80)};
const close=()=>{p.classList.remove('on');document.documentElement.classList.remove('sulock');setTimeout(()=>{p.hidden=true},200);last&&last.focus&&last.focus()};
document.addEventListener('click',e=>{const a=e.target.closest('a[href="'+url+'"]');if(!a||a.id==='fvSkip'||e.metaKey||e.ctrlKey)return;e.preventDefault();open()});
const copy=t=>navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(t):new Promise((res,rej)=>{ta.select();try{document.execCommand('copy')?res():rej()}catch(x){rej(x)}});
document.getElementById('fvCopy').addEventListener('click',()=>{const w=window.open(url,'_blank');if(w){try{w.opener=null}catch(_){}}copy(ta.value).then(()=>{done.hidden=false}).catch(()=>{ta.select();done.hidden=false;done.innerHTML='Select the message above and copy it, then paste it on Fiverr.'});if(!w)location.href=url});
document.getElementById('fvClose').addEventListener('click',close);p.addEventListener('click',e=>{if(e.target===p)close()});document.addEventListener('keydown',e=>{if(!p.hidden&&e.key==='Escape')close()});
document.getElementById('fvSkip').addEventListener('click',()=>setTimeout(close,300))})();
/* gentle reminders for visitors who haven't contacted us yet */
(function(){const get=k=>{try{return localStorage.getItem(k)}catch(_){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(_){}},sget=k=>{try{return sessionStorage.getItem(k)}catch(_){return null}},sset=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(_){}};
const acted=()=>get('vxActed')==='1',markActed=()=>set('vxActed','1');
// anything that reaches us counts as taking action
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="wa.me/"],a[href*="calendly.com"],#fvCopy,a[href^="mailto:"]');if(a)markActed()},true);
document.addEventListener('submit',e=>{if(e.target.matches('form.suform,#ofForm,#fbForm,form.brief'))markActed()},true);
// 1) tab reminder: while they're on another tab, the tab title changes every 5 seconds
const T0=document.title,msgs=['👋 Still there? We reply within 60 minutes','🎁 Your free store audit is waiting','💬 Message Vertex on WhatsApp'];let iv=null,i=0;
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!acted()){i=0;iv=setInterval(()=>{document.title=(i%2===0)?msgs[(i/2)%msgs.length]:T0;i++},5000)}else{clearInterval(iv);iv=null;document.title=T0}});
// 2) exit intent (computers): mouse heads for the close/back button, once per visit
const ex=document.getElementById('exitPop');
if(ex){let shown=sget('vxExit')==='1';const busy=()=>[...document.querySelectorAll('#suModal,#ofPop,#fvPop')].some(m=>m&&!m.hidden);
const show=()=>{if(shown||acted()||busy())return;shown=true;sset('vxExit','1');ex.hidden=false;document.documentElement.classList.add('sulock');requestAnimationFrame(()=>ex.classList.add('on'))};
const hide=()=>{ex.classList.remove('on');document.documentElement.classList.remove('sulock');setTimeout(()=>{ex.hidden=true},200)};
setTimeout(()=>document.addEventListener('mouseout',e=>{if(!e.relatedTarget&&e.clientY<=8&&matchMedia('(hover:hover)').matches)show()}),8000);
['exClose','exNo'].forEach(id=>document.getElementById(id).addEventListener('click',hide));document.getElementById('exAudit').addEventListener('click',hide);
ex.addEventListener('click',e=>{if(e.target===ex)hide()});document.addEventListener('keydown',e=>{if(!ex.hidden&&e.key==='Escape')hide()});
ex.querySelector('a[href*="wa.me"]').addEventListener('click',hide)}
// 3) welcome-back note when they return on another day without having contacted us
const tw=document.getElementById('wbToast');const now=Date.now(),lastV=Number(get('vxLastVisit')||0);set('vxLastVisit',String(now));
if(tw&&lastV&&now-lastV>6*3600e3&&!acted()&&!sget('vxWB')){sset('vxWB','1');setTimeout(()=>{tw.hidden=false;requestAnimationFrame(()=>tw.classList.add('on'));setTimeout(()=>{tw.classList.remove('on');setTimeout(()=>tw.hidden=true,300)},15000)},4000)}
if(tw)document.getElementById('wbX').addEventListener('click',()=>{tw.classList.remove('on');setTimeout(()=>tw.hidden=true,300)});
})();
/* ---- cookie consent + Google Analytics (loads only after Accept) ---- */
(()=>{const ID=window.VX_GA;if(!ID)return;let st=null;try{st=localStorage.getItem('vxConsent')}catch(e){}
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
let loaded=false;const load=()=>{if(loaded)return;loaded=true;const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);gtag('js',new Date());gtag('config',ID,{anonymize_ip:true});const later=f=>{const go=()=>('requestIdleCallback' in window)?requestIdleCallback(f,{timeout:4000}):setTimeout(f,2500);if(document.readyState==='complete')go();else addEventListener('load',go,{once:true})};later(()=>{const lo=document.createElement('script');lo.async=true;lo.defer=true;lo.src='https://tools.luckyorange.com/core/lo.js?site-id=862a47dd';document.head.appendChild(lo);window.Tawk_API=window.Tawk_API||{};Tawk_API.customStyle={visibility:{desktop:{position:'br',xOffset:20,yOffset:96},mobile:{position:'br',xOffset:12,yOffset:84}}};Tawk_API.onLoad=function(){try{if(window.matchMedia('(min-width:768px)').matches&&!sessionStorage.getItem('vxTkShown')){Tawk_API.hideWidget();setTimeout(function(){Tawk_API.showWidget();try{sessionStorage.setItem('vxTkShown','1')}catch(e){}},30000)}}catch(e){}};window.Tawk_LoadStart=new Date();const tk=document.createElement('script');tk.async=true;tk.src='https://embed.tawk.to/6b2a703250188e43c9b5d5b5/1kaeschsn';tk.charset='UTF-8';tk.setAttribute('crossorigin','*');document.head.appendChild(tk)})};
const bar=document.createElement('div');bar.className='ckbar';bar.setAttribute('role','dialog');bar.setAttribute('aria-label','Cookie choice');bar.hidden=true;
bar.innerHTML='<p>We use analytics cookies to see how visitors use our website so we can improve it. They only run if you accept. <a href="privacy-policy.html">Privacy policy</a></p><div class="ckbtns"><button type="button" class="btn sec" data-ck="no">Reject</button><button type="button" class="btn pri" data-ck="yes">Accept</button></div>';
document.body.appendChild(bar);
const save=v=>{try{localStorage.setItem('vxConsent',v)}catch(e){}bar.hidden=true;if(v==='yes')load();else if(loaded){location.reload()}};
bar.addEventListener('click',e=>{const b=e.target.closest('[data-ck]');if(b)save(b.dataset.ck)});
document.addEventListener('click',e=>{const a=e.target.closest('[data-cookie-settings]');if(a){e.preventDefault();bar.hidden=false}});
if(st==='yes')load();else if(st!=='no')setTimeout(()=>{bar.hidden=false},1200);
// key actions -> GA events (only sent once analytics is loaded)
const ev=(n,p)=>{if(loaded)gtag('event',n,p||{})};
document.addEventListener('click',e=>{const a=e.target.closest('a,button');if(!a)return;const h=a.getAttribute('href')||'';
if(/wa\.me|whatsapp/i.test(h))ev('generate_lead',{method:'whatsapp',link_text:(a.innerText||'').trim().slice(0,60)});
else if(/calendly\.com/.test(h))ev('generate_lead',{method:'calendly'});
else if(/^mailto:/.test(h))ev('generate_lead',{method:'email'});
else if(/fiverr\.com/.test(h))ev('click_fiverr');else if(/upwork\.com/.test(h))ev('click_upwork');else if(/trustpilot\.com/.test(h))ev('click_trustpilot');
else if(/coachli\.co/.test(h))ev('click_tool_buy',{tool:(a.closest('.tlcard')?.querySelector('h3')?.innerText||'').slice(0,80)});
},true);
document.addEventListener('submit',e=>ev('form_submit',{form_id:e.target.id||''}),true);
})();
/* ---- one-time WhatsApp heads-up (new number: WhatsApp shows a "Do you trust this business?" check) ---- */
(()=>{let seen=false;try{seen=localStorage.getItem('vxWaTip')==='1'}catch(e){}
const box=document.createElement('div');box.className='watip';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-labelledby','watipH');
box.innerHTML='<div class="watipbox"><div class="watipic" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="#25D366" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg></div><h3 id="watipH">We’ve moved to a new WhatsApp number</h3><p>You can trust it: this is Vertex Agency’s official number. Because it’s new, WhatsApp may ask <b>“Do you trust this business?”</b> That’s a normal safety check for new business numbers. Tap <b>Continue to chat</b>.</p><p class="watipn">Our official number: <b>+44 7463 058242</b><br><span>Only trust messages from this number.</span><br><span>Vertex Agency · contact@vertexagency.uk</span></p><div class="watipbtns"><button type="button" class="btn sec" data-wt="no">Cancel</button><button type="button" class="btn pri" data-wt="go">Open WhatsApp</button></div></div>';
document.body.appendChild(box);let pending=null;
const close=()=>{box.hidden=true;pending=null};
box.addEventListener('click',e=>{if(e.target===box)close();const b=e.target.closest('[data-wt]');if(!b)return;if(b.dataset.wt==='go'&&pending){try{localStorage.setItem('vxWaTip','1')}catch(_){}seen=true;const u=pending;close();const w=window.open(u,'_blank');if(w){try{w.opener=null}catch(_){}}else location.href=u}else close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)close()});
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="wa.me/447463058242"]');if(!a||e.defaultPrevented)return;e.preventDefault();pending=a.href;box.hidden=false;box.querySelector('[data-wt=go]').focus()});
})();
(function(){
var out=document.getElementById('esgOut');if(!out)return;
var nI=document.getElementById('esgName'),tI=document.getElementById('esgTitle'),bI=document.getElementById('esgBye'),txt=document.getElementById('esgTxt'),ok=document.getElementById('esgOk');
var G='#b8860b';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function html(){
return '<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;color:#141414;border-collapse:collapse;">'
+'<tr><td style="padding:0 0 10px 0;font-size:14px;color:#555555;">'+esc(bI.value)+'</td></tr>'
+'<tr><td style="border-left:3px solid '+G+';padding:2px 0 2px 14px;">'
+'<div style="font-size:16px;font-weight:bold;color:#141414;line-height:1.3;">'+esc(nI.value)+'</div>'
+'<div style="font-size:13px;color:'+G+';font-weight:bold;line-height:1.4;padding-bottom:8px;">'+esc(tI.value)+'</div>'
+'<div style="font-size:15px;font-weight:bold;letter-spacing:2px;color:#141414;line-height:1.2;">VERTEX <span style="color:'+G+';">AGENCY</span></div>'
+'<div style="font-size:12px;color:#777777;padding-bottom:8px;">We help online stores grow sales</div>'
+'<div style="font-size:13px;line-height:1.7;color:#333333;">Website: <a href="https://vertexagency.uk" style="color:'+G+';text-decoration:none;font-weight:bold;">vertexagency.uk</a><br>'
+'Email: <a href="mailto:contact@vertexagency.uk" style="color:#333333;text-decoration:none;">contact@vertexagency.uk</a><br>'
+'WhatsApp: <a href="https://wa.me/447463058242" style="color:#333333;text-decoration:none;">+44 7463 058242</a></div>'
+'<div style="font-size:11.5px;color:#888888;padding-top:6px;">Replies within 60 minutes, 9am&ndash;9pm UK time</div>'
+'</td></tr></table>';
}
function text(){return bI.value+'\n'+nI.value+'\n'+tI.value+'\n\nVertex Agency | We help online stores grow sales\nWebsite: https://vertexagency.uk\nEmail: contact@vertexagency.uk\nWhatsApp: +44 7463 058242\nReplies within 60 minutes, 9am-9pm UK time';}
function render(){out.innerHTML=html();txt.textContent=text();ok.textContent='';}
[nI,tI,bI].forEach(function(i){i.addEventListener('input',render);});
var chips=document.querySelectorAll('.esgc');
chips.forEach(function(c){c.addEventListener('click',function(){nI.value=c.dataset.n;tI.value=c.dataset.t;chips.forEach(function(x){x.setAttribute('aria-pressed',String(x===c));});render();});});
function selCopy(el){var r=document.createRange();r.selectNodeContents(el);var s=getSelection();s.removeAllRanges();s.addRange(r);var done=false;try{done=document.execCommand('copy');}catch(e){}s.removeAllRanges();return done;}
document.getElementById('esgRich').addEventListener('click',function(){
var h=html(),t=text();
if(window.ClipboardItem&&navigator.clipboard&&navigator.clipboard.write){navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([h],{type:'text/html'}),'text/plain':new Blob([t],{type:'text/plain'})})]).then(function(){ok.textContent='Copied! Paste it into your signature settings.';},function(){ok.textContent=selCopy(out)?'Copied! Paste it into your signature settings.':'Press and hold the preview to copy it.';});}
else{ok.textContent=selCopy(out)?'Copied! Paste it into your signature settings.':'Press and hold the preview to copy it.';}
});
document.getElementById('esgPlain').addEventListener('click',function(){
var t=text();
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){ok.textContent='Copied! Now paste it in your phone app: Settings, then Signature.';},function(){ok.textContent=selCopy(txt)?'Copied! Now paste it in your phone app.':'Press and hold the grey box to copy it.';});}
else{ok.textContent=selCopy(txt)?'Copied! Now paste it in your phone app.':'Press and hold the grey box to copy it.';}
});
render();
})();
(function(){
var forms=document.querySelectorAll('form[data-esu]');if(!forms.length)return;
forms.forEach(function(f){
f.addEventListener('submit',function(e){
e.preventDefault();
var em=f.querySelector('input[name=email]'),fn=f.querySelector('input[name=first_name]'),msg=f.querySelector('.esum'),btn=f.querySelector('button');
var email=(em.value||'').trim();
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){msg.className='esum err';msg.textContent='Please enter a valid email address.';em.focus();return;}
btn.disabled=true;msg.className='esum';msg.textContent='Sending...';
var attrs={email:email};if(fn&&fn.value.trim())attrs.first_name=fn.value.trim();
fetch('https://a.klaviyo.com/client/subscriptions/?company_id=X5DZV7',{method:'POST',headers:{'Content-Type':'application/json','revision':'2024-10-15'},body:JSON.stringify({data:{type:'subscription',attributes:{custom_source:'Website: '+(f.dataset.src||''),profile:{data:{type:'profile',attributes:attrs}}},relationships:{list:{data:{type:'list',id:'TX3wQm'}}}}})})
.then(function(r){
if(r.ok){msg.className='esum';msg.innerHTML='Thanks! Please check your inbox and confirm your email. Meanwhile, here is <a href="vertex-store-checklist.pdf" download style="color:#fff">your free checklist (PDF)</a>.';f.querySelector('.esur').style.display='none';btn.style.display='none';try{if(window.gtag)gtag('event','sign_up',{method:'email',source:f.dataset.src||''});}catch(x){}}
else{throw new Error(r.status);}
})
.catch(function(){btn.disabled=false;msg.className='esum err';msg.textContent='Sorry, something went wrong. Please try again, or message us on WhatsApp.';});
});
});
})();
(function(){
var w=document.querySelectorAll('.trustpilot-widget');if(!w.length)return;
var done=false;
function load(){if(done)return;done=true;var s=document.createElement('script');s.src='https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js';s.async=true;s.onload=function(){try{w.forEach(function(e){window.Trustpilot&&window.Trustpilot.loadFromElement(e,true);});}catch(x){}};document.head.appendChild(s);}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){load();io.disconnect();}});},{rootMargin:'400px'});w.forEach(function(e){io.observe(e);});}else{load();}
})();
/* team card: choose portfolio or Upwork */
(function(){document.querySelectorAll('.mprof[data-choose]').forEach(function(a){var m=a.parentNode.querySelector('.mch');if(!m)return;a.addEventListener('click',function(e){e.preventDefault();var open=m.hidden;document.querySelectorAll('.mch').forEach(function(x){x.hidden=true});m.hidden=!open;a.setAttribute('aria-expanded',open?'true':'false');if(open){var f=m.querySelector('a');f&&f.focus()}})});document.addEventListener('click',function(e){if(!e.target.closest('.mhas2'))document.querySelectorAll('.mch').forEach(function(x){x.hidden=true})});document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('.mch').forEach(function(x){x.hidden=true})})})();
/* services filter */
(function(){var t=document.querySelectorAll('.svt');if(!t.length)return;t.forEach(function(b){b.addEventListener('click',function(){var f=b.getAttribute('data-svf');t.forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false')});document.querySelectorAll('.svc[data-svc]').forEach(function(c){c.hidden=!(f==='all'||c.getAttribute('data-svc')===f)})})})})();
/* testimonials carousel */
(function(){var t=document.querySelector('.tstrack');if(!t)return;var c=t.querySelectorAll('.tsc');
function step(){return c.length>1?c[1].offsetLeft-c[0].offsetLeft:t.clientWidth}
function idx(){return Math.round(t.scrollLeft/step())}
function upd(){var i=Math.min(idx(),c.length-1);document.querySelectorAll('.tsds').forEach(function(g){g.querySelectorAll('.tsd').forEach(function(d,k){d.classList.toggle('on',k===i);d.setAttribute('aria-current',k===i?'true':'false')})})}
document.querySelectorAll('.tsa').forEach(function(b){b.addEventListener('click',function(){var d=+b.getAttribute('data-ts'),max=t.scrollWidth-t.clientWidth;var n=t.scrollLeft+d*step();if(n>max+4)n=0;if(n<-4)n=max;t.scrollTo({left:n})})});
document.querySelectorAll('.tsds').forEach(function(g){g.querySelectorAll('.tsd').forEach(function(d,k){d.addEventListener('click',function(){t.scrollTo({left:k*step()})})})});
var r;t.addEventListener('scroll',function(){cancelAnimationFrame(r);r=requestAnimationFrame(upd)},{passive:true});
t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){t.scrollBy({left:step()});e.preventDefault()}if(e.key==='ArrowLeft'){t.scrollBy({left:-step()});e.preventDefault()}});
document.querySelectorAll('.tsm').forEach(function(b){b.addEventListener('click',function(){var q=b.previousElementSibling,o=q.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Show less':'Read full review'})});
})();
/* revenue calculator */
(function(){var f=document.getElementById('clcForm');if(!f)return;
function n(id){var v=parseFloat(document.getElementById(id).value);return isFinite(v)&&v>0?v:0}
function fm(c,x){return c+Math.round(x).toLocaleString('en-GB')}
function upd(){var c=document.getElementById('cCur').value,v=n('cVis'),cr=Math.min(n('cCr'),100),a=n('cAov'),u=parseFloat((f.querySelector('input[name=cUp]:checked')||{}).value||0.5);
var o=v*cr/100,o2=v*Math.min(cr+u,100)/100,r=o*a,r2=o2*a,add=r2-r;
document.getElementById('rNowO').textContent=Math.round(o).toLocaleString('en-GB')+' orders';
document.getElementById('rNowR').textContent=fm(c,r);
document.getElementById('rAddR').textContent='+'+fm(c,add);
document.getElementById('rAddO').textContent='+'+Math.round(o2-o).toLocaleString('en-GB')+' orders';
document.getElementById('rYr').textContent='+'+fm(c,add*12);
document.getElementById('rTxt').textContent='At a '+(Math.round(Math.min(cr+u,100)*100)/100)+'% conversion rate, the same '+Math.round(v).toLocaleString('en-GB')+' visitors would bring about '+Math.round(o2).toLocaleString('en-GB')+' orders a month instead of '+Math.round(o).toLocaleString('en-GB')+'.';}
f.addEventListener('input',upd);f.addEventListener('change',upd);upd();})();
/* portfolio pages: once the page is shown, fetch the remaining pictures in the background so they are ready before you scroll */
(function(){if(!/-portfolio\.html/.test(location.pathname))return;var c=navigator.connection;if(c&&(c.saveData||/2g/.test(c.effectiveType||'')))return;
function warm(){var l=[].slice.call(document.querySelectorAll('img[loading="lazy"]'));var i=0;(function next(){var b=l.slice(i,i+4);i+=4;if(!b.length)return;b.forEach(function(x){x.loading='eager'});setTimeout(next,250)})()}
function go(){'requestIdleCallback' in window?requestIdleCallback(warm,{timeout:1500}):setTimeout(warm,800)}
if(document.readyState==='complete')go();else addEventListener('load',go,{once:true})})();