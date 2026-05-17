// 1. Creamos la función constructora (el molde)
function Persona(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
}

// 2. Agregamos el método caminar al prototipo (la habilidad compartida)
Persona.prototype.caminar = function() {
    return "Estoy caminando";
}

// 3. Creamos dos personas específicas usando el molde
const persona1 = new Persona("Lucas", 25);
const persona2 = new Persona("Sofía", 30);

// 4. Ejecutamos el método y mostramos sus nombres en la consola
console.log(persona1.nombre + " dice: " + persona1.caminar());
console.log(persona2.nombre + " dice: " + persona2.caminar());