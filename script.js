document.addEventListener('DOMContentLoaded', () => {
    const notifyBtn = document.getElementById('notifyBtn');
    const container = document.getElementById('notification-container');

    const cuteIcons = ['🌸', '🎀', '✨', '💖', '🍭', '🦋', '🧸'];
    const cuteMessages = [
        "Sua notificação chegou com carinho!",
        "Olha só que fofura de aviso!",
        "Tudo pronto por aqui, migue!",
        "Um brilho extra para o seu dia!",
        "Notificação enviada com amor!"
    ];

    // Tenta solicitar permissão para notificações nativas ao carregar
    if ("Notification" in window) {
        if (Notification.permission !== "granted" && Notification.permission !== "denied") {
            Notification.requestPermission();
        }
    }

    notifyBtn.addEventListener('click', () => {
        const randomIcon = cuteIcons[Math.floor(Math.random() * cuteIcons.length)];
        const randomMsg = cuteMessages[Math.floor(Math.random() * cuteMessages.length)];
        
        // 1. Mostrar notificação customizada (Toast)
        createToast("Ebaaa!", randomMsg, randomIcon);

        // 2. Tentar mostrar notificação nativa do navegador
        showNativeNotification(randomMsg);
    });

    function createToast(title, message, icon) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        
        toast.innerHTML = `
            <div class="toast-icon">${icon}</div>
            <div class="toast-content">
                <h4>${title}</h4>
                <p>${message}</p>
            </div>
            <div class="toast-progress"></div>
        `;

        container.appendChild(toast);

        // Remover após 4 segundos (tempo da animação da barra de progresso)
        setTimeout(() => {
            toast.classList.add('removing');
            setTimeout(() => {
                toast.remove();
            }, 500);
        }, 4000);
    }

    function showNativeNotification(message) {
        if (!("Notification" in window)) {
            return;
        }

        if (Notification.permission === "granted") {
            new Notification("NotifyMe 🌸", {
                body: message,
                icon: "https://cdn-icons-png.flaticon.com/512/2576/2576762.png" // Ícone de flor fofa
            });
        }
    }
});
