/* CARRUSEL */

const imagenes = document.querySelectorAll(".carrusel-imagenes img");

const btnAnterior = document.querySelector(".anterior");

const btnSiguiente = document.querySelector(".siguiente");

let index = 0;

/* MOSTRAR IMAGEN */

function mostrarImagen(i){

    imagenes.forEach((img) => {
        img.classList.remove("active");
    });

    imagenes[i].classList.add("active");

}

/* SIGUIENTE */

function siguienteImagen(){

    index++;

    if(index >= imagenes.length){
        index = 0;
    }

    mostrarImagen(index);

}

/* ANTERIOR */

function anteriorImagen(){

    index--;

    if(index < 0){
        index = imagenes.length - 1;
    }

    mostrarImagen(index);

}

/* BOTONES */

btnSiguiente.addEventListener("click", siguienteImagen);

btnAnterior.addEventListener("click", anteriorImagen);

/* AUTOMÁTICO */

setInterval(siguienteImagen, 3000);

/* FORMULARIO A WHATSAPP */

const formulario = document.querySelector("form");

formulario.addEventListener("submit", (e) => {

    e.preventDefault();

    const nombre =
    formulario.querySelector('input[type="text"]').value;

    const telefono =
    formulario.querySelector('input[type="tel"]').value;

    const fecha =
    formulario.querySelector('input[type="date"]').value;

    const procedimiento =
    formulario.querySelector("select").value;

    const mensaje =
`Hola, quiero agendar una cita.

Nombre: ${nombre}
Teléfono: ${telefono}
Fecha: ${fecha}
Procedimiento: ${procedimiento}`;

    const url =
`https://wa.me/573008075649?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank");

});