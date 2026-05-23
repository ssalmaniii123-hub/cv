// ========================================
// Navbar Scroll Effect
// ========================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========================================
// Mobile Navigation Toggle
// ========================================
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile nav when a link is clicked
navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ========================================
// Scroll Reveal Animation
// ========================================
const revealElements = () => {
    const elements = document.querySelectorAll(
        '.glass-card, .section-header, .timeline-item, .cert-card, .lang-card, .contact-content'
    );

    elements.forEach(el => {
        if (!el.classList.contains('reveal')) {
            el.classList.add('reveal');
        }
    });

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        }
    );

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
};

// ========================================
// Active Navigation Link
// ========================================
const sections = document.querySelectorAll('section[id]');

const updateActiveNav = () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.style.color = 'var(--accent-primary)';
            } else {
                navLink.style.color = '';
            }
        }
    });
};

window.addEventListener('scroll', updateActiveNav);

// ========================================
// Smooth Scroll for Navigation Links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// GPA Circle Animation
// ========================================
const animateGPA = () => {
    const gpaFill = document.querySelector('.gpa-fill');
    if (!gpaFill) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // 3.55/4.00 = 88.75%
                    // circumference = 2 * PI * 54 = 339.29
                    // dashoffset = circumference * (1 - 0.8875) = ~38
                    gpaFill.style.strokeDashoffset = '38';
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.3 }
    );

    // Start with full offset
    gpaFill.style.strokeDashoffset = '339.29';
    observer.observe(gpaFill.closest('.edu-gpa-ring'));
};

// ========================================
// Language Bar Animation
// ========================================
const animateLangBars = () => {
    const langBars = document.querySelectorAll('.lang-bar-fill');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target.querySelector('.lang-bar-fill');
                    if (bar) {
                        const targetWidth = bar.style.width;
                        bar.style.width = '0';
                        requestAnimationFrame(() => {
                            requestAnimationFrame(() => {
                                bar.style.width = targetWidth;
                            });
                        });
                    }
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.3 }
    );

    document.querySelectorAll('.lang-card').forEach(card => {
        observer.observe(card);
    });
};

// ========================================
// Skill Tags Stagger Animation
// ========================================
const animateSkillTags = () => {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const tags = entry.target.querySelectorAll('.skill-tag');
                    tags.forEach((tag, index) => {
                        tag.style.opacity = '0';
                        tag.style.transform = 'translateY(10px) scale(0.95)';
                        tag.style.transition = `all 0.4s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.06}s`;
                        requestAnimationFrame(() => {
                            requestAnimationFrame(() => {
                                tag.style.opacity = '1';
                                tag.style.transform = 'translateY(0) scale(1)';
                            });
                        });
                    });
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.2 }
    );

    document.querySelectorAll('.skill-category').forEach(card => {
        observer.observe(card);
    });
};

// ========================================
// Typing Effect for Code Window
// ========================================
const addTypingEffect = () => {
    const codeBody = document.querySelector('.code-body code');
    if (!codeBody) return;

    const fullContent = codeBody.innerHTML;
    codeBody.innerHTML = '';
    codeBody.style.opacity = '1';

    let charIndex = 0;
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = fullContent;
    const textContent = tempDiv.textContent;

    // Simple approach: show full content after a delay
    setTimeout(() => {
        codeBody.innerHTML = fullContent;
    }, 800);
};

// ========================================
// Parallax Effect for Orbs
// ========================================
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            const scrollY = window.scrollY;
            const orbs = document.querySelectorAll('.orb');
            orbs.forEach((orb, i) => {
                const speed = (i + 1) * 0.03;
                orb.style.transform = `translateY(${scrollY * speed}px)`;
            });
            ticking = false;
        });
        ticking = true;
    }
});

// ========================================
// Initialize
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    revealElements();
    animateGPA();
    animateLangBars();
    animateSkillTags();
    addTypingEffect();
});
