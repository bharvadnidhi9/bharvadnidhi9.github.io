"use strict";
/**
 * Portfolio Application - TypeScript ES Module
 * Identity: Nidhi Bharvad — Computer Engineering Student | Aspiring AI Engineer
 *
 * Handles:
 * - Active nav highlighting via IntersectionObserver
 * - Mobile menu toggle (keyboard + touch accessible)
 * - Contact form mailto with honest feedback (no false delivery claims)
 * - Mango tree individual mango hover shine (mouse, focus, touch)
 */
// Project data — real information only, no invented links or stats
const projects = [
    {
        id: 1,
        title: 'AI-Based Disaster Management — Flood Segmentation',
        description: 'An academic project focused on using AI and computer vision techniques for flood-related image analysis. Explores image segmentation to identify flooded regions and transform visual information into meaningful insights for disaster management.',
        category: 'Artificial Intelligence | Deep Learning | Computer Vision',
        technologies: ['Image Segmentation', 'Deep Learning', 'U-Net Architecture', 'ResNet34', 'Flood Region Identification'],
        status: 'Academic Project',
        featured: true,
    },
    {
        id: 2,
        title: 'SafePulse',
        description: 'A prototype concept for a Zero-Data Smart Wearable Compiler designed around women\u2019s safety. Explores translating natural-language safety rules into neural-network logic using an LLM-based approach to generate neural-network weights from plain-English instructions. The Streamlit demonstration simulates wearable sensor inputs, including heart rate and accelerometer values.',
        category: 'Artificial Intelligence | Generative AI | Wearable Technology',
        technologies: ['Large Language Models', 'Neural Network Concepts', 'Natural Language Processing', 'Streamlit', 'Wearable Safety Technology'],
        status: 'Inspire Award — GDI Hackathon',
        featured: true,
    },
    {
        id: 3,
        title: 'Project Spectre',
        description: 'A team-based Smart India Hackathon project focused on developing a Host-Based Intrusion Detection and Active Response System (HIDS/EDR). Uses kernel-level event monitoring and structured detection rules to identify suspicious system activities.',
        category: 'Cybersecurity | Systems Programming | Intrusion Detection',
        technologies: ['Rust and C', 'eBPF tracepoints', 'Kernel event monitoring', 'Sigma rule detection', 'Pratt AST parsing', 'Process relationship correlation', 'Generational graph keying', 'Kernel-level containment mechanisms'],
        status: 'Team Hackathon Project',
        github: 'https://github.com/Aayushbankar/spectre-prism',
        featured: true,
    },
    {
        id: 4,
        title: 'Hand Gesture Detection',
        description: 'A computer vision project focused on detecting and interpreting human hand gestures through visual input. Explores gesture recognition and opportunities for more natural human-computer interaction.',
        category: 'Artificial Intelligence | Computer Vision',
        technologies: ['Computer Vision', 'Image Processing', 'Gesture Recognition', 'Human-Computer Interaction'],
        status: 'Completed',
        featured: false,
    },
    {
        id: 5,
        title: 'Stern — A Garden of Thoughts',
        description: 'A personal experimental project built around the idea of turning daily thoughts into a growing digital garden. Users write their thoughts, and an interactive frog responds. The garden evolves as users continue writing.',
        category: 'Personal Project | Creative Technology | Interactive Application',
        technologies: ['Interactive User Experience', 'Creative Application Development', 'Personal Reflection', 'Future AI Integration', 'Vibe Coding'],
        status: 'Personal Experimental Prototype',
        featured: false,
    },
    {
        id: 6,
        title: 'Weight Space Programming (WSP)',
        description: 'An ongoing exploration of Weight Space Programming. The focus is on understanding the concepts, experimenting with implementation, documenting technical findings, and exploring possible applications.',
        category: 'Programming | Experimental Learning | Technology Exploration',
        technologies: ['Understanding underlying concepts', 'Practical experimentation', 'Implementation', 'Technical documentation'],
        status: 'In Progress',
        github: 'https://github.com/bharvadnidhi9/Test',
        featured: false,
    },
];
const blogPosts = [
    {
        id: 1,
        slug: 'exploring-weight-space-programming',
        title: 'Exploring Weight Space Programming: My First Experiments',
        excerpt: 'Initial experiments with Weight Space Programming — understanding the concept, testing implementation approaches, and documenting findings along the way.',
        category: 'Project Breakdowns',
        tags: ['Weight Space Programming', 'Experimental', 'AI/ML'],
        status: 'planned',
    },
    {
        id: 2,
        slug: 'understanding-agentic-ai',
        title: 'Understanding Agentic AI: From LLMs to Intelligent Agents',
        excerpt: 'Notes on how large language models, AI agents, memory systems, context engineering, and multi-agent systems are changing software development.',
        category: 'Agentic AI',
        tags: ['Agentic AI', 'LLMs', 'MCP', 'Context Engineering'],
        status: 'planned',
    },
    {
        id: 3,
        slug: 'building-safepulse',
        title: 'Building SafePulse: Exploring Natural Language to Neural Networks',
        excerpt: 'Documentation of the SafePulse wearable safety prototype — translating natural-language safety rules into neural-network logic using an LLM-based approach.',
        category: 'Project Breakdowns',
        tags: ['SafePulse', 'Generative AI', 'Wearable Technology', 'Streamlit'],
        status: 'planned',
    },
];
/* ---------- Render Projects ---------- */
function renderProjects(filter = 'all') {
    const projectGrid = document.getElementById('project-grid');
    if (!projectGrid)
        return;
    const filtered = filter === 'all'
        ? projects
        : projects.filter((p) => p.category.toLowerCase().includes(filter.toLowerCase()));
    projectGrid.innerHTML = filtered
        .map((p) => {
        const techChips = p.technologies
            .map((t) => `<span class="chip px-3 py-1.5 rounded-full text-xs">${escapeHtml(t)}</span>`)
            .join('');
        const links = [];
        if (p.github) {
            links.push(`<a href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-muted-lavender text-xs font-medium text-silk-white hover:border-rose-silk hover:text-rose-silk transition-colors group">
            <svg class="w-3 h-3 group-hover:rotate-12 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C-4.422 18.27-3.815 17.71-3.815 17.71-2.956 17.14-2.379 17.4-2.379 17.4c2.372.416 3.617 2.273 3.617 2.273 2.724 3.375 5.248 2.4 5.248 2.4 2.266 3.057 4.656 2.177 4.656 2.177 3.527-.293 6.693-1.95 6.693-1.95-.743-4.654-1.886-5.926-2.167-6.19-3.506-.78-5.916-2.732-5.916-6.737 0-1.485.535-2.696 1.418-3.647-.144-.394-.605-1.964.01-4.095 0 0 1.168-.372 3.83 1.435a11.53 11.53 0 013.156-.368c1.618 0 3.233.125 4.807.366 2.67-1.807 3.822-1.435 3.822-1.435.615 2.13.154 3.701.01 4.095.883.951 1.417 2.162 1.417 3.647 0 4.005-2.41 5.948-5.926 6.736.45.394.842 1.113.842 2.04 0 1.472-.01 2.666-.01 3.032 0 .32.217.695.825.577C17.562 21.797 21 17.295 21 12c0-6.627-5.374-12-12-12"/></svg>
            GitHub
          </a>`);
        }
        return `
        <article class="project-card p-6 rounded-2xl flex flex-col group">
          <div class="flex justify-between items-start mb-4">
            <span class="status-tag px-2 py-1 rounded text-[10px] font-semibold uppercase tracking-tighter">${escapeHtml(p.status)}</span>
            ${p.featured ? '<span class="px-2 py-1 rounded text-[10px] font-semibold text-rose-silk border border-rose-silk/30 uppercase tracking-tighter">Featured</span>' : ''}
          </div>
          <h3 class="text-lg font-bold text-silk-white mb-2 font-serif">${escapeHtml(p.title)}</h3>
          <p class="text-xs text-muted-lavender mb-4 leading-relaxed">${escapeHtml(p.category)}</p>
          <p class="text-sm text-silk-white mb-5 leading-relaxed flex-grow">${escapeHtml(p.description)}</p>
          <div class="flex flex-wrap gap-2 mb-5">${techChips}</div>
          <div class="flex gap-3">${links.join('')}</div>
        </article>
      `;
    })
        .join('');
}
/* ---------- Render Blog ---------- */
function renderBlog() {
    const blogGrid = document.getElementById('blog-grid');
    if (!blogGrid)
        return;
    const published = blogPosts.filter((p) => p.status === 'published');
    const planned = blogPosts.filter((p) => p.status !== 'published');
    let html = '';
    // Planned posts — always shown with status badge, no fake Read Article button
    if (planned.length > 0) {
        html += `<div class="col-span-full mb-8">
      <h3 class="text-lg font-bold text-silk-white mb-4 font-serif">Upcoming</h3>
      <div class="grid md:grid-cols-3 gap-6">
        ${planned
            .map((p) => `
          <article class="blog-card p-6 rounded-2xl flex flex-col group">
            <div class="flex justify-between items-start mb-4">
              <span class="status-tag px-2 py-1 rounded text-[10px] font-semibold text-dusty-rose border border-dusty-rose/30 uppercase tracking-tighter">${escapeHtml(p.status)}</span>
            </div>
            <h3 class="text-lg font-bold text-silk-white mb-2 font-serif">${escapeHtml(p.title)}</h3>
            <p class="text-xs text-muted-lavender mb-3">${escapeHtml(p.category)}</p>
            <p class="text-sm text-silk-white mb-5 leading-relaxed flex-grow">${escapeHtml(p.excerpt)}</p>
            <div class="flex flex-wrap gap-2 mb-5">
              ${p.tags.map((t) => `<span class="chip px-3 py-1.5 rounded-full text-xs">${escapeHtml(t)}</span>`).join('')}
            </div>
            <p class="text-xs text-muted-lavender text-center italic">In progress — coming soon</p>
          </article>
        `)
            .join('')}
      </div>
    </div>`;
    }
    // Published posts — with Read Article links
    if (published.length > 0) {
        html += `<div class="col-span-full mb-8">
      <h3 class="text-lg font-bold text-silk-white mb-4 font-serif">Published</h3>
      <div class="grid md:grid-cols-3 gap-6">
        ${published
            .map((p) => `
          <article class="blog-card p-6 rounded-2xl flex flex-col group">
            <div class="flex justify-between items-start mb-4">
              <span class="status-tag px-2 py-1 rounded text-[10px] font-semibold text-rose-silk border border-rose-silk/30 uppercase tracking-tighter">${escapeHtml(p.status)}</span>
            </div>
            <h3 class="text-lg font-bold text-silk-white mb-2 font-serif">${escapeHtml(p.title)}</h3>
            <p class="text-xs text-muted-lavender mb-3">${escapeHtml(p.category)}</p>
            <p class="text-sm text-silk-white mb-5 leading-relaxed flex-grow">${escapeHtml(p.excerpt)}</p>
            <div class="flex flex-wrap gap-2 mb-5">
              ${p.tags.map((t) => `<span class="chip px-3 py-1.5 rounded-full text-xs">${escapeHtml(t)}</span>`).join('')}
            </div>
            <a href="#writing/${p.slug}" class="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-silk text-xs font-medium text-rose-silk hover:bg-rose-silk hover:text-midnight-velvet transition-colors group">
              Read Article <svg class="w-3 h-3 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6m0 0h14v12m0 0l-4-4m4 4H4"/></svg>
            </a>
          </article>
        `)
            .join('')}
      </div>
    </div>`;
    }
    if (html === '') {
        html = `
      <div class="col-span-full text-center py-20">
        <div class="w-16 h-16 rounded-full bg-blue-velvet/50 border border-muted-lavender flex items-center justify-center mx-auto mb-6">
          <svg class="w-8 h-8 text-muted-lavender" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
        </div>
        <h3 class="text-xl font-bold text-silk-white mb-3">Writing & Experiments</h3>
        <p class="text-muted-lavender max-w-md mx-auto leading-relaxed">
          I'm currently working on a few ideas. New notes and experiments will appear here soon.
        </p>
      </div>
    `;
    }
    blogGrid.innerHTML = html;
}
/* ---------- Active Nav Highlighting (IntersectionObserver) ---------- */
function setupActiveNav() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    if (navLinks.length === 0 || sections.length === 0)
        return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                if (!id)
                    return;
                navLinks.forEach((link) => {
                    const href = link.getAttribute('href') || '';
                    if (href === `#${id}`) {
                        link.classList.add('active');
                        link.classList.remove('text-muted-lavender');
                        link.classList.add('text-rose-silk');
                    }
                    else {
                        link.classList.remove('active', 'text-rose-silk');
                        link.classList.add('text-muted-lavender');
                    }
                });
            }
        });
    }, { threshold: 0.25, rootMargin: '-100px 0px -60% 0px' });
    sections.forEach((section) => observer.observe(section));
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
        menu.classList.remove('hidden');
    }
    function closeMenu() {
        btn.setAttribute('aria-expanded', 'false');
        menu.classList.add('hidden');
    }
    btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        if (expanded)
            closeMenu();
        else
            openMenu();
    });
    closeBtn.addEventListener('click', closeMenu);
    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
            closeMenu();
        }
    });
    // Close menu when clicking a nav link inside it
    menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });
}
/* ---------- Mango Tree Interactions ---------- */
function setupMangoTree() {
    const mangoes = document.querySelectorAll('.mango-shine');
    mangoes.forEach((mango) => {
        const showShine = () => {
            mango.classList.add('ring-2', 'ring-rose-silk/50');
            mango.style.filter = 'drop-shadow(0 0 12px rgba(255, 215, 0, 0.8)) drop-shadow(0 0 20px rgba(255, 180, 60, 0.6))';
            mango.style.transform = 'scale(1.08)';
        };
        const hideShine = () => {
            mango.classList.remove('ring-2', 'ring-rose-silk/50');
            mango.style.filter = '';
            mango.style.transform = '';
        };
        mango.addEventListener('mouseenter', showShine);
        mango.addEventListener('mouseleave', hideShine);
        mango.addEventListener('focus', showShine);
        mango.addEventListener('blur', hideShine);
    });
}
/* ---------- Contact Form ---------- */
function setupContactForm() {
    const formEl = document.getElementById('contact-form');
    const feedback = document.getElementById('contact-feedback');
    const submitBtnEl = document.getElementById('submit-btn');
    const resetBtnEl = document.getElementById('reset-contact-btn');
    if (!formEl || !feedback || !submitBtnEl)
        return;
    const form = formEl;
    const submitBtn = submitBtnEl;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const name = String(formData.get('name') || '');
        const email = String(formData.get('email') || '');
        const subject = String(formData.get('subject') || 'Portfolio inquiry');
        const message = String(formData.get('message') || '');
        // Build mailto URL
        const mailtoUrl = `mailto:bharvadnidhi11@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
        // Open email client
        window.location.href = mailtoUrl;
        // Show honest feedback
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Opening Email…';
        feedback.classList.remove('hidden');
        // Reset button after delay so user can send another
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Send Message';
        }, 2000);
    });
    // Reset contact form
    if (resetBtnEl) {
        resetBtnEl.addEventListener('click', () => {
            feedback.classList.add('hidden');
            form.reset();
        });
    }
}
/* ---------- Footer Year ---------- */
function setFooterYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear().toString();
    }
}
/* ---------- Helpers ---------- */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
document.addEventListener('DOMContentLoaded', () => {
    renderProjects('all');
    renderBlog();
    setupActiveNav();
    setupMobileMenu();
    setupMangoTree();
    setupContactForm();
    setFooterYear();
});
