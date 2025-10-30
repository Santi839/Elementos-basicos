document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('finanzas-canvas');
    if (!canvas) return; // Salir si el canvas no está en la página
    
    const ctx = canvas.getContext('2d');
    
    // Ajustar el tamaño del canvas al contenedor
    let width = canvas.clientWidth;
    let height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;

    // --- INSTRUCCIÓN: Puedes editar estos datos de ejemplo ---
    const budgetData = [
        { label: 'Educación', value: 25, color: '#58a6ff' },
        { label: 'Defensa', value: 20, color: '#f85149' },
        { label: 'Salud', value: 22, color: '#3fb950' },
        { label: 'Deuda', value: 18, color: '#e3b341' },
        { label: 'Otros', value: 15, color: '#8b949e' },
    ];
    // ----------------------------------------

    const barPadding = 15;
    const barWidth = (width - (budgetData.length + 1) * barPadding) / budgetData.length;
    const maxValue = Math.max(...budgetData.map(d => d.value));
    const chartHeight = height - 40; // Dejar espacio para etiquetas
    
    let currentHeight = 0;
    const animationSpeed = 1; // Altura por frame

    function drawBar(x, y, w, h, color, label) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
        
        ctx.fillStyle = '#e6edf3';
        ctx.font = 'bold 12px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(label, x + w / 2, height - 15);
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        let allBarsAtMax = true;
        
        budgetData.forEach((item, index) => {
            const barX = barPadding + index * (barWidth + barPadding);
            const targetHeight = (item.value / maxValue) * chartHeight;
            
            // Incrementar altura
            if (item.currentHeight === undefined) item.currentHeight = 0;
            if (item.currentHeight < targetHeight) {
                item.currentHeight += animationSpeed;
                allBarsAtMax = false;
            }
            if (item.currentHeight > targetHeight) {
                item.currentHeight = targetHeight;
            }

            const barY = height - 30 - item.currentHeight;
            drawBar(barX, barY, barWidth, item.currentHeight, item.color, item.label);
        });

        if (!allBarsAtMax) {
            requestAnimationFrame(animate);
        }
    }

    // Iniciar
    animate();

    // Reiniciar al hacer clic
    canvas.addEventListener('click', () => {
        budgetData.forEach(item => item.currentHeight = 0); // Reset heights
        animate();
    });
});