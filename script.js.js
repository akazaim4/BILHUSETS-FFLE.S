document.addEventListener('DOMContentLoaded', () => {

    // 1. LADDNINGSSKÄRM (PRELOADER)
    const preloader = document.querySelector('.preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('fade-out');
            startCounters();
        }, 300);
    });

    // 2. MOBIL MENY (HAMBURGER)
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 3. RULLNINGSANIMATIONER (SCROLL REVEAL)
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealOnScroll = () => {
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < window.innerHeight - 50) {
                element.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // 4. ANIMERADE SIFFROR (STATISTIK)
    function startCounters() {
        const counters = document.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const speed = target / 50;
            const updateCount = () => {
                const count = +counter.innerText;
                if (count < target) {
                    counter.innerText = Math.ceil(count + speed);
                    setTimeout(updateCount, 25);
                } else {
                    counter.innerText = target === 99 ? target : target + '+';
                }
            };
            updateCount();
        });
    }

    // 5. BILDVISARE (LIGHTBOX MODAL)
    const imgs = document.querySelectorAll('.gallery-item img, .vehicle-img-wrapper img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');

    imgs.forEach(img => {
        img.addEventListener('click', () => {
            lightbox.style.display = 'flex';
            lightboxImg.src = img.src;
            document.body.style.overflow = 'hidden';
        });
    });

    const closeBox = () => {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    if(lightboxClose) lightboxClose.addEventListener('click', closeBox);
    if(lightbox) lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeBox(); });
});