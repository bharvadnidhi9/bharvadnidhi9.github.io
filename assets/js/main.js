/* ==========================================================================
   Portfolio behavior — Nidhi Bharvad
   ==========================================================================
   Shared behavior used on every page:
   - Mobile menu toggle (click, Esc, link click) with aria-expanded
   - Nav pill turns slightly more solid after 20px of scroll
   - IntersectionObserver scroll reveal (fade-up, once per element)
   - Copy email button with clipboard API and execCommand fallback
   - Back to top link (smooth, honors reduced motion)
   - Legacy hash-anchor redirects on index.html only

   Every function first checks that its elements exist.
   Idempotent, wrapped in try/catch. No localStorage.
   ========================================================================== */

(function () {
  'use strict';

  const EMAIL = 'bharvadnidhi11@gmail.com';

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* ---------- Mobile menu ---------- */
  function setupMobileMenu() {
    try {
      const btn = document.getElementById('mobile-menu-btn');
      const menu = document.getElementById('nav-mobile');
      if (!btn || !menu) return;

      function openMenu() {
        btn.setAttribute('aria-expanded', 'true');
        menu.classList.add('is-open');
      }
      function closeMenu() {
        btn.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
      }

      btn.addEventListener('click', function () {
        if (btn.getAttribute('aria-expanded') === 'true') {
          closeMenu();
        } else {
          openMenu();
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menu.classList.contains('is-open')) {
          closeMenu();
        }
      });

      menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMenu);
      });
    } catch (err) {
      // no-op: never break page load
    }
  }

  /* ---------- Nav background on scroll ---------- */
  function setupNavScroll() {
    try {
      const nav = document.querySelector('.nav');
      if (!nav) return;
      function onScroll() {
        if (window.scrollY > 20) {
          nav.style.background = 'rgba(234, 247, 240, 0.92)';
        } else {
          nav.style.background = 'rgba(234, 247, 240, 0.78)';
        }
      }
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    } catch (err) {
      // no-op
    }
  }

  /* ---------- Scroll reveal ---------- */
  function setupReveal() {
    try {
      if (prefersReducedMotion()) return;
      if (!document.documentElement.classList.contains('js')) return;
      if (!window.IntersectionObserver) {
        // No observer: keep everything visible, drop the js-only hidden state
        document.documentElement.classList.remove('js');
        return;
      }
      const targets = document.querySelectorAll('.reveal');
      if (!targets.length) return;
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      targets.forEach(function (el) { io.observe(el); });
    } catch (err) {
      // no-op
    }
  }

  /* ---------- Copy email ---------- */
  function copyText(text) {
    return new Promise(function (resolve) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(function () { resolve(true); }, function () { resolve(fallbackCopy(text)); });
        return;
      }
      resolve(fallbackCopy(text));
    });
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    ta.style.top = '-9999px';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    finally { document.body.removeChild(ta); }
    return ok;
  }
  function setupCopyEmail() {
    try {
      document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
        var original = btn.textContent || 'Copy email';
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          copyText(EMAIL).then(function (ok) {
            btn.textContent = ok ? 'Copied' : 'Copy email';
            setTimeout(function () { btn.textContent = original; }, 2000);
          });
        });
      });
    } catch (err) {
      // no-op
    }
  }

  /* ---------- Back to top ---------- */
  function setupBackToTop() {
    try {
      document.querySelectorAll('a[href="#top"]').forEach(function (link) {
        link.addEventListener('click', function (e) {
          e.preventDefault();
          if (prefersReducedMotion()) {
            window.scrollTo({ top: 0, left: 0 });
          } else {
            window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
          }
        });
      });
    } catch (err) {
      // no-op
    }
  }

  /* ---------- Legacy hash-anchor redirects (index.html only) ---------- */
  function setupHashRedirect() {
    try {
      var last = location.pathname.replace(/^.*[\/]/, '');
      if (last !== '' && last !== 'index.html' && last !== 'index.htm') return;
      var map = {
        '#about': '/about/',
        '#skills': '/skills/',
        '#projects': '/projects/',
        '#contact': '/contact/',
        '#journey': '/about/#experience',
      };
      var target = map[location.hash];
      if (target) {
        location.replace(location.origin + target);
      }
    } catch (err) {
      // no-op
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupMobileMenu();
    setupNavScroll();
    setupReveal();
    setupCopyEmail();
    setupBackToTop();
    setupHashRedirect();
  });
})();
