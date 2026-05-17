class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }

    hacerSonido() {
        return "Hace un sonido genérico";
    }
}

class Perro extends Animal {
    constructor(nombre, raza) {
        super(nombre);
        this.raza = raza; 
    }

   
    ladrar() {
        return "¡Guau! ¡Guau!";
    }
}


const miPerro = new Perro("Rocco", "Golden Retriever");


console.log("Nombre del perro: " + miPerro.nombre);
console.log("Raza del perro: " + miPerro.raza);
console.log("Sonido heredado: " + miPerro.hacerSonido());
console.log("Método propio: " + miPerro.ladrar());