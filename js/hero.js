/**
 * js/hero.js
 * ==========
 * Manages the mouse position parallax effect, text letter splitting for the
 * typing reveal, and interactive lighting adjustments.
 */

class HeroManager {
    constructor() {
        this.hero = document.getElementById('hero');
        this.bg = document.querySelector('body');
        this.character = document.querySelector('.hero-character');
        this.textContainer = document.querySelector('.hero-text');
        
        // Parallax physics coordinates
        this.mouseX = 0;
        this.mouseY = 0;
        this.targetX = 0;
        this.targetY = 0;
        this.lerpFactor = 0.08; // Smooth momentum factor

        if (this.hero) {
            this.init();
        }
    }

    init() {
        this.splitTitleLetters();
        this.setupParallaxListeners();
        this.startParallaxLoop();
        this.startLanternPulse();
    }

    /**
     * Splits "Happy" and "Birthday" into spans for a letter-by-letter writing animation.
     */
    splitTitleLetters() {
        const happyEl = document.querySelector('.title-happy');
        const birthdayEl = document.querySelector('.title-birthday');

        const splitWord = (element) => {
            if (!element) return;
            const text = element.innerText;
            element.innerHTML = '';
            
            [...text].forEach((char, idx) => {
                const span = document.createElement('span');
                span.className = 'letter';
                // Preserving spaces
                if (char === ' ') {
                    span.innerHTML = '&nbsp;';
                } else {
                    span.innerText = char;
                }
                // Custom delay for writing choreography
                span.style.setProperty('--letter-index', idx);
                element.appendChild(span);
            });
        };

        splitWord(happyEl);
        splitWord(birthdayEl);
    }

    /**
     * Registers mousemove coordinates for parallax alignment.
     */
    setupParallaxListeners() {
        window.addEventListener('mousemove', (e) => {
            // Get deviation from screen center (-0.5 to 0.5)
            const xOffset = (e.clientX / window.innerWidth) - 0.5;
            const yOffset = (e.clientY / window.innerHeight) - 0.5;

            // Maximum movement: 10px to 15px
            this.targetX = xOffset * 14;
            this.targetY = yOffset * 14;
        });

        // Reset positions if mouse leaves window boundaries
        document.addEventListener('mouseleave', () => {
            this.targetX = 0;
            this.targetY = 0;
        });
    }

    /**
     * Inertial-lerp requestAnimationFrame loop for parallax rendering.
     */
    startParallaxLoop() {
        const update = () => {
            // Apply Linear Interpolation (Lerp) for physics momentum
            this.mouseX += (this.targetX - this.mouseX) * this.lerpFactor;
            this.mouseY += (this.targetY - this.mouseY) * this.lerpFactor;

            // Shift background and character slightly in opposite directions
            if (this.bg) {
                // Background moves slightly slower, keeping default aspect-ratio scales
                const scaleVal = window.innerWidth / window.innerHeight > 1.7 ? 1.08 : 1.12;
                this.bg.style.setProperty('--bg-parallax-x', `${-this.mouseX * 0.4}px`);
                this.bg.style.setProperty('--bg-parallax-y', `${-this.mouseY * 0.4}px`);
            }

            if (this.character) {
                // Character floats in opposition to cursor
                const defaultTransform = window.innerWidth <= 768 ? 'translateX(0)' : 'translateX(-8%)';
                this.character.style.transform = `${defaultTransform} translate3d(${this.mouseX}px, ${this.mouseY}px, 0)`;
            }

            requestAnimationFrame(update);
        };
        update();
    }

    /**
     * Each lantern element pulses on its own independent random interval.
     * Brightness variation ±3%, never synchronized across lanterns.
     */
    startLanternPulse() {
        const lanterns = document.querySelectorAll('.lantern-glow');
        lanterns.forEach(lantern => {
            const schedulePulse = () => {
                // Random interval 5-9 seconds, each lantern independently
                const interval = 5000 + Math.random() * 4000;
                setTimeout(() => {
                    // Subtle 3% brightness flicker
                    const brightness = 0.97 + Math.random() * 0.06; // 0.97–1.03
                    lantern.style.filter = `blur(3px) brightness(${brightness})`;
                    
                    // Return to default after brief moment
                    setTimeout(() => {
                        lantern.style.filter = 'blur(3px) brightness(1)';
                        schedulePulse();
                    }, 600 + Math.random() * 400);
                }, interval);
            };
            
            // Stagger start so they begin at different points
            setTimeout(() => schedulePulse(), Math.random() * 3000);
        });
    }
}

// Global initialization hook
window.initHero = () => {
    return new HeroManager();
};
