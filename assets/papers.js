const search = document.querySelector('#paper-search');
const scope = document.querySelector('#paper-scope');
const sort = document.querySelector('#paper-sort');
const list = document.querySelector('#paper-list');
const count = document.querySelector('#paper-count');
const chapterNames = {chapter4:'Single-person motion',chapter5:'Human–object interaction',chapter6:'Human–human interaction',chapter7:'Human–scene interaction',chapter8:'Datasets & evaluation',chapter9:'Future directions'};
let papers = [];
const esc = value => String(value || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function bibtex(p){ return `@${p.type}{${p.key},\n  title = {${p.title}},\n  author = {${p.authors}},\n  year = {${p.year}}${p.venue ? `,\n  booktitle = {${p.venue}}` : ''}\n}`; }
function render(){
  const q=search.value.trim().toLowerCase();
  let rows=papers.filter(p=>(scope.value==='all'||p.chapters.includes(scope.value)) && (!q||`${p.title} ${p.authors} ${p.venue} ${p.year}`.toLowerCase().includes(q)));
  rows.sort((a,b)=> sort.value==='title'?a.title.localeCompare(b.title):sort.value==='year-asc'?(+a.year||0)-(+b.year||0):(+b.year||0)-(+a.year||0));
  count.textContent=rows.length;
  const groups=new Map();
  for(const p of rows){const y=p.year||'Year unknown'; if(!groups.has(y))groups.set(y,[]);groups.get(y).push(p);}
  list.innerHTML=rows.length?[...groups].map(([year,items])=>`<section class="year-group"><h3>${esc(year)} <small>${items.length}</small></h3>${items.map(p=>`<article class="paper-row"><div class="paper-main"><h4>${esc(p.title)}</h4><p class="paper-meta">${esc(p.authors)}${p.venue?` <span>·</span> ${esc(p.venue)}`:''}</p><div class="paper-tags">${p.chapters.map(c=>`<span>${esc(chapterNames[c]||c)}</span>`).join('')}</div></div><button class="bib-button" data-key="${esc(p.key)}" type="button">Copy BibTeX</button></article>`).join('')}</section>`).join(''):'<p class="empty">No matching papers.</p>';
  list.querySelectorAll('.bib-button').forEach(btn=>btn.addEventListener('click',async()=>{const p=papers.find(x=>x.key===btn.dataset.key);try{await navigator.clipboard.writeText(bibtex(p));btn.textContent='Copied';setTimeout(()=>btn.textContent='Copy BibTeX',1200)}catch{btn.textContent='Copy unavailable';setTimeout(()=>btn.textContent='Copy BibTeX',1600)}}));
}
fetch('papers.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{papers=data;render()}).catch(()=>{count.textContent='0';list.innerHTML='<p class="empty">Could not load the paper list.</p>'});
[search,scope,sort].forEach(el=>el.addEventListener(el===search?'input':'change',render));
