/**
 * separa el string ante cada ocurrencia del separador, y agrega al array resultado siempre que pueda
 * transformar al fragmento de string en numero.
 * @param {string} str 
 * @param {string} separador
 * @returns {number[]} array de numeros
 */

function transformarStringEnArrayDeNumeros(str, separador) {
  if (typeof str !== "string" || typeof separador !== "string") {
    return [];
  } else {
    return str
      .split(separador) /* divide el string en partes utilizando el separador por parametro */
      .map((s) => s.trim()) /* quita los espacios */
      .filter((s) => {
        /* comprobamos que s no sea un elemento vacio y que se puede transformar a numero.*/
        if (s !== "" && !Number.isNaN(Number(s))) {
          return true;
          /* si da true el elemento queda en el array */
        } else {
          /* si da false lo descarto. */
          return false;
        }
      })
      .map(Number); /* convierte el string en numero. */
  }
}

/**
 * concatena todos los numeros entre sí, intercalando un separador entre número y número.
 * @param {number[]} arr 
 * @param {string} separador 
 * @returns {string} el nuevo string
 */
function transformarArrayDeNumerosAUnSoloString(arr, separador) {
  /* Verificamos que sea un array. */
  if (!Array.isArray(arr)) {
    /* Si array no es array devuelve vacio. */
    return "";
  }
  /* Utilizando map devolvemos un string con cada dato y separador al lado todo junto */
  return arr.map((item) => String(item)).join(separador);
}

// exportar ambas funciones

module.exports = {
  transformarStringEnArrayDeNumeros,
  transformarArrayDeNumerosAUnSoloString
};
