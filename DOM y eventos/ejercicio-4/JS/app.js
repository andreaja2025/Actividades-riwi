// 1. Traigo el boton y el parrafo desde el HTML
const btnAlternar = document.getElementById("btnAlternar");
const mensajeSecreto = document.getElementById("mensajeSecreto");

// 2. Escucho cuando hacen clic en el boton
btnAlternar.addEventListener("click", function () {
  // Si el mensaje esta oculto (display none), lo vuelvo a mostrar
  if (mensajeSecreto.style.display === "none") {
    mensajeSecreto.style.display = "block";
    btnAlternar.textContent = "Ocultar";
  } else {
    // Si esta visible, lo escondo y cambio el texto del boton
    mensajeSecreto.style.display = "none";
    btnAlternar.textContent = "Mostrar";
  }
});