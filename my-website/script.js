// ========================================
// DOM Elements
// ========================================
const navbar = document.querySelector('.navbar');
const cube = document.querySelector('.cube');
const skillsWrapper = document.querySelector('.skills-wrapper');
const projectsWrapper = document.querySelector('.projects-wrapper');
const fadeElements = document.querySelectorAll('.fade-in');
const statNumbers = document.querySelectorAll('.stat-number');
const levelBars = document.querySelectorAll('.level-bar');
const tiltCards = document.querySelectorAll('.tilt-card');
const parallaxElements = document.querySelectorAll('.parallax-element');
const langToggle = document.getElementById('langToggle');

// ========================================
// Language Switching
// ========================================
let currentLang = localStorage.getItem('lang') || 'en';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    
    const html = document.documentElement;
    
    if (lang === 'ar') {
        html.setAttribute('lang', 'ar');
        html.setAttribute('dir', 'rtl');
        langToggle.querySelector('.lang-text').textContent = 'EN';
    } else {
        html.setAttribute('lang', 'en');
        html.setAttribute('dir', 'ltr');
        langToggle.querySelector('.lang-text').textContent = 'AR';
    }
    
    // Update all text elements with data attributes
    document.querySelectorAll('[data-en][data-ar]').forEach(el => {
        const text = el.getAttribute(`data-${lang}`);
        if (text) {
            el.textContent = text;
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-placeholder-en][data-placeholder-ar]').forEach(el => {
        const placeholder = el.getAttribute(`data-placeholder-${lang}`);
        if (placeholder) {
            el.placeholder = placeholder;
        }
    });
    
    // Update select options
    document.querySelectorAll('select option[data-en][data-ar]').forEach(option => {
        const text = option.getAttribute(`data-${lang}`);
        if (text) {
            option.textContent = text;
        }
    });
}

// Initialize language on load
document.addEventListener('DOMContentLoaded', () => {
    setLanguage(currentLang);
});

// Toggle language on button click
if (langToggle) {
    langToggle.addEventListener('click', () => {
        const newLang = currentLang === 'en' ? 'ar' : 'en';
        setLanguage(newLang);
    });
}

// ========================================
// Navbar Scroll Effect
// ========================================
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ========================================
// 3D Cube Mouse Interaction
// ========================================
document.addEventListener('mousemove', (e) => {
    if (!cube) return;
    
    const mouseX = (e.clientX / window.innerWidth - 0.5) * 30;
    const mouseY = (e.clientY / window.innerHeight - 0.5) * 30;
    
    cube.style.animation = 'none';
    cube.style.transform = `rotateX(${-mouseY}deg) rotateY(${mouseX}deg)`;
});

document.addEventListener('mouseleave', () => {
    if (!cube) return;
    cube.style.animation = 'rotateCube 15s infinite linear';
});

// ========================================
// Floating Shapes Parallax
// ========================================
const shapes = document.querySelectorAll('.shape');

window.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 20;
        const x = (mouseX - 0.5) * speed;
        const y = (mouseY - 0.5) * speed;
        
        shape.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// ========================================
// Scroll-triggered Animations
// ========================================
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

fadeElements.forEach(element => {
    fadeObserver.observe(element);
});

// ========================================
// Stats Counter Animation
// ========================================
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            statsAnimated = true;
            animateStats();
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.about-stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

function animateStats() {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateNumber = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.floor(current);
                requestAnimationFrame(updateNumber);
            } else {
                stat.textContent = target;
            }
        };
        
        updateNumber();
    });
}

// ========================================
// Skills Level Bars Animation
// ========================================
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            levelBars.forEach(bar => {
                const level = bar.getAttribute('data-level');
                setTimeout(() => {
                    bar.style.width = `${level}%`;
                }, 300);
            });
        }
    });
}, { threshold: 0.3 });

const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    skillsObserver.observe(skillsSection);
}

// ========================================
// Horizontal Scroll for Skills
// ========================================
if (skillsWrapper) {
    let isDown = false;
    let startX;
    let scrollLeft;

    skillsWrapper.addEventListener('mousedown', (e) => {
        isDown = true;
        skillsWrapper.classList.add('active');
        startX = e.pageX - skillsWrapper.offsetLeft;
        scrollLeft = skillsWrapper.scrollLeft;
    });

    skillsWrapper.addEventListener('mouseleave', () => {
        isDown = false;
        skillsWrapper.classList.remove('active');
    });

    skillsWrapper.addEventListener('mouseup', () => {
        isDown = false;
        skillsWrapper.classList.remove('active');
    });

    skillsWrapper.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - skillsWrapper.offsetLeft;
        const walk = (x - startX) * 2;
        skillsWrapper.scrollLeft = scrollLeft - walk;
    });

    // Touch support for mobile
    let touchStartX;
    let touchScrollLeft;

    skillsWrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].pageX - skillsWrapper.offsetLeft;
        touchScrollLeft = skillsWrapper.scrollLeft;
    });

    skillsWrapper.addEventListener('touchmove', (e) => {
        const x = e.touches[0].pageX - skillsWrapper.offsetLeft;
        const walk = (x - touchStartX) * 2;
        skillsWrapper.scrollLeft = touchScrollLeft - walk;
    });

    // Scroll with mouse wheel
    skillsWrapper.addEventListener('wheel', (e) => {
        e.preventDefault();
        skillsWrapper.scrollLeft += e.deltaY;
    });
}

// ========================================
// Horizontal Scroll for Projects
// ========================================
if (projectsWrapper) {
    let isDown = false;
    let startX;
    let scrollLeft;

    projectsWrapper.addEventListener('mousedown', (e) => {
        isDown = true;
        projectsWrapper.classList.add('active');
        startX = e.pageX - projectsWrapper.offsetLeft;
        scrollLeft = projectsWrapper.scrollLeft;
    });

    projectsWrapper.addEventListener('mouseleave', () => {
        isDown = false;
        projectsWrapper.classList.remove('active');
    });

    projectsWrapper.addEventListener('mouseup', () => {
        isDown = false;
        projectsWrapper.classList.remove('active');
    });

    projectsWrapper.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - projectsWrapper.offsetLeft;
        const walk = (x - startX) * 2;
        projectsWrapper.scrollLeft = scrollLeft - walk;
    });

    // Touch support for mobile
    let touchStartX;
    let touchScrollLeft;

    projectsWrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].pageX - projectsWrapper.offsetLeft;
        touchScrollLeft = projectsWrapper.scrollLeft;
    });

    projectsWrapper.addEventListener('touchmove', (e) => {
        const x = e.touches[0].pageX - projectsWrapper.offsetLeft;
        const walk = (x - touchStartX) * 2;
        projectsWrapper.scrollLeft = touchScrollLeft - walk;
    });

    // Scroll with mouse wheel
    projectsWrapper.addEventListener('wheel', (e) => {
        e.preventDefault();
        projectsWrapper.scrollLeft += e.deltaY;
    });
}

// ========================================
// 3D Tilt Effect for Cards
// ========================================
tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ========================================
// Parallax Scroll Effect
// ========================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach(element => {
        const rate = scrolled * 0.3;
        element.style.transform = `translateY(${rate}px)`;
    });
});

// ========================================
// Smooth Scroll for Navigation
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// Form Submission Handler
// ========================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = contactForm.querySelector('.btn');
        const originalText = btn.textContent;
        
        // Get form values
        const name = document.getElementById('userName').value;
        const email = document.getElementById('userEmail').value;
        const service = document.getElementById('serviceSelect');
        const serviceText = service.options[service.selectedIndex].text;
        const message = document.getElementById('userMessage').value;
        
        // Create mailto link
        const subject = encodeURIComponent(`New Inquiry: ${serviceText}`);
        const body = encodeURIComponent(
            `Name: ${name}\n` +
            `Email: ${email}\n` +
            `Service: ${serviceText}\n\n` +
            `Message:\n${message}`
        );
        
        const mailtoLink = `mailto:dev.design.eloper@gmail.com?subject=${subject}&body=${body}`;
        
        // Update button state
        btn.textContent = currentLang === 'ar' ? 'جاري الإرسال...' : 'Sending...';
        btn.disabled = true;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Reset button after short delay
        setTimeout(() => {
            btn.textContent = currentLang === 'ar' ? 'تم!' : 'Done!';
            btn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.disabled = false;
                contactForm.reset();
            }, 2000);
        }, 1000);
    });
}

// ========================================
// Active Navigation Link
// ========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ========================================
// Initialize on DOM Load
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Add initial animation delay to elements
    document.querySelectorAll('.reveal-text').forEach((el, index) => {
        el.style.animationDelay = `${index * 0.2}s`;
    });
    
    // Preload animations
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// ========================================
// Resize Handler for 3D Effects
// ========================================
let resizeTimeout;

window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Reset any transforms that might look off after resize
        tiltCards.forEach(card => {
            card.style.transform = '';
        });
    }, 250);
});
