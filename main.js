'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const icon = id => '<svg aria-hidden="true"><use href="#' + id + '"/></svg>';
const gh = 'https://github.com/hadi-mostafa-27/';
const doi = 'https://doi.org/10.1109/ICONET71383.2026.';
const menu = $('.menu'), nav = $('#nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('header')) setMenu(false);
});
const links = $$('nav a'), sections = links.map(a => $(a.hash));
let active;
function updateNavigation() {
  const boundary = Math.min(innerHeight * .32, 260);
  const current = sections.filter(s => s.getBoundingClientRect().top < boundary).pop() || sections[0];
  if (active === current) return;
  active = current;
  links.forEach(a => a.hash === '#' + active.id
    ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', updateNavigation, {passive:true});
addEventListener('resize', updateNavigation);
updateNavigation();
$('#year').textContent = new Date().getFullYear();

// Project cards and the searchable index use the same entries.
const photos = {
  federated:['federated'], engage:['engage'], signbridge:['signbridge'], drive:['drive'],
  'digital-twin':['twin'], medxfer:['medxfer'], emo:['emo'], door:['door'],
  visulang:['visulang'], faces:['faces'], sift:['sift','sift-keypoints'], flow:['flow','flow-dense'],
  access:['access','access-switches'], sorting:['sorting','sort-bogo']
};
function cover(p) {
  if (p.image || p.detailImage) return p.image || p.detailImage;
  if (['emo','medblock','cognicheck','simulator'].includes(p.id)) return p.id;
  return 'projects/' + photos[p.id][0];
}
const liProjects = 'https://www.linkedin.com/in/hadi-mostafa-a97bb6365/details/projects/';
const features = $('#features'), archive = $('#archive'), toggle = $('#all-work');
const filters = $('#filters'), query = $('#query'), results = $('#results');
const plus = '<span class="more">' + icon('plus') + '</span>';
features.innerHTML = projects.filter(p => p.image).map((p,i) => `
  <button type="button" class="card" data-project="${p.id}" aria-haspopup="dialog">
    <span class="preview"><img src="assets/${p.image}.webp" width="1672" height="941" alt="" loading="${i < 2 ? 'eager' : 'lazy'}"></span>
    <span class="card-bottom"><span class="card-name">${p.name}</span>${plus}</span>
    <span class="summary">${p.summary}</span>
  </button>`).join('');
let selected = 'All';
filters.innerHTML = ['All', ...new Set(projects.map(p => p.topic))].map(topic =>
  `<button type="button" aria-pressed="${topic === selected}">${topic}</button>`).join('');
function filter() {
  const words = query.value.trim().toLowerCase().split(/\s+/);
  const matched = projects.filter(p => {
    const content = [p.name, p.summary, p.repo, p.topic, ...p.stack, ...p.body].join(' ').toLowerCase();
    return (selected === 'All' || selected === p.topic) && words.every(w => content.includes(w));
  });
  results.innerHTML = matched.map(p => `
    <button type="button" data-project="${p.id}" class="row" aria-haspopup="dialog">
      <img class="row-image" loading="lazy" width="104" height="72" src="assets/${cover(p)}.webp" alt="">
      <span class="label">${p.topic}</span>
      <span class="row-main"><span class="row-heading">${p.name}</span><span class="summary">${p.summary}</span></span>
      ${plus}
    </button>`).join('') || '<div class="empty">No matching projects.<button type="button" class="text-btn" id="reset">Clear filters</button></div>';
  $('#total').textContent = matched.length + ' of ' + projects.length + ' projects';
}
query.addEventListener('input', filter);
filters.addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!button) return;
  selected = button.textContent;
  $$('button', filters).forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  filter();
});
results.addEventListener('click', e => {
  if (e.target.id === 'reset') {
    query.value = '';
    filters.firstElementChild.click();
    query.focus();
  }
});
toggle.addEventListener('click', () => {
  const show = archive.hidden;
  archive.hidden = !show;
  features.hidden = show;
  toggle.setAttribute('aria-expanded', String(show));
  $('#works-title').innerHTML = (show ? 'All projects' : 'Selected projects') + '<span>.</span>';
  toggle.innerHTML = icon(show ? 'grid' : 'list') + (show ? 'Selected' : 'All projects');
  if (show) filter();
  $('#projects').scrollIntoView({block:'start'});
});

// Native modal handles focus containment, keyboard dismissal and focus return.
const dialog = $('#detail'), panel = $('.detail-content');
function external(root) {
  $$('a[href^="https://"]', root).forEach(a => {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  });
}
external(document);
function projectDetail(p) {
  const image = cover(p);
  const shots = (photos[p.id] || []).filter(pic => 'projects/' + pic !== image);
  const isPhoto = image.startsWith('projects/');
  panel.innerHTML = `
    <div class="detail-cover ${isPhoto ? 'original' : ''}"><img src="assets/${image}.webp" alt="${p.name} ${isPhoto ? 'project image' : 'concept illustration'}"></div>
    <div class="detail-text">
      <div class="label">${p.status || p.topic}</div>
      <h2 id="detail-title">${p.name}</h2>
      ${isPhoto ? '' : '<span class="credit">Concept illustration</span>'}
      <div class="tags">${p.stack.map(tag => '<span>' + tag + '</span>').join('')}</div>
      ${p.body.map(line => '<p>' + line + '</p>').join('')}
      ${shots.length ? '<div class="project-media">' + shots.map((pic,i) => '<a href="assets/projects/' + pic + '.webp" target="_blank" rel="noopener" aria-label="Open ' + p.name + ' project image ' + (i+1) + '"><img src="assets/projects/' + pic + '.webp" alt="' + p.name + ' project image ' + (i+1) + '"></a>').join('') + '</div>' : ''}
      <div class="actions">
        ${p.repo ? '<a href="' + gh + p.repo + '" class="btn ink">' + icon('github') + 'View on GitHub</a>' : '<a href="' + liProjects + '" class="btn ink">' + icon('linkedin') + 'LinkedIn projects</a>'}
        ${p.doi ? '<a class="btn outline" href="' + doi + p.doi + '">' + icon('file') + 'Read paper</a>' : ''}
        ${p.demo ? '<a class="btn primary" href="' + p.demo + '">Try playground</a>' : ''}
      </div>
    </div>`;
  external(panel);
  dialog.showModal();
  dialog.scrollTop = 0;
}
document.addEventListener('click', e => {
  const trigger = e.target.closest('[data-project]');
  if (trigger) projectDetail(projects.find(p => p.id === trigger.dataset.project));
});
dialog.addEventListener('click', e => {
  if (e.target === dialog || e.target.closest('.close, a[href^="#"]')) dialog.close();
});
let noticeTimer;
$$('.cite').forEach(button => button.addEventListener('click', async () => {
  const article = button.closest('article');
  const citation = $('.authors',article).textContent + '. “' + $('h3',article).textContent +
    '.” 2026 IEEE International Conference on Intelligent Computing and Next-Generation Technologies (ICONET), Debbieh, Lebanon, 2026, pp. 1–6. ' + $('a',article).href;
  try {
    await navigator.clipboard.writeText(citation);
    $('#notice').textContent = 'Citation copied';
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { $('#notice').textContent = ''; }, 2200);
  } catch {
    panel.innerHTML = '<div class="detail-text"><h2 id="detail-title">Citation</h2><p style="overflow-wrap:anywhere"></p></div>';
    const line = $('p', panel);
    line.textContent = citation;
    dialog.showModal();
    getSelection().selectAllChildren(line);
  }
}));

const themeButton = $('.theme-switch');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
function setTheme(mode) {
  document.documentElement.dataset.theme = mode;
  const dark = mode === 'dark';
  themeButton.title = 'Switch to ' + (dark ? 'light' : 'dark') + ' mode';
  themeButton.setAttribute('aria-label',themeButton.title);
  $('meta[name="theme-color"]').content = dark ? '#0b101b' : '#ffffff';
  dispatchEvent(new Event('themechange'));
}
setTheme(document.documentElement.dataset.theme || 'light');
themeButton.addEventListener('click', () => {
  const mode = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(mode);
  try { localStorage.setItem('portfolio-theme', mode); } catch {}
});
systemTheme.addEventListener('change', e => {
  try { if (!localStorage.getItem('portfolio-theme')) setTheme(e.matches ? 'dark' : 'light'); } catch {}
});
