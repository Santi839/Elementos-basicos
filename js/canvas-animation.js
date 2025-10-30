document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('principles-canvas');
    if (!canvas) return; // Salir si el canvas no está en la página
    
    const ctx = canvas.getContext('2d');
    
    // Ajustar el tamaño del canvas al contenedor
    let width = canvas.clientWidth;
    let height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;

    // --- INSTRUCCIÓN: Edita estas palabras ---
    const principles = [
        'DIGNIDAD', 'TRABAJO', 'SOLIDARIDAD', 'INTERÉS GENERAL', 
        'RESPETO', 'EQUIDAD', 'JUSTICIA'
    ];
    // ----------------------------------------

    const colors = ['#58a6ff', '#3fb950', '#bc8cff', '#e3b341', '#f85149', '#e6edf3'];
    let particles = [];

    class Particle {
        constructor(text) {
            this.text = text;
            this.size = Math.random() * 15 + 10; // Tamaño de fuente entre 10 y 25
            this.x = Math.random() * (width - this.size * 2) + this.size;
            this.y = Math.random() * (height - this.size * 2) + this.size;
            this.speedX = (Math.random() * 2 - 1) * 0.5; // Velocidad X
            this.speedY = (Math.random() * 2 - 1) * 0.5; // Velocidad Y
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }

        update() {
            // Rebotar en los bordes
            if (this.x + this.size * 2 > width || this.x - this.size < 0) {
                this.speedX = -this.speedX;
            }
            if (this.y > height || this.y - this.size < 0) {
                this.speedY = -this.speedY;
            }
            this.x += this.speedX;
            this.y += this.speedY;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.font = `bold ${this.size}px Inter`;
            ctx.fillText(this.text, this.x, this.y);
        }
    }

    function init() {
        particles = [];
        principles.forEach(text => {
            particles.push(new Particle(text));
        });
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }

    // Iniciar
    init();
    animate();

    // Reiniciar al hacer clic
    canvas.addEventListener('click', () => {
        // Re-ajustar tamaño por si cambió la ventana
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        canvas.width = width;
        canvas.height = height;
        init();
    });
});