// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Create floating hearts
    createFloatingHearts();
    
    // Create rose petals
    createRosePetals();
    
    // Envelope opening animation
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    const messageContent = document.getElementById('messageContent');
    
    envelopeWrapper.addEventListener('click', function() {
        // Add opening animation
        envelopeWrapper.classList.add('open');
        
        // Wait for animation, then show message
        setTimeout(() => {
            envelopeWrapper.style.display = 'none';
            messageContent.classList.add('show');
            
            // Play a romantic sound effect (optional - using Web Audio API)
            playHeartSound();
        }, 800);
    });
    
    // Love button interaction
    const loveButton = document.getElementById('loveButton');
    const fireworksContainer = document.getElementById('fireworksContainer');
    const successMessage = document.getElementById('successMessage');
    
    loveButton.addEventListener('click', function() {
        // Create fireworks
        fireworksContainer.classList.add('show');
        createFireworks();
        
        // Show success message
        setTimeout(() => {
            successMessage.classList.add('show');
            loveButton.style.display = 'none';
        }, 1500);
        
        // Hide fireworks after animation
        setTimeout(() => {
            fireworksContainer.classList.remove('show');
        }, 3000);
        
        // Create celebration effect
        createCelebrationHearts();
    });
});

// Create floating hearts in background
function createFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💝', '💞'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        
        container.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, 10000);
    }, 800);
}

// Create falling rose petals
function createRosePetals() {
    const container = document.getElementById('petalsContainer');
    
    setInterval(() => {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDuration = (Math.random() * 5 + 8) + 's';
        petal.style.animationDelay = Math.random() * 2 + 's';
        petal.style.width = (Math.random() * 8 + 6) + 'px';
        petal.style.height = (Math.random() * 8 + 6) + 'px';
        
        // Random rotation
        const rotation = Math.random() * 360;
        petal.style.transform = `rotate(${rotation}deg)`;
        
        container.appendChild(petal);
        
        // Remove petal after animation
        setTimeout(() => {
            petal.remove();
        }, 13000);
    }, 600);
}

// Create fireworks effect
function createFireworks() {
    const container = document.getElementById('fireworksContainer');
    const colors = ['#ff0844', '#ff6b9d', '#f093fb', '#764ba2', '#ffd700', '#ff1744', '#ffc107'];
    
    // Create multiple firework bursts
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight * 0.6;
            
            // Create particles for each burst
            for (let j = 0; j < 30; j++) {
                const particle = document.createElement('div');
                particle.className = 'firework';
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                particle.style.background = colors[Math.floor(Math.random() * colors.length)];
                
                // Random direction
                const angle = (Math.PI * 2 * j) / 30;
                const velocity = Math.random() * 100 + 100;
                const tx = Math.cos(angle) * velocity;
                const ty = Math.sin(angle) * velocity;
                
                particle.style.setProperty('--tx', tx + 'px');
                particle.style.setProperty('--ty', ty + 'px');
                
                container.appendChild(particle);
                
                // Remove particle after animation
                setTimeout(() => {
                    particle.remove();
                }, 1000);
            }
        }, i * 300);
    }
}

// Create celebration hearts burst
function createCelebrationHearts() {
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💝', '💞', '💓', '💟'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.position = 'fixed';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.zIndex = '10000';
            heart.style.pointerEvents = 'none';
            
            // Random direction
            const angle = (Math.PI * 2 * i) / 50;
            const distance = Math.random() * 300 + 200;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            document.body.appendChild(heart);
            
            // Animate outward
            setTimeout(() => {
                heart.style.transition = 'all 1.5s ease-out';
                heart.style.transform = `translate(${tx}px, ${ty}px) scale(2) rotate(${Math.random() * 360}deg)`;
                heart.style.opacity = '0';
            }, 10);
            
            // Remove after animation
            setTimeout(() => {
                heart.remove();
            }, 1600);
        }, i * 30);
    }
}

// Play heart sound effect (simple beep)
function playHeartSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Create a simple pleasant tone
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 523.25; // C5 note (romantic, soft)
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
        
        // Second note for harmony
        setTimeout(() => {
            const oscillator2 = audioContext.createOscillator();
            const gainNode2 = audioContext.createGain();
            
            oscillator2.connect(gainNode2);
            gainNode2.connect(audioContext.destination);
            
            oscillator2.frequency.value = 659.25; // E5 note
            oscillator2.type = 'sine';
            
            gainNode2.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator2.start(audioContext.currentTime);
            oscillator2.stop(audioContext.currentTime + 0.5);
        }, 100);
    } catch (e) {
        // Audio context not supported, silently fail
        console.log('Audio not supported');
    }
}

// Add sparkle effect on mouse move
document.addEventListener('mousemove', function(e) {
    // Throttle sparkle creation
    if (Math.random() > 0.9) {
        createSparkle(e.clientX, e.clientY);
    }
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.width = '4px';
    sparkle.style.height = '4px';
    sparkle.style.borderRadius = '50%';
    sparkle.style.background = 'white';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '9999';
    sparkle.style.boxShadow = '0 0 10px white';
    sparkle.style.animation = 'sparkleAnim 0.8s ease-out forwards';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 800);
}

// Add sparkle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkleAnim {
        0% {
            opacity: 1;
            transform: scale(0) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: scale(2) rotate(180deg);
        }
    }
`;
document.head.appendChild(style);

// Parallax effect on scroll
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hearts = document.querySelectorAll('.floating-heart');
    
    hearts.forEach((heart, index) => {
        const speed = (index % 3 + 1) * 0.1;
        heart.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Add touch support for mobile
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchmove', function(e) {
    if (Math.random() > 0.95) {
        createSparkle(e.touches[0].clientX, e.touches[0].clientY);
    }
});

// Prevent text selection on double click (for better UX)
document.addEventListener('selectstart', function(e) {
    if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        // Allow selection of text in cards for reading
        if (!e.target.closest('.card') && !e.target.closest('.love-note')) {
            e.preventDefault();
        }
    }
});

// Console message for Sapna
console.log('%c💕 Special Message for Sapna 💕', 'color: #ff0844; font-size: 24px; font-weight: bold; text-shadow: 0 0 10px #ff6b9d;');
console.log('%cYou are loved more than you know!', 'color: #ff6b9d; font-size: 18px;');
console.log('%c- Your Piyush ❤️', 'color: #f093fb; font-size: 16px; font-style: italic;');
