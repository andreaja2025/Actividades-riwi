// 1. llamo al campo de texto y el párrafo donde mostraré la vista previa
const campoTexto = document.getElementById("campoTexto");
const vistaPrevia = document.getElementById("vistaPrevia");

// 2. Uso el evento "input" (dispara cada vez que escribo o borro algo)
campoTexto.addEventListener("input", function () {
  // Copio exactamente lo que hay en el textarea hacia el párrafo de abajo
  vistaPrevia.textContent = campoTexto.value;
});