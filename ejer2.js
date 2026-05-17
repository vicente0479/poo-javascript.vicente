function Persona (nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;

    this.saludar = function() {
        return `Hola, soy ${this.nombre}`;
    }
}
const persona1 = new Persona("Luis", 32)
const persona2 = new Persona("Ana",33)
console.log (persona1.nombre);
console.log (persona2.nombre);
console.log(persona1.saludar());
console.log(persona2.saludar())