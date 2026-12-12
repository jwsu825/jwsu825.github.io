const root = document.documentElement;
const themeButton = document.querySelector('#theme-toggle');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', theme === 'dark');
}

setTheme(root.dataset.theme);
themeButton.addEventListener('click', () => {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

systemTheme.addEventListener('change', event => {
  let choice;
  try { choice = localStorage.getItem('theme'); } catch {}
  if (choice !== 'dark' && choice !== 'light') setTheme(event.matches ? 'dark' : 'light');
});

const menuButton = document.querySelector('#menu-toggle');
const nav = document.querySelector('#main-nav');
const header = document.querySelector('.site-header');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', open);
  nav.classList.toggle('is-open', open);
}

menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
document.addEventListener('click', event => {
  if (!menuButton.contains(event.target)) setMenu(false);
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    menuButton.focus();
  }
});

// Home and Research share the same page.
const research = document.querySelector('.home #research');
if (research) {
  const homeLink = nav.querySelector('[aria-current]');
  const researchLink = nav.querySelector('a[href$="#research"]');
  const observer = new IntersectionObserver(([entry]) => {
    if (!homeLink || !researchLink) return;
    if (entry.isIntersecting) {
      homeLink.removeAttribute('aria-current');
      researchLink.setAttribute('aria-current', 'location');
    } else {
      researchLink.removeAttribute('aria-current');
      homeLink.setAttribute('aria-current', 'page');
    }
  }, {rootMargin: '-15% 0px -45%'});
  observer.observe(research);
}

// Load chart templates only for pages that contain Plotly examples.
const charts = document.querySelectorAll('pre > code.language-plotly');
if (charts.length) {
  window.addEventListener('load', async () => {
    if (!window.Plotly) return;
    const {plotlyDarkLayout, plotlyLightLayout} = await import('./theme.js');
    charts.forEach(code => {
      const chart = JSON.parse(code.textContent);
      const container = document.createElement('div');
      code.parentElement.hidden = true;
      code.parentElement.after(container);
      const theme = root.dataset.theme === 'dark' ? plotlyDarkLayout : plotlyLightLayout;
      const layout = chart.layout || {};
      layout.template = {...theme, ...layout.template};
      Plotly.react(container, chart.data, layout);
    });
  });
}
