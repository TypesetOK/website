/**
 * TypesetOK — small site script.
 * No theme switcher, no language switcher, no reading progress.
 */
(function () {
  'use strict';

  var toggle = document.getElementById('navToggle');
  var mobileNav = document.getElementById('mobileNav');

  if (toggle && mobileNav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobileNav.classList.toggle('is-open', open);
    };

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    mobileNav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setOpen(false);
    });
  }

  // Floating download button: visible only when no main download button is in view.
  var floatingCta = document.getElementById('floatingCta');
  var mainDownloads = document.querySelectorAll('[data-main-download]');

  if (floatingCta) {
    var setFloatingVisible = function (visible) {
      floatingCta.classList.toggle('is-visible', visible);
      floatingCta.setAttribute('aria-hidden', visible ? 'false' : 'true');
      floatingCta.tabIndex = visible ? 0 : -1;
    };

    if (mainDownloads.length && 'IntersectionObserver' in window) {
      var visibleSet = new Set();
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target);
          } else {
            visibleSet.delete(entry.target);
          }
        });
        setFloatingVisible(visibleSet.size === 0);
      }, { threshold: 0.05 });

      mainDownloads.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      setFloatingVisible(true);
    }
  }

  // Show the real latest release number when GitHub answers.
  // The page ships with a static fallback, so this is optional.
  var slots = document.querySelectorAll('[data-release-version]');
  if (!slots.length || !('fetch' in window)) return;

  fetch('https://api.github.com/repos/TypesetOK/typesetok/releases/latest', {
    headers: { Accept: 'application/vnd.github+json' }
  })
    .then(function (response) {
      if (!response.ok) throw new Error('GitHub release request failed');
      return response.json();
    })
    .then(function (release) {
      if (!release || typeof release.tag_name !== 'string') return;
      var version = release.tag_name.replace(/^v/i, '');
      slots.forEach(function (slot) {
        slot.textContent = version;
      });
    })
    .catch(function () {
      /* Keep the static fallback version. */
    });
})();
