/* 
   ===============================================
   Fully Mechanical Auto Pull-Back Side Stand - JS
   ===============================================
*/

document.addEventListener('DOMContentLoaded', () => {

    /* --- Navbar Scroll Effect --- */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* --- Scroll Reveal Animations --- */
    const revealElements = document.querySelectorAll('.glass-card, .section-header, .app-item');

    // Initial add of reveal class
    revealElements.forEach(el => {
        if (!el.classList.contains('section-header')) {
            el.classList.add('reveal');
        }
    });

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        // Reveal headers and items
        document.querySelectorAll('.section-header, .reveal').forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                if (el.classList.contains('section-header')) {
                    el.classList.add('visible');
                } else {
                    el.classList.add('active');
                }
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // trigger on load

    /* --- Mechanical Sound Effect --- */
    const clickSound = document.getElementById('clickSound');
    // Set a very low volume
    if (clickSound) {
        clickSound.volume = 0.2;
    }

    const clickElements = document.querySelectorAll('.btn-click, .hover-lift, .app-item');
    clickElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            // Slight tick sound on hover (optional, omitted to prevent spam)
        });

        el.addEventListener('click', () => {
            if (clickSound) {
                // reset time and play
                clickSound.currentTime = 0;
                clickSound.play().catch(e => console.log('Audio play blocked by browser.'));
            }
        });
    });

    /* --- Particle Effect for Hero Section (Futuristic Dust/Sparks) --- */
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        class Particle {
            constructor(x, y, directionX, directionY, size, color) {
                this.x = x;
                this.y = y;
                this.directionX = directionX;
                this.directionY = directionY;
                this.size = size;
                this.color = color;
                // Add an opacity property for glowing effect
                this.opacity = Math.random() * 0.5 + 0.1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                // Color with varying opacity
                ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
                ctx.shadowBlur = 10;
                ctx.shadowColor = `rgba(${this.color}, 0.8)`;
                ctx.fill();
            }

            update() {
                if (this.x > canvas.width || this.x < 0) {
                    this.directionX = -this.directionX;
                }
                if (this.y > canvas.height || this.y < 0) {
                    this.directionY = -this.directionY;
                }

                this.x += this.directionX;
                this.y += this.directionY;

                // Fading effect
                this.opacity += (Math.random() - 0.5) * 0.02;
                if (this.opacity < 0.05) this.opacity = 0.05;
                if (this.opacity > 0.6) this.opacity = 0.6;

                this.draw();
            }
        }

        function initParticles() {
            particlesArray = [];
            let numberOfParticles = (canvas.height * canvas.width) / 12000;

            for (let i = 0; i < numberOfParticles; i++) {
                let size = (Math.random() * 2) + 0.5;
                let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
                let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
                let directionX = (Math.random() * 1) - 0.5;
                let directionY = (Math.random() * 1) - 0.5;

                // Color selection: Primary Blue (0, 240, 255) vs Gold/Yellow (255, 207, 0)
                let color = Math.random() > 0.8 ? '255, 207, 0' : '0, 240, 255';

                particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
            }
        }

        function animateParticles() {
            requestAnimationFrame(animateParticles);
            ctx.clearRect(0, 0, innerWidth, innerHeight);

            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
            }
        }

        initParticles();
        animateParticles();

        window.addEventListener('resize', () => {
            canvas.width = innerWidth;
            canvas.height = innerHeight;
            initParticles();
        });
    }
});
