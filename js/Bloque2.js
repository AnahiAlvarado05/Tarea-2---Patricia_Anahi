// 1. Contar caracteres en nombres de varios empleados

function contarcaracteress(empleados){
    for (let i = 0; i < empleados.length; i++){
        console.log(empleados[i].nombre + ` tiene ` + empleados[i].nombre.length + ` caracteres.`);
    }
}

// contarcaracteress(empleados);


// 2. Contar vocales en nombres de empleados

function contarvocales(empleado){
    for (let i = 0; i < producto.length; i++){
            console.log(contarapariciones(nombre, vocal, precio));
    }
}

// contarvocales(empleado);



// 3. Invertir los nombres de empleados

function invertirnombres(empleados){
    //sirve para recorrer a todos los empleados; se realiza esto porque no solo se invierte el nombre de un empleado
    for (let i=0; i < empleados.length; i++){
        let nombre= empleados[i].nombre;
        let nombreinvertido= " ";

    //sirve para invertir la letra de cada empleado
        long= nombre.length-1;
        for (let j=long; j>=0; j--){
            nombreinvertido += nombre[j];   
        }
        console.log(nombreinvertido);
    }
}
// invertirnombres(empleados);



// 4. Comparar longitudes de ciudades de residencia

function compararlongitudes(empleados){
   let ciudadMasLarga = empleados[0].ciudad;

    for (let i = 1; i < empleados.length; i++) {
        if (empleados[i].ciudad.length > ciudadMasLarga.length) {
            ciudadMasLarga = empleados[i].ciudad;
        }
    }
    console.log(`La ciudad más larga es` + ciudadMasLarga + `con` + ciudadMasLarga.length + `caracteres.`);
}
// compararlongitudes(empleados);



// 5. Obtener iniciales de cargos de varios empleados

function obtenerinicciales(empleados){
    for (let i=0; i < empleados.length; i++){
        let palabras= empleados[i].cargo.split( " ");
        let iniciales= " ";

        for (let j=0; j < palabras.length; j++){
            iniciales += palabras[j] [0] + ".";
        }
        console.log(`Las iniciales del cargo de ` + empleados[i].nombre + ` son: ` + iniciales);
    }
}
// obtenerinciales(empleados);
