// 1. Promedio de calificaciones mayores a 70
// Descripción: Dado un conjunto de objetos empleados con notas, calcular el promedio de quienes tienen nota >= 70

let empleados = [];

function registrarNota(nombre, nota) {
    let empleado = {nombre: nombre, nota: nota};
    empleados.push(empleado);
    
    let suma = 0;
    let contador = 0;
    
    if(empleado.nota >= 70) {
        suma += empleado.nota;
        contador++;
    }
    
    if(contador > 0) {
        let promedio = suma / contador;
        console.log(`El promedio de notas mayores a 70 es: ${promedio}`);
    } 
}
// nombre = prompt(`Ingrese nombre del empleado`);
// nota = parseFloat(prompt(`Ingrese la nota del empleado`));
// debugger
// registrarNota(nombre, nota);


// 2. Contar empleados con edad negativa o inválida
// Descriçión: Detectar si hay edades erróneas (negativas o nulas) en una lista de empleados-

let empleadosedades = [];

function verificaredades(nombre, edad) {
    let empleado = {nombre: nombre, edad: edad};
    empleadosedades.push(empleado);

    let contador = 0;
    
    for(let i = 0; i < empleadosedades.length; i++) {
        if(empleadosedades[i].edad <= 0) {
            contador++;
            console.log(`El empleado ${empleadosedades[i].nombre} tiene una edad negativa o inválida: ${empleadosedades[i].edad}`);
        }
    }
    
    console.log(`Total de empleados con edades inválidas: ${contador}`);
}

// let nombre = prompt(`Ingrese el nombre del empleado`);
// let edad = parseInt(prompt(`Ingrese la edad del empleado`));
        
// // debugger
// verificaredades();



// 3. Promedio de edad: mayores vs menores de edad

let promedioedades = [];

function registraredades(nombre, edad) {
    let empleado= {nombre: nombre, edad: edad};
    promedioedades.push(empleado);
    let sumaMayores= {sumaMa: 0, contadorMa:0};
    let sumaMenores= {sumaMe: 0, contadorMe:0};

    for (let i=0; i < promedioedades.length; i++){
        if(promedioedades[i].edad >=18){
            sumaMayores.sumaMa += promedioedades[i].edad;
            sumaMayores.contadorMa++;
        }else{
            sumaMenores.sumaMe += promedioedades[i].edad;
            sumaMenores.contadorMe++;
        }
    }
    console.log(`El promedio de mayores de edad es:` + (sumaMayores.sumaMa / sumaMayores.contadorMa));
    console.log(`El promedio de menores de edad es:` + (sumaMenores.sumaMe / sumaMenores.contadorMe));
}

// let nombre = prompt (`Ingrese el nombre del empleado`);
// let edad = parseInt(prompt(`Ingrese la edad del empleado`));

// debugger
// registraredades(nombre,edad);



// 4. Mostrar la tabla de multiplicar del salario

let empleadosalario = [];

function mostrartabla(nombre, salario){
    let empleado= {nombre: nombre, salario: salario};
    empleadosalario.push(empleado);

    let tabla= "";
    for (let i=1; i <=10; i++){
        tabla= tabla + empleado.salario * i 
        if (i < 10) tabla += ", "; // Sirve para separar los números con comas, pero sin poner una coma al final.
    }
    console.log (`La tabla de multiplicar del salario de ` + empleado.nombre + ` es:` + tabla);
}

// let nombre = prompt (`Ingrese el nombre del empleado`);
// let salario = parseFloat(prompt(`Ingrese el salario del empleado`));

// debugger
// mostrartabla (nombre, salario);




// 5. Promedio de salarios pares e impares

let empleadosalarios = [];

function promediosalarios(nombre, salario){
    let empleado= {nombre: nombre, salario: salario};
    empleadosalarios.push(empleado);

    let sumaPares= {sumaPa: 0, contadorPa: 0};
    let sumaImpares= {sumaIm: 0, contadorIm: 0};
    for (let i=0; i < empleadosalarios.length; i++){
        if (empleadosalarios[i].salario % 2 ==0){
            sumaPares.sumaPa += empleadosalarios[i].salario;
            sumaPares.contadorPa++;
        }else{
            sumaImpares.sumaIm += empleadosalarios[i].salario;
            sumaImpares.contadorIm++;
        }
    }
    console.log(`El promedio de salarios pares es:` + (sumaPares.sumaPa / sumaPares.contadorPa));
    console.log(`El promedio de salarios impares es:` + (sumaImpares.sumaIm / sumaImpares.contadorIm));
}

// let nombre = prompt (`Ingrese el nombre del empleado`);
// let salario = parseFloat(prompt(`ingrese el salario del empleado`));

//debugger
// promediosalarios(nombre, salario);