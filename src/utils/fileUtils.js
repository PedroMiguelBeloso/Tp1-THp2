/**
 * lee y devuelve el contenido de un archivo como texto en 'utf-8'
 * @param {string} ruta relativa al directorio del proyecto
 * @return {string} el texto leído
 */

//1) importamos los modulos que necesitamos
const fs = require("fs"); /* File System para Leer/Escribir archivos */
const path = require("path"); /* utilidades para manejar las rutas. */

function leerArchivoComoString(ruta) {
  /* 1) Chequeo si existe el archivo.*/
  if (!fs.existsSync(ruta)) {
    /*  si no existe devuelve un error.  */
    throw new Error(`leerArchivoComoString: el archivo no existe -> ${ruta}`);
  }
  /*2) Si existe, leo el archivo completo en formato utf-8 y lo devuelvo */
  return fs.readFileSync(ruta, "utf-8");
}

/**
 * escribe el texto en el archivo de la ruta, sólo si tal archivo existe. sino, lanza error.
 * @param {string} ruta relativa al directorio del proyecto
 * @param {string} texto
 */
function escribirTextoEnArchivo(ruta, texto, shouldCreateIfNotExists) {
  /* 1)Obtenemos la direccion padre de la ruta que nos pasen por parametro */
  const dir = path.dirname(ruta);

  /*2)Chequeamos si dir exista, de no existir devolvemos un error. */
  if (!fs.existsSync(dir)) {
    throw new Error(
      `escribirTextoEnArchivo: El directorio no existe -> ${dir}`
    );
  }

  /*3)Verificamos si el archivo ya existe.*/
  const archivoExiste = fs.existsSync(ruta);

  /*4)En el caso de que el archivo NO exista 
    y el ultimo parametro indica que No hay que crearlo,
    lanzamos un error*/

  if (!archivoExiste && !shouldCreateIfNotExists) {
    throw new Error("el archivo no existe");
  }

  /*5)Por ultimo al llegar aca hay dos opciones:
    El archivo existia, con lo cual podemos sobreescribirlo.
    Si no existia el archivo, se crea en la ruta. */
  fs.writeFileSync(ruta, texto, "utf8");
}




// exportar ambas funciones

module.exports = { leerArchivoComoString, escribirTextoEnArchivo };
