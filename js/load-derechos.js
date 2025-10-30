document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('derechos-container');
    
    fetch('../data/derechos.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('No se pudo cargar derechos.json');
            }
            return response.json();
        })
        .then(data => {
            container.innerHTML = ''; // Limpiar el mensaje "Cargando..."
            
            const participants = data.participants;

            data.dialogue.forEach(item => {
                const bubble = document.createElement('div');
                bubble.classList.add('chat-bubble');
                
                let speakerName = '';
                // Usamos speaker-c y speaker-d (definidos en el CSS nuevo)
                if (item.speaker === 'c') {
                    bubble.classList.add('speaker-c');
                    speakerName = participants.c;
                } else {
                    bubble.classList.add('speaker-d');
                    speakerName = participants.d;
                }

                bubble.innerHTML = `
                    <div class="speaker-name">${speakerName}</div>
                    ${item.line}
                `;
                container.appendChild(bubble);
            });
        })
        .catch(error => {
            console.error('Error al cargar la conversación:', error);
            container.innerHTML = '<p style="color: var(--accent-red);">Error al cargar el contenido.</p>';
        });
});