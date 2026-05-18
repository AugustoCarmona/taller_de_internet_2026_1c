const contador = document.querySelector("#contador");
const botonSumar = document.querySelector("#sumar");
const botonReiniciar = document.querySelector("#reiniciar");

let clicks = 0;

botonSumar.addEventListener("click", () => {
  clicks = clicks + 1;
  contador.textContent = clicks;
});

botonReiniciar.addEventListener("click", () => {
  clicks = 0;
  contador.textContent = clicks;
});
