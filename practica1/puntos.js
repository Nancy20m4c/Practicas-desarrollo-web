function Punto(x, y) {
  // Validación de parámetros: si no son números → poner 0
  this.x = typeof x === "number" ? x : 0;
  this.y = typeof y === "number" ? y : 0;

  // Método para cambiar las coordenadas
  this.cambiar = function (nuevoX, nuevoY) {
    this.x = typeof nuevoX === "number" ? nuevoX : 0;
    this.y = typeof nuevoY === "number" ? nuevoY : 0;
  };

  // Método para devolver una copia del punto
  this.copia = function () {
    return new Punto(this.x, this.y);
  };

  // Método para sumar con otro punto y devolver un nuevo punto
  this.suma = function (otroPunto) {
    if (!(otroPunto instanceof Punto)) {
      console.error("El argumento debe ser un objeto Punto");
      return null;
    }
    return new Punto(this.x + otroPunto.x, this.y + otroPunto.y);
  };
}

// PRUEBAS DE FUNCIONAMIENTO


// Crear puntos
let p1 = new Punto(3, 4);
console.log("Punto 1:", p1);

let p2 = new Punto(5, 7);
console.log("Punto 2:", p2);

// Prueba de validación (no numérico → 0)
let p3 = new Punto("a", null);
console.log("Punto 3 (validación):", p3);

// Cambiar coordenadas
p1.cambiar(10, 20);
console.log("Punto 1 después de cambiar:", p1);

// Copia del punto
let copiaP1 = p1.copia();
console.log("Copia de Punto 1:", copiaP1);

// Suma de puntos
let sumaP = p1.suma(p2);
console.log("Suma de Punto 1 y Punto 2:", sumaP);

// Intento de suma con un argumento incorrecto
let sumaErronea = p1.suma({ x: 1, y: 2 });