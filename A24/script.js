/* ===========================
   A24 RESIDENCES — SCRIPT.JS
   =========================== */

document.addEventListener('DOMContentLoaded', () => {

  // ===== CUSTOM CURSOR =====
  const cursor = document.getElementById('cursor');
  const trail = document.getElementById('cursorTrail');

  if (cursor && trail) {
    let mouseX = 0, mouseY = 0;
    let trailX = 0, trailY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    });

    function animateTrail() {
      trailX += (mouseX - trailX) * 0.1;
      trailY += (mouseY - trailY) * 0.1;
      trail.style.left = trailX + 'px';
      trail.style.top = trailY + 'px';
      requestAnimationFrame(animateTrail);
    }
    animateTrail();

    // Scale cursor on hover targets
    const hoverTargets = document.querySelectorAll('a, button, .room-card, .store-item, .amenity-tab, .store-cat, .retreat-card, .program-card');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.background = 'var(--gold-light)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width = '10px';
        cursor.style.height = '10px';
        cursor.style.background = 'var(--gold)';
      });
    });
  }


  // ===== NAVBAR SCROLL =====
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });


  // ===== HAMBURGER / MOBILE MENU =====
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });


  // ===== SCROLL REVEAL =====
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => revealObserver.observe(el));


  // ===== HERO TITLE STAGGER =====
  const heroLines = document.querySelectorAll('.hero-title .line');
  heroLines.forEach((line, i) => {
    line.style.opacity = '0';
    line.style.transform = 'translateY(40px)';
    line.style.transition = `opacity 1s cubic-bezier(0.16,1,0.3,1) ${0.3 + i * 0.15}s, transform 1s cubic-bezier(0.16,1,0.3,1) ${0.3 + i * 0.15}s`;
    setTimeout(() => {
      line.style.opacity = '1';
      line.style.transform = 'translateY(0)';
    }, 100);
  });

  // Stagger other hero elements
  const heroRevealEls = document.querySelectorAll('.hero-eyebrow, .hero-sub, .hero-actions');
  heroRevealEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)`;
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 800 + i * 150);
  });


  // ===== AMENITY TABS =====
  const amenityTabs = document.querySelectorAll('.amenity-tab');
  const amenityPanels = document.querySelectorAll('.amenity-panel');

  amenityTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      amenityTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      amenityPanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.id === `tab-${target}`) {
          panel.classList.add('active');
          // Re-trigger reveals inside the newly shown panel
          panel.querySelectorAll('.reveal').forEach(el => {
            if (!el.classList.contains('visible')) {
              el.classList.add('visible');
            }
          });
        }
      });
    });
  });


  // ===== STORE FILTERING =====
  const storeCats = document.querySelectorAll('.store-cat');
  const storeItems = document.querySelectorAll('.store-item');

  storeCats.forEach(cat => {
    cat.addEventListener('click', () => {
      const filter = cat.dataset.cat;

      storeCats.forEach(c => c.classList.remove('active'));
      cat.classList.add('active');

      storeItems.forEach(item => {
        if (filter === 'all' || item.dataset.cat === filter) {
          item.classList.remove('hidden');
          item.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });


  // ===== ADD TO CART TOAST =====
  const addBtns = document.querySelectorAll('.store-add');
  const toast = document.getElementById('cartToast');
  let toastTimeout;

  addBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const itemName = btn.closest('.store-item').querySelector('h4').textContent;

      // Visual feedback on button
      btn.textContent = '✓ Added';
      btn.style.background = 'var(--gold)';
      btn.style.color = 'var(--black)';
      btn.style.borderColor = 'var(--gold)';

      setTimeout(() => {
        btn.textContent = 'Add to Bag';
        btn.style.background = '';
        btn.style.color = '';
        btn.style.borderColor = '';
      }, 2000);

      // Show toast
      clearTimeout(toastTimeout);
      document.querySelector('.toast-msg').textContent = `${itemName} added to bag`;
      toast.classList.add('show');
      toastTimeout = setTimeout(() => toast.classList.remove('show'), 3000);
    });
  });


  // ===== BOOKING FORM =====
  const bookBtn = document.getElementById('bookBtn');
  const bookModal = document.getElementById('bookModal');
  const modalClose = document.getElementById('modalClose');
  const modalOk = document.getElementById('modalOk');

  function openModal() {
    bookModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    bookModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (bookBtn) {
    bookBtn.addEventListener('click', () => {
      // Basic validation
      const select = document.querySelector('.form-select');
      if (!select.value) {
        select.style.borderColor = '#e74c3c';
        select.focus();
        setTimeout(() => select.style.borderColor = '', 2000);
        return;
      }
      openModal();
    });
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOk) modalOk.addEventListener('click', closeModal);
  if (bookModal) {
    bookModal.addEventListener('click', (e) => {
      if (e.target === bookModal) closeModal();
    });
  }

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });


  // ===== SMOOTH ANCHOR SCROLLING =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 72; // nav height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  // ===== ROOM CARD PARALLAX =====
  const roomCards = document.querySelectorAll('.room-card');
  
  const parallaxObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  roomCards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s`;
    parallaxObserver.observe(card);
  });


  // ===== TICKER PAUSE ON HOVER =====
  const ticker = document.querySelector('.ticker-track');
  if (ticker) {
    ticker.addEventListener('mouseenter', () => {
      ticker.style.animationPlayState = 'paused';
    });
    ticker.addEventListener('mouseleave', () => {
      ticker.style.animationPlayState = 'running';
    });
  }


  // ===== PROGRAM / RETREAT CARD HOVER =====
  const programCards = document.querySelectorAll('.program-card');
  programCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.querySelector('.program-num').style.color = 'rgba(201,168,76,0.3)';
    });
    card.addEventListener('mouseleave', () => {
      card.querySelector('.program-num').style.color = 'rgba(201,168,76,0.12)';
    });
  });


  // ===== ANIMATED COUNTER (Philosophy Section) =====
  function animateValue(el, start, end, duration) {
    let startTime = null;
    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const value = Math.floor(progress * (end - start) + start);
      el.textContent = String(value).padStart(3, '0');
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const philosophyNum = document.querySelector('.philosophy-number');
  if (philosophyNum) {
    const numObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateValue(philosophyNum, 0, 1, 1200);
          numObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    numObserver.observe(philosophyNum);
  }


  // ===== HERO BACKGROUND PARALLAX ON SCROLL =====
  const heroBg = document.querySelector('.hero-bg');
  window.addEventListener('scroll', () => {
    if (!heroBg) return;
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroBg.style.transform = `translateY(${scrollY * 0.3}px)`;
    }
  }, { passive: true });


  // ===== DYNAMIC DATE DEFAULTS FOR BOOKING FORM =====
  const dateInputs = document.querySelectorAll('input[type="date"]');
  if (dateInputs.length >= 2) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 3);

    const fmt = (d) => d.toISOString().split('T')[0];
    dateInputs[0].value = fmt(tomorrow);
    dateInputs[0].min = fmt(tomorrow);
    dateInputs[1].value = fmt(nextWeek);
    dateInputs[1].min = fmt(tomorrow);

    // Ensure checkout is after checkin
    dateInputs[0].addEventListener('change', () => {
      const checkin = new Date(dateInputs[0].value);
      checkin.setDate(checkin.getDate() + 1);
      dateInputs[1].min = fmt(checkin);
      if (new Date(dateInputs[1].value) <= new Date(dateInputs[0].value)) {
        dateInputs[1].value = fmt(checkin);
      }
    });
  }


  // ===== STORE ITEM HOVER LIFT =====
  storeItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.zIndex = '2';
      item.style.boxShadow = '0 20px 60px rgba(0,0,0,0.6)';
    });
    item.addEventListener('mouseleave', () => {
      item.style.zIndex = '';
      item.style.boxShadow = '';
    });
  });


  // ===== ACTIVE NAV LINK ON SCROLL =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link:not(.nav-cta)');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
      if (
        scrollPos >= section.offsetTop &&
        scrollPos < section.offsetTop + section.offsetHeight
      ) {
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${section.id}`) {
            link.style.color = 'var(--gold)';
          }
        });
      }
    });
  }, { passive: true });


  console.log(
    '%cA24 RESIDENCES\n%cWhere Story Becomes Space',
    'font-size:24px; font-weight:bold; color:#c9a84c; font-family:Georgia,serif;',
    'font-size:12px; color:#888; font-family:monospace; letter-spacing:0.2em;'
  );

});