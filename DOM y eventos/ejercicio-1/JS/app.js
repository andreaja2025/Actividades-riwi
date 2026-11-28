// 1. Traigo los elementos del HTML usando su id
const inputNombre = document.getElementById("inputNombre");
const btnSaludar = document.getElementById("btnSaludar");
const mensajeSaludo = document.getElementById("mensajeSaludo");

// 2. Escucho cuando la persona hace clic en el botón
btnSaludar.addEventListener("click", function () {
  // Leo lo que escribió el usuario y uso .trim() para quitar espacios vacíos al inicio o final
  const nombre = inputNombre.value.trim();

  // 3. Reviso si está vacío
  if (nombre === "") {
    mensajeSaludo.textContent = "Por favor, escribe tu nombre ants de presionar el botón.";
    mensajeSaludo.style.color = "red";
  } else {
    // Si escribió algo, cambio el texto del párrafo vacío
    mensajeSaludo.textContent = "¡Hola, " + nombre + "! Bienvenidx";
    mensajeSaludo.style.color = "green";

    // Limpio el input para poder probar con otros nombres
    inputNombre.value = "";
  }
});