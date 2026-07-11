class AssetPreloader {
    constructor() {
        this.assetsToLoad = [
            'assets/images/ui/parchment.webp',
            'assets/images/ui/Letter1.png',
            'assets/audio/sfx/paper-open.mp3',
            'assets/audio/sfx/soft-wind.mp3'
        ];
        this.loaded = 0;
        this.isComplete = false;
        this.callbacks = [];
    }

    preload(onComplete) {
        if (this.isComplete) {
            if (onComplete) onComplete();
            return;
        }
        
        if (onComplete) this.callbacks.push(onComplete);

        // Prevent multiple preloads running at once
        if (this.isLoading) return;
        this.isLoading = true;

        if (this.assetsToLoad.length === 0) {
            this.finishPreload();
            return;
        }

        window.CONFIG.log(`Preloading ${this.assetsToLoad.length} cinematic assets...`);

        this.assetsToLoad.forEach(src => {
            if (src.match(/\.(webp|png|jpg|jpeg)$/)) {
                const img = new Image();
                img.onload = img.onerror = () => this.assetLoaded(src);
                img.src = src;
            } else if (src.match(/\.(mp3|wav)$/)) {
                const audio = new Audio();
                // Error handles empty files or missing files gracefully
                audio.oncanplaythrough = audio.onerror = () => this.assetLoaded(src);
                audio.src = src;
                audio.load();
            }
        });
    }

    assetLoaded(src) {
        this.loaded++;
        window.CONFIG.log(`Loaded asset ${this.loaded}/${this.assetsToLoad.length}: ${src}`);
        if (this.loaded === this.assetsToLoad.length) {
            this.finishPreload();
        }
    }

    finishPreload() {
        this.isComplete = true;
        this.isLoading = false;
        window.CONFIG.log("All Phase 4 assets successfully preloaded.");
        this.callbacks.forEach(cb => cb());
        this.callbacks = [];
    }
}

window.assetPreloader = new AssetPreloader();
