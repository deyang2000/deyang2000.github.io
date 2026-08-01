const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');

const savedTheme = localStorage.getItem('yl-theme');
if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;

themeButton?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('yl-theme', next);
});

menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('#site-nav a')];
const updateActiveLink = () => {
  const current = sections.reduce((active, section) => section.getBoundingClientRect().top <= 150 ? section.id : active, '');
  navLinks.forEach((link) => link.classList.toggle('active', link.hash === `#${current}`));
};
window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

document.querySelector('#current-year').textContent = new Date().getFullYear();

fetch('https://api.github.com/users/deyang2000')
  .then((response) => response.ok ? response.json() : Promise.reject())
  .then((profile) => {
    const count = document.querySelector('#repo-count');
    if (count && Number.isFinite(profile.public_repos)) count.textContent = profile.public_repos;
  })
  .catch(() => {});
