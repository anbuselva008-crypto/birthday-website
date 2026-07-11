/**
 * js/music.js
 * ===========
 * Dedicated MusicController class handling HTML5 Audio instance management,
 * smooth volumetric fading, looping, error recovery, and persistence.
 */

class MusicController {
    constructor(audioPath = 'assets/audio/bgm/birthday-theme.mp3') {
        this.audioPath = audioPath;
        this.audio = null;
        this.isMuted = false;
        this.targetVolume = 0.35; // 35% maximum volume
        this.fadeInterval = null;
        this.isPlaying = false;
        
        this.init();
    }

    /**
     * Initializes the singular Audio object instance.
     */
    init() {
        if (this.audio) return;
        
        this.audio = new Audio(this.audioPath);
        this.audio.loop = true;
        this.audio.volume = 0;
        
        // Log setup success
        console.log("🎵 MusicController: Singular audio instance created for", this.audioPath);
    }

    /**
     * Attempts standard playback with autoplay error catch blocks.
     */
    play() {
        if (!this.audio) return Promise.reject("Audio not initialized");
        
        this.isPlaying = true;
        return this.audio.play()
            .then(() => {
                console.log("🎵 MusicController: Audio playback started.");
            })
            .catch(err => {
                this.isPlaying = false;
                console.warn("🎵 MusicController: Playback blocked by browser policy or missing file:", err);
                throw err;
            });
    }

    /**
     * Pauses the audio stream immediately.
     */
    pause() {
        if (!this.audio) return;
        this.audio.pause();
        this.isPlaying = false;
        console.log("🎵 MusicController: Audio playback paused.");
    }

    /**
     * Smoothly fades volume in from 0 to target volume over a specified duration (default 3s).
     */
    fadeIn(durationMs = 3000) {
        if (!this.audio) return;
        clearInterval(this.fadeInterval);

        // Ensure we trigger playback first
        this.play().then(() => {
            const stepTime = 50; // Update every 50ms
            const steps = durationMs / stepTime;
            const volumeStep = this.targetVolume / steps;

            this.fadeInterval = setInterval(() => {
                let nextVolume = this.audio.volume + volumeStep;
                if (nextVolume >= this.targetVolume) {
                    this.audio.volume = this.targetVolume;
                    clearInterval(this.fadeInterval);
                    console.log("🎵 MusicController: Fade-in completed at", this.targetVolume * 100 + "% volume.");
                } else {
                    this.audio.volume = nextVolume;
                }
            }, stepTime);
        }).catch(err => {
            // Handle fallback: retry on next user click/touch interaction
            const retryPlay = () => {
                this.fadeIn(durationMs);
                window.removeEventListener('click', retryPlay);
                window.removeEventListener('touchstart', retryPlay);
            };
            window.addEventListener('click', retryPlay);
            window.addEventListener('touchstart', retryPlay);
        });
    }

    /**
     * Smoothly fades volume out from current value to 0 over a specified duration.
     */
    fadeOut(durationMs = 2000) {
        if (!this.audio) return;
        clearInterval(this.fadeInterval);

        const stepTime = 50;
        const steps = durationMs / stepTime;
        const startVolume = this.audio.volume;
        const volumeStep = startVolume / steps;

        this.fadeInterval = setInterval(() => {
            let nextVolume = this.audio.volume - volumeStep;
            if (nextVolume <= 0) {
                this.audio.volume = 0;
                this.audio.pause();
                this.isPlaying = false;
                clearInterval(this.fadeInterval);
                console.log("🎵 MusicController: Fade-out completed.");
            } else {
                this.audio.volume = nextVolume;
            }
        }, stepTime);
    }

    /**
     * Toggles the audio mute state without altering background play timers.
     */
    toggleMute() {
        if (!this.audio) return;
        this.isMuted = !this.isMuted;
        this.audio.muted = this.isMuted;
        console.log(`🎵 MusicController: Mute state set to ${this.isMuted}.`);
    }

    /**
     * Smoothly fades volume to a specific target over a given duration.
     * Useful for dipping volume during dialogue/transitions.
     */
    setVolume(targetVol, durationMs = 2000) {
        if (!this.audio) return;
        clearInterval(this.fadeInterval);

        const stepTime = 50;
        const steps = durationMs / stepTime;
        const startVolume = this.audio.volume;
        const volumeStep = (targetVol - startVolume) / steps;

        this.fadeInterval = setInterval(() => {
            let nextVolume = this.audio.volume + volumeStep;
            
            // Handle both fade up and fade down boundaries
            if ((volumeStep > 0 && nextVolume >= targetVol) || (volumeStep < 0 && nextVolume <= targetVol)) {
                this.audio.volume = targetVol;
                clearInterval(this.fadeInterval);
                console.log(`🎵 MusicController: Target volume ${targetVol} reached.`);
            } else {
                // Prevent out of bounds
                this.audio.volume = Math.max(0, Math.min(1, nextVolume));
            }
        }, stepTime);
    }
}

// Attach class globally
window.MusicController = MusicController;
