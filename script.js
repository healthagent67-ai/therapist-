(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  var sticky = document.getElementById('stickyCta');
  var hero = document.querySelector('.hero');
  var final = document.getElementById('book');

  document.getElementById('year').textContent = new Date().getFullYear();

  /* Header shadow once scrolled */
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 8);

    /* Mobile sticky booking bar: show after the hero, hide at the closing CTA */
    if (sticky) {
      var pastHero = window.scrollY > hero.offsetHeight * 0.75;
      var atEnd = final && final.getBoundingClientRect().top < window.innerHeight * 0.6;
      var show = pastHero && !atEnd;
      sticky.classList.toggle('show', show);
      sticky.setAttribute('aria-hidden', show ? 'false' : 'true');
      var link = sticky.querySelector('a');
      if (link) link.tabIndex = show ? 0 : -1;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('open', open);
  }
  menuBtn.addEventListener('click', function () {
    setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  /* Scroll reveal */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* If the portrait fails to load, fall back to the monogram */
  document.querySelectorAll('.portrait-frame img, .about-frame img').forEach(function (img) {
    img.addEventListener('error', function () { img.style.display = 'none'; });
  });
})();
