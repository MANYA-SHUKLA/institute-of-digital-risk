(function () {
  'use strict';

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      e.preventDefault();
      var target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        var menu = document.getElementById('nav-menu');
        var toggle = document.querySelector('.nav-toggle');
        if (menu && menu.classList.contains('is-open')) {
          menu.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  var navToggle = document.querySelector('.nav-toggle');
  var navMenu = document.getElementById('nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !expanded);
      navMenu.classList.toggle('is-open', !expanded);
    });
  }

  var form = document.querySelector('.contact-form');
  var overlay = document.getElementById('popup-overlay');
  var popupMessage = document.getElementById('popup-message');
  var popupClose = document.querySelector('.popup-close');

  function openPopup(text) {
    if (popupMessage) popupMessage.textContent = text;
    if (overlay) {
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      popupClose && popupClose.focus();
    }
  }

  function closePopup() {
    if (overlay) {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
    }
  }

  if (popupClose) {
    popupClose.addEventListener('click', closePopup);
  }
  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closePopup();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('is-open')) closePopup();
  });

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('#name').value;
      var email = form.querySelector('#email').value;
      var message = form.querySelector('#message').value;
      console.log('Form submit (placeholder):', { name: name, email: email, message: message });
      openPopup('Thank you. Your message has been received. We will be in touch at ' + email + '.');
      form.reset();
    });
  }

  var sections = document.querySelectorAll('.section');
  if (typeof IntersectionObserver !== 'undefined' && sections.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal');
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    sections.forEach(function (section) {
      revealObserver.observe(section);
    });
  } else {
    sections.forEach(function (section) {
      section.classList.add('reveal');
    });
  }
})();
