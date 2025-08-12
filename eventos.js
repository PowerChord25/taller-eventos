document.addEventListener("DOMContentLoaded", function() {

const boton = document.getElementById("saludar");
const div = document.getElementById("contenedor");

boton.addEventListener("click", function() {
    alert("Hola!");
});

div.addEventListener("click", function() {
    alert("Hola! Soy el div");
});

});