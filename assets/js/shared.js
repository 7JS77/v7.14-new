/* Aurexon GmbH v7.14 — Shared JS Utilities */

// Scroll-triggered reveal
(function() {
  const elems = document.querySelectorAll('.scroll-reveal');
  if (!elems.length || !('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver(
    (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } }),
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  elems.forEach(el => obs.observe(el));
})();
