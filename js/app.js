"use strict";
/**
 * Portfolio Application - TypeScript ES Module
 * Identity: Nidhi Bharvad — Computer Engineering Student | Aspiring AI Engineer
 *
 * Single source of truth for project and skills data.
 * Handles:
 * - Project and skills rendering
 * - Active nav highlighting via IntersectionObserver (graceful if it fails)
 * - Mobile menu toggle (keyboard accessible)
 * - Copy email with accessible feedback (aria-live)
 * - Smooth scrolling that respects prefers-reduced-motion
 * - Footer year
 */
// Project data — real information only; links rendered only when a real URL exists.
// This is the ONLY place project data lives.
const projects = [
    {
        id: 1,
        title: 'Rowee',
        oneLiner: 'A personal AI learning companion that teaches through structured lessons, quizzes, revision and weekly challenges.',
        problem: 'Self-learners lack a single system that plans a syllabus, tests understanding and adapts revision to their progress.',
        built: 'Curriculum and syllabus management, assessment and evaluation, adaptive revision, and a Challenge of the Week.',
        technologies: ['Python', 'FastAPI', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'SQLAlchemy'],
        status: 'In progress (Web V1)',
        github: 'https://github.com/bharvadnidhi9/Rowiee',
    },
    {
        id: 2,
        title: 'SafePulse',
        oneLiner: "An experimental women's-safety prototype that turns plain-English safety rules into neural-network logic using an LLM.",
        problem: 'OWNER TO CONFIRM — Exploring whether safety behavior can be specified in plain language instead of trained from large labeled datasets.',
        built: 'A prototype that interprets natural-language safety rules, generates rule-based network weights, and runs against simulated heart-rate and accelerometer inputs in an interactive Streamlit demo.',
        technologies: ['Python', 'LLMs', 'NLP', 'Streamlit'],
        status: 'Prototype (not a deployed device)',
        recognition: 'INSPIRE Award · Girl Develop It Virtual Hackathon',
    },
    {
        id: 3,
        title: 'AI-Based Disaster Management — Flood Segmentation',
        oneLiner: 'A computer vision project that finds flooded regions in images using semantic segmentation.',
        problem: 'Manually assessing flood extent from imagery is slow when quick disaster assessment matters.',
        built: 'A U-Net segmentation model that outputs masks marking flood regions.',
        technologies: ['Python', 'Deep Learning', 'U-Net', 'Computer Vision'],
        status: 'Academic project',
    },
    {
        id: 4,
        title: 'Weight Space Programming (WSP)',
        oneLiner: 'An experiment in programming neural-network behavior by editing weights directly.',
        problem: "Explores whether a network's behavior can be specified by manipulating its weights instead of only training it.",
        built: 'Reproducible experiments and technical documentation on direct weight manipulation and the resulting model behavior.',
        technologies: ['Python', 'Neural Networks'],
        status: 'Experimental',
        github: 'https://github.com/bharvadnidhi9/Test',
    },
];
// Skills data — honest, grouped, no percentages, no bars.
// Only the skills listed here are shown.
const skills = [
    { title: 'Programming Languages', skills: ['Python', 'C', 'Rust', 'Java'] },
    { title: 'Machine Learning', skills: ['Supervised Learning', 'NLP'] },
    { title: 'Deep Learning', skills: ['Neural Networks', 'U-Net'] },
    { title: 'Generative AI', skills: ['LLMs', 'Prompt Engineering'] },
    { title: 'Computer Vision', skills: ['Image Segmentation', 'Computer Vision'] },
    { title: 'Currently Exploring', skills: ['RAG', 'Agentic AI', 'MCP'] },
];
/* ---------- Render Projects ---------- */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
function chipHtml(label) {
    return `<span class="chip">${escapeHtml(label)}</span>`;
}
function renderProjects() {
    const projectGrid = document.getElementById('project-grid');
    if (!projectGrid)
        return;
    projectGrid.innerHTML = projects
        .map((p) => {
        const techChips = p.technologies.map(chipHtml).join('');
        const recognitionChip = p.recognition ? chipHtml(p.recognition) : '';
        const link = p.github
            ? `<a href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">View on GitHub</a>`
            : '';
        return `
        <article class="card">
          <span class="status-chip">${escapeHtml(p.status)}</span>
          <h3>${escapeHtml(p.title)}</h3>
          <p class="one-liner">${escapeHtml(p.oneLiner)}</p>
          <div class="card-field">
            <span class="label">Problem</span>
            <p>${escapeHtml(p.problem)}</p>
          </div>
          <div class="card-field">
            <span class="label">Built</span>
            <p>${escapeHtml(p.built)}</p>
          </div>
          <div class="tech-row">${techChips}${recognitionChip}</div>
          ${link}
        </article>
      `;
    })
        .join('');
}
/* ---------- Render Skills ---------- */
function renderSkills() {
    const skillGrid = document.getElementById('skill-grid');
    if (!skillGrid)
        return;
    skillGrid.innerHTML = skills
        .map((g) => {
        const chips = g.skills.map(chipHtml).join('');
        return `
        <div class="skill-group">
          <h4>${escapeHtml(g.title)}</h4>
          <div class="chips">${chips}</div>
        </div>
      `;
    })
        .join('');
}
/* ---------- Active Nav Highlighting ---------- */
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
                    const isActive = link.getAttribute('href') === `#${id}`;
                    link.toggleAttribute('aria-current', isActive);
                    if (isActive) {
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
        });
    }, { threshold: 0.3, rootMargin: '-100px 0px -60% 0px' });
    sections.forEach((section) => observer.observe(section));
}
/* ---------- Smooth scroll (respects reduced motion) ---------- */
function setupSmoothScroll() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#')
                return;
            const target = document.getElementById(href.slice(1));
            if (!target)
                return;
            e.preventDefault();
            if (reduced) {
                target.focus({ preventScroll: true });
                target.scrollIntoView();
            }
            else {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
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
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    renderSkills();
    setupActiveNav();
    setupSmoothScroll();
    setupMobileMenu();
    setupCopyEmail();
    setFooterYear();
});
