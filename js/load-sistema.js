document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('sistema-container');
    
    fetch('../data/sistema-verdad.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('No se pudo cargar sistema-verdad.json');
            }
            return response.json();
        })
        .then(data => {
            container.innerHTML = ''; // Limpiar el mensaje "Cargando..."
            
            data.componentes.forEach(item => {
                const card = document.createElement('div');
                card.classList.add('sistema-card');
                
                card.innerHTML = `
                    <h5>${item.sigla}</h5>
                    <p>${item.descripcion}</p>
                `;
                container.appendChild(card);
            });
        })
        .catch(error => {
            console.error('Error al cargar los componentes:', error);
            container.innerHTML = '<p style="color: var(--accent-red);">Error al cargar el contenido.</p>';
        });
});