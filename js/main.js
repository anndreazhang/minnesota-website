// Scroll progress bar
const progressBar = document.getElementById('scrollProgress');
if (progressBar) {
  const updateProgress = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.transform = `scaleX(${total > 0 ? Math.min(1, window.scrollY / total) : 0})`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

// Nav: transparent on homepage hero only; solid on all other pages
const nav = document.querySelector('.site-nav');
if (nav) {
  if (document.getElementById('hero')) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  } else {
    nav.classList.add('scrolled');
  }
}

// Mobile nav toggle
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => navLinks.classList.remove('open'))
  );
}

// Scroll reveal — supports .reveal, .reveal-left, .reveal-right, .reveal-scale
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
if (revealEls.length) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10, rootMargin: '0px 0px -30px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));
}

// Hero parallax
const heroBg = document.querySelector('.hero-bg');
if (heroBg) {
  window.addEventListener('scroll', () => {
    heroBg.style.transform = `translateY(${window.scrollY * 0.28}px)`;
  }, { passive: true });
}

// Hero panel items — staggered fade-in on load
const panelItems = document.querySelectorAll('.panel-item');
panelItems.forEach((item, i) => {
  item.style.opacity = '0';
  item.style.transform = 'translateY(20px)';
  setTimeout(() => {
    item.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    item.style.opacity = '1';
    item.style.transform = 'none';
  }, 700 + i * 120);
});

// Contact form tab switcher
const tabBtns  = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b  => b.classList.remove('active'));
    tabPanes.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const target = document.getElementById(btn.dataset.tab);
    if (target) target.classList.add('active');
  });
});

// Form submission with required-field validation
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const btn = form.querySelector('.btn-submit');
    if (!btn) return;
    const orig = btn.textContent;
    btn.textContent = 'Message Sent!';
    btn.style.background = '#16A34A';
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
});

// Blog pagination — 9 per page, 3×3 grid
const blogGrid = document.querySelector('.blog-all-grid');
if (blogGrid) {
  const cards      = Array.from(blogGrid.querySelectorAll('.blog-card'));
  const PER_PAGE   = 9;
  const totalPages = Math.ceil(cards.length / PER_PAGE);
  let   currentPage = 1;

  function showPage(page) {
    const start = (page - 1) * PER_PAGE;
    const end   = start + PER_PAGE;
    cards.forEach((card, i) => {
      card.style.display = (i >= start && i < end) ? '' : 'none';
    });
    document.querySelectorAll('.page-btn').forEach(btn => {
      btn.classList.toggle('active', parseInt(btn.dataset.page) === page);
    });
    const prevBtn = document.querySelector('.page-nav-btn.prev');
    const nextBtn = document.querySelector('.page-nav-btn.next');
    if (prevBtn) prevBtn.disabled = page === 1;
    if (nextBtn) nextBtn.disabled = page === totalPages;
    const listing = document.querySelector('.blog-listing');
    if (listing) window.scrollTo({ top: listing.offsetTop - 80, behavior: 'smooth' });
  }

  // Build pagination controls
  const pagination = document.createElement('div');
  pagination.className = 'blog-pagination';
  pagination.setAttribute('aria-label', 'Blog page navigation');

  const prevBtn = document.createElement('button');
  prevBtn.className = 'page-nav-btn prev';
  prevBtn.textContent = '← Prev';
  prevBtn.setAttribute('aria-label', 'Previous page');
  prevBtn.addEventListener('click', () => {
    if (currentPage > 1) { currentPage--; showPage(currentPage); }
  });
  pagination.appendChild(prevBtn);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement('button');
    btn.className = 'page-btn';
    btn.textContent = i;
    btn.dataset.page = i;
    btn.setAttribute('aria-label', `Page ${i}`);
    btn.addEventListener('click', () => { currentPage = i; showPage(i); });
    pagination.appendChild(btn);
  }

  const nextBtn = document.createElement('button');
  nextBtn.className = 'page-nav-btn next';
  nextBtn.textContent = 'Next →';
  nextBtn.setAttribute('aria-label', 'Next page');
  nextBtn.addEventListener('click', () => {
    if (currentPage < totalPages) { currentPage++; showPage(currentPage); }
  });
  pagination.appendChild(nextBtn);

  blogGrid.parentNode.appendChild(pagination);
  showPage(1);
}
