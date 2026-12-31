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

const services = [...document.querySelectorAll('.service-card')];
let currentService = services.findIndex((card) => card.classList.contains('is-active'));
document.querySelectorAll('[data-service-change]').forEach((button) => {
  button.addEventListener('click', () => {
    currentService = (currentService + Number(button.dataset.serviceChange) + services.length) % services.length;
    services.forEach((card, index) => card.classList.toggle('is-active', index === currentService));
  });
});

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
