// Purelane: reveals any .rv element when it scrolls into view. Include once via
// {{ 'purelane-reveal.js' | asset_url | script_tag }} in theme.liquid (defer-loaded).
(function () {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );
  function observeAll() {
    document.querySelectorAll('.rv:not(.in)').forEach(function (el) { io.observe(el); });
  }
  observeAll();
  // Re-scan when sections are added/reordered in the theme editor
  document.addEventListener('shopify:section:load', observeAll);
})();
