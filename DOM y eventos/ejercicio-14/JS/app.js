// 1. Traigo los elementos del HTML
const inputPresupuesto = document.getElementById("inputPresupuesto");
const inputNombreGasto = document.getElementById("inputNombreGasto");
const inputValorGasto = document.getElementById("inputValorGasto");
const btnAgregarGasto = document.getElementById("btnAgregarGasto");
const aviso = document.getElementById("aviso");

const textoPresupuesto = document.getElementById("textoPresupuesto");
const textoGastado = document.getElementById("textoGastado");
const textoRestante = document.getElementById("textoRestante");
const alertaPresupuesto = document.getElementById("alertaPresupuesto");
const listaGastos = document.getElementById("listaGastos");

// Guardo los gastos en un arreglo para sumar todo
const gastos = [];

// Funcion para calcular y mostrar el resumen cada vez que cambia algo
function actualizarResumen() {
  const presupuesto = Number(inputPresupuesto.value) || 0;

  let totalGastado = 0;
  for (let i = 0; i < gastos.length; i++) {
    totalGastado = totalGastado + gastos[i].valor;
  }

  const restante = presupuesto - totalGastado;

  textoPresupuesto.textContent = presupuesto;
  textoGastado.textContent = totalGastado;
  textoRestante.textContent = restante;

  // Reto extra: si el dinero restante es negativo, pintar de rojo y avisar
  if (restante < 0) {
    textoRestante.classList.add("negativo");
    alertaPresupuesto.classList.add("negativo");
    alertaPresupuesto.textContent = "Has superado tu presupuesto";
  } else {
    textoRestante.classList.remove("negativo");
    alertaPresupuesto.classList.remove("negativo");
    alertaPresupuesto.textContent = "";
  }
}

// 2. Si el usuario cambia el presupuesto inicial, actualizo el resumen
inputPresupuesto.addEventListener("input", function () {
  actualizarResumen();
});

// 3. Al hacer clic en Agregar gasto, valido y agrego a la lista
btnAgregarGasto.addEventListener("click", function () {
  const nombre = inputNombreGasto.value.trim();
  const valorTexto = inputValorGasto.value.trim();
  const valor = Number(valorTexto);

  if (nombre === "") {
    aviso.textContent = "Escribe el nombre del gasto.";
    inputNombreGasto.focus();
    return;
  }

  if (valorTexto === "" || isNaN(valor) || valor <= 0) {
    aviso.textContent = "Escribe un valor válido mayor que 0.";
    inputValorGasto.focus();
    return;
  }

  aviso.textContent = "";

  // Guardo el gasto y lo muestro en la lista <ul>
  gastos.push({ nombre: nombre, valor: valor });

  const item = document.createElement("li");
  item.textContent = nombre + " - " + valor;
  listaGastos.appendChild(item);

  // Limpio los campos de gasto y dejo el cursor listo
  inputNombreGasto.value = "";
  inputValorGasto.value = "";
  inputNombreGasto.focus();

  actualizarResumen();
});

// Muestro valores iniciales en 0 al cargar la pagina
actualizarResumen();