// 1. Traigo el formulario, los inputs, los textos de error y el mensaje de exito
const formulario = document.getElementById("formularioRegistro");
const inputNombre = document.getElementById("inputNombre");
const inputCorreo = document.getElementById("inputCorreo");
const inputEdad = document.getElementById("inputEdad");

const errorNombre = document.getElementById("errorNombre");
const errorCorreo = document.getElementById("errorCorreo");
const errorEdad = document.getElementById("errorEdad");
const mensajeExito = document.getElementById("mensajeExito");

// 2. Escucho el envio del formulario con "submit"
formulario.addEventListener("submit", function (evento) {
  // Busque en documentacion como evitar que la pagina se recargue al enviar
  evento.preventDefault();

  // Limpio mensajes anteriores antes de volver a revisar
  errorNombre.textContent = "";
  errorCorreo.textContent = "";
  errorEdad.textContent = "";
  mensajeExito.textContent = "";

  const nombre = inputNombre.value.trim();
  const correo = inputCorreo.value.trim();
  const edad = Number(inputEdad.value);

  let todoValido = true;

  // Regla 1: el nombre no puede estar vacio
  if (nombre === "") {
    errorNombre.textContent = "Escribe tu nombre.";
    todoValido = false;
  }

  // Regla 2: el correo no puede estar vacio y debe incluir "@"
  if (correo === "") {
    errorCorreo.textContent = "Escribe tu correo.";
    todoValido = false;
  } else if (!correo.includes("@")) {
    errorCorreo.textContent = "Escribe un correo válido";
    todoValido = false;
  }

  // Regla 3: la edad no puede estar vacia y debe ser mayor o igual a 18
  if (inputEdad.value.trim() === "" || isNaN(edad)) {
    errorEdad.textContent = "Escribe tu edad.";
    todoValido = false;
  } else if (edad < 18) {
    errorEdad.textContent = "Debes tener 18 años o más.";
    todoValido = false;
  }

  // Si todo esta correcto, muestro el mensaje de exito
  if (todoValido) {
    mensajeExito.textContent = "Registro completado correctamente";
  }
});