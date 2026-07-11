class PaperSound {
    constructor() {
        this.paperAudio = new Audio('assets/audio/sfx/paper-open.mp3');
        this.windAudio = new Audio('assets/audio/sfx/soft-wind.mp3');
        this.paperAudio.volume = 0.8;
        this.windAudio.volume = 0.4;
    }
    
    playPaper() {
        this.paperAudio.currentTime = 0;
        this.paperAudio.play().catch(e => window.CONFIG.log("Audio play blocked", e));
    }
    
    playWind() {
        this.windAudio.currentTime = 0;
        this.windAudio.play().catch(e => window.CONFIG.log("Audio play blocked", e));
    }
}
window.paperSound = new PaperSound();
