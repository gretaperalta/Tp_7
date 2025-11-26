let estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];

function agregarEstudiante() {
    let nombre = document.getElementById("nombre").value;
    let curso = document.getElementById("curso").value;
    let n1 = parseFloat(document.getElementById("n1").value);
    let n2 = parseFloat(document.getElementById("n2").value);
    let n3 = parseFloat(document.getElementById("n3").value);

    if (!nombre || isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        alert("Completa todos los campos correctamente");
        return;
    }

    let promedio = (n1 + n2 + n3) / 3;

    estudiantes.push({ nombre, curso, notas: [n1, n2, n3], promedio });
    localStorage.setItem("estudiantes", JSON.stringify(estudiantes));
    imprimirLista(estudiantes);
}

function listarGeneral() {
    estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];
    imprimirLista(estudiantes);
}

function listarPorCurso() {
    let curso = prompt("Ingrese el curso a buscar (ej: 5A)");
    let filtrados = estudiantes.filter(e => e.curso === curso);
    imprimirLista(filtrados);
}

function listarPromedioMayor6() {
    let filtrados = estudiantes.filter(e => e.promedio > 6);
    imprimirLista(filtrados);
}

function buscarMejorPromedio() {
    if (estudiantes.length === 0) return;
    let mejor = estudiantes.reduce((a, b) => a.promedio > b.promedio ? a : b);
    imprimirLista([mejor]);
}

function imprimirLista(lista) {
    let contenedor = document.getElementById("resultado");
    contenedor.innerHTML = "";

    if (lista.length === 0) {
        contenedor.innerHTML = "<p>No hay resultados para mostrar.</p>";
        return;
    }

    let html = "<ul>";

    lista.forEach(e => {
        html += `
            <li>
                <strong>${e.nombre}</strong> - Curso: ${e.curso} - 
                Notas: ${e.notas.join(", ")} - 
                Promedio: ${e.promedio.toFixed(2)}
            </li>
        `;
    });

    html += "</ul>";
    contenedor.innerHTML = html;
}

imprimirLista(estudiantes);
