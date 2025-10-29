// 1. Contar caracteres del nombre de un empleado
// Descripción: Dado un objeto con las propiedades nombre y edad, contar cuántos caracteres tiene su nombre.

// let empleados = [];

function contarcaracteres(nombre, edad){
    let datos = {nombre: nombre, edad: edad};
    empleados.push(datos);

    for (let i  = 0; i < empleados.length; i++){
        if(empleados[i].nombre === nombre){
            console.log(empleados[i]);
            console.log(empleados[i].nombre + ` tiene ` + empleados[i].nombre.length + ` caracteres`);
        }
    }
}

// let nombre = prompt(`Ingrese nombre del empleado`);
// let edad = prompt(`Ingrese la edad del empleado`);
// debugger
// contarcaracteres(nombre, edad);



// 2. Contar apariciones de una vocal en el nombre de un producto
// Descripción: Dado un objeto producto con propiedades nombre, contra cuántas veces aparece una voacal específica.

let empleado = [];

function contarapariciones(nombre, vocal, precio){
    let productos = {nombre: nombre, precio: precio};
    empleado.push(productos);

    let cv = 0;
    let producto = productos.nombre;

    for (let i = 0; i < producto.length; i++){
        if (producto[i] === vocal){
            cv++;
        }
    }

    console.log(productos);
    console.log(`La vocal ` + vocal + ` se encuentra ` + cv + ` veces en ` + productos.nombre);

}

let nombre = prompt(`Ingrese el nombre del producto`);
let precio = prompt(`Ingrese el precio del producto`);
let vocal = prompt(`Ingrese la vocal que se va a contar`);
// debugger
// contarapariciones(nombre, vocal, precio);



// 3. Invertir el nombre de una persona
// Descripción: Dado un objeto persona, invertir los caracteres de su nombre.

let persona = [];

function invertirnombre(nombre, edad){
    let persona= {nombre: nombre, edad: edad};
    persona.push(persona);

    let nombreinvertido= "";
    long= nombre.length-1;
    for (let i=long; i>=0; i--){
        nombreinvertido += nombre[i];
    }
    console.log(persona);
    console.log(`El nombre invertido es:` + nombreinvertido);
}

let nombrepersona = prompt(`Ingrese el nombre de la persona`);
let edadpersona = prompt (`Ingrese la edad de la persona`);
//debugger
// invertirnombre(nombrepersona, edadpersona);



// 4. Comparar longitudes de nombres entre dos empleados
// Descripción:Dado dos objetos empleados, determinar cuál tiene el nombre más largo.

let empleado1= [];
let empleado2= [];

function compararnombres(nombre1, edad1, nombre2,edad2){
    let emp1= {nombre: nombre1, edad: edad1};
    let emp2= {nombre: nombre2, edad: edad2};
    empleado1.push(emp1);
    empleado2.push(emp2);

    if (emp1.nombre.length > emp2.nombre.length){
        console.log(emp1.nombre + ` Tiene el nombre mas largo.`);
    }else if (emp1.nombre.length < emp2.nombre.length){
        console.log (emp2.nombre + ` Tiene el nombre mas largo.`);
    }else{
        console.log (`Ambos empleados tienen nombres de igual longitud.`);
    }
}

let nombreempleado1= prompt (`Ingrese el nombre del primer empleado`);
let edadempleado1= prompt (`Ingrese la edad del primer empleado`);
let nombreempleado2= prompt (`Ingrese el nombre del segundo empleado`);
let edadempleado2= prompt (`Ingrese la edad dle segundo empleado`);
//debugger
// compararnombres(nombreempleado1, edadempleado1, nombreempleado2, edadempleado2);



// 5. Obtener iniciales del cargo de un empleado
// Descripción: Dado un objeto con el cargo de un empleado, obtener sus iniciales.

let empleadoCargo= [];

function obtenerinciales(cargo){
    let empCargo= {cargo: cargo};
    empleadoCargo.push(empCargo);

    let palabra= empleado.cargo.split(" ");
    let iniciales= "";

    for (let i=0; i<palabra.lenght; i++){
        iniciales = iniciales + palabra[i][0]. toUpperCase( ) + ".";
    }

    console.log(empCargo);
    console.log(`Las iniciales del cargo son: ` + iniciales);
}

let cargoempleado= prompt (`Ingrese el cargo del empleado`);
//debugger
// obtneriniciales(cargoempleado);
