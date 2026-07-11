class StateManager {
    constructor() {
        this.current = 'hero';
        this.states = ['hero', 'transition', 'invitation', 'letter', 'timer'];
        document.body.setAttribute('data-app-state', this.current);
    }

    setState(newState) {
        if (!this.states.includes(newState)) {
            console.error(`Invalid state: ${newState}`);
            return;
        }
        window.CONFIG.log(`State transition: ${this.current} -> ${newState}`);
        this.current = newState;
        document.body.setAttribute('data-app-state', newState);
    }

    is(state) {
        return this.current === state;
    }
}

window.appState = new StateManager();
