import './style.css';

/* ============================================================
   FUTURE MANPOWER - MAIN JS MODULE
   ============================================================ */

// ----------------------------------------------------------
// 1. PRELOADER
// ----------------------------------------------------------
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.style.overflow = '';
    }, 1200);
  });
  document.body.style.overflow = 'hidden';
}

// ----------------------------------------------------------
// 2. DARK MODE
// ----------------------------------------------------------
function initDarkMode() {
  const toggleBtns = document.querySelectorAll('.dark-toggle');
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const currentTheme = saved || (prefersDark ? 'dark' : 'light');
  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  updateToggleIcons(currentTheme);
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      updateToggleIcons(next);
    });
  });
}
function updateToggleIcons(theme) {
  document.querySelectorAll('.dark-toggle').forEach(btn => {
    btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
    btn.setAttribute('aria-label', theme === 'dark' ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي');
  });
}

// ----------------------------------------------------------
// 3. SMART STICKY NAVBAR
// ----------------------------------------------------------
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  let lastScrollY = window.scrollY;
  let ticking = false;

  function updateNav() {
    const currentY = window.scrollY;
    if (currentY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    if (currentY > lastScrollY && currentY > 300) {
      navbar.classList.add('nav-hidden');
    } else {
      navbar.classList.remove('nav-hidden');
    }
    lastScrollY = currentY;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateNav);
      ticking = true;
    }
  }, { passive: true });

  // Active link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// ----------------------------------------------------------
// 4. MOBILE MENU
// ----------------------------------------------------------
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ----------------------------------------------------------
// 5. AOS — ANIMATE ON SCROLL (custom lightweight)
// ----------------------------------------------------------
function initAOS() {
  const elements = document.querySelectorAll('[data-aos]');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.getAttribute('data-aos-delay') || 0);
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

// ----------------------------------------------------------
// 6. COUNTER ANIMATION
// ----------------------------------------------------------
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-counter'));
  const duration = 2200;
  const start = performance.now();
  const startVal = 0;

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(startVal + (target - startVal) * eased).toLocaleString('ar-EG');
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ----------------------------------------------------------
// 7. HERO SLIDESHOW
// ----------------------------------------------------------
function initHeroSlideshow() {
  const slides = document.querySelectorAll('.hero-slide');
  if (slides.length < 2) return;
  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 5000);
}

// ----------------------------------------------------------
// 8. NEWS TICKER (duplicate content for seamless loop)
// ----------------------------------------------------------
function initTicker() {
  const content = document.querySelector('.ticker-content');
  if (!content) return;
  const clone = content.cloneNode(true);
  content.parentElement.appendChild(clone);
}

// ----------------------------------------------------------
// 9. PARTNERS LOGOS (duplicate for seamless loop)
// ----------------------------------------------------------
function initPartnersScroll() {
  const track = document.querySelector('.partners-track');
  if (!track) return;
  const clone = track.cloneNode(true);
  track.parentElement.appendChild(clone);
}

// ----------------------------------------------------------
// 10. TESTIMONIALS SLIDER
// ----------------------------------------------------------
function initTestimonialsSlider() {
  const slider = document.querySelector('.testimonials-slider');
  if (!slider) return;
  const track = slider.querySelector('.testimonials-track');
  const cards = track.querySelectorAll('.testimonial-card');
  const dotsContainer = slider.querySelector('.slider-dots');
  const prevBtn = slider.querySelector('.slider-prev');
  const nextBtn = slider.querySelector('.slider-next');
  if (!cards.length) return;

  let current = 0;
  const visibleCount = () => {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  };

  function getMaxSlide() {
    return Math.max(0, cards.length - visibleCount());
  }

  function goTo(idx) {
    const max = getMaxSlide();
    current = Math.max(0, Math.min(idx, max));
    const cardWidth = cards[0].offsetWidth + 24;
    track.style.transform = `translateX(${current * cardWidth}px)`;
    updateDots();
  }

  function buildDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    const max = getMaxSlide() + 1;
    for (let i = 0; i <= getMaxSlide(); i++) {
      const dot = document.createElement('div');
      dot.className = 'slider-dot' + (i === current ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    if (!dotsContainer) return;
    dotsContainer.querySelectorAll('.slider-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  prevBtn?.addEventListener('click', () => goTo(current - 1));
  nextBtn?.addEventListener('click', () => goTo(current + 1));

  buildDots();
  window.addEventListener('resize', () => { buildDots(); goTo(0); });

  let autoTimer = setInterval(() => goTo(current + 1 > getMaxSlide() ? 0 : current + 1), 5000);
  slider.addEventListener('mouseenter', () => clearInterval(autoTimer));
  slider.addEventListener('mouseleave', () => {
    autoTimer = setInterval(() => goTo(current + 1 > getMaxSlide() ? 0 : current + 1), 5000);
  });
}

// ----------------------------------------------------------
// 11. JOBS FILTER (jobs.html)
// ----------------------------------------------------------
function initJobsFilter() {
  const searchInput = document.getElementById('jobSearch');
  const countryFilter = document.getElementById('countryFilter');
  const specFilter = document.getElementById('specFilter');
  const jobsGrid = document.querySelector('.jobs-grid');
  if (!jobsGrid) return;

  function filterJobs() {
    const searchTerm = searchInput?.value?.toLowerCase().trim() || '';
    const country = countryFilter?.value || '';
    const spec = specFilter?.value || '';
    const cards = jobsGrid.querySelectorAll('.job-card');
    let visible = 0;

    cards.forEach(card => {
      const title = card.querySelector('.job-title')?.textContent.toLowerCase() || '';
      const cardCountry = card.getAttribute('data-country') || '';
      const cardSpec = card.getAttribute('data-spec') || '';
      const matchSearch = !searchTerm || title.includes(searchTerm);
      const matchCountry = !country || cardCountry === country;
      const matchSpec = !spec || cardSpec === spec;

      if (matchSearch && matchCountry && matchSpec) {
        card.style.display = '';
        visible++;
      } else {
        card.style.display = 'none';
      }
    });

    const noMsg = jobsGrid.querySelector('.no-jobs-msg');
    if (noMsg) noMsg.style.display = visible === 0 ? '' : 'none';
  }

  searchInput?.addEventListener('input', filterJobs);
  countryFilter?.addEventListener('change', filterJobs);
  specFilter?.addEventListener('change', filterJobs);
}

// ----------------------------------------------------------
// 12. MULTI-STEP FORM (apply.html)
// ----------------------------------------------------------
function initMultiStepForm() {
  const form = document.getElementById('applyForm');
  if (!form) return;

  const steps = form.querySelectorAll('.form-step');
  const stepItems = document.querySelectorAll('.step-item');
  const stepGaps = document.querySelectorAll('.step-gap');
  let currentStep = 0;

  function showStep(idx) {
    steps.forEach((s, i) => s.classList.toggle('active', i === idx));
    stepItems.forEach((item, i) => {
      item.classList.toggle('active', i === idx);
      item.classList.toggle('completed', i < idx);
    });
    stepGaps.forEach((gap, i) => {
      gap.classList.toggle('completed', i < idx);
    });
    window.scrollTo({ top: document.querySelector('.form-card').offsetTop - 100, behavior: 'smooth' });
  }

  form.querySelectorAll('.btn-next').forEach(btn => {
    btn.addEventListener('click', () => {
      if (validateStep(currentStep)) {
        currentStep++;
        showStep(currentStep);
      }
    });
  });

  form.querySelectorAll('.btn-prev').forEach(btn => {
    btn.addEventListener('click', () => {
      currentStep--;
      showStep(currentStep);
    });
  });

  showStep(0);
}

function validateStep(step) {
  const currentStepEl = document.querySelectorAll('.form-step')[step];
  if (!currentStepEl) return true;
  const fields = currentStepEl.querySelectorAll('[required]');
  let valid = true;

  fields.forEach(field => {
    clearError(field);
    const value = field.value.trim();

    if (!value) {
      showError(field, 'هذا الحقل مطلوب');
      valid = false;
      return;
    }
    if (field.type === 'tel') {
      if (!/^01[0-2,5]{1}[0-9]{8}$/.test(value)) {
        showError(field, 'أدخل رقم هاتف مصري صحيح');
        valid = false;
        return;
      }
    }
    if (field.type === 'number') {
      const num = parseInt(value);
      if (isNaN(num) || num < 18 || num > 60) {
        showError(field, 'يجب أن يكون السن بين 18 و 60');
        valid = false;
        return;
      }
    }
    if (field.type === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        showError(field, 'أدخل بريد إلكتروني صحيح');
        valid = false;
        return;
      }
    }
  });

  return valid;
}

function showError(field, msg) {
  field.classList.add('error');
  let errEl = field.parentElement.querySelector('.form-error');
  if (!errEl) {
    errEl = document.createElement('span');
    errEl.className = 'form-error';
    field.parentElement.appendChild(errEl);
  }
  errEl.textContent = msg;
  errEl.classList.add('visible');
}

function clearError(field) {
  field.classList.remove('error');
  const errEl = field.parentElement.querySelector('.form-error');
  if (errEl) errEl.classList.remove('visible');
}

// ----------------------------------------------------------
// 13. FILE UPLOAD DRAG & DROP
// ----------------------------------------------------------
function initFileUploads() {
  document.querySelectorAll('.file-upload-area').forEach(area => {
    const input = area.querySelector('input[type="file"]');
    if (!input) return;
    const fileList = area.parentElement.querySelector('.file-list') || (() => {
      const fl = document.createElement('div');
      fl.className = 'file-list';
      area.parentElement.appendChild(fl);
      return fl;
    })();

    area.addEventListener('click', () => input.click());

    ['dragenter', 'dragover'].forEach(e => {
      area.addEventListener(e, ev => { ev.preventDefault(); area.classList.add('dragover'); });
    });
    ['dragleave', 'drop'].forEach(e => {
      area.addEventListener(e, ev => { ev.preventDefault(); area.classList.remove('dragover'); });
    });
    area.addEventListener('drop', ev => {
      const files = ev.dataTransfer.files;
      handleFiles(files, input, fileList, area);
    });
    input.addEventListener('change', () => {
      handleFiles(input.files, input, fileList, area);
    });
  });
}

function handleFiles(files, input, fileList, area) {
  const allowed = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png'];
  fileList.innerHTML = '';
  Array.from(files).forEach(file => {
    const ext = file.name.split('.').pop().toLowerCase();
    if (!allowed.includes(ext)) {
      const errItem = document.createElement('div');
      errItem.className = 'file-item';
      errItem.style.background = 'var(--error-100)';
      errItem.textContent = `❌ ${file.name} — نوع غير مسموح`;
      fileList.appendChild(errItem);
      return;
    }
    const item = document.createElement('div');
    item.className = 'file-item';
    item.textContent = `✅ ${file.name}`;
    fileList.appendChild(item);
  });
  // Update the area text
  const countEl = area.querySelector('.file-upload-text');
  if (countEl) {
    const valid = Array.from(files).filter(f => allowed.includes(f.name.split('.').pop().toLowerCase()));
    if (valid.length > 0) countEl.textContent = `تم اختيار ${valid.length} ملف(ات)`;
  }
}

// ----------------------------------------------------------
// 14. FAQ TABS & ACCORDION
// ----------------------------------------------------------
function initFAQ() {
  const tabs = document.querySelectorAll('.faq-tab');
  const panels = document.querySelectorAll('.faq-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.getAttribute('data-tab'));
      if (target) target.classList.add('active');
    });
  });

  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const isOpen = item.classList.contains('open');
      item.closest('.faq-panel')?.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

// ----------------------------------------------------------
// 15. CONTACT FORM VALIDATION
// ----------------------------------------------------------
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      clearError(field);
      if (!field.value.trim()) {
        showError(field, 'هذا الحقل مطلوب');
        valid = false;
      } else if (field.type === 'tel') {
        if (!/^01[0-2,5]{1}[0-9]{8}$/.test(field.value.trim())) {
          showError(field, 'أدخل رقم هاتف صحيح');
          valid = false;
        }
      } else if (field.type === 'email') {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
          showError(field, 'أدخل بريد إلكتروني صحيح');
          valid = false;
        }
      }
    });

    if (!valid) {
      e.preventDefault();
      form.querySelector('.form-control.error')?.focus();
    }
  });
}

// ----------------------------------------------------------
// 16. INLINE FORM VALIDATION (apply form)
// ----------------------------------------------------------
function initInlineValidation() {
  document.querySelectorAll('.form-control').forEach(field => {
    field.addEventListener('blur', () => {
      if (!field.hasAttribute('required')) return;
      clearError(field);
      if (!field.value.trim()) {
        showError(field, 'هذا الحقل مطلوب');
      }
    });
    field.addEventListener('input', () => clearError(field));
  });
}

// ----------------------------------------------------------
// 17. SCROLL TO TOP
// ----------------------------------------------------------
function initScrollTop() {
  const scrollBtn = document.getElementById('scrollTopBtn');
  if (!scrollBtn) return;
  window.addEventListener('scroll', () => {
    scrollBtn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ----------------------------------------------------------
// 18. INIT ALL
// ----------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initDarkMode();
  initNavbar();
  initMobileMenu();
  initAOS();
  initCounters();
  initHeroSlideshow();
  initTicker();
  initPartnersScroll();
  initTestimonialsSlider();
  initJobsFilter();
  initMultiStepForm();
  initFileUploads();
  initFAQ();
  initContactForm();
  initInlineValidation();
  initScrollTop();
});
