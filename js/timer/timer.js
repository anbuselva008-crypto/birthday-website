class JourneyTimer {
    constructor() {
        this.startDate = new Date('2025-09-06T00:00:00');
        this.elements = {
            years: document.getElementById('timer-years'),
            months: document.getElementById('timer-months'),
            days: document.getElementById('timer-days'),
            hours: document.getElementById('timer-hours'),
            minutes: document.getElementById('timer-minutes'),
            seconds: document.getElementById('timer-seconds')
        };
        this.animationFrame = null;
        this.lastSecond = -1;
        this.initObserver();
    }

    initObserver() {
        const timerSection = document.getElementById('timer-section');
        if (!timerSection) return;

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                this.start();
                timerSection.classList.add('visible'); // Triggers domino CSS animation
                window.appState.setState('timer');
                observer.disconnect();
            }
        }, {
            threshold:  0.35,
            rootMargin: '-20% 0px -20% 0px' // Only fires in the safe inner band
        });
        
        observer.observe(timerSection);
    }

    start() {
        this.update();
    }

    update = () => {
        const now = new Date();
        const currentSecond = now.getSeconds();
        
        if (currentSecond !== this.lastSecond) {
            this.lastSecond = currentSecond;
            this.calculateAndRender(now);
        }
        
        this.animationFrame = requestAnimationFrame(this.update);
    }

    calculateAndRender(now) {
        let diff = now - this.startDate;
        if (diff < 0) diff = 0;

        const dateNow = new Date(now);
        const dateStart = new Date(this.startDate);

        let years = dateNow.getFullYear() - dateStart.getFullYear();
        let months = dateNow.getMonth() - dateStart.getMonth();
        let days = dateNow.getDate() - dateStart.getDate();

        if (days < 0) {
            months--;
            const prevMonth = new Date(dateNow.getFullYear(), dateNow.getMonth(), 0);
            days += prevMonth.getDate();
        }
        if (months < 0) {
            years--;
            months += 12;
        }

        const msInHour = 1000 * 60 * 60;
        const msInMin = 1000 * 60;
        
        const hours = Math.floor((diff % (msInHour * 24)) / msInHour);
        const minutes = Math.floor((diff % msInHour) / msInMin);
        const seconds = Math.floor((diff % msInMin) / 1000);

        if (this.elements.years) this.elements.years.innerText = years;
        if (this.elements.months) this.elements.months.innerText = months;
        if (this.elements.days) this.elements.days.innerText = days;
        if (this.elements.hours) this.elements.hours.innerText = hours.toString().padStart(2, '0');
        if (this.elements.minutes) this.elements.minutes.innerText = minutes.toString().padStart(2, '0');
        if (this.elements.seconds) this.elements.seconds.innerText = seconds.toString().padStart(2, '0');
    }
}
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize after DOM is ready
    window.journeyTimer = new JourneyTimer();
});
