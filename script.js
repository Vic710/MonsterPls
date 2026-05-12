// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.story-card, .impact-card').forEach(card => {
    observer.observe(card);
});

// Add floating particles effect
function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.cssText = `
        position: fixed;
        width: 5px;
        height: 5px;
        background: #00ff00;
        border-radius: 50%;
        pointer-events: none;
        left: ${Math.random() * 100}vw;
        top: 100vh;
        opacity: 0.6;
        animation: float ${3 + Math.random() * 4}s linear forwards;
        z-index: 0;
    `;
    document.body.appendChild(particle);
    
    setTimeout(() => particle.remove(), 7000);
}

// Add CSS for particle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        to {
            transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Create particles periodically
setInterval(createParticle, 300);

// Add click effect to payment box
const paymentBox = document.querySelector('.payment-box');
paymentBox.addEventListener('click', function() {
    this.style.transform = 'scale(1.05)';
    setTimeout(() => {
        this.style.transform = 'scale(1)';
    }, 200);
});

// Countdown timer effect
function updateUrgency() {
    const urgencyElement = document.querySelector('.urgency p');
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(9, 0, 0, 0); // Assuming pracs at 9 AM
    
    const diff = tomorrow - now;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
        urgencyElement.textContent = `⏰ Only ${hours} hours and ${minutes} minutes until DSBDA pracs! Help Shlok NOW!`;
    }
}

updateUrgency();
setInterval(updateUrgency, 60000); // Update every minute

// Add copy phone number functionality
const phoneNumber = document.querySelector('.phone-number');
phoneNumber.style.cursor = 'pointer';
phoneNumber.title = 'Click to copy';

phoneNumber.addEventListener('click', function() {
    navigator.clipboard.writeText('9579815842').then(() => {
        const originalText = this.textContent;
        this.textContent = '✓ Copied!';
        this.style.color = '#00ff00';
        
        setTimeout(() => {
            this.textContent = originalText;
            this.style.color = '#00ff00';
        }, 2000);
    });
});

// Add hover effect to Monster can
const monsterCan = document.querySelector('.monster-can');
monsterCan.addEventListener('mouseenter', function() {
    this.style.transform = 'rotate(10deg) scale(1.1)';
});

monsterCan.addEventListener('mouseleave', function() {
    this.style.transform = 'rotate(0deg) scale(1)';
});

// Console message for supporters
console.log('%c💚 Thank you for considering to help Shlok! 💚', 'font-size: 20px; color: #00ff00; font-weight: bold;');
console.log('%cEvery contribution matters! 🙏', 'font-size: 16px; color: #fff;');
