// 1. Traigo la imagen grande, el titulo y todas las miniaturas
const imagenPrincipal = document.getElementById("imagenPrincipal");
const tituloImagen = document.getElementById("tituloImagen");
const miniaturas = document.querySelectorAll(".miniatura");

// 2. Recorro cada miniatura para escuchar su clic
miniaturas.forEach(function (miniatura) {
  miniatura.addEventListener("click", function () {
    // Busque en documentacion como quitar la clase "activa" de todas antes de ponerla en la elegida
    miniaturas.forEach(function (item) {
      item.classList.remove("activa");
    });

    // Agrego la clase "activa" a la miniatura que acabo de tocar
    miniatura.classList.add("activa");

    // Cambio la foto grande y actualizo el titulo
    imagenPrincipal.src = miniatura.src;
    imagenPrincipal.alt = miniatura.alt;
    tituloImagen.textContent = miniatura.dataset.titulo;
  });
});