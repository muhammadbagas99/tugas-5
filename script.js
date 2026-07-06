document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // STICKY NAVBAR & ACTIVE NAVIGATION LINK
    // ==========================================
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Sticky logic
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }

        // Active link tracking matching current section
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================
    // MOBILE MENU TOGGLE
    // ==========================================
    const mobileMenu = document.getElementById('mobileMenu');
    const navMenu = document.querySelector('.nav-menu');

    mobileMenu.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenu.firstElementChild.classList.toggle('fa-bars');
        mobileMenu.firstElementChild.classList.toggle('fa-times');
    });

    // Close menu when link is clicked
    navLinks.forEach(link => link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileMenu.firstElementChild.classList.add('fa-bars');
        mobileMenu.firstElementChild.classList.remove('fa-times');
    }));

    // ==========================================
    // DARK MODE SYSTEM
    // ==========================================
    const themeToggle = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme') || 'light';

    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.firstElementChild.className = 'fas fa-sun';
    }

    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            themeToggle.firstElementChild.className = 'fas fa-moon';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggle.firstElementChild.className = 'fas fa-sun';
        }
    });

    // ==========================================
    // HERO IMAGE SLIDER
    // ==========================================
    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    let slideIndex = 0;
    let slideInterval;

    const showSlide = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));
        if (index >= slides.length) slideIndex = 0;
        if (index < 0) slideIndex = slides.length - 1;
        slides[slideIndex].classList.add('active');
    };

    const nextSlide = () => { slideIndex++; showSlide(slideIndex); };
    const prevSlide = () => { slideIndex--; showSlide(slideIndex); };

    nextBtn.addEventListener('click', () => { nextSlide(); resetTimer(); });
    prevBtn.addEventListener('click', () => { prevSlide(); resetTimer(); });

    // Auto Play Slider
    function startTimer() { slideInterval = setInterval(nextSlide, 6000); }
    function resetTimer() { clearInterval(slideInterval); startTimer(); }
    startTimer();

    // ==========================================
    // ACCORDION FAQ
    // ==========================================
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            item.classList.toggle('active');
            
            // Close other items (Optional Accordion effect)
            faqQuestions.forEach(otherQ => {
                if (otherQ !== question) otherQ.parentElement.classList.remove('active');
            });
        });
    });

    // ==========================================
    // DATA NUMERIC COUNTER ANIMATION
    // ==========================================
    const counters = document.querySelectorAll('.counter');
    
    const startCounting = (counter) => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const speed = target / 100; // Adjust dynamic processing velocity

        if (count < target) {
            counter.innerText = Math.ceil(count + speed);
            setTimeout(() => startCounting(counter), 20);
        } else {
            counter.innerText = target.toLocaleString('id-ID') + '+';
        }
    };

    // ==========================================
    // SCROLL REVEAL & INTERSECTION OBSERVER
    // ==========================================
    const revealItems = document.querySelectorAll('.scroll-reveal');
    const statsSection = document.getElementById('stats');
    let countedTriggered = false;

    const observerOptions = { threshold: 0.15 };

    const pageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Trigger element animation
                if (entry.target.classList.contains('scroll-reveal')) {
                    entry.target.classList.add('revealed');
                }
                // Trigger numeric metric counter optimization
                if (entry.target.id === 'stats' && !countedTriggered) {
                    counters.forEach(counter => startCounting(counter));
                    countedTriggered = true;
                }
            }
        });
    }, observerOptions);

    revealItems.forEach(item => pageObserver.observe(item));
    if(statsSection) pageObserver.observe(statsSection);

    // ==========================================
    // CONTACT FORM VALIDATION
    // ==========================================
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        const inputs = contactForm.querySelectorAll('input, textarea');
        
        inputs.forEach(input => {
            const group = input.parentElement;
            if (!input.value.trim()) {
                group.classList.add('invalid');
                isValid = false;
            } else if (input.type === 'email' && !validateEmail(input.value)) {
                group.classList.add('invalid');
                isValid = false;
            } else {
                group.classList.remove('invalid');
            }
        });

        if (isValid) {
            alert('Terima kasih! Pesan Anda telah berhasil dikirim.');
            contactForm.reset();
        }
    });

    function validateEmail(email) {
        return /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email.toLowerCase());
    }

    // ==========================================
    // BACK TO TOP UTILITY
    // ==========================================
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
