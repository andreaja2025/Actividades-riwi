// 1. Traigo los elementos del DOM
const inputTarea = document.getElementById("inputTarea");
const selectPrioridad = document.getElementById("selectPrioridad");
const btnAgregar = document.getElementById("btnAgregar");
const aviso = document.getElementById("aviso");
const contadorPendientes = document.getElementById("contadorPendientes");
const mensajeHover = document.getElementById("mensajeHover");
const listaTareas = document.getElementById("listaTareas");

const filtroTodas = document.getElementById("filtroTodas");
const filtroPendientes = document.getElementById("filtroPendientes");
const filtroCompletadas = document.getElementById("filtroCompletadas");

let tareas = [];
let filtroActual = "todas";
let siguienteId = 1;

// Actualiza el contador de tareas no completadas
function actualizarContador() {
  let pendientes = 0;
  for (let i = 0; i < tareas.length; i++) {
    if (!tareas[i].completada) {
      pendientes++;
    }
  }
  contadorPendientes.textContent = pendientes;
}

// Marca elboton de filtro esta activo
function actualizarBotonesFiltro() {
  filtroTodas.classList.remove("filtro-activo");
  filtroPendientes.classList.remove("filtro-activo");
  filtroCompletadas.classList.remove("filtro-activo");

  if (filtroActual === "todas") {
    filtroTodas.classList.add("filtro-activo");
  } else if (filtroActual === "pendientes") {
    filtroPendientes.classList.add("filtro-activo");
  } else if (filtroActual === "completadas") {
    filtroCompletadas.classList.add("filtro-activo");
  }
}

// Dibuja la lista segun el filtro activo y actualiza el contador
function renderizarTareas() {
  listaTareas.innerHTML = "";
  actualizarContador();
  actualizarBotonesFiltro();

  for (let i = 0; i < tareas.length; i++) {
    const tarea = tareas[i];

    if (filtroActual === "pendientes" && tarea.completada) {
      continue;
    }
    if (filtroActual === "completadas" && !tarea.completada) {
      continue;
    }

    const item = document.createElement("li");
    item.className = "tarea-item";
    if (tarea.completada) {
      item.classList.add("tarea-completada");
    }

    const info = document.createElement("div");
    info.className = "tarea-info";

    const nombreSpan = document.createElement("span");
    nombreSpan.className = "tarea-nombre";
    nombreSpan.textContent = tarea.texto;

    const prioridadSpan = document.createElement("span");
    prioridadSpan.className = "prioridad";
    prioridadSpan.textContent = "Prioridad: " + tarea.prioridad;

    info.appendChild(nombreSpan);
    info.appendChild(prioridadSpan);

    const acciones = document.createElement("div");

    const btnCompletar = document.createElement("button");
    btnCompletar.textContent = tarea.completada ? "Completada" : "Completar";
    btnCompletar.addEventListener("click", function () {
      tarea.completada = !tarea.completada;
      renderizarTareas();
    });

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.addEventListener("click", function () {
      tareas = tareas.filter(function (itemTarea) {
        return itemTarea.id !== tarea.id;
      });
      renderizarTareas();
    });

    acciones.appendChild(btnCompletar);
    acciones.appendChild(btnEliminar);

    item.appendChild(info);
    item.appendChild(acciones);

    // Reto extra: mostrar mensaje al pasar el mouse sobre la tarea
    item.addEventListener("mouseenter", function () {
      const estadoTexto = tarea.completada ? "Completada" : "Pendiente";
      mensajeHover.textContent =
        "Tarea: \"" + tarea.texto + "\" | Prioridad: " + tarea.prioridad + " | Estado: " + estadoTexto;
    });

    item.addEventListener("mouseleave", function () {
      mensajeHover.textContent = "Pasa el mouse sobre una tarea para ver su detalle.";
    });

    listaTareas.appendChild(item);
  }
}

// Agregar una nueva tarea
btnAgregar.addEventListener("click", function () {
  const texto = inputTarea.value.trim();
  const prioridad = selectPrioridad.value;

  if (texto === "") {
    aviso.textContent = "Escribe el nombre de la tarea antes de agregar.";
    inputTarea.focus();
    return;
  }

  aviso.textContent = "";

  tareas.push({
    id: siguienteId,
    texto: texto,
    prioridad: prioridad,
    completada: false
  });
  siguienteId++;

  inputTarea.value = "";
  inputTarea.focus();

  renderizarTareas();
});

// Eventos de filtros
filtroTodas.addEventListener("click", function () {
  filtroActual = "todas";
  renderizarTareas();
});

filtroPendientes.addEventListener("click", function () {
  filtroActual = "pendientes";
  renderizarTareas();
});

filtroCompletadas.addEventListener("click", function () {
  filtroActual = "completadas";
  renderizarTareas();
});


renderizarTareas();