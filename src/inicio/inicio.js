// Home interactions. Everything on the page works without this file: the first
// conversation is in the HTML and the simulator button is a normal link.
export const CHARLAS = [
  [
    ['yo', 'Buenas, necesito la ficha técnica del acueducto.'],
    ['agente', 'Claro. La preparo con los datos que su junta ya confirmó.'],
    ['agente', 'Me falta uno: el caudal concesionado. Si no lo tiene a mano, lo dejo marcado como pendiente.'],
    ['yo', 'Déjelo pendiente.'],
    ['agente', 'Listo. Queda en revisión y le llega por aquí en PDF.'],
  ],
  [
    ['yo', '¿Cuánto cloro le echo al tanque?'],
    ['agente', 'Eso no se lo puedo calcular por aquí. Una dosis mal puesta enferma a la gente.'],
    ['agente', 'Debe definirla quien opera la planta, con una medición en el sitio. Si quiere, le ayudo a redactar la consulta.'],
  ],
  [
    ['yo', '¿Y usted de dónde saca lo que dice?'],
    ['agente', 'De documentos oficiales sobre acueductos rurales. Con cada respuesta le digo cuál usé.'],
    ['agente', 'Si la respuesta no está ahí, se lo digo. No me la invento.'],
  ],
];

export function iniciarChat(doc = document) {
  const log = doc.getElementById('chat');
  const botones = [...doc.querySelectorAll('#preguntas button')];
  botones.forEach((boton, i) => boton.addEventListener('click', () => {
    botones.forEach((b) => b.setAttribute('aria-pressed', String(b === boton)));
    log.replaceChildren(...CHARLAS[i].map(([quien, texto], n) => {
      const p = doc.createElement('p');
      p.className = quien === 'yo' ? 'yo entra' : 'entra';
      p.style.animationDelay = `${n * 0.35}s`;
      p.textContent = texto;
      return p;
    }));
  }));
}

// On a wide screen the simulator opens inside the page; on a phone the link is
// followed, because the simulator needs the whole screen.
export function iniciarVisor(doc = document, win = window) {
  const boton = doc.getElementById('abrir-ptl');
  const visor = doc.getElementById('visor');
  boton.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !win.matchMedia('(min-width: 1000px)').matches) return;
    if (visor.querySelector('iframe')) return;
    e.preventDefault();
    const marco = doc.createElement('iframe');
    marco.src = boton.getAttribute('href');
    marco.title = 'Simulador 3D de la planta de lixiviados de Buenaventura';
    marco.allow = 'fullscreen';
    visor.replaceChildren(marco);
    boton.textContent = 'Abrir a pantalla completa';
    visor.scrollIntoView({ block: 'center' });
  });
}

function iniciarMaqueta() {
  const pieza = document.getElementById('diorama');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || innerWidth < 1000) return;
  let pendiente = false;
  addEventListener('scroll', () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => {
      pendiente = false;
      // The block sinks a little into the ground as the page goes down.
      pieza.style.transform = `translateY(${Math.min(70, scrollY * 0.12).toFixed(1)}px)`;
    });
  }, { passive: true });
}

if (document.getElementById('chat')) {
  iniciarChat();
  iniciarVisor();
  iniciarMaqueta();
}
