/**
 * ReflectionObserver — Phase 5.1
 *
 * Watches the reflection section with an IntersectionObserver.
 * When ~15% of the section enters the viewport it adds .visible,
 * triggering the CSS fade + slide reveal.
 * Disconnects immediately after — no ongoing work.
 */
class ReflectionObserver {
    constructor() {
        this.guide = document.getElementById('scroll-more-guide');
        this.section = document.getElementById('reflection-section');
        this.init();
    }

    init() {
        if (this.guide) {
            const guideObserver = new IntersectionObserver(
                (entries, obs) => {
                    if (entries[0].isIntersecting) {
                        this.guide.classList.add('visible');
                        obs.disconnect();
                        window.CONFIG.log('ReflectionObserver: Scroll more guide revealed.');
                    }
                },
                { threshold: 0.15 }
            );
            guideObserver.observe(this.guide);
        }

        if (this.section) {
            const sectionObserver = new IntersectionObserver(
                (entries, obs) => {
                    if (entries[0].isIntersecting) {
                        this.section.classList.add('visible');
                        obs.disconnect();
                        window.CONFIG.log('ReflectionObserver: Reflection section revealed.');
                    }
                },
                { threshold: 0.15 }
            );
            sectionObserver.observe(this.section);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.reflectionObserver = new ReflectionObserver();
});
