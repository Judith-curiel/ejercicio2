const formulario = document.getElementById('miFormulario');
const resultado = document.getElementById('resultado');
const info = document.getElementById('info');
const btnCerrar = document.getElementById('cerrar');

formulario.addEventListener('submit', function(e) {
    e.preventDefault(); 

    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const edad = parseInt(document.getElementById('edad').value.trim());

    if(nombre === "" || apellido === "") {
        alert("Los campos de Nombre y Apellido no pueden estar vacíos");
        return;
    }

    if(isNaN(edad) || edad <= 0) {
        alert("La Edad debe ser un número positivo mayor a 0");
        return;
    }


    info.innerHTML = `<strong>Nombre:</strong> ${nombre} <br>
                      <strong>Apellido:</strong> ${apellido} <br>
                      <strong>Edad:</strong> ${edad}`;

    resultado.style.display = 'block';
});

btnCerrar.addEventListener('click', function() {
    resultado.style.display = 'none';
    formulario.reset();
    document.getElementById('nombre').focus();
});
