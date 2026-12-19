/**
 * Portfolio Application - TypeScript ES Module
 * Identity: Nidhi Bharvad — Computer Engineering Student | Aspiring AI Engineer
 *
 * Shared behavior used on every page:
 * - Active page highlighting in the shared nav (by pathname)
 * - Mobile menu toggle (keyboard accessible)
 * - Copy email with accessible feedback (aria-live) — only runs on Contact
 * - Legacy single-page hash anchors redirect to their new pages
 * - Footer year
 *
 * Every function that touches an element first checks that the element exists,
 * so the same script runs safely on every page without errors.
 */

/* ---------- Helpers ---------- */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
function chipHtml(label) {
    return `<span class="chip">${escapeHtml(label)}</span>`;
}
/* ---------- Active nav by path (single source: src/nav.json) ---------- */
function setupActiveNavByPath() {
    const path = location.pathname;
    document.querySelectorAll('.nav-link').forEach((link) => {
        const href = link.getAttribute('href') || '';
        if (!href || href.startsWith('http'))
            return;
        let active = false;
        if (href === '/') {
            active = path === '/' || path === '/index.html';
        }
        else if (href.endsWith('/')) {
            active = path === href || path === href + 'index.html';
        }
        else {
            active = path === href;
        }
        link.toggleAttribute('aria-current', active);
        if (active) {
            link.classList.add('nav-link--active');
            link.classList.remove('text-slate');
            link.classList.add('text-plum');
        }
        else {
            link.classList.remove('nav-link--active', 'text-plum');
            link.classList.add('text-slate');
        }
    });
}
/* ---------- Mobile Menu ---------- */
function setupMobileMenu() {
    const btnEl = document.getElementById('mobile-menu-btn');
    const closeBtnEl = document.getElementById('mobile-menu-close');
    const menuEl = document.getElementById('mobile-menu');
    if (!btnEl || !closeBtnEl || !menuEl)
        return;
    const btn = btnEl;
    const closeBtn = closeBtnEl;
    const menu = menuEl;
    function openMenu() {
        btn.setAttribute('aria-expanded', 'true');
        menu.removeAttribute('hidden');
    }
    function closeMenu() {
        btn.setAttribute('aria-expanded', 'false');
        menu.setAttribute('hidden', '');
    }
    btn.addEventListener('click', () => {
        if (btn.getAttribute('aria-expanded') === 'true')
            closeMenu();
        else
            openMenu();
    });
    closeBtn.addEventListener('click', closeMenu);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !menu.hasAttribute('hidden'))
            closeMenu();
    });
    menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });
}
/* ---------- Copy email (contact.html) ---------- */
function copyText(text) {
    return new Promise((resolve) => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard
                .writeText(text)
                .then(() => resolve(true))
                .catch(() => resolve(fallbackCopyText(text)));
            return;
        }
        resolve(fallbackCopyText(text));
    });
}
function fallbackCopyText(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    let ok = false;
    try {
        ok = document.execCommand('copy');
    }
    catch {
        ok = false;
    }
    finally {
        document.body.removeChild(textarea);
    }
    return ok;
}
function setupCopyEmail() {
    const btnEl = document.getElementById('copy-email');
    const live = document.getElementById('copy-live');
    const email = 'bharvadnidhi11@gmail.com';
    if (!btnEl)
        return;
    const btn = btnEl;
    const originalLabel = btn.textContent || 'Copy email';
    btn.addEventListener('click', async () => {
        const ok = await copyText(email);
        btn.textContent = ok ? 'Copied' : 'Copy email';
        if (live) {
            live.textContent = ok ? `Copied ${email}` : `Could not copy ${email}`;
            live.setAttribute('aria-live', 'polite');
        }
        setTimeout(() => {
            btn.textContent = originalLabel;
            if (live)
                live.textContent = '';
        }, 2000);
    });
}
/* ---------- Footer Year ---------- */
function setFooterYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear().toString();
    }
}
/* ---------- Legacy single-page hash anchors -> new pages ---------- */
const HASH_TO_PAGE = {
    '#home': '/',
    '#about': '/about/',
    '#skills': '/skills/',
    '#projects': '/projects/',
    '#journey': '/journey/',
    '#contact': '/contact/',
};
function redirectLegacyHash() {
    const hash = location.hash;
    if (!hash)
        return;
    const target = HASH_TO_PAGE[hash];
    if (target) {
        location.replace(location.origin + target);
    }
}
document.addEventListener('DOMContentLoaded', () => {
    setupActiveNavByPath();
    setupMobileMenu();
    setupCopyEmail();
    setFooterYear();
    redirectLegacyHash();
});
export {};
