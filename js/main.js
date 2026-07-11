/**
 * js/main.js
 * ==========
 * Coordinates the slow, emotional cinematic opening sequence timeline.
 * Establishes precise musical cue alignment and progressive UI reveals.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize secondary managers
    const heroParallax = typeof window.initHero === 'function' ? window.initHero() : null;
    const petals = typeof window.initPetals === 'function' ? window.initPetals('.petals', 18) : null;
    const fireflies = typeof window.initFireflies === 'function' ? window.initFireflies('.fireflies', 15) : null;

    // 2. Initialize BGM controller globally
    window.bgmController = typeof window.MusicController === 'function'
        ? new window.MusicController('assets/audio/bgm/birthday-theme.mp3')
        : null;

    // 3. Coordinate timeline initialization through browser gesture logic
    const sequence = new OpeningSequence();
    sequence.start();
});

class OpeningSequence {
    constructor() {
        this.gate = document.getElementById('cinematic-gate');
        this.curtain = document.querySelector('.cinematic-curtain');
        this.timelineStarted = false;
    }

    /**
     * Attempts automatic playback or prompts the compliance gate overlay.
     */
    start() {
        // Lock screen interactions globally during initialization
        document.body.style.pointerEvents = 'none';

        if (!window.bgmController) {
            this.runTimeline();
            return;
        }

        // Attempt silent playback immediately
        window.bgmController.play()
            .then(() => {
                // Autoplay succeeded! Begin timeline and fade-in music
                this.runTimeline();
            })
            .catch(() => {
                // Autoplay blocked by browser. Display compliance gate
                this.showGate();
            });
    }

    /**
     * Shows the compliance gate overlay to receive user interaction.
     */
    showGate() {
        if (!this.gate) {
            this.runTimeline(); // Fallback if DOM element is missing
            return;
        }

        this.gate.classList.add('active');

        const handleEntry = () => {
            if (this.timelineStarted) return;
            this.timelineStarted = true;

            this.gate.removeEventListener('click', handleEntry);
            this.gate.removeEventListener('keypress', handleEntry);

            this.hideGate();
            this.runTimeline();
        };

        this.gate.addEventListener('click', handleEntry);
        this.gate.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                handleEntry();
            }
        });
    }

    /**
     * Fades and removes the compliance gate.
     */
    hideGate() {
        if (!this.gate) return;
        this.gate.classList.remove('active');
        setTimeout(() => this.gate.remove(), 1000);
    }

    /**
     * Master timeline executing all synchronized reveals.
     */
    runTimeline() {
        // ─── T = 0ms: Background Reveal (Curtain fades, garden starts zooming) ───
        setTimeout(() => {
            this.heroReveal();
        }, 100);

        // ─── T = 3000ms: Character Reveal (2.5s bg reveal + 500ms pause) ─────────
        setTimeout(() => {
            this.characterEntrance();
        }, 3000);

        // ─── T = 3000ms: Music Cue (Starts exactly when Kaviya begins appearing) ─
        setTimeout(() => {
            this.musicController();
        }, 3000);

        // ─── T = 5500ms: Subtitle Reveal (Kaviya is ~80% visible: 3000ms + 2500ms)
        setTimeout(() => {
            this.subtitleReveal();
        }, 5500);

        // ─── T = 7000ms: Title Reveal (Subtitle settles at 5.5s + 1.5s) ──────────
        setTimeout(() => {
            this.titleReveal();
        }, 7000);

        // ─── T = 9000ms: Name & Divider Reveal (Title settles at 7.0s + 2.0s) ────
        setTimeout(() => {
            this.nameReveal();
        }, 9000);

        // ─── T = 11000ms: Message Reveal (Name settles at 9.0s + 2.0s) ───────────
        setTimeout(() => {
            this.messageReveal();
        }, 11000);

        // ─── T = 12500ms: Button Reveal (Message settles at 11.0s + 1.5s) ────────
        setTimeout(() => {
            this.buttonReveal();
        }, 12500);

        // ─── T = 14000ms: Scroll indicator fades in & Page is ready ──────────────
        setTimeout(() => {
            this.scrollIndicator();
            this.pageReady();
        }, 14000);
    }

    /**
     * Step 2: Fades out pitch-black curtain and scale-reveals background garden (2.5s).
     */
    heroReveal() {
        if (this.curtain) {
            this.curtain.style.opacity = '0';
            setTimeout(() => this.curtain.remove(), 2500);
        }

        document.body.classList.add('reveal-background');
        document.body.classList.add('reveal-sky', 'reveal-lights', 'reveal-petals');

        // Settle background zoom scaling after reveal settles
        setTimeout(() => {
            document.body.classList.add('reveal-breathing');
        }, 2500);
    }

    /**
     * Step 4: Reveals the character (3.0s fade/slide-up).
     */
    characterEntrance() {
        document.body.classList.add('reveal-character');
    }

    /**
     * Step 3: Fades BGM in (0 to 35% over 4.5s) exactly when Kaviya begins to appear.
     */
    musicController() {
        if (window.bgmController) {
            window.bgmController.fadeIn(4500);
        }
    }

    /**
     * Step 5.1: Reveals Subtitle
     */
    subtitleReveal() {
        document.body.classList.add('reveal-ui-subtitle');
    }

    /**
     * Step 5.2: Reveals "Happy Birthday" stardust writing.
     */
    titleReveal() {
        document.body.classList.add('reveal-title');
    }

    /**
     * Step 5.2: Reveals Name and Divider.
     */
    nameReveal() {
        document.body.classList.add('reveal-ui-name');
    }

    /**
     * Step 5.3: Reveals Description Message.
     */
    messageReveal() {
        document.body.classList.add('reveal-ui-message');
    }

    /**
     * Step 5.4: Reveals Begin Story Button (with soft glow pulse).
     */
    buttonReveal() {
        document.body.classList.add('reveal-ui-btn');
    }

    /**
     * Step 7: Reveals scroll label & arrow bounce sequence.
     */
    scrollIndicator() {
        const scrollIndicator = document.getElementById('scroll-indicator');
        if (scrollIndicator) {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.transform = 'translate(-50%, 0)';
        }
    }

    /**
     * Step 8: Enables user interaction and story button links.
     */
    pageReady() {
        document.body.style.pointerEvents = 'auto';
        document.body.classList.add('cinematic-ready');
        if (window.appState) window.appState.setState('hero');

        const beginBtn = document.getElementById('btn-begin-story');
        if (beginBtn) {
            beginBtn.addEventListener('click', () => {
                if (window.TransitionController) {
                    window.TransitionController.begin();
                }
            });
        }
    }
}