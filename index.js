console.log("----------------------");
console.log("Trabajo Practico THP 2 Manejo De Archivos Sync");
console.log("Alumno: Beloso Berdun Pedro Miguel");
console.log("Materia: THP 2");
console.log("Docente: Daniel Sanchez");
console.log("Curso: C");
console.log("Fecha de entrega: 17/09/2025");
console.log("----------------------");

console.log("Inicia el tp: ");

const {
  leerArchivoComoString,
  escribirTextoEnArchivo,
} = require("./src/utils/fileUtils");
const {
  transformarStringEnArrayDeNumeros,
  transformarArrayDeNumerosAUnSoloString,
} = require("./src/utils/transformUtils");
const { combinarDosArrays, combinarNArrays } = require("./src/apareo");

module.exports = {
  leerArchivoComoString,
  escribirTextoEnArchivo,
  transformarStringEnArrayDeNumeros,
  transformarArrayDeNumerosAUnSoloString,
  combinarDosArrays,
  combinarNArrays,
};

const path = require("path");
/* lets que voy a usar. */
let numeros1, numeros2, impares, pares;

// leo los 4 archivos a memoria
console.log("1) Prueba leerArchivoComoString:");
try {
  numeros1 = leerArchivoComoString("./in/10NumerosOrdenadosEntre1y50(setA).in");
  numeros2 = leerArchivoComoString("./in/10NumerosOrdenadosEntre1y50(setB).in");
  impares = leerArchivoComoString("./in/imparesOrdenadosEntre1y999.in");
  pares = leerArchivoComoString("./in/paresOrdenadosEntre2y1000.in");

  console.log("----------------------");
  console.log("Archivo 1:", numeros1);
  console.log("----------------------");
  console.log("Archivo 2:", numeros2);
  console.log("----------------------");
  console.log("Impares:", impares);
  console.log("----------------------");
  console.log("Pares:", pares);
  console.log("----------------------");
} catch (err) {
  console.error("Error al leer archivo:", err.message);
}

// preparo los 4 arrays a partir de los archivos leídos
console.log("2) Prueba transformarStringEnArrayDeNumeros:");

const array1 = transformarStringEnArrayDeNumeros(numeros1, ",");
const array2 = transformarStringEnArrayDeNumeros(numeros2, ",");
const array3 = transformarStringEnArrayDeNumeros(impares, ",");
const array4 = transformarStringEnArrayDeNumeros(pares, ",");

console.log("----------------------");
console.log("Array 1:", array1);
console.log("----------------------");
console.log("Array 2:", array2);
console.log("----------------------");
console.log("Array 3:", array3);
console.log("----------------------");
console.log("Array 4:", array4);
console.log("----------------------");

// combino los primeros dos arrays
console.log("----------------------");
console.log("3) Combino los dos primeros Arrays");
const combinado = combinarDosArrays(array1, array2);
console.log("----------------------");
console.log("Array1: ", array1);
console.log("----------------------");
console.log("Array2: ", array2);
console.log("----------------------");
console.log("Combinado", combinado);
console.log("----------------------");

// combino los cuatro arrays
console.log("----------------------");
console.log("4) Combino los cuatro Arrays");
const combinadoCuatro = combinarNArrays([array1, array2, array3, array4]);
console.log("----------------------");
console.log("Los 4 Arrays convinados: ", combinadoCuatro);
console.log("----------------------");

/* el ulitmo punto del tp pide que arranque como npm test, me meti al archivo package.json y 
dentro de "Scripts" indique esto: "test": "node index.js" */
