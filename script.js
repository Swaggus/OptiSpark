// ============================================
// OptiSpark — Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // --- Navbar scroll effect ---
    const navbar = document.getElementById('navbar');

    function handleNavScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();

    // --- Mobile nav toggle ---
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile nav when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // --- Scroll-triggered fade-in animations ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add fade-in class to animated elements
    const animatedSelectors = [
        '.service-card',
        '.pricing-card',
        '.timeline-item',
        '.launch-card',
        '.video-card',
        '.data-service-block',
        '.info-block',
        '.highlight-block',
        '.work-card',
        '.contact-info',
        '.contact-form'
    ];

    animatedSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach((el, index) => {
            el.classList.add('fade-in');
            el.style.transitionDelay = `${index * 0.08}s`;
            fadeObserver.observe(el);
        });
    });

    // --- Scale portfolio iframes to emulate desktop / mobile viewports ---
    // Each preview iframe is rendered at its real logical resolution
    // (1280px desktop / 390px mobile) then scaled down to fit its device
    // frame. Scaling keeps the embedded site fully interactive — clicks and
    // scrolls map correctly onto the scaled iframe.
    const previewFrames = document.querySelectorAll('.device-screen iframe[data-base-width]');

    function fitPreviewFrames() {
        previewFrames.forEach(iframe => {
            const screen = iframe.parentElement;
            const baseWidth = parseFloat(iframe.dataset.baseWidth);
            const baseHeight = parseFloat(iframe.dataset.baseHeight);
            const screenWidth = screen.clientWidth;
            if (!baseWidth || !screenWidth) return;

            const scale = screenWidth / baseWidth;
            iframe.style.width = `${baseWidth}px`;
            iframe.style.height = `${baseHeight}px`;
            iframe.style.transform = `scale(${scale})`;
        });
    }

    fitPreviewFrames();
    window.addEventListener('load', fitPreviewFrames);
    window.addEventListener('resize', fitPreviewFrames, { passive: true });

    // --- Contact form handler ---
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        // In production, this would send to a backend
        console.log('Form submitted:', data);

        // Show success feedback
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Message Sent!';
        btn.style.background = 'linear-gradient(135deg, #059669, #10b981)';
        btn.disabled = true;

        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
            btn.disabled = false;
            contactForm.reset();
        }, 3000);
    });

    // --- Active nav link highlight on scroll ---
    const sections = document.querySelectorAll('section[id]');

    function highlightNavLink() {
        const scrollPos = window.scrollY + 120;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.querySelectorAll('a').forEach(link => {
                    link.classList.remove('active-link');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active-link');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink, { passive: true });
});
