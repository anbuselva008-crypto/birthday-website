/**
 * js/fireflies.js
 * ===============
 * Dynamically spawns fireflies and animates them along randomized bezier-like paths
 * using the high-performance Web Animations API (running on the compositor thread).
 */

class FirefliesManager {
    constructor(containerSelector, count = 15) {
        this.container = document.querySelector(containerSelector);
        this.count = count;
        this.fireflies = [];
        if (this.container) {
            this.init();
        }
    }

    init() {
        this.container.innerHTML = '';

        for (let i = 0; i < this.count; i++) {
            const firefly = document.createElement('span');
            firefly.className = 'firefly-node';
            
            // Randomize size (2px to 4.5px)
            const size = Math.random() * 2.5 + 2;
            firefly.style.width = `${size}px`;
            firefly.style.height = `${size}px`;
            
            // Position randomly in the lower/middle viewport (where plants are)
            const x = Math.random() * 90 + 5;
            const y = Math.random() * 50 + 35; // 35% to 85% depth
            firefly.style.left = `${x}%`;
            firefly.style.top = `${y}%`;
            
            this.container.appendChild(firefly);
            this.fireflies.push(firefly);
            
            // Start the bezier animation loop with stagger delay
            setTimeout(() => {
                this.animateFirefly(firefly, x, y);
            }, Math.random() * 3000);
        }
    }

    animateFirefly(firefly, startX, startY) {
        const trigger = () => {
            // Drift target bounds (translate +/- 120px)
            const driftX = (Math.random() - 0.5) * 240;
            const driftY = (Math.random() - 0.7) * 200; // Prefer drifting upwards
            
            const duration = Math.random() * 8000 + 8000; // 8s to 16s
            const peakOpacity = Math.random() * 0.6 + 0.3; // 0.3 to 0.9 brightness
            
            // Web Animations API: Runs natively on the compositor thread
            const animation = firefly.animate([
                { transform: 'translate3d(0, 0, 0)', opacity: 0 },
                { opacity: peakOpacity, offset: 0.2 },
                { opacity: peakOpacity, offset: 0.8 },
                { transform: `translate3d(${driftX}px, ${driftY}px, 0)`, opacity: 0 }
            ], {
                duration: duration,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                iterations: 1
            });
            
            animation.onfinish = trigger;
        };
        
        trigger();
    }
}

// Global initialization hook
window.initFireflies = (containerSelector, count) => {
    return new FirefliesManager(containerSelector, count);
};
