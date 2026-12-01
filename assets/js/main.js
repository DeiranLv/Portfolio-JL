const SHOW_PROJECTS = false;
// TODO: Add real project details and set SHOW_PROJECTS to true.
const projects = [
  // { title: 'Project title', description: 'Project description.', stack: ['Go'], repoUrl: 'https://github.com/...', liveUrl: 'https://...' },
];

const root = document.documentElement;
const themeButtons = document.querySelectorAll('.theme-toggle');
const darkPreference = window.matchMedia('(prefers-color-scheme: dark)');
function currentTheme() { return root.dataset.theme || (darkPreference.matches ? 'dark' : 'light'); }
function updateThemeButton() {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  themeButtons.forEach(button => {
    button.setAttribute('aria-label', `Switch to ${next} theme`);
    button.title = `Switch to ${next} theme`;
  });
}
themeButtons.forEach(button => button.addEventListener('click', (event) => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (_) { /* Storage may be unavailable. */ }
  updateThemeButton();
  if (event.detail > 0) button.blur();
}));
darkPreference.addEventListener?.('change', updateThemeButton);
updateThemeButton();
document.querySelector('#year').textContent = new Date().getFullYear();
const email = ['jevgenijslocs', 'gmail.com'].join('@');
const emailLink = document.querySelector('[data-email]');
emailLink.href = `mailto:${email}`;

if (SHOW_PROJECTS && projects.length) {
  const section = document.querySelector('#projects');
  const list = document.querySelector('[data-project-list]');
  for (const project of projects) {
    const card = document.createElement('article'); card.className = 'project-card';
    const title = document.createElement('h3'); title.textContent = project.title; card.append(title);
    const description = document.createElement('p'); description.textContent = project.description; card.append(description);
    const stack = document.createElement('ul'); stack.className = 'project-stack';
    for (const item of project.stack) { const chip = document.createElement('li'); chip.textContent = item; stack.append(chip); }
    card.append(stack);
    const links = document.createElement('div'); links.className = 'project-links';
    for (const [label, url] of [['Repository', project.repoUrl], ['Live demo', project.liveUrl]]) {
      if (!url) continue;
      try { const parsed = new URL(url); if (!['https:', 'http:'].includes(parsed.protocol)) continue; const link = document.createElement('a'); link.href = parsed.href; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = `${label} (opens in a new tab)`; links.append(link); } catch (_) { /* Ignore incomplete URLs. */ }
    }
    card.append(links); list.append(card);
  }
  section.hidden = false; document.querySelector('[data-project-nav]').hidden = false;
  document.querySelector('#contact .section-label span').textContent = '06 / CONTACT';
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  document.body.classList.add('js-motion');
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(section => revealObserver.observe(section));
}
const navLinks = [...document.querySelectorAll('nav a')];
const tracked = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const timeline = document.querySelector('.timeline');
const hero = document.querySelector('.hero');
const heroContact = document.querySelector('.hero .button[href="#contact"]');
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const heroRect = hero.getBoundingClientRect();
    const heroProgress = Math.max(0, Math.min(1, -heroRect.top / Math.max(heroRect.height * .6, 1)));
    root.style.setProperty('--hero-progress', heroProgress);
    document.body.classList.toggle('nav-visible', heroContact.getBoundingClientRect().bottom <= 0);
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    root.style.setProperty('--reading-progress', scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0);
    let active = '';
    tracked.forEach(section => { if (!section.hidden && section.getBoundingClientRect().top <= window.innerHeight * .35) active = `#${section.id}`; });
    navLinks.forEach(link => { const selected = link.getAttribute('href') === active; link.classList.toggle('active', selected); if (selected) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
    const rect = timeline.getBoundingClientRect();
    timeline.style.setProperty('--progress', Math.max(0, Math.min(1, (window.innerHeight * .8 - rect.top) / rect.height)));
    ticking = false;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });
onScroll();
if (!reducedMotion.matches && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const hero = document.querySelector('.hero'); const glow = document.querySelector('.hero-glow');
  hero.addEventListener('pointermove', event => { const rect = hero.getBoundingClientRect(); glow.style.setProperty('--x', `${(event.clientX - rect.left - rect.width / 2) * .025}px`); glow.style.setProperty('--y', `${(event.clientY - rect.top - rect.height / 2) * .025}px`); }, { passive: true });
  hero.addEventListener('pointerleave', () => { glow.style.setProperty('--x', '0px'); glow.style.setProperty('--y', '0px'); });
}
