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
const fechaIzquierda = document.getElementById("fechaIzquierda");

// PÁGINA DERECHA

const tituloDerecha = document.getElementById("tituloDerecha");
const textoDerecha = document.getElementById("textoDerecha");
const numeroDerecha = document.getElementById("numeroDerecha");
const fechaDerecha = document.getElementById("fechaDerecha");

// BOTONES

const anteriorPagina = document.getElementById("anteriorPagina");
const siguientePagina = document.getElementById("siguientePagina");

// HOJA GIRATORIA

const hojaGiratoria = document.getElementById("hojaGiratoria");

const tituloHojaFrente = document.getElementById("tituloHojaFrente");
const textoHojaFrente = document.getElementById("textoHojaFrente");
const numeroHojaFrente = document.getElementById("numeroHojaFrente");
const fechaHojaFrente = document.getElementById("fechaHojaFrente");

const tituloHojaReverso = document.getElementById("tituloHojaReverso");
const textoHojaReverso = document.getElementById("textoHojaReverso");
const numeroHojaReverso = document.getElementById("numeroHojaReverso");
const fechaHojaReverso = document.getElementById("fechaHojaReverso");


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
        texto: `Oyeeeeeee... 
        Jajajaja, Sabes criaturita esto es algo de lo que te prometí y no es nuestra cuevita pero si un pequeño lugar en donde podre decirte todo lo que no pude, todo lo que me hubiera gustado decirte`,
        fecha: "11/11/2026"
    },

    // PÁGINA 2
    {
        titulo: "Las ganas de tenerte cerca",
        texto: "Con ganas de verte, con ganas de abrazarte, con ganas de mirarte a los ojos, con ganas de estar contigo.",
        fecha: "12/11/2026"
    },

    // PÁGINA 3
    {
        titulo: "Mi belleza favorita",
        texto: "Tantas cosas bonitas que hay en el mundo, pero nada se compara con esos cachetitos y tu linda sonrisa que tienes.",
        fecha: "13/11/2026"
    },
    // PÁGINA 4
    {
        titulo: "Un amor que trasciende el tiempo",
        texto: "No te amaré con el corazón ni con el cerebro, te amaré con el alma, porque el cerebro olvida y el corazón deja de latir, pero mi alma permanecerá para siempre, como mi amor por ti.",
        fecha: "14/11/2026"
    },
    // PÁGINA 5
    {
        titulo: "Un puente entre tu mundo y el mío",
        texto: "Hoy quise sentarme a escribirte con calma, como si esta carta fuera un puente entre tu mundo y el mío. No sé por dónde empezar, porque cuando alguien significa tanto, las palabras parecen quedarse pequeñas. Pero guardarme todo lo que siento sería callar una parte de mi corazón. Hay días en los que apareces en mi mente sin avisar: en medio de una canción, una conversación o incluso en el silencio. Es curioso cómo alguien puede ocupar tanto espacio en el corazón estando tan lejos. A veces imagino cómo sería si la distancia no existiera: caminar contigo sin prisa, hablar de cualquier cosa, reírnos por tonterías y compartir silencios sin sentirnos incómodos. Hay noches en las que te extraño un poco más y pienso en todas las historias que quisiera contarte y en los abrazos que todavía tenemos pendientes. Entonces recuerdo que, cuando alguien realmente importa, la distancia no borra lo que se siente; solo lo pone a prueba. Y yo quiero seguir cuidando esto que siento, sin importar cuánto tiempo pase o cuántos kilómetros nos separen. No sé qué traerá el futuro, cuándo podremos vernos ni cuándo podré mirarte a los ojos para decirte todo esto. Pero hay algo que tengo claro: siempre voy a agradecer el día en que llegaste a mi vida. Porque hay personas que llegan por casualidad, pero terminan quedándose en el corazón como si siempre hubieran pertenecido ahí. Y tú eres exactamente una de esas personas.",
        fecha: "15/11/2026"
    },
    // PÁGINA 6
    {
        titulo: "Te elegiría una y mil veces",
        texto: "Me enamoré de ti aun sabiendo que nuestro amor no iba a ser fácil, sabiendo la distancia que hay entre los dos y lo mucho que te extrañaría. Aun con eso lo hice y lo volvería a hacer una y otra vez si es necesario, porque mi corazón te eligió y te quiere solo a ti.",
        fecha: "16/11/2026"
    },
    // PÁGINA 7
    {
        titulo: "Mi lugar favorito",
        texto: "No hace falta un mapa ni promesas grandiosas, me basta tu risa rompiendo el compás, la forma en que vuelves ligeras las cosas. Eres el abrigo que esquiva el invierno, la pausa bonita después del ruido, el sí que se queda latiendo por dentro, el hogar más tibio que he conocido. Si el mundo se tuerce, si pesa el camino, tu mano me enseña cómo respirar; no sé si te busco o si ya eras destino, solo sé que contigo me quiero quedar.",
        fecha: "17/11/2026"
    },
    // PÁGINA 8
    {
        titulo: "El destino de encontrarte",
        texto: "La vida me llevó hasta ti. Te miro y me doy cuenta de que la vida tenía algo maravilloso reservado para mí, porque entre tantos caminos, tantas personas y tantas casualidades, tuve la fortuna de encontrarte a ti. No sabía cuándo ni cómo llegaría alguien capaz de despertar sentimientos tan profundos en mi corazón, pero hoy entiendo que nada de lo que viví fue en vano, porque cada experiencia, cada tropiezo y cada camino recorrido me fueron acercando hasta ti. Eres esa personita que la vida puso en mi destino para enseñarme que el amor más bonito no siempre se busca, a veces simplemente llega, te abraza el alma y te hace sentir que por fin estás donde siempre quisiste estar. Y si pudiera volver a empezar, elegiría cada camino nuevamente, porque todos valieron la pena si el destino era encontrarte, mirarte a los ojos y descubrir que mi lugar favorito en este mundo siempre será a tu lado. Qué hermoso regalo fue la vida al cruzarme contigo. Te elegiría una y mil veces, mi amor.",
        fecha: "18/11/2026"
    },
    // PÁGINA 9
    {
        titulo: "El verso más hermoso de mi historia",
        texto: "Hoy quisiera recordarte lo mucho que me gusta tu existencia, lo bonito que resulta coincidir contigo y la tranquilidad que encuentro en saber que formas parte de mis días. Si pudiera convertir mis sentimientos en flores, llenaría tu camino de ellas. Si pudiera convertir mis pensamientos en estrellas, escribiría tu nombre en todo el cielo. No sé qué nos depara el mañana, pero deseo que la vida me permita seguir descubriendo la belleza que habita en ti. Porque hay personas que llegan sin hacer ruido y terminan convirtiéndose en el verso más hermoso de nuestra historia.",
        fecha: "19/11/2026"
    },
    // PÁGINA 10
    {
        titulo: "Un refugio para tu corazón",
        texto: "Te digo algo... No llegué a tu vida para hacerte daño. Yo quisiera ser alguien distinto para ti: alguien con quien puedas descansar de tus tristezas. No sé cuánto tiempo nos conceda la vida, pero mientras coincidan nuestros caminos, quisiera que encuentres en mí una razón menos para tenerle miedo al mundo.",
        fecha: "20/11/2026"
    },
    // PÁGINA 11
    {
        titulo: "Si te pasa algo, me pasa a mí",
        texto: `C: Que
U: Si te
I: Pasa algo
D: A mí
T: Se me cae
E: El mundo entero.`,
        fecha: "21/11/2026"
    },
    // PÁGINA 12
    {
        titulo: "Lo que le cuento a la luna",
        texto: "Si tú supieras que cada noche le hablo a la luna de ti, porque no tengo a quién contarle cuánto te extraño, entenderías que mi amor por ti no duerme.",
        fecha: "22/11/2026"
    },
    // PÁGINA 13
    {
        titulo: "Siempre querré lo mejor para ti",
        texto: "Si pudiera decirte ahorita algo sería... que todavía te amo y, aunque me duela que te vayas, deseo de corazón que te vaya bonito en la vida, que cumplas cada uno de tus sueños y que nunca te falten motivos para sonreír. Siempre voy a querer lo mejor para ti.",
        fecha: "23/11/2026"
    },
    // PÁGINA 14
    {
        titulo: "Un secreto que quiero contarte",
        texto: `¿Te cuento un secreto?.
        No tienes idea de lo mucho que me alegra haberte conocido... Me gusta saber de ti, escuchar cómo estuvo tu día y encontrar cualquier excusa para seguir hablando contigo. Y aunque hay muchas cosas que todavía no hemos vivido, hay algo que tengo muy claro: quiero seguir compartiendo momentos contigo, conocerte cada día un poquito más y hacerte sentir lo especial que eres para mí.`,
        fecha: "24/11/2026"
    },
    // PÁGINA 15
    {
        titulo: "Mi obra favorita",
        texto: "En un mundo donde existen millones de cosas dignas de admirar, mi corazón siempre encuentra una razón para mirarte a ti, porque no importa cuántas maravillas tenga enfrente, ninguna consigue despertar en mí lo que provoca tu existencia. Y si el universo fuera un museo lleno de las obras más extraordinarias, recorrería cada rincón solamente para descubrir que mi obra favorita siempre has sido tú, porque hay bellezas que se contemplan con los ojos, pero la tuya se admira con el alma.",
        fecha: "25/11/2026"
    },
    // PÁGINA 16
    {
        titulo: "Un abrazo hasta tus sueños",
        texto: "Cada noche antes de irme a dormir te abrazo a la distancia y le pido a Diosito que te cuide y te proteja siempre.",
        fecha: "26/11/2026"
    },
    // PÁGINA 17
    {
        titulo: "Gracias por coincidir",
        texto: `Muchas gracias por compartir un pedacito de tu vida conmigo, por las pláticas nocturnas, por escucharme y por estar aquí. Gracias por cruzarte en mi camino y permitirme formar parte del tuyo.`,
        fecha: "27/11/2026"
    },
    // PÁGINA 18
    {
        titulo: "No quiero a alguien, te quiero a ti",
        texto: `No quiero un beso, quiero tus besos.
No quiero amor, quiero tu amor.
No quiero a alguien, te quiero a ti.`,
        fecha: "28/11/2026"
    },
    // PÁGINA 19
    {
        titulo: "Un cariño que cruza distancias",
        texto: `Aunque estés lejos, quiero que mi cariño llegue hasta ti, que la luna te cuide esta noche y que sueñes bonito. Porque, sin importar cuántos kilómetros nos separen, siempre habrá un pedacito de mí acompañándote hasta el amanecer.`,
        fecha: "29/11/2026"
    },
    // PÁGINA 20
    {
        titulo: "Mi pensamiento favorito",
        texto: `Que descanses, mi pensamiento favorito. Que la noche te abrace con la misma ternura con la que quisiera abrazarte, que la luna cuide tus sueños y las estrellas iluminen tu descanso.
        Y si antes de dormir piensas en alguien, ojalá sea en mí, aunque sea por un instante, porque yo me iré a dormir imaginando lo bonito que será volver a encontrarte.
Buenas noches, bonita.`,
        fecha: "30/11/2026"
    },
    // PÁGINA 21
    {
        titulo: "Mi única vez",
        texto: `Dicen que solo se ama con tanta intensidad y con toda el alma una vez en la vida. Y si eso es cierto, sé que tú eres esa vez para mí.`,
        fecha: "1/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "El regalo de haberte encontrado",
        texto: `Mi princesa, hay tantas cosas bonitas que quisiera decirte que a veces no encuentro las palabras, porque sé que mereces todo lo hermoso de este mundo.
A veces pienso en aquella vez que nos conocimos y en cómo el destino hizo que nuestros caminos se cruzaran. Llegaste inesperadamente a mi vida y la llenaste de amor, cariño y felicidad. Te convertiste en mi compañera, mi angelito de la guarda y una de las razones por las que quiero ser mejor cada día.
Me hace inmensamente feliz despertar y saber que tengo a mi lado a la persona con la que siempre soñé. A veces basta un mensaje tuyo, unos segundos viendo tu carita o escuchando tu voz para mejorar por completo mi día. No sabes lo afortunado que me siento de tenerte en mi vida.
Gracias por enseñarme tanto, por ayudarme a enfrentar mis problemas y por recordarme que todavía hay cosas hermosas esperándonos. Quiero cuidar este amor y corresponderte cada día, esforzándome por hacerte tan feliz como tú me haces a mí.
Te amo más de lo que las palabras pueden explicar. Amo tu carita, tu sonrisa, tu voz y cada pequeño detalle que te hace ser tú.
Gracias por llegar a mi vida y hacerla mucho más bonita. ¡TE AMOOOO, mi osita!`,
        fecha: "2/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "3/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "4/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "5/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "6/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "7/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "8/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "9/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "10/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "11/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "12/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "13/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "14/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "15/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "16/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "17/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "18/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "19/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "20/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "21/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "22/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "23/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "24/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "25/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "26/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "27/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "28/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "29/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "30/12/2026"
    },
    // PÁGINA 21
    {
        titulo: "",
        texto: ``,
        fecha: "31/12/2026"
    },


];


/* ==========================================
   ESTADO
========================================== */

let paginaActual = 0;
let pasandoHoja = false;


/* ==========================================
   ESCRIBIR EN UNA PÁGINA
========================================== */

function escribirPagina(indice, titulo, texto, numero, fecha) {

    const pagina = paginas[indice];

    titulo.textContent = pagina ? pagina.titulo : "";
    texto.textContent = pagina ? pagina.texto : "";

    numero.textContent = pagina
        ? "Página " + indice
        : "";

    if (fecha) {
        fecha.textContent = pagina?.fecha || "";
    }

}


/* ==========================================
   MOSTRAR LAS DOS PÁGINAS
========================================== */

function mostrarPaginas() {

    escribirPagina(
        paginaActual,
        tituloIzquierda,
        textoIzquierda,
        numeroIzquierda,
        fechaIzquierda
    );

    escribirPagina(
        paginaActual + 1,
        tituloDerecha,
        textoDerecha,
        numeroDerecha,
        fechaDerecha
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

        // CARA FRONTAL
        escribirPagina(
            paginaActual + 1,
            tituloHojaFrente,
            textoHojaFrente,
            numeroHojaFrente,
            fechaHojaFrente
        );

        // CARA TRASERA
        escribirPagina(
            siguienteIndice,
            tituloHojaReverso,
            textoHojaReverso,
            numeroHojaReverso,
            fechaHojaReverso
        );

        // PÁGINA DERECHA
        escribirPagina(
            siguienteIndice + 1,
            tituloDerecha,
            textoDerecha,
            numeroDerecha,
            fechaDerecha
        );

    } else {

        // CARA FRONTAL
        escribirPagina(
            siguienteIndice + 1,
            tituloHojaFrente,
            textoHojaFrente,
            numeroHojaFrente,
            fechaHojaFrente
        );

        // CARA TRASERA
        escribirPagina(
            paginaActual,
            tituloHojaReverso,
            textoHojaReverso,
            numeroHojaReverso,
            fechaHojaReverso
        );

        // PÁGINA IZQUIERDA
        escribirPagina(
            siguienteIndice,
            tituloIzquierda,
            textoIzquierda,
            numeroIzquierda,
            fechaIzquierda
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

portada.addEventListener("keydown", function (event) {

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

window.obtenerPaginasLibro = function () {
    return paginas.map(pagina => ({ ...pagina }));
};


// Actualizar páginas después de cargarlas

window.actualizarPaginasLibro = function (nuevasPaginas) {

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

    // FECHA
    const fecha = document.createElement("div");
    fecha.className = "fecha-movil";
    fecha.textContent = pagina?.fecha || "";

    // TÍTULO
    const titulo = document.createElement("h2");
    titulo.textContent = pagina?.titulo || "";

    // ADORNO
    const adorno = document.createElement("p");
    adorno.textContent = "✦ ❦ ✦";

    // TEXTO
    const texto = document.createElement("p");
    texto.textContent = pagina?.texto || "";

    // NÚMERO DE PÁGINA
    const numero = document.createElement("div");
    numero.className = "numero-movil";
    numero.textContent = `Página ${indice}`;

    contenedor.append(
        fecha,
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

siguientePagina.addEventListener("click", function (event) {

    if (!pantallaMovil.matches) return;

    event.stopImmediatePropagation();

    cambiarPaginaMovil(1);

}, true);

anteriorPagina.addEventListener("click", function (event) {

    if (!pantallaMovil.matches) return;

    event.stopImmediatePropagation();

    cambiarPaginaMovil(-1);

}, true);

// Deslizar con el dedo

let inicioX = 0;
let inicioY = 0;

visorMovil.addEventListener("touchstart", function (event) {

    if (event.touches.length !== 1) return;

    inicioX = event.touches[0].clientX;
    inicioY = event.touches[0].clientY;

}, { passive: true });

visorMovil.addEventListener("touchend", function (event) {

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