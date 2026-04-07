const btn_enviar =      document.querySelector ('#btn-enviar');
const seccion_motivo =  document.querySelector ('#collapse-motivo');
const collapse_motivo = new bootstrap.Collapse (seccion_motivo, { toggle: false });
const selector_motivo = document.querySelector ('#motivo');
const in_nomina =       document.querySelector ('#no-nomina');

// Instancia de modal
var MSG = null;

function ConfigurarUI () {
    import ('./modalmsg.js').then ((modal) => {
        MSG = modal.CrearMensaje ();
        IniciarUI ();
    });
}

function IniciarUI () {
    
    btn_enviar.addEventListener ('click', () => {
        const campos = Array.from (document.querySelectorAll ('input, select'))
        .filter (campo => {
            return campo.getAttribute ('data-habilitado') != 'false'
        });

        // Validar campos del formulario
        const campos_validos = ValidarMultiplesCampos (campos);

        // Validar número de nomina
        if (campos_validos) ProcesarRegistro (in_nomina);
    });

    selector_motivo.addEventListener ('change', () => {
        const in_motivo = seccion_motivo.querySelector ('input');

        if (selector_motivo.value == '1') {
            in_motivo.setAttribute ('data-habilitado', 'true');
            collapse_motivo.show ();    
        } else {
            in_motivo.setAttribute ('data-habilitado', 'false');
            collapse_motivo.hide ();
        }
    });
}

async function EnviarRegistro () {
    const [
        no_nomina, fecha_ausencia, id_motivo, motivo_adicional
    ] = [
        document.querySelector ('#no-nomina').value,
        document.querySelector ('#fecha').value,
        document.querySelector ('#motivo').value,
        document.querySelector ('#motivo-adicional').value
    ];

    const formData = new FormData ();
    formData.append ('accion',           'registrar_ausencia');
    formData.append ('no_nomina',        no_nomina);
    formData.append ('fecha_ausencia',   fecha_ausencia);
    formData.append ('id_motivo',        id_motivo);
    formData.append ('motivo_adicional', motivo_adicional);
    
    await fetch ('config/bd.php', {
        method: 'POST',
        body: formData
    })
    .then ((resp) => resp.json ())
    .then (async (info) => {

        if (info ['registros_agregados'] >= 1) {
            MSG.MostrarMensaje ({
                titulo: '<b>Ausencia registrada</b>',
                backdrop_close: false,
                mensaje: `
                <div class="d-flex">
                    <svg class="m-auto" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="80"><path fill="#71C40C" d="M320 576C178.6 576 64 461.4 64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576zM320 112C205.1 112 112 205.1 112 320C112 434.9 205.1 528 320 528C434.9 528 528 434.9 528 320C528 205.1 434.9 112 320 112zM390.7 233.9C398.5 223.2 413.5 220.8 424.2 228.6C434.9 236.4 437.3 251.4 429.5 262.1L307.4 430.1C303.3 435.8 296.9 439.4 289.9 439.9C282.9 440.4 276 437.9 271.1 433L215.2 377.1C205.8 367.7 205.8 352.5 215.2 343.2C224.6 333.9 239.8 333.8 249.1 343.2L285.1 379.2L390.7 234z"/></svg>
                </div>
                <h5 class="mb-0 mt-3 text-center">Se enviará la información a Recursos Humanos para su procesamiento.</h5>
                `,
                accion: () => window.location.reload ()
            });
        } 
        else {
            MSG.MostrarMensaje ({
                titulo: '<b>Error al registrar ausencia</b>',
                backdrop_close: false,
                mensaje: `
                <div class="d-flex">
                    <svg class="m-auto" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="80"><path fill="#F00" d="M320 112C434.9 112 528 205.1 528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112zM320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM231 231C221.6 240.4 221.6 255.6 231 264.9L286 319.9L231 374.9C221.6 384.3 221.6 399.5 231 408.8C240.4 418.1 255.6 418.2 264.9 408.8L319.9 353.8L374.9 408.8C384.3 418.2 399.5 418.2 408.8 408.8C418.1 399.4 418.2 384.2 408.8 374.9L353.8 319.9L408.8 264.9C418.2 255.5 418.2 240.3 408.8 231C399.4 221.7 384.2 221.6 374.9 231L319.9 286L264.9 231C255.5 221.6 240.3 221.6 231 231z"/></svg>
                </div>
                <h5 class="mb-0 mt-3 text-center">Hubo un problema al registrar la ausencia. Por favor, inténtalo de nuevo más tarde.</h5>
                `
            });
        }
    })
    .catch ((error) => console.log (error));
}

function ConsultarEmpleado (campo) {
    return new Promise ((resolve, reject) => {
        setTimeout (async () => {
            const formData = new FormData ();
            formData.append ('accion', 'consultar_empleado');
            formData.append ('no_nomina', campo.value);

            await fetch ('config/bd.php', {
                method: 'POST',
                body: formData
            })
            .then ((resp) => resp.json ())
            .then ((empleado) => {
                if (!empleado.length) {
                    setTimeout (() => {
                        const error = new ErrorValidacion ('No se encontró el empleado', campo);
                        ColocarTooltip (error, 4000);
                    }, 500);
                } 
                else {
                    // Enviar registro de ausencia
                    EnviarRegistro ();
                }
                resolve (true); return true;
            })
            .catch (() => {
                MSG.MostrarMensaje ({
                    titulo: '<b>Error de comunicación</b>',
                    mensaje: `<p>Ocurrió un error al comunicarse con el servidor. Por favor, intenta de nuevo más tarde.</p>`,
                });
                reject (false);
            });
        }, 1500);
    });
}

function ProcesarRegistro (campo) {
    MSG.MostrarProcesoAccion ({
        titulo: '<b>Validación de empleado</b>',
        mensaje: `
        <div class="preloader mb-5">
            <div class="block"></div>
            <div class="block"></div>
            <div class="block"></div>
            <div class="block"></div>
        </div>
        <hr class="my-4 border-0">
        <hr>
        <div class="mt-3">
            <center><p><b>Comprobando número de nómina. Por favor, espera un momento...</b></p></center>
        </div>
        `,
        accion: () => ConsultarEmpleado (campo)
    }); 
}

ConfigurarUI ();