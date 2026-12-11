(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('mobile-menu');

  function onScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      menu.classList.toggle('is-open', !open);
      document.body.classList.toggle('no-scroll', !open);
    });

    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
        document.body.classList.remove('no-scroll');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
        document.body.classList.remove('no-scroll');
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && menu.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
        document.body.classList.remove('no-scroll');
      }
    });

    // Dev helper: append ?menu to preview the open mobile menu
    if (/(?:\?|&)menu(?:&|=|$)/.test(window.location.search)) {
      toggle.setAttribute('aria-expanded', 'true');
      menu.classList.add('is-open');
      document.body.classList.add('no-scroll');
    }
  }

  // Template category filter
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-filter]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.template-card[data-cat]'));
  if (chips.length && cards.length) {
    var note = document.getElementById('template-note');

    function applyFilter(filter, label) {
      var shown = 0;
      cards.forEach(function (card) {
        var visible = filter === 'all'
          ? card.getAttribute('data-featured') === 'true'
          : card.getAttribute('data-cat') === filter;
        card.hidden = !visible;
        if (visible) shown++;
      });
      if (note) {
        note.textContent = filter === 'all'
          ? 'Showing one example per category. Choose a category to see every template.'
          : 'Showing all ' + shown + ' templates in ' + label + '.';
      }
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var filter = chip.getAttribute('data-filter');
        chips.forEach(function (c) {
          var active = c === chip;
          c.classList.toggle('is-active', active);
          c.setAttribute('aria-pressed', String(active));
        });
        applyFilter(filter, chip.textContent.trim());
      });
    });

    applyFilter('all', 'All templates');

    // Dev helper: ?cat=cars opens a category filter on load
    var catParam = new URLSearchParams(window.location.search).get('cat');
    if (catParam) {
      var match = chips.filter(function (c) { return c.getAttribute('data-filter') === catParam; })[0];
      if (match) match.click();
    }
  }

  // Scroll reveal
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var staticPreview = /(?:\?|&)static(?:&|=|$)/.test(window.location.search);
  if (reveals.length && !staticPreview && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Current year
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Dev helper: append ?metrics to inspect viewport width vs. scroll width
  if (/(?:\?|&)metrics(?:&|=|$)/.test(window.location.search)) {
    document.title = document.documentElement.scrollWidth + '/' + document.documentElement.clientWidth;
  }
})();
