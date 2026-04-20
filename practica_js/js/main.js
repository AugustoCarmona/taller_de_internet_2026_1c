// 1- 
// alert("hola mundo");

// 2- 
// console.log(dni);

// if (dni in validos) {
//     console.log("dni valido");
// }

// 3- 
// let validos = ['48135178', '48111111']; // array (como una lista en Python)

// let dni = prompt("ingrese su dni: "); // string

// let i = 0

// for (let i = 0; i < 2; i = i + 1) { // iterar nuestro array para comparar sus valores con los valores ingresados por el usuario
//     if (dni == validos[i]) { // si estamos en la iteracion 0, vamos a ir a comparar con el valor 0 dentro del array
//         console.log("dni valido")
//     } else {
//         console.error("el dato ingresado por el usuario no es valido")
//     }
// }

// 4- 
// if (true) {
//     let nombre = 'sofia'; // console.log(nombre);
//     var apellido = 'pijoan'; // console.log(apellido);
// }

// 5- 
// const credencial = 'irina12345';

// let usuario = 'sofiapijoan';

// 6-
// let nombre = "sofia";
// console.log(`hola ${nombre}`);

/*
* 7-
* Necesitamos programar un algoritmo que reciba con un prompt del usuario un número, verifique que sea número
* y luego responda con alert
*
* Con las siguientes condiciones:
*
* 1- Si el número es múltiplo de tres: escribir por consola "Fizz"
* 2- Si el número es múltiplo de cinco: escribir por consola "Buzz"
* 3- Si el número es múltiplo de tres y cinco a la vez: escribir por consola "FizzBuzz"
*
* Nota: Para todos los demás números decir al usuario su número no es FizzBuzz.
* Nota 2: No mostrar todos los números, solo el número ingresado por el usuario, fizz, buzz o fizzbuzz según corresponda.
* pistas:
*   let respuesta = number(prompt("esto es un prompt"));
*   console.log(respuesta/2);
*/
let numero = Number(prompt("ingrese un numero: "));

if (numero % 3 == 0 && numero % 5 == 0) {
    alert("fizzbuzz")
}  else if (numero % 5 == 0) {
     alert("buzz")
} else if (numero % 3 == 0) {
    alert("fizz")
} else {
    alert("el numero ingresado no es ni fizz ni buzz :(");
}