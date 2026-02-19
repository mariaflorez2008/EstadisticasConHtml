document.getElementById("formulario").addEventListener("submit", function(e){
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const nota = document.getElementById("nota").value;
    const tipo = document.getElementById("tipoGrafico").value;

    alert(
        "Estudiante: " + nombre +
        "\nNota: " + nota +
        "\nGráfico seleccionado: " + tipo
    );
});