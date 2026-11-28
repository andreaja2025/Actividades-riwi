// 1. Traigo los inputs del formulario y los elementos de la tarjeta
const inputNombre = document.getElementById("inputNombre");
const inputProfesion = document.getElementById("inputProfesion");
const inputFoto = document.getElementById("inputFoto");

const fotoPerfil = document.getElementById("fotoPerfil");
const nombreTarjeta = document.getElementById("nombreTarjeta");
const profesionTarjeta = document.getElementById("profesionTarjeta");

// Foto base por si borran el campo o la URL no carga
const fotoInicial = "https://via.placeholder.com/120";

// 2. Actualizo el nombre en vivo; si queda vacio, vuelvo a "Tu nombre"
inputNombre.addEventListener("input", function () {
  const valor = inputNombre.value.trim();

  if (valor === "") {
    nombreTarjeta.textContent = "Tu nombre";
  } else {
    nombreTarjeta.textContent = valor;
  }
});

// 3. Actualizo la profesion en vivo; si queda vacio, vuelvo a "Tu profesión"
inputProfesion.addEventListener("input", function () {
  const valor = inputProfesion.value.trim();

  if (valor === "") {
    profesionTarjeta.textContent = "Tu profesión";
  } else {
    profesionTarjeta.textContent = valor;
  }
});

// 4. Busque en documentacion como cambiar la imagen usando .src
inputFoto.addEventListener("input", function () {
  const url = inputFoto.value.trim();

  if (url === "") {
    fotoPerfil.src = fotoInicial;
  } else {
    fotoPerfil.src = url;
  }
});

// Si escriben una URL a medias o rota, vuelve a la imagen inicial sin romper la tarjeta
fotoPerfil.addEventListener("error", function () {
  fotoPerfil.src = fotoInicial;
});