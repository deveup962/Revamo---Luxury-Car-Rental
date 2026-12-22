const header = document.getElementById('header');
const menu = document.getElementById('menu');
const burger = document.getElementById('burger');
const subs = document.querySelectorAll('.has-sub');

// Darken the navbar on scroll
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll);
onScroll();

function closeSubs(except) {
  subs.forEach(li => {
    if (li === except) return;
    li.classList.remove('open');
    li.querySelector('.sub-toggle').setAttribute('aria-expanded', 'false');
  });
}

function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
  if (!open) closeSubs();
}

// Mobile menu
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));

// Submenus
subs.forEach(li => {
  const btn = li.querySelector('.sub-toggle');
  btn.addEventListener('click', () => {
    closeSubs(li);
    btn.setAttribute('aria-expanded', li.classList.toggle('open'));
  });
});

document.addEventListener('click', e => {
  if (!e.target.closest('.has-sub')) closeSubs();
  // close the menu after a link is clicked
  if (e.target.closest('.menu a')) setMenu(false);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') setMenu(false);
});

window.matchMedia('(min-width: 1025px)').addEventListener('change', () => setMenu(false));

// Active link
document.querySelectorAll('a.link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.link.active')?.classList.remove('active');
    link.classList.add('active');
  });
});

// Video
const modal = document.getElementById('modal');
const video = document.getElementById('video');
document.getElementById('openVideo').addEventListener('click', () => modal.showModal());
document.getElementById('closeVideo').addEventListener('click', () => modal.close());
modal.addEventListener('close', () => video.pause());

// Fleet: edit names, prices and image files here (sample data)
const cars = [
  { name: 'City Hatchback', type: 'economy', label: 'Economy', seats: 5, gear: 'Manual', bags: 2, price: 35, img: 'image/01.webp' },
  { name: 'Compact Sedan', type: 'economy', label: 'Economy', seats: 5, gear: 'Automatic', bags: 3, price: 45, img: 'image/02.webp' },
  { name: 'Family SUV', type: 'suv', label: 'SUV', seats: 5, gear: 'Automatic', bags: 4, price: 70, img: 'image/03.webp' },
  { name: 'Executive Sedan', type: 'luxury', label: 'Luxury', seats: 5, gear: 'Automatic', bags: 3, price: 120, img: 'image/04.webp' },
  { name: 'Premium SUV', type: 'luxury', label: 'Luxury', seats: 7, gear: 'Automatic', bags: 4, price: 140, img: 'image/05.webp' },
  { name: 'Passenger Van', type: 'van', label: 'Van', seats: 9, gear: 'Manual', bags: 6, price: 90, img: 'image/06.webp' }
];

const grid = document.getElementById('cars');
const filters = document.querySelectorAll('.filter');

function showCars(type) {
  grid.innerHTML = cars
    .filter(car => type === 'all' || car.type === type)
    .map(car => `
  <article class="car">
    <div class="car-photo">
      <span class="tag">${car.label}</span>
      <img src="${car.img}" alt="${car.name}" onerror="this.remove()">
    </div>
    <div class="car-body">
      <h3>${car.name}</h3>
      <ul class="specs">
        <li>${car.seats} Seats</li>
        <li>${car.gear}</li>
        <li>${car.bags} Bags</li>
      </ul>
      <p class="price">€${car.price} <small>/ day</small></p>
      <a href="#contact" class="btn">View Vehicle</a>
    </div>
  </article>`)
    .join('');

  filters.forEach(btn => {
    const active = btn.dataset.filter === type;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active);
  });
}

// Filter buttons and the "Cars" menu links
document.querySelectorAll('[data-filter]').forEach(el => {
  el.addEventListener('click', () => showCars(el.dataset.filter));
});

showCars('all');

// FAQ Accordion
document.querySelectorAll('.acc-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('active');

    document.querySelectorAll('.acc-item').forEach(i => {
      i.classList.remove('active');
      i.querySelector('span').textContent = '+';
    });

    if (!isOpen) {
      item.classList.add('active');
      btn.querySelector('span').textContent = '−';
    }
  });
});