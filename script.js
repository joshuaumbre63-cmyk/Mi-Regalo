// =========================================
// UNIVERSO ROMÁNTICO
// PARTE 1
// Estrellas - Partículas - Preparación
// =========================================


// =========================================
// ESTRELLAS
// =========================================

const estrellas = document.getElementById("estrellas");

for(let i = 0; i < 200; i++){

    const estrella = document.createElement("div");

    estrella.className = "estrella";

    estrella.style.left = Math.random()*100 + "%";

    estrella.style.top = Math.random()*100 + "%";

    estrella.style.animationDelay =
    Math.random()*5 + "s";

    estrella.style.animationDuration =
    (2 + Math.random()*3) + "s";

    estrellas.appendChild(estrella);

}


// =========================================
// PARTÍCULAS DEL ESPACIO
// =========================================

const particulas = document.getElementById("particulas");

for(let i = 0; i < 120; i++){

    const p = document.createElement("div");

    p.className = "particula";

    p.style.left = Math.random()*100 + "%";

    p.style.top = Math.random()*100 + "%";

    p.style.animationDelay =
    Math.random()*6 + "s";

    p.style.animationDuration =
    (3 + Math.random()*4) + "s";

    particulas.appendChild(p);

}


// =========================================
// ESCENARIO DEL CORAZÓN
// =========================================

const escenario =
document.getElementById("escenario-corazon");

const mensaje =
document.getElementById("mensaje");

const puntos = [];

const TOTAL_PARTICULAS = 320;


// =========================================
// CREAR LAS PARTÍCULAS DEL CORAZÓN
// =========================================

for(let i = 0; i < TOTAL_PARTICULAS; i++){

    const punto = document.createElement("div");

    punto.className = "punto";

    punto.style.left =
    Math.random()*520 + "px";

    punto.style.top =
    Math.random()*520 + "px";

    escenario.appendChild(punto);

    puntos.push(punto);

}

// =========================================
// PARTE 2
// FORMACIÓN DEL CORAZÓN
// =========================================


// Esperar 2 segundos antes de comenzar
setTimeout(iniciarCorazon,2000);


function iniciarCorazon(){

    for(let i = 0; i < TOTAL_PARTICULAS; i++){

        const t = (Math.PI * 2 / TOTAL_PARTICULAS) * i;

        // Ecuación del corazón
        const x =
        16 * Math.pow(Math.sin(t),3);

        const y =
        13*Math.cos(t)
        -5*Math.cos(2*t)
        -2*Math.cos(3*t)
        -Math.cos(4*t);

        const escala = 11;

        const destinoX = 260 + (x * escala);

        const destinoY = 260 - (y * escala);

        const punto = puntos[i];

        // Posición inicial aleatoria
        punto.style.left =
        Math.random()*520 + "px";

        punto.style.top =
        Math.random()*520 + "px";

        punto.style.opacity = "0";

        punto.style.transform = "scale(.2)";

        // Cada punto llega con un pequeño retraso
        setTimeout(()=>{

            punto.style.transition =
            "all 2s cubic-bezier(.22,1,.36,1)";

            punto.style.left =
            destinoX + "px";

            punto.style.top =
            destinoY + "px";

            punto.style.opacity = "1";

            punto.style.transform =
            "scale(1)";

        }, i * 10);

    }

    // Cuando termine la formación...
    setTimeout(()=>{

        iniciarLatido();

        escribirFrase();

    },5000);

}



// =========================================
// LATIDO DEL CORAZÓN
// =========================================

function iniciarLatido(){

    escenario.style.animation =
    "latido 2s ease-in-out infinite";

}

// =========================================
// PARTE 3
// MENSAJE + ESTRELLA FUGAZ
// =========================================


//==============================
// FRASE PERSONALIZABLE
//==============================

const frase =
"FELIZ DIA DE LA NOVIA PESHOSHA 🐨♦️💞";


//==============================
// ESCRIBIR FRASE
//==============================

function escribirFrase(){

    mensaje.innerHTML = "";

    mensaje.style.opacity = "1";

    let i = 0;

    const velocidad = 80;

    const escribir = setInterval(()=>{

        mensaje.innerHTML += frase.charAt(i);

        i++;

        if(i >= frase.length){

            clearInterval(escribir);

            // Sale una estrella inmediatamente
            estrellaFugaz();

            // Después sigue saliendo una cada 8 segundos
            setInterval(estrellaFugaz,8000);

        }

    },velocidad);

}

//==============================
// ESTRELLA FUGAZ
//==============================

function estrellaFugaz(){

    const estrella =
    document.getElementById("estrella-fugaz");

    estrella.getAnimations().forEach(anim => anim.cancel());

    estrella.style.left =
    (70 + Math.random()*25) + "%";

    estrella.style.top =
    (5 + Math.random()*20) + "%";

    estrella.style.opacity = "1";

    estrella.animate(

    [

        {

            transform:"translate(0px,0px)",

            opacity:1

        },

        {

            transform:"translate(-600px,350px)",

            opacity:0

        }

    ],

    {

        duration:
        1500 + Math.random()*1500,

        easing:"ease-out",

        fill:"forwards"

    }

    );

}