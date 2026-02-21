/* =============================================
   STUDIO GREAT – PORTFOLIO JAVASCRIPT
   Thompson Great · Creative & Web Designer
   (Multi-page version)
   ============================================= */

// ── NAV SCROLL (only needed for hero page where nav starts transparent) ──
const nav = document.getElementById('nav');
if (nav && !nav.classList.contains('scrolled')) {
    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
}

// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';

        const spans = hamburger.querySelectorAll('span');
        if (isOpen) {
            spans[0].style.transform = 'translateY(7px) rotate(45deg)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
        } else {
            spans[0].style.transform = '';
            spans[1].style.opacity = '';
            spans[2].style.transform = '';
        }
    });

    // Close nav when a link is clicked (mobile)
    navLinks.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            document.body.style.overflow = '';
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = '';
            spans[1].style.opacity = '';
            spans[2].style.transform = '';
        });
    });
}

// ── SCROLL REVEAL ──
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Stagger siblings slightly
            const parent = entry.target.parentElement;
            const siblings = [...parent.querySelectorAll('.reveal:not(.visible)')];
            let delay = 0;
            siblings.forEach(sib => {
                const rect = sib.getBoundingClientRect();
                if (rect.top < window.innerHeight + 100) {
                    setTimeout(() => sib.classList.add('visible'), delay);
                    delay += 80;
                }
            });
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── CONTACT FORM ──
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formFeedback = document.getElementById('formFeedback');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';
        formFeedback.textContent = '';
        formFeedback.className = 'form-note';

        // Simulate async send – replace with Formspree/EmailJS for real use
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Send Message <span class="btn-arrow">→</span>';
            formFeedback.textContent = '✅ Message sent! I\'ll get back to you within 24 hours.';
            formFeedback.classList.add('success');
            form.reset();

            setTimeout(() => {
                formFeedback.textContent = '';
                formFeedback.className = 'form-note';
            }, 6000);
        }, 1400);
    });
}

// ── SMOOTH CURSOR GLOW (desktop only) ──
if (window.matchMedia('(pointer: fine)').matches) {
    const glow = document.createElement('div');
    glow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(168,85,247,0.07) 0%, transparent 70%);
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: left 0.12s ease, top 0.12s ease;
  `;
    document.body.appendChild(glow);
    window.addEventListener('mousemove', e => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    }, { passive: true });
}

// ── HERO TAG ROTATION ──
const tag = document.querySelector('.hero__tag');
if (tag) {
    const phrases = [
        ' Available for new projects',
        ' Open to collaborations',
        ' Based globally, working remotely',
    ];
    let idx = 0;
    setInterval(() => {
        idx = (idx + 1) % phrases.length;
        for (const node of tag.childNodes) {
            if (node.nodeType === Node.TEXT_NODE) {
                node.textContent = phrases[idx];
                break;
            }
        }
    }, 3000);
}
