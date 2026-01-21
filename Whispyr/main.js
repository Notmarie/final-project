// Main JavaScript for Gemstone Chat Community

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const authButtons = document.querySelector('.auth-buttons');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('toggle');
            
            // Create mobile menu if it doesn't exist
            if (!document.querySelector('.mobile-menu')) {
                const mobileMenu = document.createElement('div');
                mobileMenu.classList.add('mobile-menu');
                
                // Clone nav links and auth buttons for mobile
                const navLinksClone = navLinks.cloneNode(true);
                const authButtonsClone = authButtons.cloneNode(true);
                
                mobileMenu.appendChild(navLinksClone);
                mobileMenu.appendChild(authButtonsClone);
                
                document.body.appendChild(mobileMenu);
                
                // Add animation to links
                const mobileLinks = mobileMenu.querySelectorAll('a, button');
                mobileLinks.forEach((link, index) => {
                    link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
                });
            }
            
            // Toggle mobile menu
            const mobileMenu = document.querySelector('.mobile-menu');
            mobileMenu.classList.toggle('nav-active');
        });
    }
    
    // Smooth scrolling for navigation links
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const mobileMenu = document.querySelector('.mobile-menu');
                if (mobileMenu && mobileMenu.classList.contains('nav-active')) {
                    mobileMenu.classList.remove('nav-active');
                    hamburger.classList.remove('toggle');
                }
            }
        });
    });
    
    // Community Showcase Carousel
    const carousel = document.querySelector('.showcase-carousel');
    const carouselItems = document.querySelectorAll('.showcase-item');
    const prevBtn = document.querySelector('.carousel-control.prev');
    const nextBtn = document.querySelector('.carousel-control.next');
    
    if (carousel && carouselItems.length > 0) {
        let currentIndex = 0;
        const itemWidth = carouselItems[0].offsetWidth + parseInt(window.getComputedStyle(carouselItems[0]).marginRight);
        
        // Initialize carousel position
        updateCarousel();
        
        // Previous button click
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentIndex = Math.max(currentIndex - 1, 0);
                updateCarousel();
            });
        }
        
        // Next button click
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentIndex = Math.min(currentIndex + 1, carouselItems.length - 1);
                updateCarousel();
            });
        }
        
        // Update carousel position
        function updateCarousel() {
            carousel.scrollTo({
                left: currentIndex * itemWidth,
                behavior: 'smooth'
            });
            
            // Update button states
            if (prevBtn) prevBtn.disabled = currentIndex === 0;
            if (nextBtn) nextBtn.disabled = currentIndex === carouselItems.length - 1;
        }
    }
    
    // Sapphire Glow Effect
    function addSapphireGlowEffect() {
        const interactiveElements = document.querySelectorAll('.btn, .feature-card, .showcase-item, .channel, .profile-card');
        
        interactiveElements.forEach(element => {
            element.classList.add('sapphire-glow');
            
            // Add sparkle elements
            for (let i = 0; i < 5; i++) {
                const sparkle = document.createElement('span');
                sparkle.classList.add('sparkle');
                sparkle.style.left = `${Math.random() * 100}%`;
                sparkle.style.top = `${Math.random() * 100}%`;
                element.appendChild(sparkle);
            }
            
            // Add hover effect
            element.addEventListener('mouseenter', function() {
                this.classList.add('glow-active');
            });
            
            element.addEventListener('mouseleave', function() {
                this.classList.remove('glow-active');
            });
        });
    }
    
    // Add fade-in animation to sections
    function addFadeInAnimation() {
        const sections = document.querySelectorAll('section');
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        sections.forEach(section => {
            observer.observe(section);
        });
    }
    
    // Toggle sidebar in chat view
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const chatSidebar = document.querySelector('.chat-sidebar');
    
    if (sidebarToggle && chatSidebar) {
        sidebarToggle.addEventListener('click', () => {
            chatSidebar.classList.toggle('active');
        });
    }
    
    // Screen Recording Simulation
    const recordButton = document.querySelector('.record-button');
    
    if (recordButton) {
        recordButton.addEventListener('click', () => {
            recordButton.classList.toggle('recording');
            
            if (recordButton.classList.contains('recording')) {
                recordButton.textContent = 'Stop Recording';
                
                // Show recording indicator
                const indicator = document.createElement('div');
                indicator.classList.add('recording-indicator');
                indicator.innerHTML = '<span class="pulse"></span> Recording...';
                document.body.appendChild(indicator);
            } else {
                recordButton.textContent = 'Record Screen';
                
                // Remove recording indicator
                const indicator = document.querySelector('.recording-indicator');
                if (indicator) {
                    indicator.remove();
                }
                
                // Show recording saved notification
                const notification = document.createElement('div');
                notification.classList.add('notification');
                notification.textContent = 'Screen recording saved!';
                document.body.appendChild(notification);
                
                // Remove notification after 3 seconds
                setTimeout(() => {
                    notification.classList.add('fade-out');
                    setTimeout(() => {
                        notification.remove();
                    }, 500);
                }, 3000);
            }
        });
    }
    
    // AI Moderation Flag Tooltips
    const aiFlags = document.querySelectorAll('.ai-flag');
    
    aiFlags.forEach(flag => {
        flag.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.classList.add('ai-tooltip');
            tooltip.textContent = this.getAttribute('data-reason') || 'Flagged by AI moderation';
            
            // Position tooltip
            const rect = this.getBoundingClientRect();
            tooltip.style.top = `${rect.bottom + window.scrollY + 10}px`;
            tooltip.style.left = `${rect.left + window.scrollX}px`;
            
            document.body.appendChild(tooltip);
        });
        
        flag.addEventListener('mouseleave', function() {
            const tooltip = document.querySelector('.ai-tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
    
    // Initialize all effects
    addSapphireGlowEffect();
    addFadeInAnimation();
    
    // Theme toggle functionality
    const themeToggle = document.querySelector('.theme-toggle');
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            document.body.classList.remove('light-theme');
            
            // Update toggle icon
            if (document.body.classList.contains('dark-theme')) {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
            
            // Store preference
            localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
        });
        
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
            document.body.classList.remove('light-theme');
            if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else if (savedTheme === 'light') {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    }
    
    // Notification badges
    const notificationBadges = document.querySelectorAll('.notification-badge');
    
    notificationBadges.forEach(badge => {
        badge.addEventListener('click', function() {
            this.classList.add('hidden');
        });
    });
});