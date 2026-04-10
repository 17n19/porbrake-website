/* ===================================================
   POR BRAKE - Main JavaScript
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  const getLangText = (key) => window.PorBrakeI18n?.t(key) || '';

  /* --- Theme Toggle --- */
  const THEME_KEY = 'porbrake-theme';
  const themeToggle = document.getElementById('themeToggle');

  function updateToggleIcon() {
    if (!themeToggle) return;
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    themeToggle.textContent = current === 'dark' ? '☀️' : '🌙';
    themeToggle.setAttribute('aria-label', current === 'dark' ? getLangText('switchToLight') : getLangText('switchToDark'));
    themeToggle.title = current === 'dark' ? getLangText('switchToLight') : getLangText('switchToDark');
  }
  updateToggleIcon();
  window.updateThemeToggleIcon = updateToggleIcon;

  document.addEventListener('porbrake:languagechange', () => {
    updateToggleIcon();
  });

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem(THEME_KEY, next);
      updateToggleIcon();
    });
  }

  /* --- Mobile Nav Toggle --- */
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  /* --- Active Nav Link --- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* --- Scroll-to-Top Button --- */
  const scrollBtn = document.querySelector('.scroll-top');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('visible', window.scrollY > 400);
    });
    scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* --- Parts Filter (index.html & parts.html) --- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const partCards  = document.querySelectorAll('.part-card');
  if (filterBtns.length && partCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;
        partCards.forEach(card => {
          const match = cat === 'all' || card.dataset.cat === cat;
          card.style.display = match ? '' : 'none';
        });
      });
    });
  }

  /* --- Parts Search (parts.html) --- */
  const searchInput = document.querySelector('#partsSearch');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase().trim();
      partCards.forEach(card => {
        const name = card.querySelector('.part-name')?.textContent.toLowerCase() || '';
        const cat  = card.querySelector('.part-cat')?.textContent.toLowerCase()  || '';
        card.style.display = (name.includes(query) || cat.includes(query)) ? '' : 'none';
      });
    });
  }

  /* --- Add to Cart Toast --- */
  const addBtns = document.querySelectorAll('.part-add');
  const toast   = document.querySelector('.toast');
  const toastName = document.querySelector('.toast-part-name');
  if (addBtns.length && toast) {
    let toastTimer;
    addBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.part-card');
        const name = card?.querySelector('.part-name')?.textContent || getLangText('partFallback');
        if (toastName) toastName.textContent = name;
        clearTimeout(toastTimer);
        toast.classList.add('show');
        toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
      });
    });
    const closeToast = document.querySelector('.toast-close');
    if (closeToast) closeToast.addEventListener('click', () => toast.classList.remove('show'));
  }

  /* --- Contact Form Submit --- */
  const contactForm = document.querySelector('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('[type="submit"]');
      btn.textContent = getLangText('messageSent');
      btn.style.background = '#28a745';
      btn.disabled = true;
      setTimeout(() => {
        contactForm.reset();
        btn.textContent = getLangText('sendMessage');
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    });
  }

  /* --- Scroll Reveal Animation --- */
  const revealEls = document.querySelectorAll(
    '.service-card, .part-card, .testimonial-card, .why-item, .team-card, .contact-card, .service-detail-card'
  );
  if ('IntersectionObserver' in window && revealEls.length) {
    revealEls.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, 60 * (Array.from(revealEls).indexOf(entry.target) % 4));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(el => observer.observe(el));
  }

  /* --- Price Range Slider (parts.html) --- */
  const priceRange  = document.querySelector('#priceRange');
  const priceOutput = document.querySelector('#priceOutput');
  if (priceRange && priceOutput) {
    priceRange.addEventListener('input', () => {
      priceOutput.textContent = `฿0 – ฿${parseInt(priceRange.value).toLocaleString()}`;
    });
  }

  /* --- Sidebar Checkboxes filter (parts.html) --- */
  const sidebarChecks = document.querySelectorAll('.sidebar-list input[type="checkbox"]');
  if (sidebarChecks.length) {
    sidebarChecks.forEach(cb => {
      cb.addEventListener('change', () => {
        const checkedCats = Array.from(sidebarChecks)
          .filter(c => c.checked)
          .map(c => c.value);
        partCards.forEach(card => {
          if (checkedCats.length === 0) {
            card.style.display = '';
          } else {
            card.style.display = checkedCats.includes(card.dataset.cat) ? '' : 'none';
          }
        });
      });
    });
  }

  /* --- Sticky Navbar shadow on scroll --- */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.style.boxShadow = window.scrollY > 10
        ? '0 4px 20px rgba(0,0,0,0.5)'
        : '0 2px 12px rgba(0,0,0,0.4)';
    });
  }

});
