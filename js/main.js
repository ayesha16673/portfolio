/* ========================================
   AYESHA YASEEN - PORTFOLIO WEBSITE
   Main JavaScript File - FULLY FIXED
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    console.log('✓ Portfolio loaded successfully');
    
    // ===== Loading Screen =====
    const loader = document.getElementById('loader');
    window.addEventListener('load', function() {
        setTimeout(function() {
            if (loader) loader.classList.add('hidden');
        }, 1500);
    });

    // ===== Typing Animation =====
    const typingText = document.getElementById('typingText');
    const words = [
        'Full Stack Developer',
        'Software Engineering Student',
        'Web Developer',
        'Problem Solver',
        'DecodeLabs Intern'
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        if (!typingText) return;
        
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 2000;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    // Start typing animation after delay
    setTimeout(typeEffect, 500);
    console.log('✓ Typing animation started');

    // ===== Project Filter - FULLY FIXED =====
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    console.log('Filter buttons found:', filterButtons.length);
    console.log('Project cards found:', projectCards.length);

    filterButtons.forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Filter button clicked:', btn.getAttribute('data-filter'));
            
            // Remove active class from all buttons
            filterButtons.forEach(function(b) {
                b.classList.remove('active');
            });
            
            // Add active class to clicked button
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            console.log('Filtering by:', filter);

            // Show/hide project cards
            projectCards.forEach(function(card) {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    card.style.opacity = '0';
                    setTimeout(function() {
                        card.style.transition = 'opacity 0.5s ease';
                        card.style.opacity = '1';
                    }, 10);
                    console.log('Showing card:', category);
                } else {
                    card.style.display = 'none';
                    console.log('Hiding card:', category);
                }
            });
        });
    });

    // ===== Animated Counter =====
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + (target - start) * easeOut);
            
            element.textContent = current + '+';
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    // Observe stat numbers for counter animation
    const statNumbers = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateCounter(entry.target);
                console.log('Animating counter:', entry.target.getAttribute('data-target'));
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(function(el) {
        counterObserver.observe(el);
    });

    // ===== Skill Progress Bars =====
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        skillBars.forEach(function(bar) {
            const width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
        });
    }

    const skillsSection = document.querySelector('.skills-section');
    const skillsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                animateSkillBars();
                skillsObserver.unobserve(entry.target);
                console.log('✓ Skill bars animated');
            }
        });
    }, { threshold: 0.2 });

    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }

    // ===== Navbar Scroll Effect =====
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            if (navbar) navbar.classList.add('scrolled');
        } else {
            if (navbar) navbar.classList.remove('scrolled');
        }
    });

    // ===== Hamburger Menu =====
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            if (navLinks) navLinks.classList.toggle('active');
        });
    }

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(function(link) {
        link.addEventListener('click', function() {
            if (hamburger) hamburger.classList.remove('active');
            if (navLinks) navLinks.classList.remove('active');
        });
    });

    // ===== Contact Form =====
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const btn = this.querySelector('.submit-btn');
            const btnText = btn.querySelector('.btn-text');
            const originalText = btnText.textContent;
            
            btnText.textContent = 'Sending...';
            btn.style.opacity = '0.7';
            btn.disabled = true;

            setTimeout(function() {
                btnText.textContent = 'Message Sent!';
                btn.style.background = 'linear-gradient(135deg, #28c840 0%, #06b6d4 100%)';
                btn.style.opacity = '1';

                setTimeout(function() {
                    contactForm.reset();
                    btnText.textContent = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 2000);
            }, 1500);
        });
    }

    // ===== Theme Toggle =====
    const themeToggle = document.getElementById('themeToggle');
    let isDark = true;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        isDark = false;
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            isDark = !isDark;
            if (isDark) {
                document.documentElement.removeAttribute('data-theme');
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
                localStorage.setItem('theme', 'dark');
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
                localStorage.setItem('theme', 'light');
            }
        });
    }

    console.log('✓ All portfolio features initialized successfully!');
});
