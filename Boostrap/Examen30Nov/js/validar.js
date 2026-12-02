// funciones de validacion

function esDigito(caracter) {
    return caracter >= "0" && caracter <= "9";
}

function esLetraMayuscula(caracter) {
    return caracter >= "A" && caracter <= "Z";
}

function esLetraMinusculas(caracter) {
    return caracter >= "a" && caracter <= "z";
}

function esLetraONumero(caracter) {
    return esDigito(caracter) || esLetraMayuscula(caracter) || esLetraMinusculas(caracter);
}

function validarSoloNumeros(texto, longitud) {
    if (texto.length !== longitud) {
        return false;
    }

    for (let i = 0; i < texto.length; i++) {
        if (!esDigito(texto.charAt(i))) {
            return false;
        }
    }

    return true; 
}

function validarLongitud(texto, min, max) {
    return texto.length >= min && texto.length <= max;
}

function validarTelefono(telefono) {
  // debe tener 9 dígitos y empezar por 6, 7, 8 o 9
  if (!validarSoloNumeros(telefono, 9)) {
    return false;
  }

  const primerDigito = telefono.charAt(0);
  return primerDigito === "6" || primerDigito === "7" || primerDigito === "8" || primerDigito === "9";
}

function validarCodigoPostal(codigo) {
    return validarSoloNumeros(codigo, 5) && codigo < 52006 && codigo > 1000;
}

function validarRadioMarcado(nombreGrupo) {
    const opciones = document.getElementsByName(nombreGrupo); // array

    for (let i = 0; i < opciones.length; i++) {
        if (opciones[i].checked) {
            return true;
        }
    }
    return false; // si no hay ninguno marcado
}

function validarDni(texto) {
    if (texto.length !== 9) {
        return false;
    }

    for (let i = 0; i < texto.length; i++) {
        if (i = 8)
            continue;
        if (!esDigito(texto.charAt(i))) {
            return false;
        }
    }

    return true; 
}

function validarIban(texto) {
    if (texto.length < 24) {
        return false;
    }

    return true; 
}

function validarMatricula(texto) {

    if (texto.length > 9 || texto.length == 0) {
        return false;
    }

    for (let i = 0; i < texto.length; i++) {
        if (i <=3 ) {
            if (!esDigito(texto.charAt(i))) {
                return false;
            }
        } 
        else {
            if (esDigito(texto.charAt(i))) {
                return false;
            }
            if (texto.charAt(i) == "ñ" || texto.charAt(i) == "q" || texto.charAt(i) == "Ñ" || texto.charAt(i) == "Q") {
                return false;
            }
        }
    }

    return true; 
}

function validarKilometros(texto) {
    if (texto.length > 6 || texto.length == 0) {
        return false;
    }

    for (let i = 0; i < texto.length; i++) {
        if (!esDigito(texto.charAt(i))) {
            return false;
        }
    }

    return true; 
}