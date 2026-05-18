const nombre = "Sofia";
let edad = 19;
const esMayorDeEdad = edad >= 18;

console.log(`Hola, ${nombre}.`);
console.log(`Edad: ${edad}`);

if (esMayorDeEdad) {
  console.log("Puede inscribirse al proyecto integrador.");
} else {
  console.log("Necesita autorizacion para inscribirse.");
}
