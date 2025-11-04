function Ordenador(marca, modelo, ram = 4, discoDuro = 512, pulgadas = 17) {
  if (!marca || !modelo) {
    throw new Error("La marca y el modelo son obligatorios.");
  }

  this.marca = marca;
  this.modelo = modelo;
  this.ram = ram;
  this.discoDuro = discoDuro;
  this.pulgadas = pulgadas;
}

// Método toString para mostrar detalles
Ordenador.prototype.toString = function () {
  return `Ordenador ${this.marca} ${this.modelo} - ${this.ram}GB RAM, ${this.discoDuro}GB disco, ${this.pulgadas}" pantalla`;
};

// Clase hija: Portátil (hereda de Ordenador)

function Portatil(marca, modelo, ram = 4, discoDuro = 512, pulgadas = 12, autonomia = 4) {
  Ordenador.call(this, marca, modelo, ram, discoDuro, pulgadas);
  this.autonomia = autonomia;
}
// Herencia: el prototipo de Portátil hereda de Ordenador
Portatil.prototype = Object.create(Ordenador.prototype);
Portatil.prototype.constructor = Portatil;

Portatil.prototype.toString = function () {
  return `Portátil ${this.marca} ${this.modelo} - ${this.ram}GB RAM, ${this.discoDuro}GB disco, ${this.pulgadas}" pantalla, ${this.autonomia}h de autonomía`;
};

// PRUEBAS DE FUNCIONAMIENTO

console.log("=== PRUEBAS DE ORDENADOR ===");
let pc1 = new Ordenador("HP", "Pavilion");
let pc2 = new Ordenador("Asus", "ProArt", 16, 1024, 27);

console.log(pc1.toString());
console.log(pc2.toString());

console.log("=== PRUEBAS DE PORTÁTIL ===");
let portatil1 = new Portatil("Lenovo", "ThinkPad");
let portatil2 = new Portatil("Apple", "MacBook Air", 8, 512, 13, 10);

console.log(portatil1.toString());
console.log(portatil2.toString());
