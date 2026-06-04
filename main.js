// ===========================
// TAVERNA KAKHETI — MAIN JS
// ===========================


document.addEventListener('DOMContentLoaded', () => {


  // 1. NAVBAR SCROLL EFFECT
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
  }


  // 2. MOBILE BURGER MENU
  const burger = document.querySelector('.navbar__burger');
  const navLinks = document.querySelector('.navbar__links');
  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const spans = burger.querySelectorAll('span');
      const isOpen = navLinks.classList.contains('open');
      burger.setAttribute('aria-expanded', isOpen);
      spans[0].style.transform = isOpen ? 'translateY(7px) rotate(45deg)' : '';
      spans[1].style.opacity  = isOpen ? '0' : '';
      spans[2].style.transform = isOpen ? 'translateY(-7px) rotate(-45deg)' : '';
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        burger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      });
    });
  }


  // 3. ACTIVE NAV LINK
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar__links a').forEach(link => {
    if (link.getAttribute('href') === currentPage) link.classList.add('active');
  });


  // 4. SCROLL REVEAL
  const revealEls = document.querySelectorAll('.feature-card, .menu-item, .team-card, .testimonial-card, .gallery-item, .info-block');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    observer.observe(el);
  });


  // 5. MENU CATEGORY FILTER
  const catBtns  = document.querySelectorAll('.menu-cat-btn');
  const menuItems = document.querySelectorAll('.menu-item');
  catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      catBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.cat;
      menuItems.forEach(item => {
        const show = filter === 'all' || item.dataset.cat === filter;
        item.style.display = show ? 'block' : 'none';
      });
    });
  });


  // 6. TOAST HELPER
  function showToast(icon, msg) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.innerHTML = `<span class="toast__icon"></span><span class="toast__msg"></span>`;
      document.body.appendChild(toast);
    }
    toast.querySelector('.toast__icon').textContent = icon;
    toast.querySelector('.toast__msg').textContent  = msg;
    toast.classList.add('show');
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => toast.classList.remove('show'), 3500);
  }


  // 7. RESERVATION FORM
  const resForm = document.getElementById('reservationForm');
  if (resForm) {
    resForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = resForm.querySelector('[name="name"]').value.trim();
      const date = resForm.querySelector('[name="date"]').value;
      const time = resForm.querySelector('[name="time"]').value;
      if (!name || !date || !time) {
        showToast('⚠️', 'გთხოვთ შეავსოთ ყველა სავალდებულო ველი.');
        return;
      }
      showToast('✅', `${name}, თქვენი ჯავშანი ${date}-ს ${time}-ზე დადასტურებულია!`);
      resForm.reset();
    });
  }


  // 8. CONTACT FORM
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('📨', 'თქვენი შეტყობინება გაიგზავნა! მალე დაგიკავშირდებით.');
      contactForm.reset();
    });
  }


  // 9. COUNTER ANIMATION
  const counters = document.querySelectorAll('.stat__number[data-target]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => counterObserver.observe(el));


  function animateCounter(el) {
    const target   = +el.dataset.target;
    const suffix   = el.dataset.suffix || '';
    const duration = 1600;
    const step     = target / (duration / 16);
    let current    = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current) + suffix;
      if (current >= target) clearInterval(timer);
    }, 16);
  }


  // 10. GALLERY LIGHTBOX (simple toast)
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      showToast('🖼️', 'გალერეა — სურათი გაზრდილ ვიდ გამოჩნდებოდა!');
    });
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.click();
      }
    });
  });


});



