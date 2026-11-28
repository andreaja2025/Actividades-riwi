// 1. Traigo los circulos, los botones y el parrafo de estado
const luzRoja = document.getElementById("luzRoja");
const luzAmarilla = document.getElementById("luzAmarilla");
const luzVerde = document.getElementById("luzVerde");

const btnRojo = document.getElementById("btnRojo");
const btnAmarillo = document.getElementById("btnAmarillo");
const btnVerde = document.getElementById("btnVerde");

const mensajeEstado = document.getElementById("mensajeEstado");

// Funcion para apagar todas las luces antes de encender una
function apagarLuces() {
  luzRoja.classList.remove("activa");
  luzAmarilla.classList.remove("activa");
  luzVerde.classList.remove("activa");
}

// 2. Al presionar Rojo, apago las demas y enciendo solo la roja
btnRojo.addEventListener("click", function () {
  apagarLuces();
  luzRoja.classList.add("activa");
  mensajeEstado.textContent = "Detente";
});

// 3. Al presionar Amarillo, apago las demas y enciendo solo la amarilla
btnAmarillo.addEventListener("click", function () {
  apagarLuces();
  luzAmarilla.classList.add("activa");
  mensajeEstado.textContent = "Precaución";
});

// 4. Al presionar Verde, apago las demas y enciendo solo la verde
btnVerde.addEventListener("click", function () {
  apagarLuces();
  luzVerde.classList.add("activa");
  mensajeEstado.textContent = "Puedes avanzar";
});