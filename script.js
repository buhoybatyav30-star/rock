document.addEventListener('DOMContentLoaded', () => {

    /* ==============================================================
       1. Мобильное гамбургер-меню и скролл навигации
       ============================================================== */
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.navbar__menu');
    const navbar = document.getElementById('navbar');

    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Анимация гамбургера
        mobileMenuBtn.classList.toggle('is-active');
    });

    // Закрытие меню при клике на ссылку
    document.querySelectorAll('.navbar__link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Эффект темной панели при скролле
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ==============================================================
       2. Анимация появления элементов при прокрутке (Fade In)
       ============================================================== */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Элемент появляется, когда 15% его видно на экране
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Прекращаем следить после появления
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });

    /* ==============================================================
       3. Демо-логика Аудиоплеера
       ============================================================== */
    const playBtn = document.getElementById('play-btn');
    const progressBar = document.getElementById('progress');
    // В реальном проекте здесь будет настоящая аудиозапись
    let isPlaying = false;
    let playInterval;
    let progress = 30; // Начальное демо-значение

    playBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        
        if (isPlaying) {
            // Иконка паузы (SVG)
            playBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';
            // Заглушка анимации прогресс-бара
            playInterval = setInterval(() => {
                progress += 0.5;
                if(progress > 100) progress = 0;
                progressBar.style.width = `${progress}%`;
            }, 500);
        } else {
            // Иконка плей (SVG)
            playBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
            clearInterval(playInterval);
        }
    });

    /* ==============================================================
       4. Canvas Эффект Частиц для Главного экрана (Cyberpunk Dust)
       ============================================================== */
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    
    let particlesArray;

    class Particle {
        constructor(x, y, dx, dy, size, color) {
            this.x = x;
            this.y = y;
            this.dx = dx;
            this.dy = dy;
            this.size = size;
            this.color = color;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
            // Свечение частицы
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;
        }

        update() {
            if (this.x + this.size > canvas.width || this.x - this.size < 0) {
                this.dx = -this.dx;
            }
            if (this.y + this.size > canvas.height || this.y - this.size < 0) {
                this.dy = -this.dy;
            }
            this.x += this.dx;
            this.y += this.dy;
            this.draw();
        }
    }

    function initParticles() {
        particlesArray = [];
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const numberOfParticles = (canvas.width * canvas.height) / 15000;
        const colors = ['#8a2be2', '#00ffff', '#ff00ff']; // Палитра сайта

        for (let i = 0; i < numberOfParticles; i++) {
            let size = (Math.random() * 2) + 1;
            let x = Math.random() * (innerWidth - size * 2) + size * 2;
            let y = Math.random() * (innerHeight - size * 2) + size * 2;
            let dx = (Math.random() - 0.5) * 1; // Скорость по X
            let dy = Math.random() * -1 - 0.5;  // Скорость по Y (частицы летят вверх)
            let color = colors[Math.floor(Math.random() * colors.length)];
            
            particlesArray.push(new Particle(x, y, dx, dy, size, color));
        }
    }

    function animateParticles() {
        requestAnimationFrame(animateParticles);
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
    }

    // Ресайз окна
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    });

    initParticles();
    animateParticles();
});
