//Es un comentario de una sola linea

/* 
Esto es un comentario de varias lineas
 */
//Variables: un espacio en la memoria de la ram para uso del programa

let nombre = 'pepe'

//let: palabra reservada para declarar variables

//funcion para imprimir en consola

console.log(nombre);

//funciones: bloques de codigo que se pueden reutilizar
function name(params) {

}
// 1. Función nativa de JavaScript
function arquero(guantes, ropa) {
    //todo lo que el arquero hace va aca
    console.log("El arquero se pone los guantes")
    console.log("Mi nombre es" + nombre);
}



//se ejecuta la funcion cuando la llamamos
arquero();

// 2. Función con parámetros
// variables 
let numeroUno = 50;
let numeroDos = 30;

function calcular(a, b) {

    // creamos una variable llamada suma
    let suma = a + b;

    //imprimimos el resultado de consola
    console.log('El resultado de la suma es: ' + suma)

    return suma; // opcional, devuelve el resultado de la función 


}

// ejecutamos la funcion calcular 
calcular(numeroUno, numeroDos);

// 3. Funciones de Ventanas 

// 3.1 Función de Alerta 
alert("Ace te volviste una dona, noooooooooooooo")

// 3.2 Función de Confirmación
confirm("¿Lo quieres revivir?")

// 3.3 prompt: introduce datos por teclado 
prompt("¿A que capitulo vas de One Piece")
