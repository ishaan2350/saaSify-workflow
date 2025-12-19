// Main Interactions (New robust version)
document.addEventListener('DOMContentLoaded', () => {
  initMenuSystem();

  // Optional: GSAP
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    initAnimations();
  }
});

function initMenuSystem() {
  console.log('Initializing Menu System...');
  const toggle = document.querySelector('.menu-toggle');
  const overlay = document.querySelector('.menu-overlay');

  if (!toggle || !overlay) {
    console.error('Menu elements not found in DOM.');
    return;
  }

  // Toggle Event
  toggle.addEventListener('click', (e) => {
    // Prevent default browser behavior if any
    e.preventDefault();

    // Toggle Active Classes
    const isExpanded = toggle.classList.toggle('active');
    overlay.classList.toggle('active');

    // ARIA Update
    toggle.setAttribute('aria-expanded', isExpanded);

    // Body Scroll Lock
    document.body.style.overflow = isExpanded ? 'hidden' : '';

    // Animations (if newly opened)
    if (isExpanded && typeof gsap !== 'undefined') {
      gsap.fromTo('.menu-link',
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.1, duration: 0.4, ease: 'power2.out' }
      );

      gsap.fromTo('.menu-box',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, delay: 0.2, duration: 0.4 }
      );
    }
  });

  // Close on Link Click
  overlay.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initAnimations() {
  // Hero Entrance
  gsap.from('.navbar', { y: -50, opacity: 0, duration: 1, ease: 'power3.out' });
  gsap.from('h1', { y: 50, opacity: 0, duration: 1, delay: 0.2, ease: 'power3.out' });
  gsap.from('.fade-in-up', { y: 30, opacity: 0, duration: 1, delay: 0.4 });

  // Scroll Triggers
  gsap.utils.toArray('.card').forEach(card => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 85%'
      },
      y: 40,
      opacity: 0,
      duration: 0.6
    });
  });
}
