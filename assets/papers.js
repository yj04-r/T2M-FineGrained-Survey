const search = document.querySelector('#paper-search');
const scope = document.querySelector('#paper-scope');
const sort = document.querySelector('#paper-sort');
const list = document.querySelector('#paper-list');
const count = document.querySelector('#paper-count');
const yearNav = document.querySelector('#year-nav');

const chapterNames = {
  chapter4: 'Single-person motion',
  chapter5: 'Human–object interaction',
  chapter6: 'Human–human interaction',
  chapter7: 'Human–scene interaction',
  chapter8: 'Human-mix interaction',
  chapter9: 'Datasets & evaluation'
};

let papers = [];
const esc = value => String(value || '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

const icon = name => {
  const paths = {
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h3"/>',
    stats: '<path d="M4 19V5M4 19h16"/><path d="M7 15l4-4 3 2 5-7"/>',
    moon: '<path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>'
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
};

function bibtex(paper) {
  const venue = displayVenue(paper);
  const type = paper.type === 'misc' && /transactions|journal|sensors/i.test(venue) ? 'article' : paper.type === 'misc' && /cvpr|iccv|eccv|iclr|neurips|aaai|siggraph|icml|icmr|acm mm/i.test(venue) ? 'inproceedings' : paper.type;
  const fields = [
    `title = {${paper.title}}`,
    `author = {${paper.authors}}`,
    `year = {${paper.year}}`
  ];
  if (venue) fields.push(`${type === 'article' ? 'journal' : 'booktitle'} = {${venue}}`);
  if (paper.paper) fields.push(`url = {${paper.paper}}`);
  return `@${type}{${paper.key},\n  ${fields.join(',\n  ')}\n}`;
}

function displayAuthors(author) {
  return String(author || '').split(/\s+and\s+/i).map(name => {
    const parts = name.trim().split(/,\s*/);
    return parts.length > 1 ? `${parts.slice(1).join(' ')} ${parts[0]}` : name.trim();
  }).join(', ');
}

function paperType(paper) {
  const venue = displayVenue(paper).toLowerCase();
  if (paper.type === 'article' || /journal|transactions/.test(venue)) return 'JOURNAL';
  if (paper.type === 'inproceedings' || /cvpr|iccv|eccv|iclr|neurips|aaai|siggraph|icml|acm mm/.test(venue)) return 'CONFERENCE';
  return 'PAPER';
}

function displayVenue(paper) {
  if (paper.venue) return paper.venue;
  const url = paper.paper || '';
  let match = url.match(/openaccess\.thecvf\.com\/content\/(CVPR|ICCV)(\d{4})(W)?/i);
  if (match) return `${match[1].toUpperCase()}${match[3] ? ' Workshop' : ''} ${match[2]}`;
  match = url.match(/ojs\.aaai\.org\/index\.php\/AAAI/i);
  if (match) return `AAAI ${paper.year}`;
  match = url.match(/proceedings\.iclr\.cc\/paper_files\/paper\/(\d{4})/i);
  if (match) return `ICLR ${match[1]}`;
  match = url.match(/proceedings\.neurips\.cc\/paper_files\/paper\/(\d{4})/i);
  if (match) return `NeurIPS ${match[1]}`;
  match = url.match(/mlanthology\.org\/(eccv|iccv)\/(\d{4})/i);
  if (match) return `${match[1].toUpperCase()} ${match[2]}`;
  if (/doi\.org\/10\.1109\/TVCG/i.test(url)) return 'IEEE Transactions on Visualization and Computer Graphics';
  if (/dl\.acm\.org\/doi/i.test(url)) return 'ACM Multimedia';
  if (/arxiv\.org\/abs\//i.test(url)) return 'arXiv';
  return '';
}

function paperTags(paper) {
  const tags = (paper.chapters || []).map(chapter => chapterNames[chapter] || chapter);
  const text = `${paper.title} ${paper.comment || ''}`.toLowerCase();
  const methods = [
    [/diffusion/, 'Diffusion'],
    [/autoregressive/, 'Autoregressive'],
    [/\btransformer\b/, 'Transformer'],
    [/\bmamba\b/, 'Mamba'],
    [/dataset|benchmark/, 'Dataset'],
    [/contact|penetration/, 'Contact'],
    [/physics|physically|physical/, 'Physics'],
    [/music|dance|choreograph/, 'Music & dance'],
    [/editing|edit(?:s|ing)? motion/, 'Motion editing']
  ];
  methods.forEach(([pattern, label]) => {
    if (pattern.test(text) && !tags.includes(label)) tags.push(label);
  });
  return tags.slice(0, 6);
}

function tagTone(paper, tag) {
  const chapter = (paper.chapters || []).find(key => chapterNames[key] === tag);
  if (chapter) return `tag-${({ chapter4: 'solo', chapter5: 'object', chapter6: 'people', chapter7: 'scene', chapter8: 'mix', chapter9: 'data' })[chapter]}`;
  if (/dataset/i.test(tag)) return 'tag-data';
  if (/contact|physics/i.test(tag)) return 'tag-contact';
  if (/music|dance/i.test(tag)) return 'tag-music';
  return 'tag-method';
}

const paperId = key => `paper-${String(key).replace(/[^a-zA-Z0-9_-]/g, '-')}`;

function paperLinkLabel(url) {
  if (/\.pdf(?:$|\?)/i.test(url)) return 'PDF';
  if (/arxiv\.org\/abs\//i.test(url)) return 'Abstract';
  return 'Paper';
}

function selectedPapers() {
  const query = search.value.trim().toLowerCase();
  const rows = papers.filter(paper =>
    (scope.value === 'all' || (paper.chapters || []).includes(scope.value)) &&
    (!query || `${paper.title} ${paper.authors} ${displayVenue(paper)} ${paper.year} ${paper.comment || ''} ${paperTags(paper).join(' ')}`.toLowerCase().includes(query))
  );
  rows.sort((a, b) => {
    if (sort.value === 'title') return a.title.localeCompare(b.title);
    return sort.value === 'year-asc'
      ? (+a.year || 9999) - (+b.year || 9999)
      : (+b.year || -1) - (+a.year || -1);
  });
  return rows;
}

function render() {
  const rows = selectedPapers();
  count.textContent = rows.length;

  const groups = new Map();
  rows.forEach(paper => {
    const year = paper.year || 'Year unknown';
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year).push(paper);
  });
  const ordered = [...groups].sort(([a], [b]) => {
    if (a === 'Year unknown') return 1;
    if (b === 'Year unknown') return -1;
    return sort.value === 'year-asc' ? a - b : b - a;
  });
  const yearId = year => `year-${String(year).replace(/\s/g, '-')}`;

  yearNav.innerHTML = ordered.map(([year, items]) =>
    `<div class="year-nav-group"><h3><a href="#${yearId(year)}">${esc(year)} <span>${items.length}</span></a></h3>${items.map(paper =>
      `<a class="year-nav-paper" href="#${paperId(paper.key)}">${esc(paper.title)}</a>`
    ).join('')}</div>`
  ).join('');

  list.innerHTML = ordered.length ? ordered.map(([year, items]) =>
    `<section class="year-group" id="${yearId(year)}">
      <h3>${esc(year)} <small>${items.length}</small></h3>
      ${items.map((paper, index) => {
        const tags = paperTags(paper).map((tag, tagIndex) =>
          `<span class="paper-tag ${tagTone(paper, tag)}${tagIndex === 0 ? ' paper-topic' : ''}">${esc(tag)}</span>`
        ).join('');
        const chapterClass = (paper.chapters || [])[0] || 'other';
        const links = [
          paper.code ? `<a class="paper-link code-link" href="${esc(paper.code)}" target="_blank" rel="noreferrer">Code</a>` : '',
          paper.paper ? `<a class="paper-link ${paperLinkLabel(paper.paper).toLowerCase()}-link" href="${esc(paper.paper)}" target="_blank" rel="noreferrer">${paperLinkLabel(paper.paper)}</a>` : '',
          paper.project ? `<a class="paper-link project-link" href="${esc(paper.project)}" target="_blank" rel="noreferrer">Project</a>` : ''
        ].join('');
        return `<article class="paper-row chapter-${esc(chapterClass)}" id="${paperId(paper.key)}">
          <div class="paper-index"><span class="index-number">${String(index + 1).padStart(2, '0')}</span><span class="paper-kind ${paperType(paper).toLowerCase()}">${paperType(paper)}</span></div>
          <div class="paper-main">
            <h4>${esc(paper.title)}</h4>
            <p class="paper-meta">${esc(displayAuthors(paper.authors))}${displayVenue(paper) ? ` <span aria-hidden="true">·</span> ${esc(displayVenue(paper))}` : ''}</p>
            <div class="paper-tags">${tags}</div>
            ${paper.comment ? `<div class="paper-comment"><div class="comment-head"><span>Survey note</span><button class="expand-comment" type="button" aria-expanded="false">Expand</button></div><p class="comment-text">${esc(paper.comment)}</p></div>` : ''}
          </div>
          <div class="paper-actions"><button class="bib-button" data-key="${esc(paper.key)}" type="button">${icon('copy')}Bib</button>${links}</div>
        </article>`;
      }).join('')}
    </section>`
  ).join('') : '<p class="empty">No matching papers.</p>';

  list.querySelectorAll('.bib-button').forEach(button => button.addEventListener('click', () => {
    const paper = papers.find(item => item.key === button.dataset.key);
    if (paper) copyText(bibtex(paper), button);
  }));
  list.querySelectorAll('.expand-comment').forEach(button => button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    button.closest('.paper-comment').classList.toggle('expanded', !expanded);
    button.textContent = expanded ? 'Expand' : 'Collapse';
  }));
}

async function copyText(text, button) {
  const original = button.innerHTML;
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = 'Copied';
  } catch {
    button.textContent = 'Unavailable';
  }
  setTimeout(() => { button.innerHTML = original; }, 1200);
}

document.querySelector('#copy-all').addEventListener('click', event =>
  copyText(selectedPapers().map(bibtex).join('\n\n'), event.currentTarget)
);

document.querySelector('#toggle-stats').addEventListener('click', () => {
  const panel = document.querySelector('#stats-panel');
  panel.hidden = !panel.hidden;
  document.querySelector('#toggle-stats').setAttribute('aria-expanded', String(!panel.hidden));
  if (panel.hidden) return;
  const years = {};
  selectedPapers().forEach(paper => {
    const year = paper.year || 'Unknown';
    years[year] = (years[year] || 0) + 1;
  });
  const maximum = Math.max(1, ...Object.values(years));
  panel.innerHTML = '<strong>Papers by year</strong><div class="stats-bars">' +
    Object.entries(years).sort(([a], [b]) => a.localeCompare(b)).map(([year, total]) =>
      `<div><span>${esc(year)}</span><meter min="0" max="${maximum}" value="${total}"></meter><b>${total}</b></div>`
    ).join('') + '</div>';
});

const themeButton = document.querySelector('#toggle-theme');
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.innerHTML = icon(theme === 'dark' ? 'sun' : 'moon');
  themeButton.setAttribute('aria-label', theme === 'dark' ? 'Use light theme' : 'Use dark theme');
}
setTheme('light');
themeButton.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
});

fetch('papers.json').then(response => {
  if (!response.ok) throw new Error('Could not load papers');
  return response.json();
}).then(data => {
  papers = data;
  render();
}).catch(() => {
  count.textContent = '0';
  list.innerHTML = '<p class="empty">Could not load the paper list.</p>';
});

[search, scope, sort].forEach(element =>
  element.addEventListener(element === search ? 'input' : 'change', render)
);

