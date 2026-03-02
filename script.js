document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
            
            // Lock background scrolling when menu is open
            if(navLinks.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                document.body.style.overflow = '';
            });
        });
    }

    // 2. Navbar Scroll Effect (Glassmorphism trigger)
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Robust Intersection Observer for Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
    };

    const scrollObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add staggered delay class if element has a data-delay
                const delay = entry.target.getAttribute('data-delay');
                if (delay) {
                    entry.target.style.transitionDelay = `${delay}s`;
                }
                
                entry.target.classList.add('appear');
                obs.unobserve(entry.target); // Once appeared, stop observing (saves resources)
            }
        });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-right').forEach(el => {
        scrollObserver.observe(el);
    });

    // 4. Parallax effect for Hero Image Badges on Mouse Move (Desktop Only)
    const heroImageContainer = document.querySelector('.hero-image-container');
    const badges = document.querySelectorAll('.floating-badge');
    
    if (heroImageContainer && badges.length > 0 && window.innerWidth > 768) {
        heroImageContainer.addEventListener('mousemove', (e) => {
            const rect = heroImageContainer.getBoundingClientRect();
            // Calculate mouse position relative to center of container
            const x = (e.clientX - rect.left - rect.width / 2) / 20;
            const y = (e.clientY - rect.top - rect.height / 2) / 20;

            badges.forEach((badge, index) => {
                // Different translation factor based on index to give depth 
                const factor = (index + 1) * 1.5;
                badge.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
            });
        });

        // Reset positions when mouse leaves
        heroImageContainer.addEventListener('mouseleave', () => {
            badges.forEach(badge => {
                badge.style.transform = `translate(0px, 0px)`;
            });
        });
    }
});
