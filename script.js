/* ================================================================
   Small component functions, composed at the bottom — same
   pattern as the rest of the NeuroFive submission.
   ================================================================ */

const icon = (paths, size=18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
const ICONS = {
  mark: `<svg width="22" height="22" viewBox="0 0 30 30" fill="none">
    <circle cx="15" cy="6" r="2.4" fill="#29C7B8"/><circle cx="6" cy="14" r="2.4" fill="#29C7B8"/>
    <circle cx="24" cy="14" r="2.4" fill="#29C7B8"/><circle cx="10" cy="24" r="2.4" fill="#29C7B8"/>
    <circle cx="20" cy="24" r="2.4" fill="#29C7B8"/>
    <path d="M15 6L6 14M15 6L24 14M6 14L10 24M24 14L20 24M10 24L20 24M6 14L24 14" stroke="#29C7B8" stroke-width="1.1" opacity="0.55"/>
  </svg>`,
  search: icon(`<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>`),
  star: icon(`<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21.1 7 14.2l-5-4.9 6.9-1z"/>`,15),
  fork: icon(`<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="12" cy="19" r="2.2"/><path d="M6 8.2V11a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V8.2M12 14v3"/>`,15),
  external: icon(`<path d="M14 5h5v5"/><path d="M19 5l-8.5 8.5"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>`,14),
  warn: icon(`<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L2.5 18a1.6 1.6 0 0 0 1.4 2.5h16.2a1.6 1.6 0 0 0 1.4-2.5L13.7 3.9a1.6 1.6 0 0 0-2.8 0z"/>`,24),
  empty: icon(`<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/><path d="M8 11h6"/>`,24)
};

const TRACKS = [
  { id:'all',   label:'All tracks',        topic:null },
  { id:'ml',    label:'Machine Learning',  topic:'machine-learning' },
  { id:'genai', label:'Generative AI',     topic:'llm' },
  { id:'web',   label:'Web Development',   topic:'web-development' },
  { id:'data',  label:'Data Science',      topic:'data-science' },
  { id:'cloud', label:'Cloud Computing',   topic:'cloud-native' },
  { id:'cyber', label:'Cybersecurity',     topic:'cybersecurity' }
];

function Header(){
  return `
  <header class="top">
    <div class="wrap">
      <div class="brand">${ICONS.mark}NeuroFive Solutions</div>
      <span class="eyebrow">Consume a public API</span>
      <h1>Track Explorer</h1>
      <p class="top-lede">Live, open-source projects pulled from the GitHub REST API — search freely, or jump into one of our six training tracks.</p>
    </div>
  </header>
  <div class="controls">
    <div class="wrap">
      <div class="search-row">
        <div class="search-box">
          ${ICONS.search}
          <input id="searchInput" type="text" placeholder="Search repositories, e.g. “react dashboard”" aria-label="Search repositories">
        </div>
      </div>
      <div class="chip-row" id="chipRow">
        ${TRACKS.map(t => `<button class="chip ${t.id==='all'?'active':''}" data-track="${t.id}">${t.label}</button>`).join('')}
      </div>
    </div>
  </div>`;
}

function SkeletonGrid(count=6){
  const card = `
    <div class="skel-card">
      <div class="skel-head"><div class="skel-bar skel-avatar"></div><div class="skel-bar skel-title"></div></div>
      <div class="skel-bar skel-line"></div>
      <div class="skel-bar skel-line short"></div>
    </div>`;
  return `<div class="grid">${card.repeat(count)}</div>`;
}

function RepoCard(r){
  const desc = r.description ? r.description.replace(/</g,'&lt;') : 'No description provided.';
  return `
  <div class="repo-card">
    <div class="repo-head">
      <img src="${r.owner.avatar_url}" alt="${r.owner.login}" loading="lazy">
      <div style="min-width:0;">
        <div class="repo-name">${r.name}</div>
        <div class="repo-owner">${r.owner.login}</div>
      </div>
    </div>
    <p class="repo-desc">${desc}</p>
    <div class="repo-meta">
      <span>${ICONS.star}&nbsp;${r.stargazers_count.toLocaleString()}</span>
      <span>${ICONS.fork}&nbsp;${r.forks_count.toLocaleString()}</span>
      ${r.language ? `<span><span class="dot"></span>${r.language}</span>` : ''}
    </div>
    <a class="repo-link" href="${r.html_url}" target="_blank" rel="noopener noreferrer">View on GitHub ${ICONS.external}</a>
  </div>`;
}

function StatePanel({type, title, desc, showRetry}){
  return `
  <div class="grid"><div class="state-panel ${type==='error'?'error':''}">
    <div class="state-icon">${type==='error' ? ICONS.warn : ICONS.empty}</div>
    <div class="state-title">${title}</div>
    <div class="state-desc">${desc}</div>
    ${showRetry ? `<button class="retry-btn" id="retryBtn">Try again</button>` : ''}
  </div></div>`;
}

function Footer(){
  return `
  <footer>
    <div class="wrap">Built for NeuroFive Solutions — Week 1, Full Stack Web Development · Data via the <a href="https://docs.github.com/en/rest" target="_blank" rel="noopener noreferrer">GitHub REST API</a></div>
  </footer>`;
}

/* ---------------- APP SHELL ---------------- */
document.getElementById('app').innerHTML = `
  ${Header()}
  <section class="results-section">
    <div class="wrap">
      <div class="status-line" id="statusLine"></div>
      <div id="resultsMount">${SkeletonGrid()}</div>
    </div>
  </section>
  ${Footer()}
`;

/* ---------------- STATE + DATA FETCHING ---------------- */
let activeTrack = 'all';
let searchTerm = '';
let debounceHandle = null;
let inFlightController = null;

const resultsMount = document.getElementById('resultsMount');
const statusLine = document.getElementById('statusLine');
const searchInput = document.getElementById('searchInput');
const chipRow = document.getElementById('chipRow');

function buildQuery(){
  const track = TRACKS.find(t => t.id === activeTrack);
  const parts = [];
  if (searchTerm.trim()) parts.push(searchTerm.trim());
  if (track && track.topic) parts.push(`topic:${track.topic}`);
  if (parts.length === 0) parts.push('stars:>20000'); // sensible default so the grid is never empty on load
  return parts.join(' ');
}

async function loadRepos(){
  if (inFlightController) inFlightController.abort();
  inFlightController = new AbortController();

  resultsMount.innerHTML = SkeletonGrid();
  statusLine.textContent = 'Fetching live results from GitHub…';

  const query = buildQuery();
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=12`;

  try {
    const res = await fetch(url, {
      signal: inFlightController.signal,
      headers: { 'Accept': 'application/vnd.github+json' }
    });

    if (!res.ok) {
      if (res.status === 403) {
        throw new Error('RATE_LIMIT');
      }
      throw new Error('HTTP_' + res.status);
    }

    const data = await res.json();
    const items = data.items || [];

    if (items.length === 0) {
      resultsMount.innerHTML = StatePanel({
        type:'empty', title:'No repositories found',
        desc:'Try a different search term, or pick another track — some combinations are just too specific.'
      });
      statusLine.textContent = 'No results for this search.';
      return;
    }

    resultsMount.innerHTML = `<div class="grid">${items.map(RepoCard).join('')}</div>`;
    statusLine.textContent = `Showing ${items.length} of ${data.total_count.toLocaleString()} matching repositories.`;

  } catch (err) {
    if (err.name === 'AbortError') return; // superseded by a newer request, ignore
    let title = 'Something went wrong';
    let desc = "We couldn't reach GitHub just now. Check your connection and try again.";
    if (err.message === 'RATE_LIMIT') {
      title = 'GitHub asked us to slow down';
      desc = "We've hit GitHub's public rate limit for unauthenticated requests. Wait a minute and try again.";
    } else if (err.message && err.message.startsWith('HTTP_')) {
      desc = `GitHub returned an error (${err.message.replace('HTTP_','status ')}). Please try again shortly.`;
    }
    resultsMount.innerHTML = StatePanel({ type:'error', title, desc, showRetry:true });
    statusLine.textContent = 'Request failed.';
    const retryBtn = document.getElementById('retryBtn');
    if (retryBtn) retryBtn.addEventListener('click', loadRepos);
  }
}

// Search input — debounced so we don't blow past GitHub's rate limit
searchInput.addEventListener('input', (e) => {
  searchTerm = e.target.value;
  clearTimeout(debounceHandle);
  debounceHandle = setTimeout(loadRepos, 550);
});

// Track filter chips
chipRow.addEventListener('click', (e) => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  activeTrack = btn.dataset.track;
  chipRow.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c === btn));
  loadRepos();
});

// Initial load
loadRepos();