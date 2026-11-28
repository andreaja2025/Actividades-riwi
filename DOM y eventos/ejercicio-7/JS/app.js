// 1. Traigo el input de contrasena y el parrafo de ayuda
const inputPassword = document.getElementById("inputPassword");
const mensajeAyuda = document.getElementById("mensajeAyuda");

// 2. Uso el evento "input" porque cambia cada vez que escribo o borro
inputPassword.addEventListener("input", function () {
  // Busque en documentacion como contar caracteres y use .length
  const longitud = inputPassword.value.length;

  // Si borro todo y queda vacio, limpio el mensaje
  if (longitud === 0) {
    mensajeAyuda.textContent = "";
    mensajeAyuda.style.color = "black";
  } else if (longitud < 6) {
    // Menos de 6 caracteres: corta (rojo)
    mensajeAyuda.textContent = "Contraseña muy corta";
    mensajeAyuda.style.color = "red";
  } else if (longitud <= 9) {
    // Entre 6 y 9 caracteres: aceptable (amarillo)
    mensajeAyuda.textContent = "Contraseña aceptable";
    mensajeAyuda.style.color = "yellow";
  } else {
    // 10 o mas caracteres: fuerte (verde)
    mensajeAyuda.textContent = "Contraseña fuerte";
    mensajeAyuda.style.color = "green";
  }
});