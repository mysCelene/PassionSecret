document.getElementById('formularioBuscar').addEventListener('submit', function(event) {
    // 1. Evita que la página se recargue por defecto
    event.preventDefault();

    // 2. Obtiene el texto que el usuario escribió
    let terminoBusqueda = document.getElementById('inputBuscar').value.trim();

    // 3. Validación por si el usuario presiona buscar vacío
    if (terminoBusqueda === "") {
        alert("Por favor, escribe algo para buscar.");
        return;
    }

    // 4. Aquí ejecutas tu lógica de búsqueda (Ejemplo de redirección)
    console.log("Buscando: " + terminoBusqueda);

    // Si deseas redirigir a otra página con el resultado, descomenta la siguiente línea:
    // window.location.href = `/buscar?q=${encodeURIComponent(terminoBusqueda)}`;
});
