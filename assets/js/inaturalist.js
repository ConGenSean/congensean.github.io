(()=>{'use strict';const root=document.getElementById('inat-gallery');if(!root)return;
const grid=root.querySelector('#inat-cards'),filter=root.querySelector('#inat-group');let records=[];
try{records=JSON.parse(document.getElementById('inat-data').textContent);if(!Array.isArray(records))records=[]}catch(e){records=[]}
const groups=[...new Set(records.map(x=>x.group||'Other'))].sort();
groups.forEach(group=>{const o=document.createElement('option');o.value=group;o.textContent=group;filter.append(o)});
function add(tag,text,parent,cls){const el=document.createElement(tag);if(cls)el.className=cls;el.textContent=text;parent.append(el);return el}
function render(){grid.replaceChildren();const shown=records.filter(x=>filter.value==='all'||(x.group||'Other')===filter.value);
if(!shown.length){add('p','No observations loaded yet. Configure the iNaturalist username and run the update workflow.',grid);return}
shown.forEach(x=>{const card=document.createElement('article');card.className='inat-card';const a=document.createElement('a');a.href=x.url;a.target='_blank';a.rel='noopener noreferrer';const img=document.createElement('img');img.src=x.image;img.alt='Wildlife observation: '+(x.scientific_name||'unidentified');img.loading='lazy';a.append(img);card.append(a);
const body=document.createElement('div');body.className='inat-body';add('strong',x.common_name||x.scientific_name||'Identification pending',body);if(x.common_name&&x.scientific_name)add('em',x.scientific_name,body);add('small',[x.observed_on,x.place,x.quality_grade?x.quality_grade.replaceAll('_',' '):''].filter(Boolean).join(' · '),body);if(x.photo_attribution)add('small','Photo: '+x.photo_attribution,body,'inat-credit');const link=document.createElement('a');link.href=x.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='View observation ↗';body.append(link);card.append(body);grid.append(card)})}
filter.addEventListener('change',render);render()})();
