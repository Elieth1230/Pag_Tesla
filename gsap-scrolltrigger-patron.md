# Ejemplo de lógica robusta para GSAP + ScrollTrigger en Astro

Esta función es el patrón recomendado para animar componentes Astro con GSAP y ScrollTrigger, asegurando carga dinámica y compatibilidad con scroll personalizado.


```js
// Carga dinámica de GSAP y ScrollTrigger y ejecuta el callback cuando ambos están listos
function loadGSAPandScrollTrigger(callback) {
  // Esta función se llama cuando GSAP y ScrollTrigger están disponibles
  function ready() {
    if (window.gsap && window.ScrollTrigger) {
      // Registra el plugin ScrollTrigger en GSAP
      window.gsap.registerPlugin(window.ScrollTrigger);
      // Ejecuta la animación definida por el usuario
      callback();
    }
  }
  // Si GSAP no está cargado, lo carga dinámicamente
  if (!window.gsap) {
    const gsapScript = document.createElement('script');
    gsapScript.src = 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js';
    gsapScript.onload = () => {
      // Si ScrollTrigger tampoco está, lo carga después de GSAP
      if (!window.ScrollTrigger) {
        const scrollTriggerScript = document.createElement('script');
        scrollTriggerScript.src = 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js';
        scrollTriggerScript.onload = ready;
        document.head.appendChild(scrollTriggerScript);
      } else {
        ready();
      }
    };
    document.head.appendChild(gsapScript);
  } else if (!window.ScrollTrigger) {
    // Si solo falta ScrollTrigger, lo carga
    const scrollTriggerScript = document.createElement('script');
    scrollTriggerScript.src = 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js';
    scrollTriggerScript.onload = ready;
    document.head.appendChild(scrollTriggerScript);
  } else {
    // Si ambos ya están, ejecuta directamente
    ready();
  }
}
```

## Uso típico en un componente Astro


```js
// Función que define y ejecuta las animaciones de la sección
function animateSection({ img, title, subtitle, btns }) {
  // Busca el contenedor principal de scroll (si no es el body)
  const mainScroller = document.querySelector('main.w-full');
  // Si existe, se pasa como opción a ScrollTrigger
  const scrollerOption = mainScroller ? { scroller: mainScroller } : {};

  // Ejemplo de animación para la imagen de fondo
  if (img) {
    window.gsap.from(img, {
      opacity: 0, // Aparece con fade
      scale: 1.1, // Ligeramente más grande y hace zoom
      duration: 2,
      scrollTrigger: {
        trigger: img, // Se activa cuando la imagen entra al viewport
        start: 'top 85%',
        ...scrollerOption
      }
    });
  }
  // Aquí puedes agregar animaciones para title, subtitle y btns
}

// Función que obtiene los elementos y dispara la animación
function runAnimation() {
  const section = document.getElementById("section-id"); // Cambia por el id real
  const img = document.getElementById("bg-image-section");
  const title = section?.querySelector("h2");
  const subtitle = section?.querySelector("p");
  const btns = section?.querySelectorAll("a");
  animateSection({ img, title, subtitle, btns });
}

// Llama a la función de carga robusta y ejecuta la animación cuando GSAP+ScrollTrigger estén listos
loadGSAPandScrollTrigger(runAnimation);
```

- Cambia los selectores y animaciones según el componente.
- Siempre usa `loadGSAPandScrollTrigger` para cargar GSAP y ScrollTrigger de forma segura.
- Usa `scroller: mainScroller` si tu scroll principal no es el body.
