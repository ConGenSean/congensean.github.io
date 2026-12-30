(()=>{'use strict';
const root=document.getElementById('species-gallery');if(!root)return;
const PAGE_SIZE = 4;
const grid=root.querySelector('#species-grid'),nav=root.querySelector('#species-pagination'),prev=root.querySelector('#species-prev'),next=root.querySelector('#species-next'),status=root.querySelector('#species-status');
let entries=[];let page=0;
try{const parsed=JSON.parse(document.getElementById('species-data').textContent);entries=Array.isArray(parsed)?parsed:[]}catch(e){console.error('Species data could not be parsed',e)}
function text(tag,value,parent,className){const el=document.createElement(tag);if(className)el.className=className;el.textContent=value||'';parent.append(el);return el}
function safeLink(url){try{const u=new URL(url,window.location.origin);return ['http:','https:'].includes(u.protocol)?u.href:null}catch(e){return null}}
function render(){grid.replaceChildren();const total=Math.ceil(entries.length/PAGE_SIZE);page=Math.min(page,Math.max(total-1,0));entries.slice(page*PAGE_SIZE,(page+1)*PAGE_SIZE).forEach(species=>{
const card=document.createElement('article');card.className='species-card';
if(species.image){const figure=document.createElement('figure');figure.className='species-figure';const img=document.createElement('img');img.src=species.image;img.alt=species.alt||('Photograph of '+(species.common_name||species.scientific_name||'study species'));img.loading='lazy';img.decoding='async';figure.append(img);if(species.credit){const caption=document.createElement('figcaption');caption.append(document.createTextNode('Image: '+species.credit));const creditLink=safeLink(species.credit_url);if(creditLink){caption.append(document.createTextNode(' · '));const a=document.createElement('a');a.href=creditLink;a.textContent='Source / licence ↗';a.target='_blank';a.rel='noopener noreferrer';caption.append(a)}figure.append(caption)}card.append(figure)}
const body=document.createElement('div');body.className='species-card-body';text('h3',species.common_name||species.label||species.scientific_name||species.name||'Study species',body);const scientific=species.scientific_name||species.name;if(scientific)text('em',scientific,body,'species-scientific');text('p',species.description||'Research description to be added.',body);
const href=safeLink(species.link);if(href){const a=document.createElement('a');a.href=href;a.textContent=species.link_label||'Explore related research →';if(new URL(href).origin!==window.location.origin){a.target='_blank';a.rel='noopener noreferrer'}body.append(a)}card.append(body);grid.append(card)});
if(!entries.length)text('p','Species profiles will appear here once added to _data/species.json.',grid);
nav.hidden=total<=1;prev.disabled=page===0;next.disabled=page>=total-1;status.textContent=entries.length?`Page ${page+1} of ${total} · ${entries.length} species`:'0 species';}
prev.addEventListener('click',()=>{if(page>0){page--;render();grid.scrollIntoView({behavior:'smooth',block:'start'})}});next.addEventListener('click',()=>{if((page+1)*PAGE_SIZE<entries.length){page++;render();grid.scrollIntoView({behavior:'smooth',block:'start'})}});render();
})();
