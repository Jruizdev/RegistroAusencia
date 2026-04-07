const in_busqueda = document.querySelector ('#in-busqueda');
const idle_busqueda = new IdleIn (
    in_busqueda,
    1, 500, () => RealizarBusqueda ()
);

function MostrarResultadoUI (registros) {

    const cont_tabla = document.querySelector ('.tabla-ausencias tbody');

    // Limpiar tabla de resultados
    cont_tabla.innerHTML = registros.length ?
    '' : `<tr><td colspan="5"><h6 class="text-center">No se encontraron resultados para esta búsqueda</h6></td></tr>`

    registros.forEach ((registro) => {

        const fila = document.createElement ('tr');
        const motivo = registro ['Motivo'] == 'Otro' ? registro ['Motivo_adicional'] : registro ['Motivo'];

        fila.innerHTML = `
        <td class="text-center" data-info="no_nomina">${ registro ['no_nomina'] }</td>
        <td data-info="nombre">${ registro ['nombre'] }</td>
        <td class="text-center" data-info="fecha_ausencia">${ registro ['Fecha_ausencia'] }</td>
        <td class="text-center" data-info="fecha_registro">${ registro ['Fecha_registro'] }</td>
        <td data-info="motivo">${ motivo }</td>
        `;
        cont_tabla.appendChild (fila);
    });
}

function LimpiarParametros () {
    url = new URL (window.location.href);
    url.searchParams.delete ('pag');
    url.searchParams.delete ('buscar');
    
    // Cargar nuevamente la página desde cero
    window.location.replace (url);
}

async function RealizarBusqueda () {

    const criterio_busqueda = in_busqueda.value.trim ();
    const formData =          new FormData ();

    formData.append ('accion', 'realizar_busqueda');
    formData.append ('criterio', criterio_busqueda);
    formData.append ('max_reg', MAX_REG);
    formData.append ('pag_actual', 1);

    await fetch ('config/bd.php', {
        method: 'POST',
        body: formData
    })
    .then ((resp) => resp.json ())
    .then ((resultado) => {

        // Ocultar etiqueta de búsqueda, en caso de que haya
        const etiqueta = document.querySelector ('#filtro-busqueda');
        const separador = document.querySelector ('#separador-barra');
        
        etiqueta.setAttribute ('hidden', 'true');
        separador.removeAttribute ('hidden');

        // Actualizar paginado con el resultado de la búsqueda y mostrar resultados
        ActualizarpaginacionUI (resultado ['num_pags'], 1, in_busqueda.value);
        MostrarResultadoUI (resultado ['registros']);
    });
}

in_busqueda.addEventListener ('input', () => idle_busqueda.ActualizarEspera ());