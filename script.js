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
/* ==========================================
   MODO LECTURA PARA TELÉFONOS
========================================== */

const pantallaMovil = window.matchMedia(
    "(max-width: 600px)"
);

let paginaMovilActual = 0;
let animandoMovil = false;

// Crear visor independiente

const visorMovil = document.createElement("div");

visorMovil.id = "visorMovil";
visorMovil.hidden = true;

visorMovil.innerHTML = `
    <div class="pagina-movil" id="paginaMovil">
        <div class="pagina-movil-contenido">
            <h2 id="tituloMovil"></h2>
            <p>✦ ❦ ✦</p>
            <p id="textoMovil"></p>
            <div class="numero-movil" id="numeroMovil"></div>
        </div>
    </div>
`;

// Colocar el visor antes de los controles

/* Colocar el visor junto al libro */

const areaLibro = document.querySelector(".area-libro");

if (areaLibro && areaLibro.parentNode) {

    areaLibro.insertAdjacentElement(
        "afterend",
        visorMovil
    );

}

const paginaMovil = document.getElementById("paginaMovil");

// Crear el contenido de una página

function contenidoPaginaMovil(indice) {

    const pagina = paginas[indice];

    const contenedor = document.createElement("div");
    contenedor.className = "pagina-movil-contenido";

    const titulo = document.createElement("h2");
    titulo.textContent = pagina?.titulo || "";

    const adorno = document.createElement("p");
    adorno.textContent = "✦ ❦ ✦";

    const texto = document.createElement("p");
    texto.textContent = pagina?.texto || "";

    const numero = document.createElement("div");
    numero.className = "numero-movil";
    numero.textContent = `Página ${indice}`;

    contenedor.append(
        titulo,
        adorno,
        texto,
        numero
    );

    return contenedor;
}

// Mostrar página individual

function mostrarPaginaMovil() {

    paginaMovil.replaceChildren(
        contenidoPaginaMovil(paginaMovilActual)
    );

    actualizarBotonesMoviles();
}

// Actualizar botones

function actualizarBotonesMoviles() {

    if (!pantallaMovil.matches) return;

    anteriorPagina.disabled =
        animandoMovil || paginaMovilActual === 0;

    siguientePagina.disabled =
        animandoMovil ||
        paginaMovilActual >= paginas.length - 1;
}

// Pasar una sola página

async function cambiarPaginaMovil(direccion) {

    if (animandoMovil) return;

    const siguiente = paginaMovilActual + direccion;

    if (siguiente < 0 || siguiente >= paginas.length) {
        return;
    }

    animandoMovil = true;
    actualizarBotonesMoviles();

    // Hoja temporal de dos caras

    const hoja = document.createElement("div");
    hoja.className = "hoja-movil-giratoria";

    const frente = document.createElement("div");
    frente.className = "pagina-movil cara-movil frente";

    const reverso = document.createElement("div");
    reverso.className = "pagina-movil cara-movil reverso";

    frente.appendChild(
        contenidoPaginaMovil(paginaMovilActual)
    );

    reverso.appendChild(
        contenidoPaginaMovil(siguiente)
    );

    hoja.append(frente, reverso);
    visorMovil.appendChild(hoja);

    // La siguiente página queda debajo

    paginaMovil.replaceChildren(
        contenidoPaginaMovil(siguiente)
    );

    // Dirección del giro

    hoja.style.transformOrigin =
        direccion === 1
            ? "left center"
            : "right center";

    const anguloFinal =
        direccion === 1 ? -180 : 180;

    const reducirMovimiento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    try {

        if (!reducirMovimiento) {

            const animacion = hoja.animate(
                [
                    {
                        transform: "rotateY(0deg)"
                    },
                    {
                        transform: `rotateY(${anguloFinal}deg)`
                    }
                ],
                {
                    duration: 850,
                    easing: "ease-in-out",
                    fill: "forwards"
                }
            );

            await animacion.finished;

        }

    } catch (error) {

        console.error("Animación móvil:", error);

    } finally {

        hoja.remove();

        paginaMovilActual = siguiente;
        animandoMovil = false;

        actualizarBotonesMoviles();

    }
}

// Mostrar u ocultar según el estado del libro

function sincronizarVisorMovil() {

    const abierto = libro.classList.contains("abierto");

    const modoMovil = pantallaMovil.matches;

    const mostrarMovil = modoMovil && abierto;

    // Mostrar la página individual

    visorMovil.hidden = !mostrarMovil;

    // Ocultar el espacio del libro original
    // cuando se utiliza el visor móvil

    const areaLibro = document.querySelector(".area-libro");

    if (areaLibro) {

    areaLibro.style.display = mostrarMovil
        ? "none"
        : "";

}

// Mantener los controles visibles
// mientras el libro esté abierto

if (controlesLibro) {

    if (mostrarMovil && areaLibro) {

        // Sacar los botones del contenedor oculto
        // y colocarlos debajo de la página móvil

        visorMovil.insertAdjacentElement(
            "afterend",
            controlesLibro
        );

    }

    controlesLibro.hidden = !abierto;

}

    if (mostrarMovil) {

        mostrarPaginaMovil();

    }

}

// Detectar apertura y cierre

const observadorLibroMovil = new MutationObserver(() => {

    if (libro.classList.contains("abierto")) {
        paginaMovilActual = 0;
    }

    sincronizarVisorMovil();

});

observadorLibroMovil.observe(libro, {
    attributes: true,
    attributeFilter: ["class"]
});

// Adaptación al girar el móvil

pantallaMovil.addEventListener(
    "change",
    sincronizarVisorMovil
);

// Interceptar navegación solo en móvil

siguientePagina.addEventListener("click", function(event) {

    if (!pantallaMovil.matches) return;

    event.stopImmediatePropagation();

    cambiarPaginaMovil(1);

}, true);

anteriorPagina.addEventListener("click", function(event) {

    if (!pantallaMovil.matches) return;

    event.stopImmediatePropagation();

    cambiarPaginaMovil(-1);

}, true);

// Deslizar con el dedo

let inicioX = 0;
let inicioY = 0;

visorMovil.addEventListener("touchstart", function(event) {

    if (event.touches.length !== 1) return;

    inicioX = event.touches[0].clientX;
    inicioY = event.touches[0].clientY;

}, { passive: true });

visorMovil.addEventListener("touchend", function(event) {

    if (!pantallaMovil.matches) return;
    if (animandoMovil) return;

    const finalX = event.changedTouches[0].clientX;
    const finalY = event.changedTouches[0].clientY;

    const diferenciaX = finalX - inicioX;
    const diferenciaY = finalY - inicioY;

    // Ignorar desplazamientos verticales

    if (Math.abs(diferenciaY) > Math.abs(diferenciaX)) {
        return;
    }

    if (diferenciaX < -55) {
        cambiarPaginaMovil(1);
    }

    if (diferenciaX > 55) {
        cambiarPaginaMovil(-1);
    }

}, { passive: true });

// Estado inicial

sincronizarVisorMovil();