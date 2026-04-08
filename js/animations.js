/**
 * POS NEXUS - Advanced Animations
 * Animaciones revolucionarias tipo crypto 2026
 */

// ─── PARTICLE SYSTEM ───
class ParticleSystem {
  constructor(container, options = {}) {
    this.container = container;
    this.options = {
      particleCount: options.particleCount || 50,
      color: options.color || '#6366f1',
      size: options.size || { min: 2, max: 6 },
      speed: options.speed || { min: 0.5, max: 2 },
      ...options
    };
    
    this.particles = [];
    this.init();
  }
  
  init() {
    for (let i = 0; i < this.options.particleCount; i++) {
      this.createParticle();
    }
  }
  
  createParticle() {
    const particle = document.createElement('div');
    const size = this.randomBetween(this.options.size.min, this.options.size.max);
    
    particle.className = 'particle';
    particle.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background: ${this.options.color};
      border-radius: 50%;
      pointer-events: none;
      opacity: ${this.randomBetween(0.3, 0.8)};
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      transition: transform ${this.randomBetween(3, 8)}s ease-in-out;
    `;
    
    this.container.appendChild(particle);
    this.animateParticle(particle);
  }
  
  animateParticle(particle) {
    const duration = this.randomBetween(5000, 15000);
    const xMove = this.randomBetween(-100, 100);
    const yMove = this.randomBetween(-100, 100);
    
    particle.animate([
      { transform: 'translate(0, 0)' },
      { transform: `translate(${xMove}px, ${yMove}px)` },
      { transform: 'translate(0, 0)' }
    ], {
      duration,
      iterations: Infinity,
      easing: 'ease-in-out'
    });
  }
  
  randomBetween(min, max) {
    return Math.random() * (max - min) + min;
  }
}

// ─── TILT EFFECT ───
class TiltEffect {
  constructor(element, options = {}) {
    this.element = element;
    this.options = {
      maxTilt: options.maxTilt || 15,
      perspective: options.perspective || 1000,
      scale: options.scale || 1.02,
      ...options
    };
    
    this.init();
  }
  
  init() {
    this.element.style.transformStyle = 'preserve-3d';
    this.element.style.perspective = `${this.options.perspective}px`;
    
    this.element.addEventListener('mousemove', (e) => this.handleMouseMove(e));
    this.element.addEventListener('mouseleave', () => this.handleMouseLeave());
  }
  
  handleMouseMove(e) {
    const rect = this.element.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -this.options.maxTilt;
    const rotateY = ((x - centerX) / centerX) * this.options.maxTilt;
    
    this.element.style.transform = `
      perspective(${this.options.perspective}px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale3d(${this.options.scale}, ${this.options.scale}, ${this.options.scale})
    `;
  }
  
  handleMouseLeave() {
    this.element.style.transform = `
      perspective(${this.options.perspective}px)
      rotateX(0deg)
      rotateY(0deg)
      scale3d(1, 1, 1)
    `;
  }
}

// ─── TEXT SCRAMBLE EFFECT ───
class TextScramble {
  constructor(element, chars = '!<>-_\\/[]{}—=+*^?#________') {
    this.element = element;
    this.chars = chars;
    this.originalText = element.textContent;
  }
  
  scramble() {
    const length = this.originalText.length;
    let iteration = 0;
    
    const interval = setInterval(() => {
      this.element.textContent = this.originalText
        .split('')
        .map((char, index) => {
          if (index < iteration) {
            return this.originalText[index];
          }
          return this.chars[Math.floor(Math.random() * this.chars.length)];
        })
        .join('');
      
      if (iteration >= length) {
        clearInterval(interval);
      }
      
      iteration += 1 / 3;
    }, 30);
  }
}

// ─── MAGNETIC BUTTON ───
class MagneticButton {
  constructor(element, options = {}) {
    this.element = element;
    this.options = {
      strength: options.strength || 30,
      ...options
    };
    
    this.init();
  }
  
  init() {
    this.element.addEventListener('mousemove', (e) => this.handleMouseMove(e));
    this.element.addEventListener('mouseleave', () => this.handleMouseLeave());
  }
  
  handleMouseMove(e) {
    const rect = this.element.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    const distance = Math.sqrt(x * x + y * y);
    const strength = Math.min(distance, this.options.strength);
    
    const angle = Math.atan2(y, x);
    const moveX = Math.cos(angle) * strength * 0.3;
    const moveY = Math.sin(angle) * strength * 0.3;
    
    this.element.style.transform = `translate(${moveX}px, ${moveY}px)`;
  }
  
  handleMouseLeave() {
    this.element.style.transform = 'translate(0, 0)';
  }
}

// ─── GLOW CURSOR ───
class GlowCursor {
  constructor(options = {}) {
    this.options = {
      color: options.color || 'rgba(99, 102, 241, 0.3)',
      size: options.size || 300,
      ...options
    };
    
    this.cursor = null;
    this.init();
  }
  
  init() {
    this.cursor = document.createElement('div');
    this.cursor.className = 'glow-cursor';
    this.cursor.style.cssText = `
      position: fixed;
      width: ${this.options.size}px;
      height: ${this.options.size}px;
      background: radial-gradient(circle, ${this.options.color} 0%, transparent 70%);
      border-radius: 50%;
      pointer-events: none;
      z-index: 0;
      opacity: 0;
      transition: opacity 0.3s ease;
      transform: translate(-50%, -50%);
    `;
    
    document.body.appendChild(this.cursor);
    
    document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
    document.addEventListener('mouseenter', () => this.show());
    document.addEventListener('mouseleave', () => this.hide());
  }
  
  handleMouseMove(e) {
    requestAnimationFrame(() => {
      this.cursor.style.left = `${e.clientX}px`;
      this.cursor.style.top = `${e.clientY}px`;
    });
  }
  
  show() {
    this.cursor.style.opacity = '1';
  }
  
  hide() {
    this.cursor.style.opacity = '0';
  }
}

// ─── REVEAL ON SCROLL ───
function initAdvancedReveal() {
  const reveals = document.querySelectorAll('[data-reveal]');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const type = entry.target.dataset.reveal || 'fade';
        const delay = entry.target.dataset.revealDelay || 0;
        
        setTimeout(() => {
          entry.target.classList.add(`reveal-${type}--active`);
        }, delay);
        
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
  });
  
  reveals.forEach(reveal => observer.observe(reveal));
}

// ─── PARALLAX LAYERS ───
function initParallaxLayers() {
  const layers = document.querySelectorAll('[data-parallax]');
  
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    layers.forEach(layer => {
      const speed = parseFloat(layer.dataset.parallax) || 0.5;
      const yPos = -(scrolled * speed);
      layer.style.transform = `translateY(${yPos}px)`;
    });
  }, { passive: true });
}

// ─── TYPEWRITER EFFECT ───
class Typewriter {
  constructor(element, texts, options = {}) {
    this.element = element;
    this.texts = texts;
    this.options = {
      speed: options.speed || 100,
      deleteSpeed: options.deleteSpeed || 50,
      pause: options.pause || 2000,
      ...options
    };
    
    this.textIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;
    
    this.type();
  }
  
  type() {
    const currentText = this.texts[this.textIndex];
    
    if (this.isDeleting) {
      this.element.textContent = currentText.substring(0, this.charIndex - 1);
      this.charIndex--;
    } else {
      this.element.textContent = currentText.substring(0, this.charIndex + 1);
      this.charIndex++;
    }
    
    let typeSpeed = this.isDeleting ? this.options.deleteSpeed : this.options.speed;
    
    if (!this.isDeleting && this.charIndex === currentText.length) {
      typeSpeed = this.options.pause;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.textIndex = (this.textIndex + 1) % this.texts.length;
    }
    
    setTimeout(() => this.type(), typeSpeed);
  }
}

// ─── INIT ALL ───
document.addEventListener('DOMContentLoaded', () => {
  // Advanced reveal
  initAdvancedReveal();
  
  // Parallax layers
  initParallaxLayers();
  
  // Initialize magnetic buttons
  document.querySelectorAll('.btn--magnetic').forEach(btn => {
    new MagneticButton(btn);
  });
  
  // Initialize tilt effects
  document.querySelectorAll('[data-tilt]').forEach(el => {
    new TiltEffect(el);
  });
  
  // Initialize text scramble on hover
  document.querySelectorAll('[data-scramble]').forEach(el => {
    const scrambler = new TextScramble(el);
    el.addEventListener('mouseenter', () => scrambler.scramble());
  });
  
  // Initialize glow cursor on hero
  const hero = document.querySelector('.hero');
  if (hero && !window.matchMedia('(pointer: coarse)').matches) {
    new GlowCursor();
  }
  
  // Typewriter for hero subtitle
  const typewriterEl = document.querySelector('[data-typewriter]');
  if (typewriterEl) {
    const texts = JSON.parse(typewriterEl.dataset.typewriter);
    new Typewriter(typewriterEl, texts);
  }
});

// ─── EXPORT CLASSES ───
window.POSNexus = {
  ParticleSystem,
  TiltEffect,
  TextScramble,
  MagneticButton,
  GlowCursor,
  Typewriter
};
