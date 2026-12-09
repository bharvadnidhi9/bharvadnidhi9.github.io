/**
 * Portfolio Application - TypeScript
 * Single-page router + interactions (no framework)
 * Identity: Nidhi Bharvad — Computer Engineering Student | Aspiring AI Engineer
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
        title: 'Stern — A Garden of Thoughts',
        description: 'A personal experimental project built around the idea of turning daily thoughts into a growing digital garden. Users write their thoughts, and the garden responds through an interactive frog and evolving elements. As users continue writing, the garden grows, creating a visual representation of their reflection journey.',
        category: 'Personal Project | Creative Technology | Interactive Application',
        technologies: ['Interactive User Experience', 'Creative Application Development', 'Personal Reflection', 'Future AI Integration', 'Vibe Coding'],
        status: 'Personal Experimental Prototype',
        featured: false,
    },
    {
        id: 4,
        title: 'Weight Space Programming (WSP)',
        description: 'An ongoing exploration of Weight Space Programming. The focus is on understanding the concept, experimenting with implementation, documenting technical findings, and exploring possible applications.',
        category: 'Programming | Experimental Learning | Technology Exploration',
        technologies: ['Understanding underlying concepts', 'Practical experimentation', 'Implementation', 'Technical documentation'],
        status: 'In Progress',
        github: 'https://github.com/bharvadnidhi9/Test',
        featured: false,
    },
    {
        id: 5,
        title: 'Hand Gesture Detection',
        description: 'A computer vision application that detects and classifies hand gestures in real-time using a webcam feed. Explores pose estimation and gesture recognition for intuitive human-computer interaction.',
        category: 'Artificial Intelligence | Computer Vision | Machine Learning',
        technologies: ['Computer Vision', 'Pose Estimation', 'Real-time Detection', 'Hand Gesture Recognition', 'OpenCV'],
        status: 'Completed',
        featured: false,
    },
    {
        id: 6,
        title: 'Project Spectre',
        description: 'A host-based intrusion detection system developed for the Smart India Hackathon. Focuses on monitoring system activities, detecting anomalous behavior, and providing security alerts for potential threats.',
        category: 'Cybersecurity | System Monitoring | Intrusion Detection',
        technologies: ['Intrusion Detection', 'System Monitoring', 'Anomaly Detection', 'Security Alerts', 'Host-based Security'],
        status: 'Hackathon Project',
        featured: false,
    },
];
// Blog data — planned entries only, no invented publication dates or content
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
class Router {
    constructor() {
        this.sections = document.querySelectorAll('section.section');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.projectGrid = document.getElementById('project-grid');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.blogGrid = document.getElementById('blog-grid');
        this.init();
    }
    init() {
        this.renderProjects('all');
        this.renderBlog();
        this.setupPixelGarden();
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
        // Hide resume button if no genuine resume exists
        const resumeBtn = document.querySelector('a[href="resume.pdf"]');
        if (resumeBtn) {
            // Check if resume.pdf is the placeholder (456 bytes). If genuine file provided later, show it.
            // For now, keep it hidden since it's a placeholder.
            const placeholderResumeBtns = document.querySelectorAll('a[href="resume.pdf"]');
            placeholderResumeBtns.forEach((btn) => {
                btn.style.display = 'none';
            });
        }
    }
    /* ---------- Projects ---------- */
    renderProjects(filter) {
        if (!this.projectGrid)
            return;
        const filtered = filter === 'all' ? projects : projects.filter((p) => p.category.toLowerCase().includes(filter.toLowerCase()));
        this.projectGrid.innerHTML = filtered
            .map((p) => {
            const techChips = p.technologies.map((t) => `<span class="chip px-3 py-1.5 rounded-full text-xs">${escapeHtml(t)}</span>`).join('');
            const links = [];
            if (p.github) {
                links.push(`<a href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-muted-lavender text-xs font-medium text-silk-white hover:border-rose-silk hover:text-rose-silk transition-colors group">
              <svg class="w-3 h-3 group-hover:rotate-12 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C-4.422 18.27-3.815 17.71-3.815 17.71-2.956 17.14-2.379 17.4-2.379 17.4c2.372.416 3.617 2.273 3.617 2.273 2.724 3.375 5.248 2.4 5.248 2.4 2.266 3.057 4.656 2.177 4.656 2.177 3.527-.293 6.693-1.95 6.693-1.95-.743-4.654-1.886-5.926-2.167-6.19-3.506-.78-5.916-2.732-5.916-6.737 0-1.485.535-2.696 1.418-3.647-.144-.394-.605-1.964.01-4.095 0 0 1.168-.372 3.83 1.435a11.53 11.53 0 013.156-.368c1.618 0 3.233.125 4.807.366 2.67-1.807 3.822-1.435 3.822-1.435.615 2.13.154 3.701.01 4.095.883.951 1.417 2.162 1.417 3.647 0 4.005-2.41 5.948-5.926 6.736.45.394.842 1.113.842 2.04 0 1.472-.01 2.666-.01 3.032 0 .32.217.695.825.577C17.562 21.797 21 17.295 21 12c0-6.627-5.374-12-12-12"/></svg>
              GitHub
            </a>`);
            }
            if (p.demo) {
                links.push(`<a href="${escapeHtml(p.demo)}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-muted-lavender text-xs font-medium text-silk-white hover:border-rose-silk hover:text-rose-silk transition-colors group">
              Live Demo <svg class="w-3 h-3 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6m0 0h14v12m0 0l-4-4m4 4H4"/></svg>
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
    /* ---------- Blog ---------- */
    renderBlog() {
        if (!this.blogGrid)
            return;
        const hasPublished = blogPosts.some((p) => p.status === 'published');
        if (!hasPublished) {
            this.blogGrid.innerHTML = `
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
            return;
        }
        this.blogGrid.innerHTML = blogPosts
            .filter((p) => p.status === 'published')
            .map((p) => {
            return `
        <article class="project-card p-6 rounded-2xl flex flex-col group">
          <div class="flex justify-between items-start mb-4">
            <span class="status-tag px-2 py-1 rounded text-[10px] font-semibold uppercase tracking-tighter">${escapeHtml(p.status)}</span>
          </div>
          <h3 class="text-lg font-bold text-silk-white mb-2 font-serif">${escapeHtml(p.title)}</h3>
          <p class="text-xs text-muted-lavender mb-3">${escapeHtml(p.category)}</p>
          <p class="text-sm text-silk-white mb-5 leading-relaxed flex-grow">${escapeHtml(p.excerpt)}</p>
          <div class="flex flex-wrap gap-2 mb-5">
            ${p.tags.map((t) => `<span class="chip px-3 py-1.5 rounded-full text-xs">${escapeHtml(t)}</span>`).join('')}
          </div>
          <a href="#writing/${p.slug}" onclick="router.navigate('writing/${p.slug}')" class="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-silk text-xs font-medium text-rose-silk hover:bg-rose-silk hover:text-midnight-velvet transition-colors group">
            Read Article <svg class="w-3 h-3 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6m0 0h14v12m0 0l-4-4m4 4H4"/></svg>
          </a>
        </article>
      `;
        })
            .join('');
    }
    /* ---------- Pixel Garden ---------- */
    setupPixelGarden() {
        const tooltipEls = document.querySelectorAll('.garden-tooltip');
        const tooltipMap = {};
        tooltipEls.forEach((el) => {
            tooltipMap[el.id] = el;
        });
        const gardenItems = document.querySelectorAll('.garden-item');
        gardenItems.forEach((item) => {
            const targetId = item.getAttribute('aria-describedby');
            const tooltip = targetId ? tooltipMap[targetId] : null;
            const showTooltip = (clientX, clientY) => {
                if (!tooltip)
                    return;
                tooltip.classList.add('visible');
                const rect = tooltip.getBoundingClientRect();
                const gardenRect = document.querySelector('.pixel-garden')?.getBoundingClientRect();
                let left = clientX + 12;
                let top = clientY - rect.height - 12;
                if (gardenRect) {
                    if (left + rect.width > gardenRect.right)
                        left = gardenRect.right - rect.width - 8;
                    if (left < gardenRect.left)
                        left = gardenRect.left + 8;
                    if (top < gardenRect.top)
                        top = gardenRect.top + 8;
                }
                if (left + rect.width > window.innerWidth)
                    left = window.innerWidth - rect.width - 8;
                if (top < 0)
                    top = 8;
                tooltip.style.left = `${left}px`;
                tooltip.style.top = `${top}px`;
            };
            const hideTooltip = () => {
                if (!tooltip)
                    return;
                tooltip.classList.remove('visible');
            };
            item.addEventListener('mouseenter', (e) => showTooltip(e.clientX, e.clientY));
            item.addEventListener('mousemove', (e) => showTooltip(e.clientX, e.clientY));
            item.addEventListener('mouseleave', hideTooltip);
            item.addEventListener('touchstart', (e) => {
                e.preventDefault();
                const touch = e.touches[0];
                showTooltip(touch.clientX, touch.clientY);
            });
            item.addEventListener('touchend', hideTooltip);
            item.addEventListener('focus', () => {
                const rect = item.getBoundingClientRect();
                showTooltip(rect.left + rect.width / 2, rect.top - 8);
            });
            item.addEventListener('blur', hideTooltip);
        });
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.querySelectorAll('animate, animatetransform').forEach((el) => {
                el.remove();
            });
        }
    }
    /* ---------- Routing ---------- */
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
                link.classList.remove('text-muted-lavender');
                link.classList.add('text-rose-silk');
            }
            else {
                link.classList.remove('active', 'text-rose-silk');
                link.classList.add('text-muted-lavender');
            }
        });
    }
    navigate(page) {
        window.location.hash = page;
    }
    /* ---------- Mobile Menu ---------- */
    setupMobileMenu() {
        const btn = document.getElementById('mobile-menu-btn');
        const closeBtn = document.getElementById('mobile-menu-close');
        const menu = document.getElementById('mobile-menu');
        if (!btn || !closeBtn || !menu)
            return;
        btn.addEventListener('click', () => {
            const expanded = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', String(!expanded));
            menu.classList.toggle('hidden');
        });
        closeBtn.addEventListener('click', () => {
            btn.setAttribute('aria-expanded', 'false');
            menu.classList.add('hidden');
        });
    }
    /* ---------- Contact Form ---------- */
    handleContactSubmit(form, feedback, submitBtn) {
        const formData = new FormData(form);
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Sending...';
        // EmailJS integration — requires Public Key, Service ID, and Template ID
        // Uncomment and configure when keys are provided:
        /*
        emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
          from_name: formData.get('name'),
          from_email: formData.get('email'),
          subject: formData.get('subject'),
          message: formData.get('message'),
        }, 'YOUR_PUBLIC_KEY')
          .then(() => {
            form.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Send Message';
            feedback.classList.remove('hidden');
          }, (error) => {
            console.error('EmailJS error:', error);
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Send Message';
            alert('Failed to send. Please try emailing directly: bharvadnidhi11@gmail.com');
          });
        */
        // Fallback: mailto until EmailJS keys are configured
        setTimeout(() => {
            const subject = String(formData.get('subject') || 'Portfolio inquiry');
            const name = String(formData.get('name') || '');
            const email = String(formData.get('email') || '');
            const message = String(formData.get('message') || '');
            const mailtoUrl = `mailto:bharvadnidhi11@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
            window.location.href = mailtoUrl;
            form.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Send Message';
            feedback.classList.remove('hidden');
        }, 1000);
    }
}
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
function closeMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const btn = document.getElementById('mobile-menu-btn');
    if (menu)
        menu.classList.add('hidden');
    if (btn)
        btn.setAttribute('aria-expanded', 'false');
}
function resetContactForm() {
    const feedback = document.getElementById('contact-feedback');
    const form = document.getElementById('contact-form');
    if (feedback)
        feedback.classList.add('hidden');
    if (form)
        form.reset();
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.router = new Router();
    });
}
else {
    window.router = new Router();
}
export {};
