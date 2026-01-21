/**
 * Gemstone Chat Animations
 * This file contains all animation-related functionality for the Gemstone Chat website
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all animations
    initAnimations();
    
    // Add scroll-based animations
    addScrollAnimations();
    
    // Add hover effects
    addHoverEffects();
    
    // Add logo animations
    initLogoAnimations();
});

/**
 * Initialize basic animations
 */
function initAnimations() {
    // Add sapphire sparkle effects to gem icons
    const gemIcons = document.querySelectorAll('.gem-icon, .fa-gem');
    gemIcons.forEach(icon => {
        icon.classList.add('sparkle-effect');
    });
    
    // Add floating animation to chat bubbles in hero section
    const chatBubbles = document.querySelectorAll('.chat-bubble');
    chatBubbles.forEach((bubble, index) => {
        bubble.style.animationDelay = (index * 0.2) + 's';
        bubble.classList.add('float');
    });
    
    // Add shimmer effect to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.classList.add('shimmer');
    });
}

/**
 * Add scroll-based animations
 */
function addScrollAnimations() {
    // Get all elements that should animate on scroll
    const animatedElements = document.querySelectorAll('.feature-card, .community-card, .profile-card, .section-title');
    
    // Create intersection observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observe each element
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

/**
 * Add hover effects to interactive elements
 */
function addHoverEffects() {
    // Add glow effect to navigation links on hover
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.classList.add('sapphire-glow');
        });
        
        link.addEventListener('mouseleave', function() {
            this.classList.remove('sapphire-glow');
        });
    });
    
    // Add scale effect to cards on hover
    const cards = document.querySelectorAll('.feature-card, .community-card, .profile-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.classList.add('scale-up');
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('scale-up');
        });
    });
}

/**
 * Initialize logo animations
 */
function initLogoAnimations() {
    const logo = document.querySelector('.pixelated-logo');
    if (logo) {
        // Add subtle pulse animation to logo
        logo.classList.add('pulse-effect');
        
        // Add hover interaction
        logo.addEventListener('mouseenter', function() {
            this.style.opacity = '1';
            this.style.transform = 'scale(1.05)';
            this.style.filter = 'drop-shadow(0 0 10px var(--sapphire-glow))';
        });
        
        logo.addEventListener('mouseleave', function() {
            this.style.opacity = '0.8';
            this.style.transform = 'scale(1)';
            this.style.filter = 'none';
        });
        
        // Make logo interactive
        logo.style.pointerEvents = 'auto';
        logo.style.cursor = 'pointer';
        
        // Add click effect
        logo.addEventListener('click', function() {
            this.classList.add('spin-once');
            setTimeout(() => {
                this.classList.remove('spin-once');
            }, 1000);
        });
    }
}

// Add CSS class for spin animation
document.head.insertAdjacentHTML('beforeend', `
<style>
.spin-once {
    animation: spin-animation 1s ease-in-out;
}

@keyframes spin-animation {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

.pulse-effect {
    animation: pulse 3s infinite ease-in-out;
}

@keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
}
</style>
`);