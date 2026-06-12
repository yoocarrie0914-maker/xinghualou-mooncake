// Navigation scroll effect
const nav = document.getElementById('nav');

function updateNav() {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

// Scroll reveal animation
const revealTargets = document.querySelectorAll(
  '.timeline-row, .detail-card, .ingredient-card, .craft-step, .gift-item'
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal', 'visible');
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
);

revealTargets.forEach((el) => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// Staggered craft step reveal
const craftSteps = document.querySelectorAll('.craft-step');
const craftObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('reveal', 'visible');
        }, i * 60);
        craftObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

craftSteps.forEach((step) => {
  step.classList.add('reveal');
  craftObserver.observe(step);
});

// Gift image hover 3D tilt effect
const giftWraps = document.querySelectorAll('.gift-img-wrap');

giftWraps.forEach((wrap) => {
  wrap.addEventListener('mousemove', (e) => {
    const rect = wrap.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    wrap.style.transform = `perspective(600px) rotateX(${y * -10}deg) rotateY(${x * 10}deg) translateY(-8px)`;
  });

  wrap.addEventListener('mouseleave', () => {
    wrap.style.transform = 'perspective(600px) rotateX(0) rotateY(0) translateY(0)';
  });
});

// Smooth anchor navigation
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
