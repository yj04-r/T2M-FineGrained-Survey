const search=document.querySelector('#paper-search'), scope=document.querySelector('#paper-scope'), sort=document.querySelector('#paper-sort');
const list=document.querySelector('#paper-list'), count=document.querySelector('#paper-count'), yearNav=document.querySelector('#year-nav');
const chapterNames={chapter4:'Single-person motion',chapter5:'Human–object interaction',chapter6:'Human–human interaction',chapter7:'Human–scene interaction',chapter8:'Datasets & evaluation',chapter9:'Future directions'};
let papers=[];
const esc=v=>String(v||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bibtex=p=>`@${p.type}{${p.key},\n  title = {${p.title}},\n  author = {${p.authors}},\n  year = {${p.year}}${p.venue?`,\n  booktitle = {${p.venue}}`:''}\n}`;
function selected(){const q=search.value.trim().toLowerCase();const arr=papers.filter(p=>(scope.value==='all'||p.chapters.includes(scope.value))&&(!q||`${p.title} ${p.authors} ${p.venue} ${p.year}`.toLowerCase().includes(q)));arr.sort((a,b)=>sort.value==='title'?a.title.localeCompare(b.title):sort.value==='year-asc'?(+a.year||0)-(+b.year||0):(+b.year||0)-(+a.year||0));return arr;}
function render(){
 const rows=selected();count.textContent=rows.length;
 const groups=new Map();for(const p of rows){const y=p.year||'Year unknown';if(!groups.has(y))groups.set(y,[]);groups.get(y).push(p)}
 const ordered=[...groups].sort(([a],[b])=>{if(a==='Year unknown')return 1;if(b==='Year unknown')return -1;return sort.value==='year-asc'?a-b:b-a});
 yearNav.innerHTML='<h3>Year</h3>'+ordered.map(([y,items])=>`<a href="#year-${esc(y).replace(/\s/g,'-')}">${esc(y)} <span>${items.length}</span></a>`).join('');
 list.innerHTML=ordered.length?ordered.map(([year,items])=>`<section class="year-group" id="year-${esc(year).replace(/\s/g,'-')}"><h3>${esc(year)} <small>${items.length}</small></h3>${items.map(p=>`<article class="paper-row"><div class="paper-year">${esc(p.year||'—')}<small>${p.type==='article'?'JOURNAL':p.type==='inproceedings'?'CONFERENCE':'PAPER'}</small></div><div class="paper-main"><h4>${esc(p.title)}</h4><p class="paper-meta">${esc(p.authors)}${p.venue?` <span>·</span> ${esc(p.venue)}`:''}</p><div class="paper-tags">${p.chapters.map(c=>`<span>${esc(chapterNames[c]||c)}</span>`).join('')}</div></div><button class="bib-button" data-key="${esc(p.key)}" type="button">Bib</button></article>`).join('')}</section>`).join(''):'<p class="empty">No matching papers.</p>';
 list.querySelectorAll('.bib-button').forEach(btn=>btn.addEventListener('click',()=>copyText(bibtex(papers.find(p=>p.key===btn.dataset.key)),btn)));
}
async function copyText(text,button){try{await navigator.clipboard.writeText(text);const old=button.textContent;button.textContent='Copied';setTimeout(()=>button.textContent=old,1100)}catch{button.textContent='Unavailable';setTimeout(()=>button.textContent='Bib',1300)}}
document.querySelector('#copy-all').addEventListener('click',e=>copyText(selected().map(bibtex).join('\n\n'),e.currentTarget));
document.querySelector('#toggle-stats').addEventListener('click',()=>{const panel=document.querySelector('#stats-panel');panel.hidden=!panel.hidden;if(!panel.hidden){const rows=selected(), years={};rows.forEach(p=>years[p.year||'Unknown']=(years[p.year||'Unknown']||0)+1);panel.innerHTML='<strong>Papers by year</strong><div class="stats-bars">'+Object.entries(years).sort(([a],[b])=>a.localeCompare(b)).map(([y,n])=>`<div><span>${esc(y)}</span><meter min="0" max="${Math.max(...Object.values(years))}" value="${n}"></meter><b>${n}</b></div>`).join('')+'</div>'}});
fetch('papers.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{papers=d;render()}).catch(()=>{count.textContent='0';list.innerHTML='<p class="empty">Could not load the paper list.</p>'});
[search,scope,sort].forEach(el=>el.addEventListener(el===search?'input':'change',render));
