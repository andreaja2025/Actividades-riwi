// 1. Traigo los elementos del HTML usando su id
const numeroContador = document.getElementById("numeroContador");
const btnSumar = document.getElementById("btnSumar");
const btnReiniciar = document.getElementById("btnReiniciar");

// 2. Creo una variable para guardar cuántos clics lleva el usuario
let contador = 0;

// 3. Escucho cuando hace clic en "Sumar clic"
btnSumar.addEventListener("click", function () {
  // Aumento el contador en 1
  contador = contador + 1;

  // Muestro el nuevo número en la página
  numeroContador.textContent = contador;

  // Reto extra: si llega a 10 clics, pinto el número de verde
  if (contador >= 10) {
    numeroContador.style.color = "green";
  }
});

// 4. Escucho cuando hace clic en "Reiniciar"
btnReiniciar.addEventListener("click", function () {
  // Vuelvo la variable a cero
  contador = 0;

  // Actualizo el número en pantalla y le devuelvo su color normal
  numeroContador.textContent = contador;
  numeroContador.style.color = "black";
});