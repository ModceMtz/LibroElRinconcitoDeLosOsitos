/* ==========================================
   EL RINCONCITO DE LOS OSITOS
   APERTURA Y NAVEGACIÓN
========================================== */

// ELEMENTOS PRINCIPALES

const libro = document.getElementById("libro");
const portada = document.getElementById("portadaLibro");
const cerrarLibro = document.getElementById("cerrarLibro");
const controlesLibro = document.getElementById("controlesLibro");

// PÁGINA IZQUIERDA

const tituloIzquierda = document.getElementById("tituloIzquierda");
const textoIzquierda = document.getElementById("textoIzquierda");
const numeroIzquierda = document.getElementById("numeroIzquierda");

// PÁGINA DERECHA

const tituloDerecha = document.getElementById("tituloDerecha");
const textoDerecha = document.getElementById("textoDerecha");
const numeroDerecha = document.getElementById("numeroDerecha");

// BOTONES

const anteriorPagina = document.getElementById("anteriorPagina");
const siguientePagina = document.getElementById("siguientePagina");

// HOJA GIRATORIA

const hojaGiratoria = document.getElementById("hojaGiratoria");

const tituloHojaFrente = document.getElementById("tituloHojaFrente");
const textoHojaFrente = document.getElementById("textoHojaFrente");
const numeroHojaFrente = document.getElementById("numeroHojaFrente");

const tituloHojaReverso = document.getElementById("tituloHojaReverso");
const textoHojaReverso = document.getElementById("textoHojaReverso");
const numeroHojaReverso = document.getElementById("numeroHojaReverso");


/* ==========================================
   CONTENIDO DEL LIBRO
========================================== */

const paginas = [

    // PÁGINA 0
    {
        titulo: "Bienvenida Isa",
        texto: `A nuestro pequeño rincón lleno de cariño y ternura.`
    },

    // PÁGINA 1
    {
        titulo: "El comienzo",
        texto: `Oyeeeeeee... Jajajaja, Sabes criaturita esto en algo de lo que te prometí y no es nuestra cuevita pero si un pequeño lugar en donde podre decirte todo lo que no pude, todo lo que me hubiera gustado decirte`
    },

    // PÁGINA 2
    {
        titulo: "Sabes por que me enamore de ti?",
        texto: "."
    },

    // PÁGINA 3
    {
        titulo: "Elegirte cada dia a pesar de la distancia",
        texto: "."
    }

];


/* ==========================================
   ESTADO
========================================== */

let paginaActual = 0;
let pasandoHoja = false;


/* ==========================================
   ESCRIBIR EN UNA PÁGINA
========================================== */

function escribirPagina(indice, titulo, texto, numero) {

    const pagina = paginas[indice];

    titulo.textContent = pagina ? pagina.titulo : "";
    texto.textContent = pagina ? pagina.texto : "";

    numero.textContent = pagina
        ? "Página " + indice
        : "";

}


/* ==========================================
   MOSTRAR LAS DOS PÁGINAS
========================================== */

function mostrarPaginas() {

    escribirPagina(
        paginaActual,
        tituloIzquierda,
        textoIzquierda,
        numeroIzquierda
    );

    escribirPagina(
        paginaActual + 1,
        tituloDerecha,
        textoDerecha,
        numeroDerecha
    );

    anteriorPagina.disabled =
        pasandoHoja || paginaActual === 0;

    siguientePagina.disabled =
        pasandoHoja || paginaActual + 2 >= paginas.length;

    document.querySelector(".marco-interior").scrollTop = 0;
    document.querySelector(".contenido-pagina").scrollTop = 0;

}


/* ==========================================
   ABRIR EL LIBRO
========================================== */

function abrirLibro() {

    if (libro.classList.contains("abierto")) {
        return;
    }

    libro.classList.add("abierto");

    portada.setAttribute("aria-expanded", "true");
    portada.tabIndex = -1;

    controlesLibro.hidden = false;

    mostrarPaginas();

    cerrarLibro.focus();

}


/* ==========================================
   CERRAR EL LIBRO
========================================== */

function cerrarElLibro() {

    if (pasandoHoja) {
        return;
    }

    libro.classList.remove("abierto");

    portada.setAttribute("aria-expanded", "false");
    portada.tabIndex = 0;

    controlesLibro.hidden = true;

    portada.focus();

}


/* ==========================================
   ANIMACIÓN DE LAS HOJAS
========================================== */

async function cambiarHojas(direccion) {

    if (pasandoHoja) {
        return;
    }

    if (!libro.classList.contains("abierto")) {
        return;
    }

    const siguienteIndice = paginaActual + direccion * 2;

    if (
        siguienteIndice < 0 ||
        siguienteIndice >= paginas.length
    ) {
        return;
    }

    // Si falta la hoja animada, cambiar el contenido
    // sin bloquear la navegación.

    if (!hojaGiratoria) {

        paginaActual = siguienteIndice;
        mostrarPaginas();

        return;
    }

    pasandoHoja = true;

    anteriorPagina.disabled = true;
    siguientePagina.disabled = true;
    cerrarLibro.disabled = true;

    const avanzar = direccion === 1;

    // PREPARAR AMBAS CARAS

    if (avanzar) {

        escribirPagina(
            paginaActual + 1,
            tituloHojaFrente,
            textoHojaFrente,
            numeroHojaFrente
        );

        escribirPagina(
            siguienteIndice,
            tituloHojaReverso,
            textoHojaReverso,
            numeroHojaReverso
        );

        escribirPagina(
            siguienteIndice + 1,
            tituloDerecha,
            textoDerecha,
            numeroDerecha
        );

    } else {

        escribirPagina(
            siguienteIndice + 1,
            tituloHojaFrente,
            textoHojaFrente,
            numeroHojaFrente
        );

        escribirPagina(
            paginaActual,
            tituloHojaReverso,
            textoHojaReverso,
            numeroHojaReverso
        );

        escribirPagina(
            siguienteIndice,
            tituloIzquierda,
            textoIzquierda,
            numeroIzquierda
        );

    }

    // CONFIGURAR GIRO

    const inicio = avanzar ? 0 : -180;
    const final = avanzar ? -180 : 0;

    const reducirMovimiento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    hojaGiratoria.style.transition = "none";

    hojaGiratoria.style.transform =
        `rotateY(${inicio}deg)`;

    hojaGiratoria.hidden = false;

    try {

        if (!reducirMovimiento) {

            const animacion = hojaGiratoria.animate(
                [
                    {
                        transform: `rotateY(${inicio}deg)`
                    },
                    {
                        transform: `rotateY(${final}deg)`
                    }
                ],
                {
                    duration: 1200,
                    easing: "ease-in-out",
                    fill: "forwards"
                }
            );

            await animacion.finished;

            // Ocultar antes de cancelar
            // para evitar que la hoja reaparezca.

            hojaGiratoria.hidden = true;
            animacion.cancel();

        }

    } catch (error) {

        console.error("Error al girar la hoja:", error);

    } finally {

        // ACTUALIZAR LAS PÁGINAS DEFINITIVAS

        paginaActual = siguienteIndice;

        hojaGiratoria.hidden = true;

        hojaGiratoria.style.transition = "none";
        hojaGiratoria.style.transform = "";

        pasandoHoja = false;

        mostrarPaginas();

        cerrarLibro.disabled = false;

    }

}


/* ==========================================
   NAVEGACIÓN
========================================== */

function avanzarPaginas() {
    cambiarHojas(1);
}

function retrocederPaginas() {
    cambiarHojas(-1);
}


/* ==========================================
   EVENTOS
========================================== */

// Abrir con clic

portada.addEventListener("click", abrirLibro);

// Abrir con teclado

portada.addEventListener("keydown", function(event) {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();
        abrirLibro();

    }

});

// Botones exteriores

siguientePagina.addEventListener("click", avanzarPaginas);

anteriorPagina.addEventListener("click", retrocederPaginas);

cerrarLibro.addEventListener("click", cerrarElLibro);


/* ==========================================
   INICIAR LIBRO
========================================== */

mostrarPaginas();
/* ==========================================
   CONEXIÓN CON EL EDITOR
========================================== */

// Permitir que el editor consulte las páginas

window.obtenerPaginasLibro = function() {
    return paginas.map(pagina => ({ ...pagina }));
};


// Actualizar páginas después de cargarlas

window.actualizarPaginasLibro = function(nuevasPaginas) {

    if (!Array.isArray(nuevasPaginas)) {
        return;
    }

    if (pasandoHoja) {
        return;
    }

    paginas.splice(
        0,
        paginas.length,
        ...nuevasPaginas
    );

    paginaActual = 0;

    mostrarPaginas();
};