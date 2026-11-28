// 1. Traigo los elementos del HTML por su id
const inputProducto = document.getElementById("inputProducto");
const btnAgregar = document.getElementById("btnAgregar");
const aviso = document.getElementById("aviso");
const listaCompras = document.getElementById("listaCompras");

// 2. Escucho cuando hacen clic en el boton Agregar
btnAgregar.addEventListener("click", function () {
  // Busque en documentacion .trim() para evitar textos con solo espacios
  const producto = inputProducto.value.trim();

  // Si esta vacio, muestro el aviso en la pagina y no agrego nada
  if (producto === "") {
    aviso.textContent = "Escribe un producto antes de agregar.";
    inputProducto.focus();
    return;
  }

  // Limpio cualquier aviso anterior
  aviso.textContent = "";

  // Creo un elemento de lista (li) y le pongo el texto del producto
  const nuevoElemento = document.createElement("li");
  nuevoElemento.textContent = producto;

  // Lo agrego al final de la lista sin borrar los anteriores
  listaCompras.appendChild(nuevoElemento);

  // Limpio el input y dejo el cursor listo para otro producto
  inputProducto.value = "";
  inputProducto.focus();
});