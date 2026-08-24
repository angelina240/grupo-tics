const {esMayorDeEdad} = require('../src/index.js');
console.log("Iniciando pruebas unitarias");

let prueba1 = esMayorDeEdad(20);

let prueba2 = esMayorDeEdad(17);

let prueba3 = esMayorDeEdad(18);


if (prueba1 === true && prueba2 === false) {
    console.log("Pruebas unitarias completadas con éxito.");
    process.exit(0);
} else {
    console.error("ERROR: Una o más pruebas fallaron");
    process.exit(1);
}
