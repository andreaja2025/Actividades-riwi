// 1. Traigo los inputs, el boton y el parrafo del resultado
const pesoInput = document.getElementById("pesoInput");
const estaturaInput = document.getElementById("estaturaInput");
const btnCalcular = document.getElementById("btnCalcular");
const resultadoImc = document.getElementById("resultadoImc");

// 2. Escucho cuando hacen clic en Calcular IMC
btnCalcular.addEventListener("click", function () {
  // Busque en documentacion como pasar el texto del input a numero decimal
  const peso = parseFloat(pesoInput.value);
  const estatura = parseFloat(estaturaInput.value);

  // Reviso si falta el peso o si no es un numero valido mayor que 0
  if (isNaN(peso) || peso <= 0) {
    resultadoImc.style.color = "black";
    resultadoImc.textContent = "Por favor escribe un peso valido en kilogramos.";
    return;
  }

  // Reviso si falta la estatura o si no es un numero valido mayor que 0
  if (isNaN(estatura) || estatura <= 0) {
    resultadoImc.style.color = "black";
    resultadoImc.textContent = "Por favor escribe una estatura valida en metros.";
    return;
  }

  // Calculo el IMC usando la formula indicada
  const imc = peso / (estatura * estatura);

  // Use .toFixed(2) que vi en documentacion para dejar 2 decimales como 22.86
  const imcRedondeado = imc.toFixed(2);
  resultadoImc.textContent = "Tu IMC es " + imcRedondeado;

  // Reto extra: cambio el color segun rangos sencillos (ajusta segun los de tu clase)
  if (imc < 18.5) {
    resultadoImc.style.color = "blue";
  } else if (imc < 25) {
    resultadoImc.style.color = "green";
  } else if (imc < 30) {
    resultadoImc.style.color = "darkorange";
  } else {
    resultadoImc.style.color = "crimson";
  }
});