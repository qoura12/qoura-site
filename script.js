(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Edit these two values only.
     WHATSAPP_NUMBER: digits only, with country code, no + or spaces.
                      Example for Egypt: 201234567890
     While it is still the bracketed placeholder, links keep the placeholder.
     ------------------------------------------------------------------ */
  var WHATSAPP_NUMBER = '201145237482';
  var WHATSAPP_MESSAGE = 'السلام عليكم، حابب أعرف أكتر عن تطبيق قوره لإدارة الجيم.';

  var hasRealNumber = /^\d{8,15}$/.test(WHATSAPP_NUMBER);
  var waUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(WHATSAPP_MESSAGE);

  // Every WhatsApp button opens the same prefilled Arabic message.
  document.querySelectorAll('[data-wa]').forEach(function (link) {
    link.setAttribute('href', waUrl);
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener');
  });

  // Show the number as text once a real one is set.
  if (hasRealNumber) {
    document.querySelectorAll('[data-wa-number]').forEach(function (el) {
      el.textContent = '+' + WHATSAPP_NUMBER;
    });
  }

  // Reveal sections as they scroll into view.
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Footer year.
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // If the logo file is missing, fall back to a gold Q mark drawn in CSS-friendly inline SVG.
  document.querySelectorAll('img[data-logo]').forEach(function (img) {
    img.addEventListener('error', function () {
      var mark = document.createElement('span');
      mark.setAttribute('role', 'img');
      mark.setAttribute('aria-label', 'قوره');
      mark.style.cssText = 'display:inline-grid;place-items:center;width:44px;height:44px;' +
        'background:#F5B719;color:#050B1A;font:700 28px/1 "Reem Kufi",sans-serif;' +
        'transform:skewX(-12deg);border-radius:8px;direction:ltr';
      mark.textContent = 'Q';
      img.replaceWith(mark);
    }, { once: true });
  });
})();
