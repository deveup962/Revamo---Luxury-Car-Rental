const header = document.getElementById('header');
const menu = document.getElementById('menu');
const burger = document.getElementById('burger');
const subs = document.querySelectorAll('.has-sub');

const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll);
onScroll();

function closeSubs(except) {
  subs.forEach(li => {
    if (li === except) return;
    li.classList.remove('open');
    li.querySelector('.sub-toggle')?.setAttribute('aria-expanded', 'false');
  });
}

function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
  if (!open) closeSubs();
}

burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));

subs.forEach(li => {
  const btn = li.querySelector('.sub-toggle');
  btn.addEventListener('click', () => {
    closeSubs(li);
    btn.setAttribute('aria-expanded', li.classList.toggle('open'));
  });
});

document.addEventListener('click', e => {
  if (!e.target.closest('.has-sub')) closeSubs();
  if (e.target.closest('.menu a')) setMenu(false);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') setMenu(false);
});

window.matchMedia('(min-width: 1025px)').addEventListener('change', () => setMenu(false));

document.querySelectorAll('a.link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.link.active')?.classList.remove('active');
    link.classList.add('active');
  });
});

const tips = [
  { name: 'Getting Around London', type: 'transport', label: 'Transport', desc: 'Tube, buses, walking & Oyster/contactless tips.', img: 'image/images (2).jpg' },
  { name: 'Best Time to Visit Attractions', type: 'attractions', label: 'Attractions', desc: 'Avoid queues at the big sights.', img: 'image/images (3).jpg' },
  { name: 'Free Things to Do', type: 'budget', label: 'Budget', desc: 'Museums, parks, and markets that cost nothing.', img: 'image/image.jpg' },
  { name: 'Where to Eat Like a Local', type: 'food', label: 'Food', desc: 'Markets, pubs, and neighbourhood spots.', img: 'image/henrietta-st.webp' },
  { name: 'Neighbourhood Guide', type: 'attractions', label: 'Attractions', desc: 'Soho, South Bank, Notting Hill & more.', img: 'image/images (1).jpg' },
  { name: 'Budget Transport Hacks', type: 'budget', label: 'Budget', desc: 'Save on daily travel with smart choices.', img: 'image/london_transport.jpg' }
];

const grid = document.getElementById('tipsGrid');
const filters = document.querySelectorAll('.filter');

function showTips(type) {
  grid.innerHTML = tips
    .filter(t => type === 'all' || t.type === type)
    .map(t => `
      <article class="car">
        <div class="car-photo">
          <span class="tag">${t.label}</span>
          <img src="${t.img}" alt="${t.name}" onerror="this.style.display='none'">
        </div>
        <div class="car-body">
          <h3>${t.name}</h3>
          <p style="margin:10px 0 16px;color:#555;font-size:14.5px;">${t.desc}</p>
          <a href="#about" class="btn">Read Tip</a>
        </div>
      </article>`)
    .join('');

  filters.forEach(btn => {
    const active = btn.dataset.filter === type;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active);
  });
}

document.querySelectorAll('[data-filter]').forEach(el => {
  el.addEventListener('click', () => showTips(el.dataset.filter));
});

showTips('all');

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

setTimeout(() => document.querySelector('.loader')?.remove(), 1400);