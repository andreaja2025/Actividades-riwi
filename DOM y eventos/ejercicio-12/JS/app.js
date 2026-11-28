// 1. Traigo el input, el boton, el aviso y el contenedor de resultados
const inputNumero = document.getElementById("inputNumero");
const btnGenerar = document.getElementById("btnGenerar");
const aviso = document.getElementById("aviso");
const contenedorTabla = document.getElementById("contenedorTabla");

// 2. Escucho el clic en Generar tabla
btnGenerar.addEventListener("click", function () {
  const textoIngresado = inputNumero.value.trim();
  const numero = Number(textoIngresado);

  // Confirmo que el usuario escribio un numero valido
  if (textoIngresado === "" || isNaN(numero)) {
    aviso.textContent = "Por favor escribe un número válido.";
    contenedorTabla.innerHTML = "";
    return;
  }

  // Limpio avisos y borro la tabla anterior para que no quede la del numero previo
  aviso.textContent = "";
  contenedorTabla.innerHTML = "";

  // Busque en documentacion como crear una tabla con filas y columnas desde JS
  const tabla = document.createElement("table");
  const cuerpoTabla = document.createElement("tbody");

  for (let i = 1; i <= 10; i++) {
    const fila = document.createElement("tr");

    const celdaOperacion = document.createElement("td");
    celdaOperacion.textContent = numero + " × " + i;

    const celdaIgual = document.createElement("td");
    celdaIgual.textContent = "=";

    const celdaResultado = document.createElement("td");
    celdaResultado.textContent = numero * i;

    fila.appendChild(celdaOperacion);
    fila.appendChild(celdaIgual);
    fila.appendChild(celdaResultado);

    cuerpoTabla.appendChild(fila);
  }

  tabla.appendChild(cuerpoTabla);
  contenedorTabla.appendChild(tabla);
});