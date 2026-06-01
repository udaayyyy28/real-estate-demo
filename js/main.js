document.addEventListener('DOMContentLoaded', () => {
  // Initialize all modular interactions
  initScrollReveal();
  initStickyHeader();
  initMobileMenu();
  initTimelineTabs();
  initStatsCounter();
  initAccordion();
  initTestimonialSlider();
  initPropertyCatalog();
  initContactForm();
});

/* ==========================================================================
   SCROLL REVEAL ENGINE
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  if (revealElements.length === 0) return;
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Only trigger once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });
  
  revealElements.forEach(el => revealObserver.observe(el));
}

/* ==========================================================================
   STICKY GLASSMORPHIC HEADER
   ========================================================================== */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   MOBILE NAVIGATION TOGGLE
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (!toggleBtn || !navMenu) return;
  
  toggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Toggle active state bars
    const spans = toggleBtn.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });
  
  // Close menu on nav link click
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      const spans = toggleBtn.querySelectorAll('span');
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    });
  });
}

/* ==========================================================================
   TIMELINE PROCESS TABS SWITCHER
   ========================================================================== */
function initTimelineTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  
  if (tabBtns.length === 0) return;
  
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      
      // Toggle active buttons
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Toggle active contents
      tabContents.forEach(content => {
        if (content.id === targetTab) {
          content.classList.add('active');
        } else {
          content.classList.remove('active');
        }
      });
    });
  });
}

/* ==========================================================================
   DYNAMIC COUNTER INCREMENTER
   ========================================================================== */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length === 0) return;
  
  const countUp = (element) => {
    const target = parseFloat(element.getAttribute('data-target'));
    const suffix = element.getAttribute('data-suffix') || '';
    const duration = 2000; // 2 seconds duration
    const startTime = performance.now();
    
    const updateCount = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease-out cubic formula
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = easeProgress * target;
      
      if (Number.isInteger(target)) {
        element.textContent = Math.floor(currentVal) + suffix;
      } else {
        element.textContent = currentVal.toFixed(1) + suffix;
      }
      
      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        element.textContent = target + suffix;
      }
    };
    
    requestAnimationFrame(updateCount);
  };
  
  const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  statNumbers.forEach(num => statsObserver.observe(num));
}

/* ==========================================================================
   INTERACTIVE SERVICES ACCORDION
   ========================================================================== */
function initAccordion() {
  const accordionItems = document.querySelectorAll('.accordion-item');
  const servicesImg = document.querySelector('.services-right-img img');
  
  if (accordionItems.length === 0) return;
  
  // Image mappings for each accordion panel
  const images = {
    'support': 'https://framerusercontent.com/images/ap3wcNleWacd2wGPga29SSFKqs.webp?width=810&height=1080',
    'buying': 'https://framerusercontent.com/images/Ks93GMrq40ZWcDVpTM363e2tBI.jpg?width=810&height=1080',
    'selling': 'https://framerusercontent.com/images/NKMaYJfPjech98FwoaqDbOPb4hs.webp?width=810&height=1012',
    'expert': 'https://framerusercontent.com/images/Dr4DrIQfuvSCLL5CrpGCOwVC9s.webp?width=810&height=1215'
  };

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    
    header.addEventListener('click', () => {
      const type = item.getAttribute('data-service');
      const isActive = item.classList.contains('active');
      
      // Close all accordion panels
      accordionItems.forEach(i => i.classList.remove('active'));
      
      if (!isActive) {
        item.classList.add('active');
        // Smoothly swap services photo with nice fade effect
        if (servicesImg && images[type]) {
          servicesImg.style.opacity = '0.3';
          setTimeout(() => {
            servicesImg.src = images[type];
            servicesImg.style.opacity = '1';
          }, 200);
        }
      }
    });
  });
}

/* ==========================================================================
   TESTIMONIALS TOUCH SLIDER
   ========================================================================== */
function initTestimonialSlider() {
  const track = document.querySelector('.slider-track');
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.slider-btn.prev');
  const nextBtn = document.querySelector('.slider-btn.next');
  
  if (!track || slides.length === 0) return;
  
  let currentIndex = 0;
  
  const updateSlider = () => {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  };
  
  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
      } else {
        currentIndex = slides.length - 1; // loop to end
      }
      updateSlider();
    });
    
    nextBtn.addEventListener('click', () => {
      if (currentIndex < slides.length - 1) {
        currentIndex++;
      } else {
        currentIndex = 0; // loop to start
      }
      updateSlider();
    });
  }
}

/* ==========================================================================
   LISTINGS CATALOG INTERACTIVE FILTERS & SEARCH
   ========================================================================== */
function initPropertyCatalog() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.querySelector('.search-input');
  const propertyCards = document.querySelectorAll('.property-card-item');
  const totalCountLabel = document.getElementById('catalog-total-count');
  
  if (propertyCards.length === 0) return;
  
  let activeFilter = 'All';
  let searchQuery = '';
  
  const filterListings = () => {
    let visibleCount = 0;
    
    propertyCards.forEach(card => {
      const type = card.getAttribute('data-type');
      const title = card.getAttribute('data-title').toLowerCase();
      const address = card.getAttribute('data-address').toLowerCase();
      
      const typeMatches = (activeFilter === 'All' || type === activeFilter);
      const searchMatches = (title.includes(searchQuery) || address.includes(searchQuery));
      
      if (typeMatches && searchMatches) {
        card.style.display = 'flex';
        card.style.animation = 'fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });
    
    // Update catalog total count label dynamically
    if (totalCountLabel) {
      totalCountLabel.textContent = `(${String(visibleCount).padStart(2, '0')})`;
    }
  };
  
  // Filter Button Click Handlers
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      activeFilter = btn.getAttribute('data-filter');
      filterListings();
    });
  });
  
  // Real-time fuzzy Search Box event listener
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      filterListings();
    });
  }
}

/* ==========================================================================
   CONTACT & BOOKING FORM HANDLERS
   ========================================================================== */
function initContactForm() {
  const forms = document.querySelectorAll('.interactive-form');
  
  forms.forEach(form => {
    const statusBox = form.querySelector('.form-status');
    const submitBtn = form.querySelector('button[type="submit"]');
    
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
      
      // Simulate beautiful API resolution (600ms network lag)
      setTimeout(() => {
        if (submitBtn) {
          submitBtn.textContent = 'Submitted ✓';
        }
        
        if (statusBox) {
          statusBox.textContent = 'Thank you! Your request has been successfully submitted. We will contact you shortly.';
          statusBox.className = 'form-status success';
          
          // Re-smooth scroll to status box
          statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        
        form.reset();
      }, 700);
    });
  });
}
