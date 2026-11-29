//console.log('Mi nombre es Federico');

//const nombre = 'Federico'
//const edad = '40'

// AQUÍ EMPECÉ A PRACTICAR LASA VARIABLES ELSE E IF//
//const edad = 17

//if (edad >=18){node
    //console.log ('Eres mayor de edad')
//} else {
    //console.log ('Todavía eres menor edad')
//}

//const nota = 8

//if (nota <=4) {
    //console.log ('Debes estudiar más')
//} else {
    //console.log ('Vas por buen camino')
    
//}



// AQUÍ PROBÉ EL EJERCICIO 1-...// NO PUDE ENTENDER SI SOLO ERA LA VARIABLE DISPONIBLE QUE TENGA SOLO VALOR TRUE//

//const producto = 'Libro';
//const precio >= 300;
//const disponible = true; // cambiá a falso para probar el otro caso

//let estadoDisponibilidad;

//if (disponible) {
    estadoDisponibilidad = 'Disponible';
//} else {
    estadoDisponibilidad = 'No disponible';
//}

//console.log(`El ${producto} cuesta ${precio} y su disponibilidad es: ${estadoDisponibilidad}`);

// AQUÍ HICE EL INTENTO DE DE EJERCICIO 3-...// USÉ IF-ELSE TAMBIÉN//

const distancia = 150000;
let transporte;

if (distancia < 0) {
    transporte = 'Distancia invalida';
} else if (distancia <= 1000) {
    transporte = 'pie';
} else if (distancia <= 10000) {
    transporte = 'bicicleta';
} else if (distancia <= 30000) {
    transporte = 'colectivo';
} else if (distancia <= 100000) {
    transporte = 'auto';
} else {
    transporte = 'avion';
}

console.log('Para una distancia de ' + distancia + ' metros, el medio de transporte sugerido es: ' + transporte);