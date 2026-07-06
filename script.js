/* ============================================================
   RILEY & CO — site behaviour
   Small, dependency-free JS. Each block below is independent,
   so you can delete a block if you ever remove that feature.
   ============================================================ */

// --- Header background on scroll ---
const header = document.getElementById('siteHeader');
function updateHeader() {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// --- Mobile nav toggle ---
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});
// Close mobile menu after tapping a link
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// --- Scroll reveal for sections ---
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => observer.observe(el));
} else {
  // Fallback: just show everything
  revealEls.forEach(el => el.classList.add('is-visible'));
}

// --- Quote form (placeholder submit handling) ---
// This does NOT send data anywhere yet. When the quotation backend
// is ready, replace the contents of this function with a fetch()
// call to that system, or point the <form> at a service like Formspree.
const quoteForm = document.getElementById('quoteForm');
quoteForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thanks! This form is a placeholder for now — connect it to your quotation system or email to start receiving real requests.');
  quoteForm.reset();
});

// --- Footer year ---
document.getElementById('year').textContent = new Date().getFullYear();
