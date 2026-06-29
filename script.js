/* =================================
   MEDINA HOME TEKSTİL — script.js
   ================================= */

// ====== LANGUAGE SYSTEM ======
const LANGS = {
  az: {
    title: 'Medina Home Tekstil | Premium Ev Tekstili & Pərdə',
    cart_empty: 'Səbət boşdur',
    cart_heading: 'Səbətim',
    wa_text: 'Salam! Aşağıdakı məhsulları sifariş etmək istəyirəm:\n\n',
    install_text: '12 aylıq taksitlə: ',
    month: 'AZN/ay',
    added: 'Əlavə edildi!',
  },
  en: {
    title: 'Medina Home Textil | Premium Home Textile & Curtains',
    cart_empty: 'Cart is empty',
    cart_heading: 'My Cart',
    wa_text: 'Hello! I would like to order the following products:\n\n',
    install_text: '12-month installment: ',
    month: 'AZN/mo',
    added: 'Added!',
  },
  ru: {
    title: 'Medina Home Tekstil | Премиум домашний текстиль',
    cart_empty: 'Корзина пуста',
    cart_heading: 'Моя корзина',
    wa_text: 'Здравствуйте! Хочу заказать следующие товары:\n\n',
    install_text: 'Рассрочка 12 месяцев: ',
    month: 'AZN/мес',
    added: 'Добавлено!',
  }
};

let currentLang = localStorage.getItem('mhLang') || 'az';

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('mhLang', lang);

  document.title = LANGS[lang].title;
  document.documentElement.lang = lang;

  document.querySelectorAll(`[data-${lang}]`).forEach(el => {
    const val = el.dataset[lang];
    if (!val) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = val;
    } else if (el.tagName === 'META') {
      el.content = val;
    } else {
      el.textContent = val;
    }
  });

  // placeholders with separate keys
  document.querySelectorAll(`[data-${lang}-placeholder]`).forEach(el => {
    el.placeholder = el.dataset[lang + 'Placeholder'];
  });

  document.querySelectorAll('.lbtn').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  renderCart();
}

document.querySelectorAll('.lbtn').forEach(btn => {
  btn.addEventListener('click', () => setLang(btn.dataset.lang));
});

// ====== HEADER SCROLL ======
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('shadow', window.scrollY > 40);
}, { passive: true });

// ====== BURGER MENU ======
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  nav.classList.toggle('open');
});

document.querySelectorAll('.nl').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    nav.classList.remove('open');
  });
});

// click outside to close nav
document.addEventListener('click', e => {
  if (nav.classList.contains('open') && !nav.contains(e.target) && !burger.contains(e.target)) {
    nav.classList.remove('open');
    burger.classList.remove('open');
  }
});

// ====== ACTIVE NAV HIGHLIGHT ======
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nl');

const navObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nl[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-50% 0px -50% 0px' });

sections.forEach(s => navObs.observe(s));

// ====== SCROLL ANIMATIONS ======
const aosObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('vis');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('[data-aos]').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 70}ms`;
  aosObs.observe(el);
});

// ====== COUNTER ANIMATION ======
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.to);
    const dur = 1800;
    const start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      const val = Math.floor((1 - Math.pow(1 - p, 3)) * target);
      el.textContent = val.toLocaleString();
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString();
    };
    requestAnimationFrame(tick);
    counterObs.unobserve(el);
  });
}, { threshold: 0.6 });

document.querySelectorAll('.counter').forEach(el => counterObs.observe(el));

// ====== CART SYSTEM ======
let cart = JSON.parse(localStorage.getItem('mhCart') || '[]');

function saveCart() {
  localStorage.setItem('mhCart', JSON.stringify(cart));
}

function addToCart(id, name, price, img) {
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, name, price, img, qty: 1 });
  }
  saveCart();
  renderCart();
  openCart();

  // brief "added" feedback on button
  document.querySelectorAll('.add-btn, .cg-cart').forEach(btn => {
    if (btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(`addToCart(${id},`)) {
      btn.classList.add('added');
      const orig = btn.innerHTML;
      const t = LANGS[currentLang]?.added || 'Əlavə edildi!';
      if (btn.classList.contains('add-btn')) {
        btn.innerHTML = `<i class="fas fa-check"></i> ${t}`;
      }
      setTimeout(() => {
        btn.classList.remove('added');
        btn.innerHTML = orig;
      }, 1400);
    }
  });
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  saveCart();
  renderCart();
}

function getTotal() {
  return cart.reduce((s, i) => s + i.price * i.qty, 0);
}

function renderCart() {
  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');
  const badge = document.getElementById('cartBadge');
  const totalEl = document.getElementById('cartTotal');
  const installEl = document.getElementById('cartInstall');
  const waBtn = document.getElementById('csWaBtn');

  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const total = getTotal();
  const monthly = (total / 12).toFixed(2);
  const L = LANGS[currentLang];

  if (badge) {
    badge.textContent = totalQty;
    badge.style.display = totalQty > 0 ? 'flex' : 'none';
  }

  if (cart.length === 0) {
    body.innerHTML = `<div class="cs-empty">
      <i class="fas fa-shopping-bag"></i>
      <p>${L.cart_empty}</p>
    </div>`;
    if (foot) foot.style.display = 'none';
    return;
  }

  body.innerHTML = cart.map(item => `
    <div class="ci-row">
      <div class="ci-img">
        <img src="${item.img}" alt="${item.name}" onerror="this.parentElement.classList.add('img-err')"/>
      </div>
      <div class="ci-details">
        <div class="ci-name">${item.name}</div>
        <div class="ci-price">${(item.price * item.qty)} AZN</div>
        <div class="ci-qty">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
        </div>
      </div>
      <button class="ci-remove" onclick="removeFromCart(${item.id})">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `).join('');

  if (totalEl) totalEl.textContent = `${total} AZN`;
  if (installEl) installEl.textContent = `${L.install_text}${monthly} ${L.month}`;
  if (foot) foot.style.display = 'flex';

  // Build WhatsApp message
  let msg = L.wa_text;
  cart.forEach(item => {
    msg += `▪ ${item.name} x${item.qty} — ${item.price * item.qty} AZN\n`;
  });
  msg += `\n✅ Cəmi: ${total} AZN\n`;
  msg += `💳 12 aylıq taksitlə: ${monthly} AZN/ay`;
  if (waBtn) waBtn.href = `https://wa.me/994507775622?text=${encodeURIComponent(msg)}`;
}

// ====== CART OPEN/CLOSE ======
function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

document.getElementById('cartOpen').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
document.getElementById('cartOverlay').addEventListener('click', closeCart);

// ====== LIGHTBOX ======
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCaption = document.getElementById('lbCaption');

document.querySelectorAll('.cg-item img').forEach(img => {
  img.addEventListener('click', e => {
    e.stopPropagation();
    lbImg.src = img.src.replace('w=600', 'w=1200');
    lbCaption.textContent = img.alt;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

document.getElementById('lbClose').addEventListener('click', closeLb);
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeLb(); closeCart(); closeReviewModal(); } });

function closeLb() {
  lb.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => { lbImg.src = ''; }, 300);
}

// ====== IMAGE ERROR HANDLER ======
function handleImgError(img) {
  img.style.display = 'none';
  const parent = img.parentElement;
  parent.classList.add('img-err');
  parent.style.cssText += `
    background:linear-gradient(135deg,#1a1500,#0d0d0d);
    display:flex;align-items:center;justify-content:center;
    font-size:3rem;
  `;
  const icon = document.createElement('span');
  icon.textContent = '🧵';
  icon.style.cssText = 'opacity:.2;pointer-events:none';
  parent.appendChild(icon);
}

// ====== CONTACT FORM ======
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  const origHtml = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-check"></i> <span>Göndərildi!</span>';
  btn.style.background = 'linear-gradient(135deg,#1e7e34,#27ae60)';
  btn.style.color = '#fff';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = origHtml;
    btn.style.background = '';
    btn.style.color = '';
    btn.disabled = false;
    this.reset();
  }, 3200);
});

// ====== INSTAGRAM EMBEDS ======
window.addEventListener('load', () => {
  if (window.instgrm) window.instgrm.Embeds.process();
  setLang(currentLang);
  renderCart();
});

// ====== HERO TITLE — CHAR SPLIT ======
(function splitHeroChars() {
  let delay = 0.18;
  document.querySelectorAll('.hero-title > span').forEach(span => {
    const text = span.textContent;
    span.textContent = '';
    [...text].forEach(ch => {
      const s = document.createElement('span');
      s.className = 'char';
      s.style.animationDelay = delay.toFixed(3) + 's';
      s.textContent = ch === ' ' ? ' ' : ch;
      span.appendChild(s);
      delay += ch === ' ' ? 0.02 : 0.048;
    });
    delay += 0.12;
  });
  // sub & btns appear after title finishes
  const subDelay = (delay + 0.05).toFixed(2) + 's';
  document.querySelector('.hero-sub').style.animationDelay  = subDelay;
  document.querySelector('.hero-btns').style.animationDelay = (delay + 0.2).toFixed(2) + 's';
})();

// ====== 3D CARD TILT ======
function initTilt(sel, maxRot) {
  document.querySelectorAll(sel).forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform .12s ease';
    });
    card.addEventListener('mousemove', e => {
      const r   = card.getBoundingClientRect();
      const dx  = (e.clientX - r.left  - r.width  / 2) / (r.width  / 2);
      const dy  = (e.clientY - r.top   - r.height / 2) / (r.height / 2);
      card.style.transform =
        `perspective(700px) rotateY(${dx * maxRot}deg) rotateX(${-dy * maxRot * .65}deg) scale(1.03)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform .55s cubic-bezier(.16,1,.3,1)';
      card.style.transform  = '';
    });
  });
}
initTilt('.pc',           9);
initTilt('.t-card',       6);
initTilt('.partner-card', 5);

// ====== REVIEW MODAL ======
const rvModal = document.getElementById('rvModal');
const rvOverlay = document.getElementById('rvOverlay');

function openReviewModal() {
  rvModal.classList.add('open');
  rvOverlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeReviewModal() {
  rvModal.classList.remove('open');
  rvOverlay.classList.remove('show');
  document.body.style.overflow = '';
}

document.getElementById('openReviewModal').addEventListener('click', openReviewModal);
document.getElementById('rvClose').addEventListener('click', closeReviewModal);
rvOverlay.addEventListener('click', closeReviewModal);

// ====== REVIEW SYSTEM ======
let reviews = JSON.parse(localStorage.getItem('mhReviews') || '[]');
let selectedStars = 5;

// Star picker
document.querySelectorAll('.sp-star').forEach(star => {
  star.addEventListener('mouseenter', () => {
    const val = +star.dataset.val;
    document.querySelectorAll('.sp-star').forEach(s => {
      s.classList.toggle('hover', +s.dataset.val <= val);
    });
  });
  star.addEventListener('mouseleave', () => {
    document.querySelectorAll('.sp-star').forEach(s => s.classList.remove('hover'));
    updateStarPicker(selectedStars);
  });
  star.addEventListener('click', () => {
    selectedStars = +star.dataset.val;
    document.getElementById('rv-stars').value = selectedStars;
    updateStarPicker(selectedStars);
  });
});

function updateStarPicker(val) {
  document.querySelectorAll('.sp-star').forEach(s => {
    s.classList.toggle('active', +s.dataset.val <= val);
  });
}
updateStarPicker(5);

function renderReviews() {
  const list = document.getElementById('urList');
  const empty = document.getElementById('urEmpty');
  const count = document.getElementById('urCount');
  if (!list) return;

  count.textContent = reviews.length + ' rəy';

  if (reviews.length === 0) {
    empty.style.display = 'block';
    const existing = list.querySelectorAll('.ur-card');
    existing.forEach(c => c.remove());
    return;
  }
  empty.style.display = 'none';

  list.querySelectorAll('.ur-card').forEach(c => c.remove());

  [...reviews].reverse().forEach(r => {
    const stars = '★'.repeat(r.stars) + '☆'.repeat(5 - r.stars);
    const card = document.createElement('div');
    card.className = 'ur-card';
    card.innerHTML = `
      <div class="ur-stars">${stars}</div>
      <p class="ur-text">"${r.text}"</p>
      <div class="ur-author">
        <div class="ur-ava">${r.name.charAt(0).toUpperCase()}</div>
        <div><strong>${r.name}</strong><span>${r.city || 'Azərbaycan'}</span></div>
        <span class="ur-date">${r.date}</span>
      </div>`;
    list.appendChild(card);
  });
}

document.getElementById('reviewForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('rv-name').value.trim();
  const city = document.getElementById('rv-city').value.trim();
  const text = document.getElementById('rv-text').value.trim();
  const stars = parseInt(document.getElementById('rv-stars').value) || 5;
  if (!name || !text) return;

  const now = new Date();
  const date = now.toLocaleDateString('az-AZ', { day:'2-digit', month:'2-digit', year:'numeric' });

  reviews.push({ name, city, text, stars, date });
  localStorage.setItem('mhReviews', JSON.stringify(reviews));
  renderReviews();

  const btn = this.querySelector('button[type="submit"]');
  const orig = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-check"></i> <span>Göndərildi!</span>';
  btn.style.background = 'linear-gradient(135deg,#1e7e34,#27ae60)';
  btn.disabled = true;
  this.reset();
  selectedStars = 5;
  updateStarPicker(5);
  setTimeout(() => {
    btn.innerHTML = orig;
    btn.style.background = '';
    btn.disabled = false;
    closeReviewModal();
  }, 2000);
});

renderReviews();

// ====== INIT ======
setLang(currentLang);
renderCart();

// ================================================
//  21ST.DEV PRO MAX — Particle · Cursor · Spotlight
// ================================================

// ====== HERO GOLD DUST PARTICLES ======
(function initHeroParticles() {
  const canvas = document.querySelector('.hero-particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    const h = canvas.closest('.hero') || canvas.parentElement;
    canvas.width  = h.offsetWidth;
    canvas.height = h.offsetHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const COUNT = 110;
  const pool  = [];

  function mkP() {
    return {
      x:        Math.random() * canvas.width,
      y:        canvas.height + 10,
      r:        Math.random() * 2 + 0.4,
      vy:       -(Math.random() * 0.65 + 0.2),
      vx:       (Math.random() - 0.5) * 0.3,
      alpha:    Math.random() * 0.55 + 0.1,
      life:     0,
      maxLife:  Math.random() * 260 + 120,
      seed:     Math.random() * 6.28,
      goldR:    Math.floor(Math.random() * 30 + 188),
    };
  }

  for (let i = 0; i < COUNT; i++) {
    const p = mkP();
    p.y = Math.random() * canvas.height;
    p.life = Math.random() * p.maxLife;
    pool.push(p);
  }

  let raf = null;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of pool) {
      p.life++;
      if (p.life >= p.maxLife) {
        Object.assign(p, mkP());
        p.life = 0;
        continue;
      }

      p.x += p.vx + Math.sin(p.life * 0.028 + p.seed) * 0.28;
      p.y += p.vy;

      const phase = p.life / p.maxLife;
      let a = p.alpha;
      if (phase < 0.12) a *= phase / 0.12;
      if (phase > 0.80) a *= (1 - phase) / 0.2;

      const g = Math.floor(p.goldR * 0.78);

      if (p.r > 1.4) {
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
        grd.addColorStop(0, `rgba(${p.goldR},${g},35,${a * 0.18})`);
        grd.addColorStop(1, `rgba(${p.goldR},${g},35,0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.goldR},${g},40,${a})`;
      ctx.fill();
    }

    raf = requestAnimationFrame(tick);
  }

  // Pause when hero leaves viewport (performance)
  const visObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      if (!raf) tick();
    } else {
      cancelAnimationFrame(raf);
      raf = null;
    }
  });
  visObs.observe(canvas);
  tick();
})();

// ====== CUSTOM CURSOR ======
(function initCursor() {
  if (window.matchMedia('(hover: none)').matches) return;

  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  let mx = -300, my = -300;
  let rx = -300, ry = -300;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function animRing() {
    rx += (mx - rx) * 0.1;
    ry += (my - ry) * 0.1;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  })();

  document.querySelectorAll('a,button,.pc,.t-card,.partner-card,.cg-item,.add-btn,.h-btn').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  document.addEventListener('mousedown', () => document.body.classList.add('cursor-clicking'));
  document.addEventListener('mouseup',   () => document.body.classList.remove('cursor-clicking'));

  // Hide native cursor
  document.documentElement.style.cursor = 'none';
  document.querySelectorAll('a,button,input,textarea').forEach(el => el.style.cursor = 'none');
})();

// ====== HERO SPOTLIGHT (follows mouse) ======
(function initHeroSpotlight() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  hero.style.setProperty('--mx', '50%');
  hero.style.setProperty('--my', '50%');

  hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width  * 100).toFixed(1) + '%');
    hero.style.setProperty('--my', ((e.clientY - r.top)  / r.height * 100).toFixed(1) + '%');
  });
})();

// ====== EXPANDABLE TABS — Product Category Filter ======
(function initExpandableTabs() {
  const tabsEl = document.getElementById('prodTabs');
  if (!tabsEl) return;

  const tabs  = tabsEl.querySelectorAll('.exp-tab[data-filter]');
  const cards = document.querySelectorAll('.pc[data-category]');

  function filterProducts(filter) {
    cards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;

      if (match) {
        card.classList.remove('et-out');
        // Small delay so browser repaints before opacity transition
        requestAnimationFrame(() => {
          requestAnimationFrame(() => card.classList.remove('et-hidden'));
        });
      } else {
        card.classList.add('et-hidden');
        card.addEventListener('transitionend', function hide(e) {
          if (e.propertyName !== 'opacity') return;
          // Only hide if still not matching
          if (card.dataset.category !== filter && filter !== 'all') {
            card.classList.add('et-out');
          }
          card.removeEventListener('transitionend', hide);
        });
      }
    });
  }

  function setActiveTab(tab) {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    filterProducts(tab.dataset.filter);
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', e => {
      e.stopPropagation();
      setActiveTab(tab);
    });
  });

  // Click outside → reset to "all"
  document.addEventListener('click', e => {
    if (!e.target.closest('.exp-tabs')) {
      const allTab = tabsEl.querySelector('[data-filter="all"]');
      if (allTab && !allTab.classList.contains('active')) {
        setActiveTab(allTab);
      }
    }
  });
})();

// ====== MAGNETIC BUTTONS ======
document.querySelectorAll('.btn-gold, .btn-wa').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r  = btn.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width  / 2) * 0.22;
    const dy = (e.clientY - r.top  - r.height / 2) * 0.22;
    btn.style.transform = `translate(${dx}px,${dy}px) scale(1.02)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
    btn.style.transition = 'transform .5s cubic-bezier(.16,1,.3,1), box-shadow .3s ease';
    setTimeout(() => btn.style.transition = '', 500);
  });
});
