function esMayorDeEdad(edad){
    if(edad >= 18){
        console.log("Edad ingresada:", edad, "-> Acceso permitido: Es mayor de edad.");
        return true;
    } else {
        console.log("Edad ingresada:", edad, "-> Acceso denegado: Es menor de edad.");
        return false;
    }
}

module.exports = {esMayorDeEdad};