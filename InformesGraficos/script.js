let estudiantes = [];
let grafico;

function agregarEstudiante(){

    let nombre = document.getElementById("nombre").value.trim();
    let nota = parseFloat(document.getElementById("nota").value);

    if(nombre === "" || isNaN(nota) || nota < 0 || nota > 5){
        alert("Ingrese datos válidos");
        return;
    }

    estudiantes.push({nombre,nota});

    actualizarTabla();
    actualizarGrafico();

    document.getElementById("nombre").value="";
    document.getElementById("nota").value="";
}

function actualizarTabla(){

    let tbody = document.querySelector("#tabla tbody");
    tbody.innerHTML="";

    estudiantes.forEach(est=>{

        let estado = est.nota >= 3 ? "Aprobado" : "Reprobado";
        let clase = est.nota >= 3 ? "aprobado" : "reprobado";

        tbody.innerHTML += `
            <tr>
                <td>${est.nombre}</td>
                <td>${est.nota}</td>
                <td class="${clase}">${estado}</td>
            </tr>
        `;
    });
}

function actualizarGrafico(){

    let aprobados = estudiantes.filter(e => e.nota >= 3).length;
    let reprobados = estudiantes.length - aprobados;

    if(grafico){
        grafico.destroy();
    }

    const ctx = document.getElementById("grafico");

    grafico = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Aprobados', 'Reprobados'],
            datasets: [{
                data: [aprobados, reprobados],
                backgroundColor: ['#2ecc71','#e74c3c']
            }]
        },
        options: {
            responsive:true,
            plugins:{
                legend:{
                    position:'bottom'
                }
            }
        }
    });
}

