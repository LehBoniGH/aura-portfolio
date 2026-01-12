const AuraApp = {
    init() {
        this.loader();
        this.cursorEngine();
        this.revealEngine();
    },

    loader() {
        const bar = document.querySelector('.load-bar');
        const preloader = document.querySelector('.preloader');
        let width = 0;

        const interval = setInterval(() => {
            width += Math.random() * 20;
            if (bar) bar.style.width = width + "%";

            if (width >= 100) {
                clearInterval(interval);
                if (preloader) preloader.style.transform = 'translateY(-100%)';
            }
        }, 150);

        setTimeout(() => {
            if (preloader) preloader.style.transform = 'translateY(-100%)';
        }, 3000);
    },

    cursorEngine() {
        const main = document.querySelector('.cursor-main');
        const follower = document.querySelector('.cursor-follower');

        window.addEventListener('mousemove', (e) => {
            if (main && follower) {
                main.style.left = e.clientX + 'px';
                main.style.top = e.clientY + 'px';
                
                follower.style.left = e.clientX + 'px';
                follower.style.top = e.clientY + 'px';
            }
        });
    },

    revealEngine() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
    }
};

document.addEventListener('DOMContentLoaded', () => AuraApp.init());

