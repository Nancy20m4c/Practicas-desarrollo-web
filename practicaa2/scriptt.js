

// Añadimos el método "media" al Array
Array.prototype.media = function () {
  if (this.length === 0) {
    console.warn("El array está vacío. No se puede calcular la media.");
    return NaN;
  }

  // Usamos reduce() para sumar todos los elementos
  const suma = this.reduce((acumulador, valorActual) => {
    if (typeof valorActual !== "number") {
      console.warn(`Valor no numérico encontrado: "${valorActual}". Se ignora.`);
      return acumulador;
    }
    return acumulador + valorActual;
  }, 0);
  // Calculamos la media
  return suma / this.length;
};

//PRUEBAS DE FUNCIONAMIENTO

console.log("=== PRUEBAS DEL MÉTODO media() ===");

// Ejemplo 1: array de números
let numeros = [10, 20, 30, 40, 50];
console.log("Array:", numeros);
console.log("Media:", numeros.media());

// Ejemplo 2: array con valores no numéricos
let mixto = [10, "hola", 20, true, 30];
console.log("Array mixto:", mixto);
console.log("Media:", mixto.media()); 

// Ejemplo 3: array vacío
let vacio = [];
console.log("Array vacío:", vacio);
console.log("Media:", vacio.media());
