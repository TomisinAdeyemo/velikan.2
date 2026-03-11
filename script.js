document.addEventListener("DOMContentLoaded", () => {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-text').forEach((el) => {
        observer.observe(el);
    });
});

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent scrolling when menu is open
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = 'auto';
}));

document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        
        // Close other open items (Optional: remove this to allow multiple open)
        document.querySelectorAll('.faq-item').forEach(otherItem => {
            if (otherItem !== item) otherItem.classList.remove('active');
        });

        // Toggle current item
        item.classList.toggle('active');
        
        // Update icon specifically if you want it to become a minus
        const icon = question.querySelector('.faq-icon');
        if (item.classList.contains('active')) {
            icon.textContent = '—';
        } else {
            icon.textContent = '+';
        }
    });
});

// Add a staggered delay for the button inside the CTA
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.style.transitionDelay = '0.3s';
}

const darkToggle = document.getElementById('dark-toggle');
const currentTheme = localStorage.getItem('theme');

// Check for saved user preference
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
}

darkToggle.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
});

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. LOADER LOGIC ---
    // Waits for all assets (images/fonts) to finish loading
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        if (loader) {
            setTimeout(() => {
                loader.classList.add('loaded');
                // Remove from DOM after animation to save Mac performance
                setTimeout(() => { loader.style.display = 'none'; }, 800);
            }, 500); // Small delay for premium feel
        }
    });

    // --- 2. CUSTOM CURSOR ---
    const dot = document.querySelector('.cursor-dot');
    const outline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Dot follows mouse instantly
        dot.style.left = `${posX}px`;
        dot.style.top = `${posY}px`;

        // Outline follows with a slight lag for 'weight'
        outline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Cursor Hover Effects for Links
    const links = document.querySelectorAll('a, button, .service-card-glass');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            outline.style.transform = 'translate(-50%, -50%) scale(2)';
            outline.style.background = 'rgba(255, 255, 255, 0.1)';
        });
        link.addEventListener('mouseleave', () => {
            outline.style.transform = 'translate(-50%, -50%) scale(1)';
            outline.style.background = 'transparent';
        });
    });

    // --- 3. INTERSECTION OBSERVER (THE ANIMATION TRIGGER) ---
    // This handles Services, About Us, and the Massive Marquee
    const observerOptions = {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adding a small staggered delay to ensure CSS registers the starting position
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, 50); 
                
                // Once shown, stop observing to keep scroll smooth
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Target all elements that need the reveal effect
    const revealElements = document.querySelectorAll('.service-card-glass, .slide-left, .slide-right, .massive-text');
    revealElements.forEach(el => revealObserver.observe(el));

    // --- 4. MOBILE MENU AUTO-CLOSE ---
    const navLinks = document.querySelectorAll('.nav-links li a');
    const navContainer = document.querySelector('.nav-container');
    const hamburger = document.querySelector('.hamburger');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navContainer && navContainer.classList.contains('active')) {
                navContainer.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });
});