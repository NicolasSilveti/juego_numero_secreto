let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

// Confeti
function lanzarConfeti() {
    const container = document.getElementById('confeti-container');
    for (let i = 0; i < 50; i++) {
        const confeti = document.createElement('div');
        confeti.classList.add('confeti');
        confeti.style.left = Math.random() * window.innerWidth + 'px';
        confeti.style.backgroundColor = `hsl(${Math.random()*360}, 100%, 50%)`;
        container.appendChild(confeti);
        setTimeout(() => confeti.remove(), 3000);
    }
}

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    let mensaje = document.querySelector('p');

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `🎉 ¡Acertaste el número en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'}!`);
        mensaje.classList.add('acierto-anim');
        lanzarConfeti();
        setTimeout(() => mensaje.classList.remove('acierto-anim'), 1000);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor');
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los números posibles');
    } else {
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del número secreto!');
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}

function seleccionarDificultad(dificultad) {
    if (dificultad === 'facil') numeroMaximo = 50;
    else if (dificultad === 'medio') numeroMaximo = 100;
    else if (dificultad === 'dificil') numeroMaximo = 200;

    listaNumerosSorteados = [];
    reiniciarJuego();
}

condicionesIniciales();

// Seleccionamos elementos
const input = document.querySelector('.container__input');
const boton = document.querySelector('.container__boton');

// Escuchamos la tecla en el input
input.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {  // Si la tecla presionada es Enter
    boton.click();             // Simulamos el click del botón
  }
});
