// 1. Traigo el input y el area de resultado desde el HTML
const inputTarea = document.getElementById("inputTarea");
const resultadoTarea = document.getElementById("resultadoTarea");

// 2. Escucho cuando el usuario presiona una tecla dentro del input
inputTarea.addEventListener("keydown", function (evento) {
  // Solo actuo si la tecla presionada es Enter
  if (evento.key === "Enter") {
    const tarea = inputTarea.value.trim();

    // Si escribio algo, muestro el mensaje y limpio el input
    if (tarea !== "") {
      const parrafo = document.createElement("p");
      parrafo.textContent = "Nueva tarea: " + tarea;
      resultadoTarea.appendChild(parrafo);

      // Dejo el input vacio para escribir otra tarea
      inputTarea.value = "";
    }
  }
});