//Palm & Pattern -JavaScript

//1. MOBILE NAVIGATION
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {
    menuButton.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}


//2. SMOOTH SCROLLING
document.querySelector('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks) {
            navLinks.classList.remove('active');
        }
    });
});


//3. FADE-IN ANIMATIONS
const fadeElements = document.querySelectorAll(
    '.package-card, .about, .group-container, .gallery-container'
);

const observer = new IntersectionObserver(entries => {
    entries.forEach(enrty => {
        if (enrty.isIntersecting){
            enrty.target.classList.add('visible');
            observer.unobserve(enrty.target);
        }
    });
}, { threshold: 0.15});

fadeElements.forEach(element => {
    element.classList.add('fade-in');
    observer.observe(element);
});

//4. BACK TO TOP BUTTON
const topButton = document.querySelector('#back-to-top');

if(topButton) {
    window.addEventListener('scroll', () => {
        topButton.classList.toggle('show', window.scrollY > 400);
    });

    topButton.addEventListener('scroll', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}