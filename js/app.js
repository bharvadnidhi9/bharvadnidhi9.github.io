/**
 * Portfolio Application - TypeScript
 * Single-page router + interactions (no framework)
 */
// Project data
const projects = [
    {
        id: 1,
        title: 'E-Commerce Platform',
        description: 'A full-stack e-commerce store with product catalog, cart, Stripe payments, and admin dashboard.',
        tags: ['React', 'Full Stack'],
        link: 'https://github.com/bharvadnidhi9',
        featured: true,
    },
    {
        id: 2,
        title: 'Task Management Dashboard',
        description: 'Collaborative task manager with real-time updates, drag-and-drop boards, and team workspaces.',
        tags: ['React', 'Tools'],
        link: 'https://github.com/bharvadnidhi9',
        featured: false,
    },
    {
        id: 3,
        title: 'Weather Forecast App',
        description: 'Weather application with location-based forecasts, interactive maps, and 7-day outlook using a public API.',
        tags: ['React', 'Tools'],
        link: 'https://github.com/bharvadnidhi9',
        featured: false,
    },
    {
        id: 4,
        title: 'Expense Tracker',
        description: 'Personal finance app to track income and expenses with charts, categories, and monthly reports.',
        tags: ['Full Stack'],
        link: 'https://github.com/bharvadnidhi9',
        featured: false,
    },
    {
        id: 5,
        title: 'Blog Publishing Platform',
        description: 'CMS-style blog platform with rich-text editor, user authentication, and SEO-friendly post URLs.',
        tags: ['React', 'Full Stack'],
        link: 'https://github.com/bharvadnidhi9',
        featured: true,
    },
    {
        id: 6,
        title: 'URL Shortener',
        description: 'Link shortening service with custom aliases, click analytics, and QR code generation.',
        tags: ['Tools'],
        link: 'https://github.com/bharvadnidhi9',
        featured: false,
    },
];
const tagColors = {
    React: 'bg-amber-500-custom/20 text-amber-400 border border-amber-500-custom/30',
    'Full Stack': 'bg-sky-400/20 text-sky-400 border border-sky-400/30',
    Tools: 'bg-slate-700-custom/50 text-slate-400 border border-slate-700-custom',
};
class Router {
    constructor() {
        this.sections = document.querySelectorAll('section.page');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.projectGrid = document.getElementById('project-grid');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.init();
    }
    init() {
        this.renderProjects('all');
        this.setupFilterButtons();
        this.setupMobileMenu();
        this.handleRoute();
        window.addEventListener('hashchange', () => this.handleRoute());
        // Contact form
        const form = document.getElementById('contact-form');
        const feedback = document.getElementById('contact-feedback');
        const submitBtn = document.getElementById('submit-btn');
        if (form && feedback && submitBtn) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleContactSubmit(form, feedback, submitBtn);
            });
        }
        // Set year in footer
        const yearEl = document.getElementById('year');
        if (yearEl) {
            yearEl.textContent = new Date().getFullYear().toString();
        }
    }
    setupFilterButtons() {
        this.filterButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter');
                if (filter) {
                    this.setActiveFilter(btn);
                    this.renderProjects(filter);
                }
            });
        });
    }
    setActiveFilter(activeBtn) {
        this.filterButtons.forEach((btn) => {
            btn.className = 'filter-btn px-4 py-2 rounded-lg text-sm font-medium border border-slate-700-custom text-slate-400-custom hover:bg-slate-800-custom hover:text-slate-50-custom hover:border-slate-500 transition-colors';
        });
        activeBtn.className = 'filter-btn px-4 py-2 rounded-lg text-sm font-medium border bg-amber-500-custom text-slate-900-custom border-amber-500-custom shadow-amber';
    }
    renderProjects(filter) {
        if (!this.projectGrid)
            return;
        const filtered = filter === 'all' ? projects : projects.filter((p) => p.tags.includes(filter));
        this.projectGrid.innerHTML = filtered
            .map((p) => `
      <div class="group relative rounded-xl border border-slate-700-custom bg-slate-800-custom p-5 overflow-hidden transition-all duration-300 hover:border-amber-500-custom/50">
        ${p.featured ? '<div class="absolute top-0 right-0 px-3 py-1 bg-amber-500-custom text-slate-900-custom text-[10px] font-bold uppercase tracking-wider rounded-bl-lg">Featured</div>' : ''}
        <div class="h-32 rounded-lg bg-slate-900-custom border border-slate-700-custom mb-4 overflow-hidden relative">
          <div class="w-full h-full flex items-center justify-center bg-slate-900-custom/50">
            <svg class="w-10 h-10 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
          </div>
        </div>
        <h3 class="text-lg font-semibold text-slate-50-custom mb-2">${escapeHtml(p.title)}</h3>
        <p class="text-sm text-slate-400-custom mb-4 line-clamp-2">${escapeHtml(p.description)}</p>
        <div class="flex flex-wrap gap-2 mb-4">
          ${p.tags.map((tag) => `<span class="px-2.5 py-1 rounded border ${tagColors[tag] || 'border-slate-700-custom'} text-[11px] font-semibold uppercase tracking-tighter">${escapeHtml(tag)}</span>`).join('')}
        </div>
        <a href="${escapeHtml(p.link)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-sm font-semibold text-sky-400-custom hover:text-sky-300 transition-colors">
          Live Demo <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6m0 0h14v12m0 0l-4-4m4 4H4"></path></svg>
        </a>
      </div>
    `)
            .join('');
    }
    handleRoute() {
        const hash = window.location.hash.replace('#', '') || 'home';
        this.showSection(hash);
        this.updateNavLinks(hash);
    }
    showSection(id) {
        this.sections.forEach((section) => {
            section.classList.remove('active');
            section.setAttribute('aria-hidden', 'true');
        });
        const target = document.getElementById(id);
        if (target) {
            target.classList.add('active');
            target.setAttribute('aria-hidden', 'false');
            window.scrollTo(0, 0);
        }
        else {
            // fallback to home
            const home = document.getElementById('home');
            if (home) {
                home.classList.add('active');
                home.setAttribute('aria-hidden', 'false');
                window.scrollTo(0, 0);
            }
        }
    }
    updateNavLinks(activeId) {
        this.navLinks.forEach((link) => {
            const href = link.getAttribute('href') || '';
            if (href === `#${activeId}`) {
                link.classList.add('active');
                link.classList.remove('text-slate-400-custom');
                link.classList.add('text-amber-500-custom');
            }
            else {
                link.classList.remove('active', 'text-amber-500-custom');
                link.classList.add('text-slate-400-custom');
            }
        });
    }
    navigate(page) {
        window.location.hash = page;
    }
    setupMobileMenu() {
        const btn = document.getElementById('mobile-menu-btn');
        const closeBtn = document.getElementById('mobile-menu-close');
        const menu = document.getElementById('mobile-menu');
        if (!btn || !closeBtn || !menu)
            return;
        btn.addEventListener('click', () => {
            menu.classList.remove('hidden');
        });
        closeBtn.addEventListener('click', () => {
            menu.classList.add('hidden');
        });
    }
    handleContactSubmit(form, feedback, submitBtn) {
        const formData = new FormData(form);
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Sending...';
        // Simulate network delay
        setTimeout(() => {
            form.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Send Message';
            feedback.classList.remove('hidden');
        }, 1500);
    }
}
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
function closeMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (menu) {
        menu.classList.add('hidden');
    }
}
function resetContactForm() {
    const feedback = document.getElementById('contact-feedback');
    const form = document.getElementById('contact-form');
    if (feedback)
        feedback.classList.add('hidden');
    if (form)
        form.reset();
}
// Initialize router when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.router = new Router();
    });
}
else {
    window.router = new Router();
}
export {};
