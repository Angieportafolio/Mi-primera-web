let clics = 0;

const boton = document.getElementById("boton");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function () {
  clics = clics + 1;
  mensaje.textContent = "Has pulsado el boton  " + clics + " veces, MOTHERFUCKER.";
});