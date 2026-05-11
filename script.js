const loadingState = document.getElementById('loadingState');
const loadedState = document.getElementById('loadedState');
const profileCard = document.getElementById('profileCard');
const hookCard = document.getElementById('hookCard');

function startFetchSimulation() {
    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

    // 1. Pausa inicial (simula montaje del componente)
    tl.to({}, { duration: 0.5 });

    // 2. Énfasis en el spinner mientras "fetch"
    tl.to(".loader", { 
        scale: 1.15, 
        duration: 0.3, 
        yoyo: true, 
        repeat: 2,
        ease: "sine.inOut"
    });

    // 3. Desvanecer estado de carga
    tl.to(loadingState, {
        opacity: 0,
        y: -8,
        duration: 0.35,
        onComplete: () => {
            loadingState.style.display = 'none';
        }
    });

    // 4. Expansión suave del contenedor + fade in
    tl.set(loadedState, { display: 'block' });
    tl.to(loadedState, {
        height: 'auto',
        opacity: 1,
        duration: 0.65,
        ease: "expo.out"
    }, "-=0.2");

    // 5. Entrada en cascada de los elementos de la tarjeta
    tl.from(".profile-card > *", {
        opacity: 0,
        y: 14,
        stagger: 0.08,
        duration: 0.35,
        ease: "power2.out"
    }, "-=0.4");

    // 6. Pulse sutil en la card principal (feedback visual)
    tl.to(hookCard, {
        boxShadow: "0 16px 48px -8px rgba(14, 165, 233, 0.35)",
        duration: 0.3,
        yoyo: true,
        repeat: 1,
        ease: "sine.inOut"
    }, "-=0.15");

    // 7. Limpieza de estilos inline (la tarjeta queda fija)
    tl.set(loadedState, { clearProps: "height" });
}

// Iniciar automáticamente al cargar
window.addEventListener('load', startFetchSimulation);

// Opcional: si prefieres que inicie con clic, descomenta estas líneas:
/*
hookCard.addEventListener('click', function init() {
    this.removeEventListener('click', init);
    startFetchSimulation();
}, { once: true });
*/