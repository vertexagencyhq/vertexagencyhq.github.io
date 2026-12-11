/* ===== VERTEX AGENCY SITE SETTINGS — edit these values ===== */
const VERTEX_CONFIG={
  whatsapp:'447463058242',
  instagram:{url:'https://www.instagram.com/vertexag12',label:'@vertexag12'},
  tiktok:{url:'https://tiktok.com/@lithoraagency0',label:'@lithoraagency0'},
  holidayOffer:{
    active:true,          // set to false to hide the offer everywhere on the site
    endDate:''            // optional, e.g. '2027-01-06'. After this date the offer hides itself.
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

/* lightbox */
const lb=document.getElementById('lb');
if(lb){
  const im=document.getElementById('lbimg'),x=document.getElementById('lbx');let last=null;
  const close=()=>{lb.classList.remove('open');document.body.style.overflow='';if(last)last.focus()};
  document.querySelectorAll('button.media').forEach(s=>s.addEventListener('click',()=>{last=s;const i=s.querySelector('img');im.src=i.src;im.alt=i.alt;lb.classList.add('open');document.body.style.overflow='hidden';x.focus()}));
  x.addEventListener('click',close);lb.addEventListener('click',e=>{if(e.target===lb)close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lb.classList.contains('open'))close()});
}

/* project brief -> WhatsApp */
const bf=document.getElementById('brief');
if(bf){
  const bs=document.getElementById('bSend');
  const upd=()=>{const v=id=>document.getElementById(id).value.trim();const n=v('bName');
    let t='Hi Vertex Agency'+(n?', my name is '+n:'')+'.\nBusiness type: '+v('bType')+'\nMain goal: '+v('bGoal');
    if(v('bMsg'))t+='\n\n'+v('bMsg');bs.href=WA+'?text='+encodeURIComponent(t)};
  bf.addEventListener('input',upd);bf.addEventListener('change',upd);bf.addEventListener('submit',e=>e.preventDefault());upd();
}

/* hero grid lines */
const g=document.getElementById('hgrid');
if(g){let s='';for(let x=0;x<=520;x+=52)s+='<line x1="'+x+'" y1="0" x2="'+x+'" y2="470"/>';for(let y=14;y<=470;y+=52)s+='<line x1="0" y1="'+y+'" x2="520" y2="'+y+'"/>';g.innerHTML=s}

document.querySelectorAll('[data-year]').forEach(e=>e.textContent=today.getFullYear());
}
