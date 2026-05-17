
class Animal {
    constructor(nombre) {
        this.nombre = nombre; // Propiedad
    }

   
    hacerSonido() {
        return "Hace un sonido genérico";
    }
}


const animal1 = new Animal("Firulais");
const animal2 = new Animal("Michi");


console.log("El primer animal se llama: " + animal1.nombre);
console.log(animal1.nombre + " dice: " + animal1.hacerSonido());


console.log("El segundo animal se llama: " + animal2.nombre);
console.log(animal2.nombre + " dice: " + animal2.hacerSonido());