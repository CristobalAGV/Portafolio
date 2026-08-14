// ========================================
// MENSAJE DE BIENVENIDA
// ========================================

window.addEventListener("load", function () {

    console.log(
        "Portafolio de Cristóbal González cargado correctamente."
    );

});



// ========================================
// BOTÓN DE MENSAJE
// ========================================

const botonSaludo =
    document.getElementById("saludo");

const mensaje =
    document.getElementById("mensaje");


botonSaludo.addEventListener("click", function () {

    mensaje.textContent =
        "¡Gracias por visitar mi portafolio! 🚀";

});



// ========================================
// EFECTO EN LAS TARJETAS
// ========================================

const proyectos =
    document.querySelectorAll(".proyecto");


proyectos.forEach(function (proyecto) {

    proyecto.addEventListener(
        "mouseenter",
        function () {

            console.log(
                "Visitando proyecto:",
                proyecto.querySelector("h3").textContent
            );

        }
    );

});



// ========================================
// EFECTO EN HABILIDADES
// ========================================

const habilidades =
    document.querySelectorAll(".habilidad");


habilidades.forEach(function (habilidad) {

    habilidad.addEventListener(
        "click",
        function () {

            const nombre =
                habilidad.querySelector("h3").textContent;

            alert(
                "Habilidad seleccionada: " + nombre
            );

        }
    );

});