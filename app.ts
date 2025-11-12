// --- Navbar Scroll Effect ---
const navbar = document.querySelector('.navbar') as HTMLElement;
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Mobile Menu Toggle ---
const mobileMenu = document.querySelector('#mobile-menu') as HTMLElement;
const navbarMenu = document.querySelector('.navbar-menu') as HTMLElement;

mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navbarMenu.classList.toggle('active');
});

// --- Smooth Scroll for Anchor Links & Close Mobile Menu on Click ---
const navLinks = document.querySelectorAll('.navbar-link');

navLinks.forEach(link => {
    link.addEventListener('click', (e: Event) => {
        e.preventDefault();
        const targetId = (link as HTMLAnchorElement).getAttribute('href');
        const targetElement = document.querySelector(targetId!) as HTMLElement;

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - navbar.offsetHeight,
                behavior: 'smooth'
            });
        }

        // Close mobile menu after clicking a link
        if (navbarMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            navbarMenu.classList.remove('active');
        }
    });
});


// --- Fade-in on Scroll Animation ---
const fadeInElements = document.querySelectorAll('.fade-in');

const observerOptions: IntersectionObserverInit = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

fadeInElements.forEach(el => {
    observer.observe(el);
});
