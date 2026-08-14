const homes = [
  {
    price: "$585,000", beds: 2, baths: 2, sqft: "1,348",
    type: "House for sale", address: "5561 Cribari Circle, SAN JOSE, CA 95135",
    tag: "RESIDENTIAL", dots: 3,
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80"
  },
  {
    price: "$768,000", beds: 2, baths: 2, sqft: "1,271",
    type: "House for sale", address: "30 E Julian St 203, San Jose, CA 95112",
    tag: "RESIDENTIAL", dots: 5,
    img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=80"
  },
  {
    price: "$1,099,000", beds: 4, baths: 3, sqft: "1,650",
    type: "House for sale", address: "206 Grayson Ter, San Jose, CA 95126",
    tag: "RESIDENTIAL", dots: 3,
    img: "https://images.unsplash.com/photo-1598228723793-52759bba239c?w=600&q=80"
  },
  {
    price: "$1,198,000", beds: 3, baths: 2, sqft: "1,128",
    type: "House for sale", address: "105 Fox Avenue, San Jose, CA 95110",
    tag: "RESIDENTIAL", dots: 4,
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80"
  }
];

const bedIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9V19"/><path d="M21 9V19"/><path d="M3 13H21"/><path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2"/><path d="M7 13V9"/><path d="M17 13V9"/></svg>`;
const bathIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><line x1="10" y1="5" x2="8" y2="7"/><line x1="2" y1="12" x2="22" y2="12"/></svg>`;
const sqftIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>`;
const heartIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;

function buildDots(count) {
  return Array.from({ length: count }, (_, i) => `<span class="${i === 0 ? 'active' : ''}"></span>`).join('');
}

function renderCards() {
  const grid = document.getElementById('homesGrid');
  if (!grid) return;

  grid.innerHTML = homes.map((h, idx) => `
    <article class="home-card">
      <div class="card-image-wrapper">
        <img src="${h.img}" alt="${h.address}" loading="lazy" />
        <div class="badge-sale">FOR<br>SALE</div>
        <button class="btn-wishlist" type="button" aria-label="Save home" aria-pressed="false" data-idx="${idx}">
          ${heartIcon}
        </button>
        <div class="image-dots" aria-hidden="true">${buildDots(h.dots)}</div>
      </div>
      <div class="card-body">
        <div class="card-price">${h.price}</div>
        <div class="card-meta">
          <span class="meta-item">${bedIcon} ${h.beds} bd</span>
          <span class="meta-item">${bathIcon} ${h.baths} ba</span>
          <span class="meta-item">${sqftIcon} ${h.sqft} sqft</span>
          <span>${h.type}</span>
        </div>
        <div class="card-address">${h.address}</div>
        <div class="card-footer">
          <span class="tag-residential">${h.tag}</span>
          <button class="btn-show-more" type="button">Show more →</button>
        </div>
      </div>
    </article>
  `).join('');
}

function setupWishlist() {
  document.querySelectorAll('.btn-wishlist').forEach(btn => {
    btn.addEventListener('click', () => {
      const active = btn.classList.toggle('active');
      btn.setAttribute('aria-pressed', String(active));
    });
  });
}

function setupRevealAnimations() {
  const targets = document.querySelectorAll('.main-swiper, .why-section, footer, .section-header, .feature-item');
  targets.forEach(el => el.classList.add('reveal'));

  const grid = document.querySelector('.homes-grid');
  if (grid) grid.classList.add('reveal');

  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
    if (grid) grid.classList.add('is-visible');
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function setupSearch() {
  const input = document.querySelector('.hero-cta-row input');
  const button = document.querySelector('.hero-cta-row a');
  if (!input || !button) return;

  button.addEventListener('click', event => {
    event.preventDefault();
    const query = input.value.trim();
    if (!query) {
      input.focus();
      input.animate([
        { transform: 'translateX(0)' },
        { transform: 'translateX(-5px)' },
        { transform: 'translateX(5px)' },
        { transform: 'translateX(0)' }
      ], { duration: 260 });
      return;
    }
    const homesSection = document.querySelector('.main-swiper');
    homesSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderCards();
  setupWishlist();
  setupRevealAnimations();
  setupSearch();
});


    function toggleWish(btn) {
      btn.classList.toggle('active');
    }

    renderCards();
    const swiper = new Swiper(".propertySwiper", {
  loop: true,
  spaceBetween: 20,
  autoplay: {
    delay: 2500,           
    disableOnInteraction: false, 
    pauseOnMouseEnter: true,     
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  slidesPerView: 1,
  breakpoints: {
    640:  { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
    1280: { slidesPerView: 4 },
  },
});
