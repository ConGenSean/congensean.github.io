(()=>{
'use strict';
const root=document.getElementById('wildlife-gallery');if(!root)return;
const PAGE_SIZE=12;
let photos=[];
try{const parsed=JSON.parse(document.getElementById('photos-data').textContent);photos=Array.isArray(parsed)?parsed:[]}catch(e){console.error('Gallery data could not be parsed',e)}
const group=root.querySelector('#photo-group'),loc=root.querySelector('#photo-location'),grid=root.querySelector('#photo-grid'),dialog=root.querySelector('#photo-dialog'),full=root.querySelector('#photo-full'),caption=root.querySelector('#photo-caption'),prev=root.querySelector('#gallery-prev'),next=root.querySelector('#gallery-next'),status=root.querySelector('#gallery-status'),controls=root.querySelector('#gallery-pagination');
let filtered=[],page=0,active=0;
function choices(select,key){[...new Set(photos.map(p=>p[key]).filter(Boolean))].sort().forEach(value=>{const o=document.createElement('option');o.value=value;o.textContent=value;select.append(o)})}
choices(group,'group');choices(loc,'location');
function openPhoto(index){if(!filtered.length)return;active=(index+filtered.length)%filtered.length;const p=filtered[active];full.src=p.full_src||p.src;full.alt=p.alt||p.species||'Wildlife photograph';caption.textContent=[p.species,p.location,p.year].filter(Boolean).join(' · ');if(!dialog.open)dialog.showModal()}
function render(){grid.replaceChildren();const totalPages=Math.ceil(filtered.length/PAGE_SIZE);page=Math.max(0,Math.min(page,Math.max(0,totalPages-1)));const start=page*PAGE_SIZE;const visible=filtered.slice(start,start+PAGE_SIZE);
visible.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.className='photo-tile';b.setAttribute('aria-label','View '+(p.species||'wildlife photograph'));const im=document.createElement('img');im.src=p.thumbnail||p.src;im.alt=p.alt||p.species||'Wildlife photograph';im.loading='lazy';im.decoding='async';const label=document.createElement('span');label.textContent=[p.species,p.location].filter(Boolean).join(' · ');b.append(im,label);b.addEventListener('click',()=>openPhoto(start+i));grid.append(b)});
if(!visible.length){const msg=document.createElement('p');msg.textContent='No photographs match these filters yet.';grid.append(msg)}
controls.hidden=totalPages<=1;prev.disabled=page===0;next.disabled=page>=totalPages-1;status.textContent=filtered.length?`Page ${page+1} of ${totalPages} · ${filtered.length} photographs`:'0 photographs';}
function refilter(){filtered=photos.filter(p=>(group.value==='all'||p.group===group.value)&&(loc.value==='all'||p.location===loc.value));page=0;render()}
function changePage(delta){page+=delta;render();root.querySelector('#gallery-pagination').scrollIntoView({block:'nearest',behavior:'smooth'})}
group.addEventListener('change',refilter);loc.addEventListener('change',refilter);prev.addEventListener('click',()=>changePage(-1));next.addEventListener('click',()=>changePage(1));root.querySelector('#photo-close').addEventListener('click',()=>dialog.close());root.querySelector('#photo-prev').addEventListener('click',()=>openPhoto(active-1));root.querySelector('#photo-next').addEventListener('click',()=>openPhoto(active+1));dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});refilter();
})();
