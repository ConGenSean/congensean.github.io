(()=>{'use strict';
const root=document.getElementById('inat-gallery');if(!root)return;
const PAGE_SIZE=12;
const grid=root.querySelector('#inat-cards'),filter=root.querySelector('#inat-group'),pagination=root.querySelector('#inat-pagination'),prev=root.querySelector('#inat-prev'),next=root.querySelector('#inat-next'),status=root.querySelector('#inat-status');
let records=[],page=0;
try{const parsed=JSON.parse(document.getElementById('inat-data').textContent);records=Array.isArray(parsed)?parsed:[]}catch(e){console.error('Invalid iNaturalist data',e)}
const groups=[...new Set(records.map(x=>x.group||'Other'))].sort();
groups.forEach(group=>{const o=document.createElement('option');o.value=group;o.textContent=group;filter.append(o)});
function add(tag,text,parent,cls){const el=document.createElement(tag);if(cls)el.className=cls;el.textContent=text||'';parent.append(el);return el}
function filtered(){return records.filter(x=>filter.value==='all'||(x.group||'Other')===filter.value)}
function render(){const results=filtered(),totalPages=Math.ceil(results.length/PAGE_SIZE);page=Math.max(0,Math.min(page,Math.max(0,totalPages-1)));grid.replaceChildren();
results.slice(page*PAGE_SIZE,(page+1)*PAGE_SIZE).forEach(x=>{const card=document.createElement('article');card.className='inat-card';const a=document.createElement('a');a.href=x.url;a.target='_blank';a.rel='noopener noreferrer';const img=document.createElement('img');img.src=x.image;img.alt='Wildlife observation: '+(x.scientific_name||'unidentified');img.loading='lazy';img.decoding='async';a.append(img);card.append(a);
const body=document.createElement('div');body.className='inat-body';add('strong',x.common_name||x.scientific_name||'Identification pending',body);if(x.common_name&&x.scientific_name)add('em',x.scientific_name,body);add('small',[x.observed_on,x.place,x.quality_grade?x.quality_grade.replaceAll('_',' '):''].filter(Boolean).join(' · '),body);if(x.photo_attribution)add('small','Photo: '+x.photo_attribution,body,'inat-credit');const link=document.createElement('a');link.href=x.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='View observation ↗';body.append(link);card.append(body);grid.append(card)});
if(!results.length)add('p','No observations loaded yet, or none match this filter.',grid);
pagination.hidden=totalPages<=1;prev.disabled=page===0;next.disabled=page>=totalPages-1;status.textContent=results.length?`Page ${page+1} of ${totalPages} · ${results.length} observations`:'0 observations';}
filter.addEventListener('change',()=>{page=0;render()});prev.addEventListener('click',()=>{if(page>0){page--;render();grid.scrollIntoView({behavior:'smooth',block:'start'})}});next.addEventListener('click',()=>{if((page+1)*PAGE_SIZE<filtered().length){page++;render();grid.scrollIntoView({behavior:'smooth',block:'start'})}});render();
})();
