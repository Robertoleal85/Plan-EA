/**
 * Archivo: js/slider.js
 * Descripción: Cambia automáticamente la frase motivadora, el autor y la imagen
 * de fondo en la portada de inicio.
 */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Lista de diapositivas (puedes agregar o cambiar imágenes de tu carpeta 'imgs')
    const diapositivas = [
        {
            frase: '"Vuela el tiempo, y el hombre, en su locura, lo deja ir sin ver su precipicio."',
            autor: "José María Heredia",
            imagen: "imgs/sys.png"
        },
        {
            frase: '"No necesitas hacerlo todo hoy. Elige una tarea importante y avanza paso a paso."',
            autor: "Equipo PlanEA",
            imagen: "imgs/jak.jpg"
        },
        {
            frase: '"El éxito es la suma de pequeños esfuerzos repetidos día tras día."',
            autor: "Robert Collier",
            imagen: "imgs/OIP.jpg"
        }
    ];

    // 2. Referencias a los elementos del HTML
    const contenedorHero = document.getElementById("hero-section");
    const textoFrase = document.getElementById("hero-title");
    const textoAutor = document.getElementById("hero-author");

    // Verificación de seguridad por si el script se carga en otra página
    if (!contenedorHero || !textoFrase || !textoAutor) return;

    let indiceActual = 0;
    const tiempoCambio = 5000; // 5000 ms = 5 segundos

    // 3. Función que actualiza la imagen y el texto
    function actualizarPortada() {
        // Avanza al siguiente elemento y vuelve a 0 al llegar al final
        indiceActual = (indiceActual + 1) % diapositivas.length;
        const actual = diapositivas[indiceActual];

        // Desvanece el texto actual
        textoFrase.style.opacity = "0";
        textoAutor.style.opacity = "0";

        // Espera 300ms (duración del desvanecimiento) para cambiar el contenido
        setTimeout(() => {
            textoFrase.textContent = actual.frase;
            textoAutor.textContent = actual.autor;

            // Mantiene el degradado oscuro encima para que las letras blancas siempre se lean bien
            contenedorHero.style.backgroundImage = 
                `linear-gradient(90deg, rgba(20, 28, 12, .78), rgba(20, 28, 12, .22)), url("${actual.imagen}")`;

            // Vuelve a mostrar el texto suavemente
            textoFrase.style.opacity = "1";
            textoAutor.style.opacity = "1";
        }, 300);
    }

    // 4. Inicia el ciclo automático
    setInterval(actualizarPortada, tiempoCambio);
});
