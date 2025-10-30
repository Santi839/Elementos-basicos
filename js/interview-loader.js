document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('interview-container');
    
    fetch('../data/entrevista.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('No se pudo cargar entrevista.json');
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
                if (item.speaker === 'a') {
                    bubble.classList.add('speaker-a');
                    speakerName = participants.a;
                } else {
                    bubble.classList.add('speaker-b');
                    speakerName = participants.b;
                }

                bubble.innerHTML = `
                    <div class="speaker-name">${speakerName}</div>
                    ${item.line}
                `;
                container.appendChild(bubble);
            });
        })
        .catch(error => {
            console.error('Error al cargar la entrevista:', error);
            container.innerHTML = '<p style="color: var(--accent-red);">Error al cargar el contenido de la entrevista.</p>';
        });
});