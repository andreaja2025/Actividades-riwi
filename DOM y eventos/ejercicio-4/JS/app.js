// 1. Traigo el select y la tarjeta desde el HTML
const selectorColor = document.getElementById("selectorColor");
const tarjeta = document.getElementById("tarjeta");

// 2. Escucho cuando el usuario cambia la opcion elegida en el select
selectorColor.addEventListener("change", function () {
  // Leo el valor seleccionado
  const opcion = selectorColor.value;

  // Cambio el color de fondo de la tarjeta segun la opcion elegida
  if (opcion === "azul") {
    tarjeta.style.backgroundColor = "blue";
  } else if (opcion === "verde") {
    tarjeta.style.backgroundColor = "green";
  } else if (opcion === "amarillo") {
    tarjeta.style.backgroundColor = "yellow";
  } else if (opcion === "rosa") {
    tarjeta.style.backgroundColor = "pink";
  } else {
    tarjeta.style.backgroundColor = "white";
  }
});