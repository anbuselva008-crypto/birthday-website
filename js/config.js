window.CONFIG = {
    DEBUG_MODE: false,
    log: function(...args) {
        if (this.DEBUG_MODE) {
            console.log('[DEBUG]', ...args);
        }
    }
};
