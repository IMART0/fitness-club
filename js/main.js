// Small progressive enhancements; the page content remains readable without JS.
const menuButton = document.querySelector('.menu-toggle');
const extraMenu = document.querySelector('#extra-menu');
const setMenu = (open) => {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  extraMenu.hidden = !open;
};
menuButton.addEventListener('click', () => setMenu(extraMenu.hidden));
extraMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !extraMenu.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!extraMenu.hidden && !extraMenu.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
});

const playButton = document.querySelector('.play-button');
playButton.addEventListener('click', () => document.getElementById(playButton.dataset.scroll).scrollIntoView());

const servicesGrid = document.querySelector('.services-grid');
const services = [...servicesGrid.querySelectorAll('.service-card')];
let currentService = Math.max(0, services.findIndex((card) => card.classList.contains('is-active')));
const serviceStatus = document.getElementById('service-status');

function selectService(index, announce = false) {
  currentService = (index + services.length) % services.length;
  services.forEach((card, i) => card.classList.toggle('is-active', i === currentService));
  if (announce) {
    serviceStatus.textContent = services[currentService].querySelector('h3').innerText.replace(/\s+/g, ' ');
  }
}
servicesGrid.classList.add('is-enhanced');
selectService(currentService);
services.forEach((card, index) => {
  card.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') selectService(index);
  });
  card.addEventListener('focusin', () => selectService(index));
  card.addEventListener('click', (event) => {
    if (!event.target.closest('a')) selectService(index);
  });
});
document.querySelectorAll('[data-service-change]').forEach((button) => {
  button.addEventListener('click', () => selectService(currentService + Number(button.dataset.serviceChange), true));
});

const navigationLinks = [...document.querySelectorAll('.navigation a')];
function updateNavigation() {
  const section = location.hash || '#home';
  navigationLinks.forEach((link) => {
    const active = link.hash === section;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', updateNavigation);
updateNavigation();

const trainersGrid = document.getElementById('trainers-grid');
document.querySelectorAll('[data-trainer-change]').forEach((button) => {
  button.addEventListener('click', () => {
    if (Number(button.dataset.trainerChange) > 0) trainersGrid.append(trainersGrid.firstElementChild);
    else trainersGrid.prepend(trainersGrid.lastElementChild);
  });
});

const form = document.getElementById('subscribe-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  document.getElementById('form-message').textContent = 'Thank you! This is a demo form; your email has not been sent.';
  form.reset();
});
