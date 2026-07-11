/**
 * InvitationController — Phase 4.1
 * 
 * Handles:
 * - Activating scroll detection after timeline completes.
 * - IntersectionObserver reveal for the letter section.
 * - Elegant dissolve and DOM cleanup of the overlay.
 */
class InvitationController {
    constructor() {
        this.overlay = document.getElementById('cinematic-scroll-overlay');
        this.letterSection = document.getElementById('story-section');
        this.scrollListenerAttached = false;
        this.dissolved = false;
        this.observer = null;
    }

    /**
     * Called by TransitionController.unlockInteraction() at T=4500ms.
     * Activates the scroll listener and the IntersectionObserver.
     */
    activate() {
        window.CONFIG.log("InvitationController: Activated. Awaiting scroll...");
        this.setupIntersectionObserver();
    }

    setupIntersectionObserver() {
        if (!this.letterSection) {
            window.CONFIG.log("InvitationController: Letter section not found.");
            return;
        }

        this.observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                if (entry.isIntersecting && !this.dissolved) {
                    this.dissolveOverlay();
                }
            },
            { threshold: 0.05 } // ~8% visibility triggers the reveal
        );

        this.observer.observe(this.letterSection);
    }

    dissolveOverlay() {
        if (this.dissolved || !this.overlay) return;
        this.dissolved = true;

        window.CONFIG.log("InvitationController: Dissolving overlay...");

        // Disconnect observer — no longer needed
        if (this.observer) {
            this.observer.disconnect();
            this.observer = null;
        }

        // Trigger CSS dissolve animation
        document.body.classList.add('invitation-dissolving');

        // After dissolve, trigger letter unfold & remove overlay from DOM
        const dissolveDuration = 600;
        setTimeout(() => {
            // Remove from DOM to prevent memory/event leaks
            if (this.overlay && this.overlay.parentNode) {
                this.overlay.parentNode.removeChild(this.overlay);
            }

            // Make the story section visible (timer is first element)
            document.body.classList.add('letter-active');
            window.appState.setState('letter');

            // Start ambient particles
            if (window.ambientParticles) window.ambientParticles.start();

            // Recover BGM volume slightly
            if (window.bgmController && typeof window.bgmController.setVolume === 'function') {
                window.bgmController.setVolume(0.65, 3000);
            }

            window.CONFIG.log("InvitationController: Overlay removed from DOM. Letter unfolding.");
        }, dissolveDuration);
    }
}

// Instantiate globally so TransitionController can call .activate()
window.invitationController = new InvitationController();
