document.addEventListener("DOMContentLoaded", function() {

const boton = document.getElementById("saludar");
const div = document.getElementById("contenedor");

boton.addEventListener("click", function(event) {
    alert("Hola!");
    event.stopPropagation();
});

div.addEventListener("click", function() {
    alert("Hola! Soy el div");
});

});