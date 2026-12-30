/* ========================================
   MAIN JAVASCRIPT
   ========================================

   Purpose: Provide useful DOM interactions for the portfolio site.
   - Mobile navigation toggle
   - Copy email address
   - Active navigation link highlighting
   - All functionality degraded gracefully if JS is disabled
   ======================================== */

(function () {
  'use strict';

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    setupMobileNav();
    setupCopyEmail();
    setupActiveNav();
    setupRevealAnimations();
    setupStaggeredReveals();
    setupNavScrollSpy();
    setupFocusVisible();
  }

  /*
   * Reveal animations using IntersectionObserver
   * - Fades in and lifts up sections/cards on scroll
   * - Respects prefers-reduced-motion
   * - Only runs once per element
   */
  function setupRevealAnimations() {
    // Don't run if reduced motion is preferred
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            // Unobserve after animation fires so it doesn't re-trigger
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    revealElements.forEach((el) => {
      observer.observe(el);
    });
  }

  /*
   * Resume-only cursor sparkle - exclusive to .nav__resume
   * A lightweight shimmer effect that activates only when hovering/focusing
   * the Resume CTA link. Never on navigation, body text, cards, or global mousemove.
   */
  function setupResumeSparkle() {
    const resumeLink = document.querySelector('.nav__resume');
    if (!resumeLink) return;

    const sparkle = document.createElement('span');
    sparkle.style.position = 'absolute';
    sparkle.style.inset = '0';
    sparkle.style.borderRadius = 'inherit';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.opacity = '0';
    sparkle.style.transition = 'opacity 0.3s ease';
    sparkle.innerHTML = '✦✦✦';
    resumeLink.style.display = 'relative';
    resumeLink.appendChild(sparkle);

    let isHovering = false;
    let animationId = null;

    const enterHandler = () => {
      isHovering = true;
      if (animationId === null) {
        animationId = requestAnimationFrame(animateSparkle);
      }
    };

    const leaveHandler = () => {
      isHovering = false;
      if (sparkle) {
        sparkle.style.opacity = '0';
      }
      if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    };

    resumeLink.addEventListener('mouseenter', enterHandler);
    resumeLink.addEventListener('mouseleave', leaveHandler);
    resumeLink.addEventListener('focus', enterHandler);
    resumeLink.addEventListener('blur', leaveHandler);

    function animateSparkle() {
      if (!isHovering) return;

      const now = Date.now();
      const elapsed = now - (animationStartTime || now);
      const progress = Math.min(elapsed / 800, 1);

      // Shimmer grows then fades
      sparkle.style.opacity = progress * (1 - Math.abs(progress - 0.5) * 2);
      sparkle.style.transform = `scale(${1 + progress * 0.5})`;

      animationStartTime = now;
      animationId = requestAnimationFrame(animateSparkle);
    }
  }

  /*
   * Mobile Navigation
   * - Toggles the nav menu visibility
   * - Closes when a link is selected
   * - Adds .open class to nav list for CSS animation
   * - Degrades gracefully: nav links remain accessible without JS
   */
  function setupMobileNav() {
    const menuBtn = document.querySelector('.nav__menu-btn');
    const navList = document.querySelector('.nav__list');
    if (!menuBtn || !navList) return;

    menuBtn.addEventListener('click', function () {
      const isOpen = navList.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when a nav link is selected
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (navList.classList.contains('open')) {
          navList.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', false);
        }
      });
    });
  }

  /*
   * Copy Email
   * - Finds the email link and copy button
   * - On click, selects the email address and copies it to clipboard
   * - Shows accessible feedback
   */
  function setupCopyEmail() {
    const emailLinks = document.querySelectorAll('.email-link');
    const copyButtons = document.querySelectorAll('.copy-email-btn');

    // Handle the dedicated copy button
    copyButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const email = btn.getAttribute('data-email');
        if (!email) return;

        navigateCopyToClipboard(email);
        showCopyFeedback(btn);
      });
    });

    // Handle direct email link clicks (fallback)
    emailLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        // If shift-click or cmd-click, let the browser handle it
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;

        const email = link.getAttribute('href');
        if (email && email.startsWith('mailto:')) {
          const address = email.replace('mailto:', '');
          navigateCopyToClipboard(address);
          showCopyFeedback(link);
          // Prevent default to avoid new mail window (optional)
          // e.preventDefault();
        }
      });
    });
  }

  function navigateCopyToClipboard(text) {
    if (!navigator.clipboard) {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } catch (e) {
        // Copy failed
      }
      document.body.removeChild(textarea);
    } else {
      navigator.clipboard.writeText(text).catch(function () {
        // Copy failed silently
      });
    }
  }

  function showCopyFeedback(element) {
    // Create temporary feedback element
    const feedback = document.createElement('span');
    feedback.textContent = 'Copied!';
    feedback.style.position = 'absolute';
    feedback.style.bottom = 'calc(100% + 8px)';
    feedback.style.left = '0';
    feedback.style.fontSize = '0.75rem';
    feedback.style.color = 'var(--teal-accent)';
    feedback.style.background = 'var(--card-background)';
    feedback.style.padding = '4px 8px';
    feedback.style.borderRadius = '6px';
    feedback.style.zIndex = '100';
    feedback.style.pointerEvents = 'none';

    const originalPos = element.style.position;
    if (!originalPos || originalPos === 'static') {
      element.style.position = 'relative';
    }

    element.appendChild(feedback);

    // Remove feedback after animation
    setTimeout(function () {
      if (feedback.parentNode) {
        feedback.parentNode.removeChild(feedback);
      }
      // Restore position if we changed it
      if (originalPos === null || originalPos === 'static') {
        element.style.position = 'static';
      }
    }, 2000);
  }

  /*
   * Active Navigation Support
   * - Adds .active class to the current page's nav link
   * - Updates based on path matching
   */
  function setupActiveNav() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav__link');

    navLinks.forEach(function (link) {
      const linkHref = link.getAttribute('href');
      if (!linkHref) return;

      // Match exact or prefix match for sub-paths
      const isActive =
        currentPath === linkHref ||
        (currentPath.startsWith(linkHref) && currentPath !== '/');

      if (isActive) {
        // Remove any existing active states
        document.querySelectorAll('.nav__link.active').forEach(function (l) {
          l.classList.remove('active');
        });
        link.classList.add('active');
      }
    });
  }

  /*
   * Focus Visible Enhancements
   * - Ensures focus indicators are visible
   */
  function setupStaggeredReveals() {
    // Staggered reveal for project cards and skill cards
    const cards = document.querySelectorAll('.card.reveal:not(.in)');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('in');
            }, index * 100);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
      }
    );

    cards.forEach((el) => {
      observer.observe(el);
    });
  }

  function setupNavScrollSpy() {
    // Add active nav link based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const sectionId = entry.target.getAttribute('id');
          const correspondingLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);

          if (correspondingLink) {
            navLinks.forEach((link) => link.classList.remove('active'));
            if (entry.isIntersecting) {
              correspondingLink.classList.add('active');
            }
          }
        });
      },
      {
        threshold: 0.5,
        rootMargin: '-20% 0px 0px 0px',
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });
  }

  function setupFocusVisible() {
    // Already handled in CSS via :focus-visible
    // This JS hook ensures skip-links and custom focus handling works
    const focusableElements = document.querySelectorAll(
      'a[href]:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );

    let lastFocused = null;

    // Trap focus in modal-less pattern for keyboard navigation
    focusableElements.forEach(function (el, idx) {
      el.addEventListener('keydown', function (e) {
        if (e.key !== 'Tab') return;

        const shift = e.shiftKey;

        if (shift) {
          // Shift + Tab - move to previous
          if (idx === 0) {
            e.preventDefault();
            focusableElements[focusableElements.length - 1].focus();
          }
        } else {
          // Tab - move to next
          if (idx === focusableElements.length - 1) {
            e.preventDefault();
            focusableElements[0].focus();
          }
        }
      });
    });
  }

  /* ========================================
     TECH BACKGROUND
     ======================================== */

  function setupTechBackground() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    const canvas = document.getElementById('techBackground');
    const ctx = canvas.getContext('2d');
    const particles = [];
    const isMobile = /Mobi|Android|iPhone|iPad/.test(navigator.userAgent);
    const particleCount = isMobile ? 12 : 30;

    // Tech icons and labels
    const techItems = [
      { type: 'star', colors: ['#4FE3C1', '#9B8CFF'] },
      { type: 'sparkle', colors: ['#4FE3C1', '#9B8CFF'] },
      { type: 'laptop', colors: ['#4FE3C1'] },
      { type: 'computer', colors: ['#4FE3C1'] },
      { type: 'chip', colors: ['#4FE3C1'] },
      { type: 'code-bracket', colors: ['#4FE3C1'] },
      { type: 'CNN', colors: ['#9B8CFF'] },
      { type: 'Transformer', colors: ['#9B8CFF'] },
      { type: 'YOLO', colors: ['#9B8CFF'] },
      { type: 'U-Net', colors: ['#9B8CFF'] },
      { type: 'RAG', colors: ['#9B8CFF'] },
      { type: 'LoRA', colors: ['#9B8CFF'] },
      { type: 'Gradient Descent', colors: ['#9B8CFF'] },
      { type: 'Backpropagation', colors: ['#9B8CFF'] },
      { type: 'K-Means', colors: ['#9B8CFF'] },
      { type: 'softmax', colors: ['#9B8CFF'] }
    ];

    // Resize canvas
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create particles
    const labels = ['CNN', 'Transformer', 'YOLO', 'U-Net', 'RAG', 'LoRA', 'Gradient Descent', 'Backpropagation', 'K-Means', 'softmax'];
    const icons = ['star', 'sparkle', 'laptop', 'computer', 'chip', 'code-bracket'];

    for (let i = 0; i < particleCount; i++) {
      const type = Math.random() < 0.5 ? icons[Math.floor(Math.random() * icons.length)] : labels[Math.floor(Math.random() * labels.length)];
      const color = Math.random() < 0.5 ? '#4FE3C1' : '#9B8CFF';
      const opacity = 0.1 + Math.random() * 0.25;
      const size = Math.random() * 20 + 5;

      particles.push({
        type,
        color,
        opacity,
        size,
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.01
      });
    }

    let lastTick = 0;

    function draw() {
      const now = Date.now();
      const dt = now - lastTick;
      lastTick = now;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        // Update position
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        // Wrap around edges
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        // Draw based on type
        if (p.type === 'star') {
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            const angle = (Math.PI / 5) * i - Math.PI / 10;
            ctx.lineTo(Math.cos(angle) * p.size, Math.sin(angle) * p.size);
            ctx.lineTo(Math.cos(angle + Math.PI / 5) * (p.size * 0.5), Math.sin(angle + Math.PI / 5) * (p.size * 0.5));
          }
          ctx.closePath();
          ctx.fill();
        } else if (p.type === 'sparkle') {
          ctx.fillRect(-2, -2, 4, 4);
        } else if (p.type === 'laptop') {
          ctx.fillRect(-10, -15, 20, 30);
          ctx.fillRect(-5, -5, 10, 10);
        } else if (p.type === 'computer') {
          ctx.fillRect(-15, -20, 30, 40);
          ctx.fillRect(-8, -10, 16, 20);
        } else if (p.type === 'chip') {
          ctx.fillRect(-8, -8, 16, 16);
        } else if (p.type === 'code-bracket') {
          ctx.fillText('[]', 0, 0);
        } else {
          // Label text
          ctx.fillStyle = p.color;
          ctx.font = 'bold 11px Arial';
          ctx.fillText(p.type, -ctx.measureText(p.type).width / 2, 0);
        }

        ctx.restore();
      });

      lastTick = now;
      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  /* ========================================
     RESUME SPARKLE EFFECT
     ======================================== */

  function setupResumeSparkle() {
    const resumeLink = document.querySelector('.nav__resume');
    if (!resumeLink) return;

    // Disable on touch devices
    if ('ontouchstart' in window) return;

    // Respect reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const sparkleContainer = document.createElement('div');
    sparkleContainer.style.position = 'absolute';
    sparkleContainer.style.inset = '0';
    sparkleContainer.style.pointerEvents = 'none';
    sparkleContainer.style.zIndex = '1';
    resumeLink.style.position = 'relative';
    resumeLink.appendChild(sparkleContainer);

    let particles = [];
    let animationId = null;
    let isHovering = false;

    // Create initial particles
    function createParticles() {
      particles = [];
      const colors = ['#4FE3C1', '#9B8CFF', '#FFFFFF'];
      for (let i = 0; i < 5; i++) {
        particles.push({
          x: resumeLink.offsetLeft + resumeLink.clientWidth / 2,
          y: resumeLink.offsetTop + resumeLink.clientHeight / 2,
          size: Math.random() * 4 + 2,
          speed: Math.random() * 2 + 1,
          opacity: 1,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    }

    createParticles();

    const enterHandler = () => {
      isHovering = true;
      if (animationId === null) {
        animationId = requestAnimationFrame(animateSparkle);
      }
    };

    const leaveHandler = () => {
      isHovering = false;
      if (sparkleContainer) {
        sparkleContainer.innerHTML = '';
      }
      if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    };

    resumeLink.addEventListener('mouseenter', enterHandler);
    resumeLink.addEventListener('mouseleave', leaveHandler);
    resumeLink.addEventListener('focus', enterHandler);
    resumeLink.addEventListener('blur', leaveHandler);

    function animateSparkle() {
      if (!isHovering) return;

      const now = Date.now();
      const elapsed = now - (animationStartTime || now);
      const progress = Math.min(elapsed / 1000, 1);

      createParticles();

      sparkleContainer.innerHTML = '';
      particles.forEach((p, i) => {
        // Animate particles moving away from center
        const angle = (Math.PI * 2 * i / particles.length) + (progress * Math.PI);
        const distance = progress * 50;
        p.x += Math.cos(angle) * p.speed;
        p.y += Math.sin(angle) * p.speed;
        p.opacity = 1 - progress;

        const particleEl = document.createElement('div');
        particleEl.style.position = 'absolute';
        particleEl.style.left = p.x - p.size / 2 + 'px';
        particleEl.style.top = p.y - p.size / 2 + 'px';
        particleEl.style.width = p.size + 'px';
        particleEl.style.height = p.size + 'px';
        particleEl.style.background = p.color;
        particleEl.style.borderRadius = '50%';
        particleEl.style.opacity = p.opacity;
        particleEl.style.transition = 'opacity 0.3s, left 0.3s, top 0.3s';
        sparkleContainer.appendChild(particleEl);
      });

      animationStartTime = now;
      if (isHovering && progress < 1) {
        animationId = requestAnimationFrame(animateSparkle);
      } else {
        // Fade out
        if (sparkleContainer) {
          sparkleContainer.style.opacity = '0';
          setTimeout(() => sparkleContainer.remove(), 300);
        }
      }
    }

    resumeLink.addEventListener('mouseenter', () => {
      animationStartTime = Date.now();
      animateSparkle();
    });

    resumeLink.addEventListener('mouseleave', () => {
      if (sparkleContainer) {
        sparkleContainer.style.opacity = '0';
        setTimeout(() => sparkleContainer.remove(), 300);
      }
      if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    });
  }

  })();