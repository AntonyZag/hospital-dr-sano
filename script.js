// Espera que cargue toda la página
document.addEventListener("DOMContentLoaded", function() {

  const form = document.getElementById("formReserva");
  const resultado = document.getElementById("resultadoReserva");

  form.addEventListener("submit", function(e) {
    e.preventDefault(); // evita que se recargue la página

    // obtener datos
    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;
    const especialidad = document.getElementById("especialidad").value;
    const fecha = document.getElementById("fecha").value;

    // mostrar mensaje simple
    resultado.innerHTML = `
      <div class="alert alert-success">
        <strong>Reserva registrada</strong><br>
        Paciente: ${nombre}<br>
        Especialidad: ${especialidad}<br>
        Fecha: ${fecha}
      </div>
    `;

    // limpiar formulario
    form.reset();
  });

});