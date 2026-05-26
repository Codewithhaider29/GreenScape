function initInteractiveScripts() {

  const navbar              = document.getElementById('navbar');
  const navWrapper          = navbar ? navbar.querySelector('div.max-w-7xl') : null;
  const logoLink            = document.querySelector('#navbar > div > a');
  const logoText            = logoLink ? logoLink.querySelector('span') : null;
  const navItems            = document.querySelectorAll('#navbar nav a');
  const ctaBtn              = document.getElementById('nav-quote-btn');
  const mobileMenuToggleBtn = document.getElementById('mobile-menu-toggle');

  function updateNavbar() {
    if (window.scrollY > 40) {
      navbar.classList.add('sticky-nav');
      if (navWrapper) {
        navWrapper.classList.add('py-4');
        navWrapper.classList.remove('py-6');
      }
      if (logoLink)  { logoLink.classList.remove('text-forest');    logoLink.classList.add('text-white'); }
      if (logoText)  { logoText.classList.remove('text-forest');    logoText.classList.add('text-white'); }
      navItems.forEach(item => {
        item.classList.remove('text-forest/80', 'hover:text-forest');
        item.classList.add('text-white/90', 'hover:text-white');
      });
      if (mobileMenuToggleBtn) { mobileMenuToggleBtn.classList.remove('text-forest'); mobileMenuToggleBtn.classList.add('text-white'); }
      if (ctaBtn)    { ctaBtn.classList.remove('bg-forest', 'text-white'); ctaBtn.classList.add('bg-white', 'text-forest'); }
    } else {
      navbar.classList.remove('sticky-nav');
      if (navWrapper) {
        navWrapper.classList.remove('py-4');
        navWrapper.classList.add('py-6');
      }
      if (logoLink)  { logoLink.classList.remove('text-white');     logoLink.classList.add('text-forest'); }
      if (logoText)  { logoText.classList.remove('text-white');     logoText.classList.add('text-forest'); }
      navItems.forEach(item => {
        item.classList.remove('text-white/90', 'hover:text-white');
        item.classList.add('text-forest/80', 'hover:text-forest');
      });
      if (mobileMenuToggleBtn) { mobileMenuToggleBtn.classList.remove('text-white'); mobileMenuToggleBtn.classList.add('text-forest'); }
      if (ctaBtn)    { ctaBtn.classList.remove('bg-white', 'text-forest'); ctaBtn.classList.add('bg-forest', 'text-white'); }
    }
  }

  if (navbar) {
    window.addEventListener('scroll', updateNavbar);
    updateNavbar();
  }

  const drawer         = document.getElementById('drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const menuIcon       = document.getElementById('menu-icon');
  let drawerOpen       = false;

  function toggleMobileDrawer() {
    drawerOpen = !drawerOpen;
    if (drawerOpen) {
      drawer.classList.remove('translate-x-full');
      drawerBackdrop.classList.remove('opacity-0', 'pointer-events-none');
      drawerBackdrop.classList.add('opacity-100');
      if (menuIcon) menuIcon.setAttribute('d', 'M6 18L18 6M6 6l12 12');
    } else {
      drawer.classList.add('translate-x-full');
      drawerBackdrop.classList.remove('opacity-100');
      drawerBackdrop.classList.add('opacity-0', 'pointer-events-none');
      if (menuIcon) menuIcon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
    }
  }

  if (mobileMenuToggleBtn) mobileMenuToggleBtn.addEventListener('click', toggleMobileDrawer);
  if (drawerBackdrop)      drawerBackdrop.addEventListener('click', toggleMobileDrawer);
  document.querySelectorAll('.drawer-link').forEach(link => {
    link.addEventListener('click', () => { if (drawerOpen) toggleMobileDrawer(); });
  });

  const baSlider    = document.getElementById('ba-slider');
  const baBefore    = document.getElementById('ba-before');
  const baDivider   = document.getElementById('ba-divider');
  const baContainer = document.getElementById('ba-container');

  if (baSlider && baBefore && baDivider && baContainer) {
    function updateBA(val) {
      baBefore.style.width   = val + '%';
      baDivider.style.left   = val + '%';
    }
    baSlider.addEventListener('input', (e) => updateBA(e.target.value));

    let baIsDragging  = false;
    const baHandle    = baDivider.querySelector('.ba-handle');
    if (baHandle) {
      baHandle.addEventListener('mousedown',  () => baIsDragging = true);
      baHandle.addEventListener('touchstart', () => baIsDragging = true, { passive: true });
    }
    document.addEventListener('mouseup',  () => baIsDragging = false);
    document.addEventListener('touchend', () => baIsDragging = false);

    baContainer.addEventListener('mousemove', (e) => {
      if (!baIsDragging) return;
      const rect = baContainer.getBoundingClientRect();
      const pct  = Math.min(100, Math.max(0, (e.clientX - rect.left) / rect.width * 100));
      baSlider.value = pct;
      updateBA(pct);
    });
    baContainer.addEventListener('touchmove', (e) => {
      if (!baIsDragging) return;
      const rect = baContainer.getBoundingClientRect();
      const pct  = Math.min(100, Math.max(0, (e.touches[0].clientX - rect.left) / rect.width * 100));
      baSlider.value = pct;
      updateBA(pct);
    }, { passive: true });
  }

  document.querySelectorAll('.faq-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item   = trigger.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');

      // Close all open items first
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-answer').style.maxHeight = '0px';
        i.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });

      // Open clicked item if it was not already open
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  const counters    = document.querySelectorAll('[data-counter]');
  const counterObs  = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.counter);
        const suffix = el.dataset.suffix || '';
        let current  = 0;
        const step   = Math.max(1, Math.ceil(target / 60));
        const timer  = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = current.toLocaleString() + suffix;
          if (current >= target) clearInterval(timer);
        }, 25);
        counterObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObs.observe(c));

  const progressIndicator = document.getElementById('scroll-progress');
  if (progressIndicator) {
    window.addEventListener('scroll', () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled     = (window.scrollY / scrollHeight) * 100;
      progressIndicator.style.width = scrolled + '%';
    });
  }

  const seasonalBanner = document.getElementById('seasonal-banner');
  const closeBannerBtn = document.getElementById('close-banner');
  if (seasonalBanner && closeBannerBtn) {
    closeBannerBtn.addEventListener('click', () => {
      seasonalBanner.classList.add('hidden');
    });
  }

  const filterBtns     = document.querySelectorAll('.portfolio-filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (filterBtns.length > 0 && portfolioItems.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Reset all button styles
        filterBtns.forEach(b => {
          b.classList.remove('bg-forest', 'text-white', 'shadow-md');
          b.classList.add('bg-sage/40', 'text-forest');
        });
        // Activate clicked button
        btn.classList.add('bg-forest', 'text-white', 'shadow-md');
        btn.classList.remove('bg-sage/40', 'text-forest');

        const filterValue = btn.dataset.filter;
        portfolioItems.forEach(item => {
          if (filterValue === 'all' || item.dataset.category === filterValue) {
            item.style.display = 'block';
            setTimeout(() => {
              item.style.opacity   = '1';
              item.style.transform = 'scale(1)';
            }, 50);
          } else {
            item.style.opacity   = '0';
            item.style.transform = 'scale(0.95)';
            setTimeout(() => { item.style.display = 'none'; }, 300);
          }
        });
      });
    });
  }
}

function initSwiper() {
  new Swiper('.testimonial-swiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    grabCursor: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      768: { slidesPerView: 2, spaceBetween: 30 },
    },
  });
}

function initAOS() {
  AOS.init({
    duration: 800,
    once: false,                   // Animates on BOTH scroll directions
    mirror: true,                  // Re-animates out when scrolling past
    easing: 'ease-out-quad',
    offset: 80,
    anchorPlacement: 'top-bottom',
  });
}

window.addEventListener('DOMContentLoaded', () => {

  // Initialise all interactive scripts immediately
  initInteractiveScripts();

  const preloader   = document.getElementById('preloader');
  const progressBar = document.getElementById('preloader-bar');

  if (preloader && progressBar) {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);

        // Pause at 100% then fade out
        setTimeout(() => {
          preloader.classList.add('opacity-0', 'pointer-events-none');
          setTimeout(() => {
            preloader.remove();
            initAOS();
            initSwiper();
          }, 700);
        }, 300);
      }
      progressBar.style.width = progress + '%';
    }, 80);

  } else if (preloader) {
    // Fallback: no progress bar found
    preloader.classList.add('opacity-0', 'pointer-events-none');
    setTimeout(() => {
      preloader.remove();
      initAOS();
      initSwiper();
    }, 700);
  }
});
