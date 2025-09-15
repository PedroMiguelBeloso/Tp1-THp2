/**
 * toma dos arrays de números ordenados y en forma eficiente los combina en uno solo, aún ordenado
 * @param {number[]} arrA un array de números ordenados
 * @param {number[]} arrB otro array de números ordenados
 * @returns {number[]} un nuevo array de números ordenados
 */
function combinarDosArrays(arrA, arrB) {
  /* 1) Declaramos el array auxiliar que vamos a devolver */
  const res = [];
  /* 2) declaramos las variables i y j para recorrere los arrays a y b, ambas 
    inicializadas en 0 */
  let i = 0,
    j = 0;

  while (i < arrA.length && j < arrB.length) {
    const a = arrA[i],
      b = arrB[j];
    if (a === b) {
      /* 1) chequea si 'a' es igual a 'b' */
      if (res.length === 0 || res[res.length - 1] !== a) {
        /* si el array res esta vacio o el numero anterior es distinto a 'a'
        agrego 'a' */
        res.push(a);
      }
      /* si no se cumple simplemente paso a la siguiente
      pos de cada array. */
      i++;
      j++;
    } else if (a < b) {
      /* 2) Chequea si 'a' es menor a 'b' */
      if (res.length === 0 || res[res.length - 1] !== a) {
        /* si el array res esta vacio o el numero anterior es distinto a 'a'
        agrego 'a' */
        res.push(a);
      }
      /* si ya esta existe ese numero avanza una posicion en el array 'a' */
      i++;
    } else {
      // a > b
      /* 3) si 'b' es menor a 'a' */
      if (res.length === 0 || res[res.length - 1] !== b) {
        /* si el array res esta vacio o el numero anterior es distinto a 'b'
        agrego 'b' */
        res.push(b);
      }
      /* si ya esta existe ese numero avanza una posicion en el array 'b' */
      j++;
    }
  }
  /* 4) agregamos los sobrantes a 'a' */
  while (i < arrA.length) {
    const a = arrA[i];
    if (res.length === 0 || res[res.length - 1] !== a) {
      res.push(a);
    } 
    /* Ahora incrimentamos i. */
      i++;
  }

  /* 5) agregamos los sobrantes a 'a' */
  while (j < arrB.length) {
    const b = arrB[j];
    if (res.length === 0 || res[res.length - 1] !== b) {
      res.push(b);
    }
    /* Ahora incrimentamos j. */
      j++;
  }

  return res;
}

/**
 * toma un array de muchos arrays de números ordenados y los combina en uno solo, aún ordenado
 * @param {number[][]} arrs el array de arrays de números que quiero combinar
 * @returns {nuber[]} el nuevo array de números ordenados
 */
function combinarNArrays(arrs) {
/* 1) Verificamos que arrs sea un array y que no esté vacío.
      Si no, devolvemos un array vacío. */
  if (!Array.isArray(arrs) || arrs.length === 0) return [];
  /* 2) Empezamos con el primer array como resultado inicial. */
  let resultado = arrs[0];
  // 3) Recorremos el resto de los arrays, uno por uno. 
  for (let k = 1; k < arrs.length; k++) {
    resultado = combinarDosArrays(resultado, arrs[k]);
  }
  return resultado;
}

// exportar ambas funciones

module.exports = {
  combinarDosArrays,
  combinarNArrays,
};
