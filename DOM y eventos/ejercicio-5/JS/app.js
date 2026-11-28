// 1. Traigo el input, el boton y la lista desde el HTML
const campoElemento = document.getElementById("campoElemento");
const btnAgregar = document.getElementById("btnAgregar");
const listaElementos = document.getElementById("listaElementos");

// 2. Escucho cuando hacen clic en el boton "Agregar"
btnAgregar.addEventListener("click", function () {
  // Tomo lo que escribio el usuario y quito espacios sobrantes al inicio o final
  const texto = campoElemento.value.trim();

  // Solo agrego si escribio algo real
  if (texto !== "") {
    // Creo un nuevo elemento de lista (li)
    const nuevoItem = document.createElement("li");
    nuevoItem.textContent = texto;

    // Agrego el nuevo li dentro de la lista ul
    listaElementos.appendChild(nuevoItem);

    // Limpio el input para poder escribir otro elemento
    campoElemento.value = "";
    campoElemento.focus();
  }
});