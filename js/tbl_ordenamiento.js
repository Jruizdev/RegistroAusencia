const in_ordenar =       document.querySelector ('#in-ordenar');
const btn_ordenamiento = document.querySelector ('#btn-ordenamiento');
const icon_desc =        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="25"><path fill="#AAA" d="M278.6 438.6L182.6 534.6C170.1 547.1 149.8 547.1 137.3 534.6L41.3 438.6C28.8 426.1 28.8 405.8 41.3 393.3C53.8 380.8 74.1 380.8 86.6 393.3L128 434.7L128 128C128 110.3 142.3 96 160 96C177.7 96 192 110.3 192 128L192 434.7L233.4 393.3C245.9 380.8 266.2 380.8 278.7 393.3C291.2 405.8 291.2 426.1 278.7 438.6zM352 96L384 96C401.7 96 416 110.3 416 128C416 145.7 401.7 160 384 160L352 160C334.3 160 320 145.7 320 128C320 110.3 334.3 96 352 96zM352 224L448 224C465.7 224 480 238.3 480 256C480 273.7 465.7 288 448 288L352 288C334.3 288 320 273.7 320 256C320 238.3 334.3 224 352 224zM352 352L512 352C529.7 352 544 366.3 544 384C544 401.7 529.7 416 512 416L352 416C334.3 416 320 401.7 320 384C320 366.3 334.3 352 352 352zM352 480L576 480C593.7 480 608 494.3 608 512C608 529.7 593.7 544 576 544L352 544C334.3 544 320 529.7 320 512C320 494.3 334.3 480 352 480z"/></svg>';
const icon_asc =         '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="25"><path fill="#AAA" d="M352 96C334.3 96 320 110.3 320 128C320 145.7 334.3 160 352 160L384 160C401.7 160 416 145.7 416 128C416 110.3 401.7 96 384 96L352 96zM352 224C334.3 224 320 238.3 320 256C320 273.7 334.3 288 352 288L448 288C465.7 288 480 273.7 480 256C480 238.3 465.7 224 448 224L352 224zM352 352C334.3 352 320 366.3 320 384C320 401.7 334.3 416 352 416L512 416C529.7 416 544 401.7 544 384C544 366.3 529.7 352 512 352L352 352zM352 480C334.3 480 320 494.3 320 512C320 529.7 334.3 544 352 544L576 544C593.7 544 608 529.7 608 512C608 494.3 593.7 480 576 480L352 480zM182.6 105.4C170.1 92.9 149.8 92.9 137.3 105.4L41.3 201.4C28.8 213.9 28.8 234.2 41.3 246.7C53.8 259.2 74.1 259.2 86.6 246.7L128 205.3L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 205.3L233.4 246.7C245.9 259.2 266.2 259.2 278.7 246.7C291.2 234.2 291.2 213.9 278.7 201.4L182.7 105.4z"/></svg>';

const ORDENAMIENTO = {
    NOMBRE: '[data-info="nombre"]',
    NOMINA: '[data-info="no_nomina"]',
    FECHA:  '[data-info="fecha_ausencia"]'
};

const MODOS_ORDENAMENTO = {
    DESC: {
        NUEVO_ICONO: icon_asc,
        NUEVO_MODO: 'asc'
    },
    ASC: {
        NUEVO_ICONO: icon_desc,
        NUEVO_MODO: 'desc'
    }
};

function CambiarOrdenamiento () {
    const modo_actual =  btn_ordenamiento.dataset.ordenamiento;
    const icono_actual = btn_ordenamiento.querySelectorAll ('.icono-wrapper');
    
    let cambiar_modo = null;

    // Evitar duplicación de íconos
    if (icono_actual.length > 1) return;

    if (modo_actual == 'desc')  cambiar_modo = MODOS_ORDENAMENTO.DESC;
    else                        cambiar_modo = MODOS_ORDENAMENTO.ASC;

    // Actualizar modo e ícono del tipo de ordenamiento
    const nuevo_icono = document.createElement ('div');
    nuevo_icono.innerHTML = cambiar_modo.NUEVO_ICONO;
    nuevo_icono.classList.add ('icono-wrapper', 'in');
    icono_actual [0].classList.add ('out');
    icono_actual [0].addEventListener ('animationend', () => {

        icono_actual [0].remove ();
        btn_ordenamiento.dataset.ordenamiento = cambiar_modo.NUEVO_MODO;
        OrdenarRegistros (in_ordenar.value, cambiar_modo.NUEVO_MODO);
        
    });
    nuevo_icono.addEventListener ('animationend', () => nuevo_icono.classList.remove ('in'));
    btn_ordenamiento.appendChild (nuevo_icono);
}

function OrdenarRegistros (tipo_ordenamiento, modo) {
    
    const tbl_body = document.querySelector ('.tabla-ausencias tbody');
    const filas = Array.from (tbl_body.querySelectorAll ('tr:not([hidden])'));

    let parametro_ordenamiento = null;

    switch (tipo_ordenamiento) {
        case '1': parametro_ordenamiento = ORDENAMIENTO.NOMBRE; break;
        case '2': parametro_ordenamiento = ORDENAMIENTO.NOMINA; break;
        default:
            parametro_ordenamiento = ORDENAMIENTO.FECHA;
    }

    filas.sort((a, b) => {

        // Ordenar filas de la tabla, de acuerdo al parámetro de ordenamiento seleccionado
        const parametro_a = a.querySelector (parametro_ordenamiento).textContent; 
        const parametro_b = b.querySelector (parametro_ordenamiento).textContent; 

        if (parametro_a < parametro_b) return modo == 'desc' ? -1 : 1;
        if (parametro_a > parametro_b) return modo == 'desc' ?  1 : -1;
        return 0;
    });

    // Limpiar tabla
    tbl_body.innerHTML = '';
    
    filas.forEach ((fila) => {

        // Actualizar registros de la tabla, con las filas ordenadas
        tbl_body.appendChild (fila);
    });
}

in_ordenar.addEventListener (
    'change', () => OrdenarRegistros (
        in_ordenar.value, 
        btn_ordenamiento.dataset.ordenamiento
    )
);
btn_ordenamiento.addEventListener ('click', () => CambiarOrdenamiento ());