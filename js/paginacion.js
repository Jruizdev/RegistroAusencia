const urlParams = new URLSearchParams (window.location.search);

// Íconos de los selectores (anterior, siguiente)
const icono_prev = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" width="15"><path fill="#888" d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>';
const icono_sig =  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" width="15"><path fill="#888" d="M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>';

function ActualizarpaginacionUI (cantidad_pags, pagina_actual, criterio_busqueda = '') {
    
    let cont_paginacion = document.querySelector ('.paginacion');

    const btn_prev =            document.createElement ('button');
    const btn_sig =             document.createElement ('button');
    const scroll_indicadores =  document.createElement ('div');
    const btns_indicadores =    [];

    btn_prev.type = 'button';
    btn_sig.type = 'button';

    btn_prev.innerHTML = icono_prev;
    btn_sig.innerHTML =  icono_sig;

    btn_prev.classList.add ('selector');
    btn_sig.classList.add ('selector');

    btn_prev.onclick = () => PagAnterior (pagina_actual, criterio_busqueda);
    btn_sig.onclick = () => PagSiguiente (pagina_actual, cantidad_pags, criterio_busqueda);

    scroll_indicadores.classList.add ('scroll-indicadores');
    if (cantidad_pags <= 1) scroll_indicadores.classList.add ('pagina-unica', 'max-x');

    for (let i = 0; i < cantidad_pags; i++) {
        const btn_indicador = document.createElement ('button');
        btn_indicador.type = 'button';
        btn_indicador.textContent = (i + 1);

        btn_indicador.onclick = () => {
            CambiarPag ((i + 1), criterio_busqueda);
        };

        if (i == (pagina_actual - 1)) btn_indicador.classList.add ('indicador-pag', 'actual');
        else btn_indicador.classList.add ('indicador-pag');

        btns_indicadores.push (btn_indicador);
    }

    // Limpiar indicadores y selectores de paginación 
    cont_paginacion.innerHTML = '';
    btns_indicadores.forEach ((btn) => scroll_indicadores.appendChild (btn));

    // Actualizar indicadores de la paginación
    cont_paginacion.appendChild (btn_prev);
    cont_paginacion.appendChild (scroll_indicadores);
    cont_paginacion.appendChild (btn_sig);
}

function PagAnterior (pag_actual, criterio_busqueda = '') {
    const pag_anterior = pag_actual > 1 ? (pag_actual - 1) : 1;
    urlParams.set ('pag', pag_anterior);

    let url = '?' + urlParams.toString () + 
              (criterio_busqueda.trim () != '' ? '&buscar=' + criterio_busqueda.trim () : '');

    window.location.replace (url);
}

function PagSiguiente (pag_actual, num_pags, criterio_busqueda = '') {
    const pag_siguiente = pag_actual < num_pags - 1 ? pag_actual + 1 : num_pags;
    urlParams.set ('pag', pag_siguiente);

    let url = '?' + urlParams.toString () + 
              (criterio_busqueda.trim () != '' ? '&buscar=' + criterio_busqueda.trim () : '');

    window.location.replace (url);
}

function CambiarPag (num_pag, criterio_busqueda = '') {
    urlParams.set ('pag', num_pag);

    let url = '?' + urlParams.toString () + 
              (criterio_busqueda.trim () != '' ? '&buscar=' + criterio_busqueda.trim () : '');

    window.location.replace (url);
}