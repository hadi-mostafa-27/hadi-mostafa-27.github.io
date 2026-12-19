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
  const image = p.detailImage || p.image;
  panel.innerHTML = `
    ${image ? '<img src="assets/' + image + '.webp" alt="">' : ''}
    <div class="detail-text">
      <div class="label">${p.status || p.topic}</div>
      <h2 id="detail-title">${p.name}</h2>
      ${p.detailImage ? '<span class="credit">AI-generated concept illustration</span>' : ''}
      <div class="tags">${p.stack.map(tag => '<span>' + tag + '</span>').join('')}</div>
      ${p.body.map(line => '<p>' + line + '</p>').join('')}
      <div class="actions">
        ${p.repo ? '<a href="' + gh + p.repo + '" class="btn ink">' + icon('github') + 'View on GitHub</a>' : '<a href="#experience" class="btn outline">View experience</a>'}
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

// A sampled wave surface sits behind the portrait. It only redraws on resize
// or pointer movement and rests once its position settles.
(() => {
  const canvas = $('#field'), ctx = canvas.getContext('2d');
  if (!ctx) return;
  const hero = $('#home');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let w, h, mobile, frame = 0, target = 0, tilt = 0;
  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    w = hero.clientWidth;
    h = hero.clientHeight;
    mobile = matchMedia('(max-width:760px)').matches;
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    draw();
  }
  function draw() {
    ctx.clearRect(0,0,w,h);
    const width = mobile ? w * 1.54 : Math.min(w,1760);
    const height = mobile ? $('.portrait').offsetHeight * 1.17 : h;
    const origin = mobile ? -width * .43 : (w-width)/2;
    const rows = mobile ? 32 : 45;
    const pitch = mobile ? 4.2 : 5.25;
    const start = mobile ? .21 : w < 1050 ? .455 : .39;
    const end = (w-origin)/width + .03;
    ctx.fillStyle = '#164dff';
    for (let u=start;u<end;u+=pitch/width) {
      const fade = Math.max(0, Math.min(1, (u-start)/(mobile ? .12 : .225)));
      const angle = 14.8 * (u-.555) + tilt*.28;
      for (let j=0;j<rows;j++) {
        const v = j/(rows-1);
        const x = origin + width * (u + .022*Math.sin(angle*.85 + v*2.6));
        const base = .774 - (u-.45)*.51;
        const depth = .09*Math.sin(angle*1.3);
        const wave = -.19*Math.cos(angle+(v-.5)*2.45) + .065*Math.sin(angle*1.8-v*2.9);
        const y = h - height + height*(base + wave + (v-.5)*(.29 + depth) + tilt*.055);
        const intensity = Math.pow(Math.sin(v*Math.PI),.63);
        const margin = !mobile && w < 1050 ? Math.max(0,Math.min(1,(x/w-.495)*13)) : 1;
        ctx.globalAlpha = (.28+.64*intensity) * fade * margin;
        const radius = (mobile ? .87 : 1.04) * (.58+.55*intensity) * (.6+.4*fade);
        ctx.beginPath();
        ctx.arc(x,y,radius,0,2*Math.PI);
        ctx.fill();
      }
    }
  }
  function ease() {
    tilt += (target - tilt) * .105;
    draw();
    frame = Math.abs(tilt - target) > .008 ? requestAnimationFrame(ease) : 0;
  }
  function move(value) {
    if (reduced.matches || mobile) return;
    target = value;
    if (!frame) frame = requestAnimationFrame(ease);
  }
  hero.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') move((e.clientY-hero.getBoundingClientRect().top)/h - .5);
  });
  hero.addEventListener('pointerleave', () => move(0));
  resize();
  new ResizeObserver(resize).observe(hero);
})();
