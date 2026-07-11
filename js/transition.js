class TransitionController {
    static begin() {
        if (!window.appState.is('hero')) return; 
        
        window.appState.setState('transition');
        document.body.classList.add('transition-running');
        window.CONFIG.log("Transition locked. Preloading assets...");

        // 1. Interaction Lock explicitly handled via JS and CSS
        this.blockInteraction();

        // 2. Preload assets before starting transition with Abort & Recovery wrapping
        window.assetPreloader.preload(() => {
            try {
                this.executeCinematicSequence();
            } catch (err) {
                window.CONFIG.log("Transition Error", err);
                this.abortAndRecover();
            }
        });
    }

    static executeCinematicSequence() {
        window.CONFIG.log("Starting Master Timeline...");
        
        // Timeout tracking for abort recovery
        this.timeouts = [];
        const t = (fn, delay) => {
            const id = setTimeout(() => {
                try { fn(); } catch(e) { this.abortAndRecover(); }
            }, delay);
            this.timeouts.push(id);
        };

        // 0ms: Hero text begins fading
        document.body.classList.add('hero-text-fading');

        // 500ms: Kaviya begins disappearing
        t(() => {
            document.body.classList.add('kaviya-exiting');
        }, 500);

        // 900ms: Background camera begins moving
        t(() => {
            document.body.classList.add('camera-moving');
            if (window.bgmController && typeof window.bgmController.setVolume === 'function') {
                window.bgmController.setVolume(0.55, 2000); 
            }
        }, 900);

        // 1600ms: Wind SFX begins
        t(() => {
            if (window.paperSound) window.paperSound.playWind();
        }, 1600);

        // 1800ms: Soft distant chimes (placeholder logic)
        t(() => {
            // Optional chime layer implementation
        }, 1800);

        // 2000ms: Paper rustle
        t(() => {
            if (window.paperSound) window.paperSound.playPaper();
        }, 2000);

        // 2100ms: Absolute Silence 
        // 2200ms: Sentence 1 ("A letter awaits you...") fades in
        t(() => {
            document.body.classList.add('invitation-showing');
            const s1 = document.getElementById('sentence-1');
            if (s1) s1.classList.add('active');
        }, 2200);

        // 3400ms: Sentence 2 ("Take your time...") fades in
        t(() => {
            const s1 = document.getElementById('sentence-1');
            const s2 = document.getElementById('sentence-2');
            if (s1) s1.classList.remove('active');
            if (s2) s2.classList.add('active');
        }, 3400);

        // 4600ms: Sentence 3 ("Everything I couldn't say...") fades in
        t(() => {
            const s2 = document.getElementById('sentence-2');
            const s3 = document.getElementById('sentence-3');
            if (s2) s2.classList.remove('active');
            if (s3) s3.classList.add('active');
        }, 4600);

        // 5800ms: Sentence 4 ("is waiting below.") fades in
        t(() => {
            const s3 = document.getElementById('sentence-3');
            const s4 = document.getElementById('sentence-4');
            if (s3) s3.classList.remove('active');
            if (s4) s4.classList.add('active');
        }, 5800);

        // 7000ms: Sentence 5 ("SCROLL DOWN") fades in
        t(() => {
            const s4 = document.getElementById('sentence-4');
            const s5 = document.getElementById('sentence-5');
            if (s4) s4.classList.remove('active');
            if (s5) s5.classList.add('active');
        }, 7000);

        // 7200ms: Arrow begins its animation
        t(() => {
            document.body.classList.add('invitation-arrow-active');
        }, 7200);

        // 7500ms: User regains scroll control
        t(() => {
            this.unlockInteraction();
            window.CONFIG.log("Transition complete. Awaiting user scroll...");
        }, 7500);
    }

    static blockInteraction() {
        this.preventScroll = (e) => e.preventDefault();
        window.addEventListener('wheel', this.preventScroll, { passive: false });
        window.addEventListener('touchmove', this.preventScroll, { passive: false });
        window.addEventListener('keydown', this.preventScrollKeys, { passive: false });
    }

    static preventScrollKeys = (e) => {
        if (['Space', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(e.code)) {
            e.preventDefault();
        }
    }

    static unlockInteraction() {
        document.body.classList.remove('transition-running');
        window.appState.setState('invitation');
        window.removeEventListener('wheel', this.preventScroll);
        window.removeEventListener('touchmove', this.preventScroll);
        window.removeEventListener('keydown', this.preventScrollKeys);
        
        // Hand off to InvitationController to watch for user scroll
        if (window.invitationController) {
            window.invitationController.activate();
        }
    }

    static abortAndRecover() {
        window.CONFIG.log("Aborting transition and recovering to safe state...");
        if (this.timeouts) {
            this.timeouts.forEach(clearTimeout);
        }
        
        // Force the final states to ensure UI doesn't hang
        document.body.classList.add('hero-text-fading', 'kaviya-exiting', 'camera-moving', 'invitation-showing', 'invitation-arrow-active');
        
        // Activate final sentence
        const sentences = document.querySelectorAll('.invitation-sentence');
        sentences.forEach(s => s.classList.remove('active'));
        const s5 = document.getElementById('sentence-5');
        if (s5) s5.classList.add('active');

        if (window.bgmController && typeof window.bgmController.setVolume === 'function') {
            window.bgmController.setVolume(0.55, 500); 
        }
        
        this.unlockInteraction();
    }
}
window.TransitionController = TransitionController;
