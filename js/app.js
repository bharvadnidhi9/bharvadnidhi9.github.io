"use strict";
/**
 * Portfolio Application - TypeScript ES Module
 * Identity: Nidhi Bharvad — Computer Engineering Student | Aspiring AI Engineer
 *
 * Handles:
 * - Active nav highlighting via IntersectionObserver
 * - Scroll reveal animations
 * - Mobile menu toggle (keyboard + touch accessible)
 * - Contact form mailto with honest feedback (no false delivery claims)
 * - Data for Skills and Projects sections (editable, separate from HTML)
 */
// Project data — real information only; links rendered only when a real URL exists
const projects = [
    {
        id: 1,
        title: 'AI-Based Disaster Management — Flood Segmentation',
        description: 'An academic project focused on using AI and computer vision techniques for flood-related image analysis. Explores image segmentation to identify flooded regions and transform visual information into meaningful insights for disaster management.',
        category: 'Artificial Intelligence | Deep Learning | Computer Vision',
        technologies: ['Python', 'U-Net', 'ResNet34', 'Computer Vision'],
        status: 'Academic project',
        featured: true,
        plainWords: 'A model that looks at flood images and marks which areas are underwater, to help assess a disaster faster.',
        bullets: [
            'Developed an AI and computer vision pipeline for flood-related image analysis, using semantic image segmentation to identify inundated regions.',
            'Implemented deep learning segmentation with a U-Net architecture and a ResNet34 backbone to extract spatial insights for disaster assessment.',
            'Turned raw visual flood data into structured segmentation masks to support quick situational awareness in emergency workflows.',
        ],
    },
    {
        id: 2,
        title: 'SafePulse',
        description: 'A prototype concept for a Zero-Data Smart Wearable Compiler designed around women\u2019s safety. Explores translating natural-language safety rules into neural-network logic using an LLM-based approach to generate neural-network weights from plain-English instructions. The Streamlit demonstration simulates wearable sensor inputs, including heart rate and accelerometer values.',
        category: 'Artificial Intelligence | Generative AI | Wearable Technology',
        technologies: ['Python', 'LLMs', 'NLP', 'Streamlit'],
        status: 'Hackathon prototype · INSPIRE Award',
        featured: true,
        plainWords: 'A women\u2019s-safety wearable prototype where safety rules written in plain English are turned into logic the device can follow.',
        bullets: [
            'Prototyped a compiler that translates plain-English safety rules into executable neural-network logic using an LLM-based approach.',
            'Built a rule-to-weight generation workflow that removes the need for large labeled training datasets and adapts to custom safety triggers.',
            'Created an interactive Streamlit demonstration simulating live wearable inputs such as heart rate and accelerometer streams to test automated alerts.',
        ],
    },
    {
        id: 3,
        title: 'Stern — A Garden of Thoughts',
        description: 'A personal experimental project built around the idea of turning daily thoughts into a growing digital garden. Users write their thoughts, and an interactive frog responds. The garden evolves as users continue writing.',
        category: 'Personal Project | Creative Technology | Interactive Application',
        technologies: ['Interactive User Experience', 'Creative Application Development', 'Personal Reflection', 'Future AI Integration', 'Vibe Coding'],
        status: 'Personal Experimental Prototype',
        featured: false,
        plainWords: 'A personal digital garden where everyday thoughts grow into an interactive space, with a responsive frog companion.',
        bullets: [
            'Wrote daily thoughts into a digital garden that evolves as you keep writing.',
            'Built an interactive frog companion that responds to your entries.',
            'A personal experimental project exploring creative technology and future AI integration.',
        ],
    },
    {
        id: 4,
        title: 'Weight Space Programming (WSP)',
        description: 'An ongoing exploration of Weight Space Programming. The focus is on understanding the concepts, experimenting with implementation, documenting technical findings, and exploring possible applications.',
        category: 'Programming | Experimental Learning | Technology Exploration',
        technologies: ['Python', 'Neural Networks', 'Experimental AI'],
        status: 'Ongoing research and experiments',
        github: 'https://github.com/bharvadnidhi9/Test',
        featured: false,
        plainWords: 'Research into directly editing and programming the weights of a neural network, documented so others can reproduce it.',
        bullets: [
            'Ongoing research and hands-on experiments on direct manipulation and structured programming of neural network weights.',
            'Designing modular experimental prototypes to test weight-space representations and analyze model behavior.',
            'Writing structured technical documentation of the theory, findings and reproducible workflows on GitHub.',
        ],
    },
];
// Skills data — separate from HTML for easy editing
// NOTE: Only skills the developer has explicitly confirmed are listed here.
// Areas of interest (AI, ML, Computer Vision, Generative AI, Agentic AI) are
// NOT included as skills unless explicitly confirmed.
const skills = [
    {
        title: 'Programming Languages',
        description: 'Languages I write code in.',
        skills: [
            { name: 'Python', type: 'used' },
            { name: 'C', type: 'used' },
            { name: 'Rust', type: 'used' },
            { name: 'Java', type: 'used' },
        ],
    },
    {
        title: 'Machine Learning & Deep Learning',
        description: 'Core ML and deep learning concepts I apply.',
        skills: [
            { name: 'Machine Learning Fundamentals', type: 'concept' },
            { name: 'Neural Network Fundamentals', type: 'concept' },
            { name: 'Deep Learning Model Development', type: 'concept' },
        ],
    },
    {
        title: 'Computer Vision',
        description: 'Image understanding and segmentation techniques.',
        skills: [
            { name: 'Image Segmentation', type: 'concept' },
            { name: 'U-Net', type: 'concept' },
            { name: 'ResNet34', type: 'concept' },
        ],
    },
    {
        title: 'Currently Exploring',
        description: 'AI areas I am actively exploring.',
        skills: [
            { name: 'AI & Large Language Models (LLMs)', type: 'exploring' },
            { name: 'Retrieval-Augmented Generation (RAG)', type: 'exploring' },
            { name: 'Agentic AI', type: 'exploring' },
            { name: 'Model Context Protocol (MCP)', type: 'exploring' },
        ],
    },
    {
        title: 'AI Workflow',
        description: 'Working with generative models through prompts.',
        skills: [
            { name: 'Prompt Engineering', type: 'exploring' },
        ],
    },
    {
        title: 'AI and Machine Learning',
        description: 'Machine learning tools and techniques I use in practice.',
        skills: [
            { name: 'Computer Vision', type: 'concept' },
            { name: 'Neural Networks', type: 'concept' },
            { name: 'Scikit-learn', type: 'concept' },
            { name: 'Pandas', type: 'concept' },
            { name: 'NumPy', type: 'concept' },
            { name: 'TF-IDF', type: 'concept' },
        ],
    },
    {
        title: 'Generative and Agentic AI',
        description: 'Large language models, prompts, context and agentic workflows.',
        skills: [
            { name: 'Large Language Models', type: 'exploring' },
            { name: 'Context Engineering', type: 'exploring' },
            { name: 'AI Agent concepts', type: 'exploring' },
        ],
    },
    {
        title: 'Frameworks and Tools',
        description: 'Tools, version control and experimental systems I work with.',
        skills: [
            { name: 'Streamlit', type: 'used' },
            { name: 'Git/GitHub', type: 'used' },
            { name: 'VS Code', type: 'used' },
            { name: 'eBPF', type: 'exploring' },
            { name: 'Sigma Rules and AST parsing', type: 'exploring' },
        ],
    },
];
/* ---------- Render Projects ---------- */
function renderProjects() {
    const projectGrid = document.getElementById('project-grid');
    if (!projectGrid)
        return;
    projectGrid.innerHTML = projects
        .map((p) => {
        const techChips = p.technologies
            .map((t) => `<span class="chip px-3 py-1.5 rounded-full text-xs">${escapeHtml(t)}</span>`)
            .join('');
        const bulletsHtml = p.bullets
            .map((b) => `<li>${escapeHtml(b)}</li>`)
            .join('');
        const links = [];
        if (p.github) {
            links.push(`<a href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-muted-blue-grey text-xs font-medium text-warm-ivory hover:border-soft-sage hover:text-soft-sage transition-colors group">
            <svg class="w-3 h-3 group-hover:rotate-12 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C-4.422 18.27-3.815 17.71-3.815 17.71-2.956 17.14-2.379 17.4-2.379 17.4c2.372.416 3.617 2.273 3.617 2.273 2.724 3.375 5.248 2.4 5.248 2.4 2.266 3.057 4.656 2.177 4.656 2.177 3.527-.293 6.693-1.95 6.693-1.95-.743-4.654-1.886-5.926-2.167-6.19-3.506-.78-5.916-2.732-5.916-6.737 0-1.485.535-2.696 1.418-3.647-.144-.394-.605-1.964.01-4.095 0 0 1.168-.372 3.83 1.435a11.53 11.53 0 013.156-.368c1.618 0 3.233.125 4.807.366 2.67-1.807 3.822-1.435 3.822-1.435.615 2.13.154 3.701.01 4.095.883.951 1.417 2.162 1.417 3.647 0 4.005-2.41 5.948-5.926 6.736.45.394.842 1.113.842 2.04 0 1.472-.01 2.666-.01 3.032 0 .32.217.695.825.577C17.562 21.797 21 17.295 21 12c0-6.627-5.374-12-12-12"/></svg>
            GitHub
          </a>`);
        }
        return `
        <article class="project-card p-6 rounded-2xl flex flex-col group reveal">
          <div class="flex justify-between items-start mb-4">
            <span class="status-tag px-2 py-1 rounded text-[10px] font-semibold uppercase tracking-tighter">${escapeHtml(p.status)}</span>
            ${p.featured ? '<span class="px-2 py-1 rounded text-[10px] font-semibold text-dusty-rose border border-dusty-rose/30 uppercase tracking-tighter">Featured</span>' : ''}
          </div>
          <h3 class="text-lg font-serif font-bold text-warm-ivory mb-2">${escapeHtml(p.title)}</h3>
          <div class="flex flex-wrap gap-2 mb-3">${techChips}</div>
          <p class="text-sm text-muted-blue-grey mb-3 leading-relaxed"><span class="font-semibold text-warm-ivory">In plain words:</span> ${escapeHtml(p.plainWords)}</p>
          <ul class="list-disc pl-6 space-y-2 text-muted-blue-grey text-sm mb-5 leading-relaxed">${bulletsHtml}</ul>
          <div class="flex gap-3">${links.join('')}</div>
        </article>
      `;
    })
        .join('');
}
/* ---------- Render Skills ---------- */
function renderSkills() {
    const skillsGrid = document.getElementById('skills-grid');
    if (!skillsGrid)
        return;
    skillsGrid.innerHTML = skills
        .map((category) => {
        const skillItems = category.skills
            .map((s) => {
            const typeClass = s.type === 'used' ? 'text-soft-sage font-semibold' :
                s.type === 'concept' ? 'text-muted-blue-grey' :
                    'text-dusty-rose font-semibold';
            const typeLabel = s.type === 'used' ? 'Used' :
                s.type === 'concept' ? 'Concept' :
                    'Exploring';
            return `
            <div class="skill-tag px-4 py-3 rounded-lg text-sm flex items-center justify-between">
              <span>${escapeHtml(s.name)}</span>
              <span class="text-xs ${typeClass}">${typeLabel}</span>
            </div>
          `;
        })
            .join('');
        return `
        <div class="p-6 rounded-2xl border border-muted-blue-grey bg-slate-blue/50 reveal">
          <h3 class="text-xl font-serif font-bold text-warm-ivory mb-6">${escapeHtml(category.title)}</h3>
          ${category.description ? `<p class="text-sm text-muted-blue-grey mb-6">${escapeHtml(category.description)}</p>` : ''}
          <div class="space-y-3">
            ${skillItems}
          </div>
        </div>
      `;
    })
        .join('');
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
                        link.classList.remove('text-muted-blue-grey');
                        link.classList.add('text-soft-sage');
                    }
                    else {
                        link.classList.remove('active', 'text-soft-sage');
                        link.classList.add('text-muted-blue-grey');
                    }
                });
            }
        });
    }, { threshold: 0.25, rootMargin: '-100px 0px -60% 0px' });
    sections.forEach((section) => observer.observe(section));
}
/* ---------- Scroll Reveal ---------- */
function setupScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length === 0)
        return;
    // Hide via JS only; if JS fails, .reveal stays visible (opacity 1).
    reveals.forEach((el, index) => {
        el.classList.add('fade-up');
        el.style.setProperty('--reveal-delay', `${index * 0.06}s`);
    });
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
    reveals.forEach((el) => observer.observe(el));
}
/* ---------- Back to top ---------- */
function setupBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn)
        return;
    const show = () => {
        if (window.scrollY > 600) {
            btn.classList.add('visible');
        }
        else {
            btn.classList.remove('visible');
        }
    };
    window.addEventListener('scroll', show, { passive: true });
    show();
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
/* ---------- Navbar scroll hairline ---------- */
function setupNavbarHairline() {
    const nav = document.querySelector('nav');
    if (!nav)
        return;
    const show = () => {
        if (window.scrollY > 0) {
            nav.classList.add('scrolled');
        }
        else {
            nav.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', show, { passive: true });
    show();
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
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
            closeMenu();
        }
    });
    menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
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
        const mailtoUrl = `mailto:bharvadnidhi11@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
        window.location.href = mailtoUrl;
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Opening Email…';
        feedback.classList.remove('hidden');
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Send Message';
        }, 2000);
    });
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
/* ---------- Copy email ---------- */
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
    try {
        const ok = document.execCommand('copy');
        return ok;
    }
    catch {
        return false;
    }
    finally {
        document.body.removeChild(textarea);
    }
}
function setupCopyEmail() {
    const btnEl = document.getElementById('copy-email');
    const email = 'bharvadnidhi11@gmail.com';
    if (!btnEl)
        return;
    const btn = btnEl;
    const originalLabel = btn.textContent || 'Copy email';
    btn.addEventListener('click', async () => {
        await copyText(email);
        btn.textContent = 'Copied';
        setTimeout(() => {
            btn.textContent = originalLabel;
        }, 2000);
    });
}
/* ---------- Helpers ---------- */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    renderSkills();
    setupActiveNav();
    setupScrollReveal();
    setupMobileMenu();
    setupContactForm();
    setupCopyEmail();
    setupBackToTop();
    setupNavbarHairline();
    setFooterYear();
});
