/**
 * POS NEXUS - Main JavaScript
 * Interacciones y funcionalidades principales
 */

// ─── CONFIGURACIÓN ───
const CONFIG = {
  scrollThreshold: 50,
  animationDuration: 600,
  easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  observerThreshold: 0.2
};

// ─── INICIALIZACIÓN ───
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollAnimations();
  initPricingToggle();
  initGallery();
  initSmoothScroll();
  initCounters();
});

// ─── NAVEGACIÓN ───
function initNavigation() {
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav__toggle');
  const mobileMenu = document.querySelector('.nav__mobile');
  
  // Scroll effect
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add/remove scrolled class
    if (currentScroll > CONFIG.scrollThreshold) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
    
    lastScroll = currentScroll;
  }, { passive: true });
  
  // Mobile menu toggle
  if (toggle && mobileMenu) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu on link click
    mobileMenu.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }
}

// ─── SCROLL ANIMATIONS ───
function initScrollAnimations() {
  const observerOptions = {
    threshold: CONFIG.observerThreshold,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Animate counters if present
        const counters = entry.target.querySelectorAll('[data-counter]');
        counters.forEach(counter => animateCounter(counter));
        
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe all reveal elements
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
    observer.observe(el);
  });
  
  // Stagger animations for grids
  document.querySelectorAll('.features__grid, .pricing__grid, .gallery__grid').forEach(grid => {
    const items = grid.children;
    Array.from(items).forEach((item, index) => {
      item.style.transitionDelay = `${index * 100}ms`;
    });
  });
}

// ─── PRICING TOGGLE ───
function initPricingToggle() {
  const toggle = document.querySelector('.pricing__toggle-switch');
  const solPrices = document.querySelectorAll('.price-sol');
  const usdPrices = document.querySelectorAll('.price-usd');
  
  if (!toggle) return;
  
  let isUSD = false;
  
  toggle.addEventListener('click', () => {
    isUSD = !isUSD;
    toggle.classList.toggle('active', isUSD);
    
    // Update price displays
    solPrices.forEach(price => {
      price.style.display = isUSD ? 'none' : 'inline';
    });
    
    usdPrices.forEach(price => {
      price.style.display = isUSD ? 'inline' : 'none';
    });
    
    // Update labels
    const labels = document.querySelectorAll('.pricing__toggle-label');
    labels.forEach((label, index) => {
      label.classList.toggle('active', index === (isUSD ? 1 : 0));
    });
    
    // Animate price change
    document.querySelectorAll('.pricing-card__number').forEach(num => {
      num.style.animation = 'none';
      num.offsetHeight; // Trigger reflow
      num.style.animation = 'scale-pulse 0.3s ease';
    });
  });
}

// ─── GALLERY LIGHTBOX ───
function initGallery() {
  const items = document.querySelectorAll('.gallery__item');
  const lightbox = document.querySelector('.lightbox');
  const lightboxClose = document.querySelector('.lightbox__close');
  const lightboxContent = document.querySelector('.lightbox__content img');
  
  if (!lightbox) return;
  
  items.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img && lightboxContent) {
        lightboxContent.src = img.src;
        lightboxContent.alt = img.alt;
      }
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });
  
  // Close lightbox
  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };
  
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
  
  // Keyboard escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
}

// ─── SMOOTH SCROLL ───
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      
      if (target) {
        const navHeight = document.querySelector('.nav').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ─── COUNTER ANIMATION ───
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  
  counters.forEach(counter => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(counter);
          observer.unobserve(counter);
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(counter);
  });
}

function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-counter'));
  const duration = 2000;
  const start = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function (ease-out)
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(easeOut * target);
    
    element.textContent = current.toLocaleString();
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target.toLocaleString();
    }
  }
  
  requestAnimationFrame(update);
}

// ─── UTILIDADES ───

/**
 * Throttle function
 */
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * Debounce function
 */
function debounce(func, wait) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

/**
 * Add parallax effect to elements
 */
function addParallax(element, speed = 0.5) {
  window.addEventListener('scroll', throttle(() => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * speed;
    element.style.transform = `translateY(${rate}px)`;
  }, 16));
}

// ─── PERFORMANCE ───
// Prefers reduced motion
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.style.setProperty('--transition-fast', '0ms');
  document.documentElement.style.setProperty('--transition-base', '0ms');
  document.documentElement.style.setProperty('--transition-slow', '0ms');
}
