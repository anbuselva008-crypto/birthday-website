/**
 * js/petals.js
 * ============
 * Dynamically spawns sakura petals with randomized properties (size, delay,
 * speed, opacity, blur) utilizing native GPU-accelerated CSS animations.
 */

class PetalsManager {
    constructor(containerSelector, count = 18) {
        this.container = document.querySelector(containerSelector);
        this.count = count;
        if (this.container) {
            this.init();
        }
    }

    init() {
        // Clear static spans
        this.container.innerHTML = '';

        for (let i = 0; i < this.count; i++) {
            const petal = document.createElement('span');
            petal.className = 'petal-node';
            
            // Randomize spatial attributes
            const left = Math.random() * 100;
            const duration = Math.random() * 10 + 12; // 12s to 22s
            const delay = Math.random() * -22;        // Negative delay for pre-populated layout
            const scale = Math.random() * 0.6 + 0.5;  // 0.5 to 1.1 scale
            const opacity = Math.random() * 0.5 + 0.4; // 0.4 to 0.9 opacity
            const blur = Math.random() * 0.6;          // Subtle depth of field blur

            // Apply style configurations
            petal.style.left = `${left}%`;
            petal.style.setProperty('--petal-duration', `${duration}s`);
            petal.style.setProperty('--petal-delay', `${delay}s`);
            petal.style.setProperty('--petal-scale', scale);
            petal.style.setProperty('--petal-opacity', opacity);
            petal.style.setProperty('--petal-blur', `${blur}px`);

            this.container.appendChild(petal);
        }
    }
}

// Global initialization hook
window.initPetals = (containerSelector, count) => {
    return new PetalsManager(containerSelector, count);
};
