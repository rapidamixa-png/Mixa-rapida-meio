document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Navigation ---
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');

    mobileBtn.addEventListener('click', () => {
        mobileBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-list a, .nav-actions a').forEach(link => {
        link.addEventListener('click', () => {
            mobileBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // --- FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all
            faqItems.forEach(fw => fw.classList.remove('active'));

            // Open clicked if it wasn't active
            if (!isActive) {
                item.classList.toggle('active');
            }
        });
    });

    // --- Countdown Timer (15 mins loop for urgency) ---
    function startCountdown(durationInMinutes, displayElement) {
        let timer = durationInMinutes * 60;

        setInterval(function () {
            let minutes = parseInt(timer / 60, 10);
            let seconds = parseInt(timer % 60, 10);

            minutes = minutes < 10 ? "0" + minutes : minutes;
            seconds = seconds < 10 ? "0" + seconds : seconds;

            displayElement.textContent = minutes + ":" + seconds;

            if (--timer < 0) {
                timer = durationInMinutes * 60; // Reset for demonstration purposes
            }
        }, 1000);
    }

    const countdownDisplay = document.getElementById('countdown');
    if (countdownDisplay) {
        startCountdown(15, countdownDisplay);
    }

    // --- Spots Counter Validation Logic ---
    // Decrease the spots slowly to create fake urgency
    const spotsElement = document.getElementById('vip-spots');
    if (spotsElement) {
        let currentSpots = 14;

        // Random intervals to decrease spots down to 3
        const decreaseSpots = () => {
            if (currentSpots > 3) {
                currentSpots--;
                spotsElement.textContent = currentSpots;
                spotsElement.classList.add('pulse-text');
                setTimeout(() => spotsElement.classList.remove('pulse-text'), 500);

                // Set next decrease
                const nextTime = Math.random() * (30000 - 10000) + 10000; // Between 10 and 30 seconds
                setTimeout(decreaseSpots, nextTime);
            }
        };

        // Start initial timeout
        setTimeout(decreaseSpots, 15000);
    }

    // --- Dynamic Year for Footer ---
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // --- Scroll Animations Overlay ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Runs animation only once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(section => {
        scrollObserver.observe(section);
    });
});
