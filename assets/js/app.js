const cantidadPacientes = parseInt(prompt("Ingrese la cantidad de pacientes que se atendieron hoy: "));
let matriz = [];

for (let i = 0; i < cantidadPacientes; i++) {

    let paciente = {};
    let numero = i + 1;

    alert("Paciente " + numero);

    let nombre = prompt("Ingrese nombre del paciente:");
    let edad = parseInt(prompt("Ingrese edad del paciente:"));
    let peso = parseFloat(prompt("Ingrese peso del paciente [kg]:"));
    let sexo = prompt("Ingrese sexo (H o M) del paciente:");

    paciente.nombre = nombre;
    paciente.edad = edad;
    paciente.peso = peso;
    paciente.sexo = sexo;

    matriz.push(paciente);
}


function promedioPeso(pacientes) {
    if (pacientes.length === 0) return 0;

    let suma = 0;
    for (const p of pacientes) {
        suma += p.peso;
    }
    return suma / pacientes.length;
}

let promedio = promedioPeso(matriz);

alert(`El promedio de peso de los ${matriz.length} pacientes es ${promedio.toFixed(2)} kg`);
console.log(`El promedio de peso de los ${matriz.length} pacientes es ${promedio.toFixed(2)} kg`);
document.writeln(`<h2>El promedio de peso de los ${matriz.length} pacientes es ${promedio.toFixed(2)} kg</h2>`);