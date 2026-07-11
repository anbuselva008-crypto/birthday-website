/**
 * LetterComponent — Phase 5.2
 *
 * The letter is now the emotional conclusion (last in scroll order).
 * Its entrance animation is driven by an IntersectionObserver so it
 * only plays when the user has actually scrolled to it — not immediately
 * on page entry.
 *
 * API (ready for Phase 5+):
 *   setTitle(text)      — Set the letter title/date header
 *   setContent(html)    — Set the body content
 *   setSignature(text)  — Set the closing signature
 *   setDate(text)       — Set the date string
 *   playOpenAnimation() — Trigger the unfold animation manually
 *   close()             — Reset to hidden state
 *   destroy()           — Remove from DOM and clean up
 */
class LetterComponent {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.isOpen = false;
        this._letterDuration = this._getLetterDuration();
        this._observer = null;

        if (this.container) {
            this._initViewportObserver();
        }
    }

    /**
     * Read the CSS variable --letter-duration (default 1500ms).
     * Ensures JS timing stays in sync with CSS without hardcoding.
     */
    _getLetterDuration() {
        const raw = getComputedStyle(document.documentElement)
            .getPropertyValue('--letter-duration')
            .trim();
        if (!raw) return 1500;
        // Handle both "1.5s" and "1500ms"
        if (raw.endsWith('ms')) return parseFloat(raw);
        if (raw.endsWith('s'))  return parseFloat(raw) * 1000;
        return 1500;
    }

    /**
     * Watch the container. When ~10% is visible, play the unfold.
     * Disconnects after firing — one-shot, zero ongoing cost.
     */
    _initViewportObserver() {
        this._observer = new IntersectionObserver(
            (entries, obs) => {
                if (entries[0].isIntersecting && !this.isOpen) {
                    obs.disconnect();
                    this.playOpenAnimation();
                }
            },
            { threshold: 0.10 }
        );
        this._observer.observe(this.container);
    }

    /** ─── Public API ────────────────────────────────────────── */

    setTitle(text) {
        const el = this.container && this.container.querySelector('.letter-date');
        if (el) el.textContent = text;
        window.CONFIG.log('LetterComponent: setTitle', text);
    }

    setContent(html) {
        const el = this.container && this.container.querySelector('.letter-content');
        if (el) el.innerHTML = html;
        window.CONFIG.log('LetterComponent: setContent');
    }

    setSignature(text) {
        const el = this.container && this.container.querySelector('.letter-signature');
        if (el) el.textContent = text;
        window.CONFIG.log('LetterComponent: setSignature', text);
    }

    setDate(text) {
        this.setTitle(text);
    }

    /**
     * Trigger the unfold animation.
     * Adds .letter-unfolding → CSS plays letterUnfold keyframes.
     * After animation completes, swaps to .letter-open for breathing.
     */
    playOpenAnimation() {
        if (!this.container || this.isOpen) return;
        this.isOpen = true;

        // Play paper rustle synchronized with the visual unfold
        if (window.paperSound) {
            window.paperSound.playPaper();
        }

        // Add the CSS animation class
        this.container.classList.add('letter-unfolding');
        window.CONFIG.log('LetterComponent: unfolding...');

        // After the unfold animation completes, switch to the breathing class
        setTimeout(() => {
            this.container.classList.remove('letter-unfolding');
            this.container.classList.add('letter-open');
            window.CONFIG.log('LetterComponent: open and breathing.');
        }, this._letterDuration + 50); // +50ms buffer
    }

    close() {
        if (!this.container) return;
        this.isOpen = false;
        this.container.classList.remove('letter-unfolding', 'letter-open');
        window.CONFIG.log('LetterComponent: closed.');
    }

    destroy() {
        if (this._observer) {
            this._observer.disconnect();
            this._observer = null;
        }
        if (this.container && this.container.parentNode) {
            this.container.parentNode.removeChild(this.container);
        }
        window.CONFIG.log('LetterComponent: destroyed.');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.letterComponent = new LetterComponent('letter-container');
});
