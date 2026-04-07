// Instancia de modal
var MSG = null;

function ConfigurarUI () {
    import ('./modalmsg.js').then ((modal) => {
        MSG = modal.CrearMensaje ();
    });
}

function EliminarFilaTabla (fila, selector, colspan, msg_tabla_vacia) {
    fila.parentElement.remove ();

    // Calcular filas restantes
    const tbody = document.querySelector (selector + ' tbody');
    const filas_restantes = tbody.querySelectorAll ('tr:not([hidden])');

    if (filas_restantes.length == 0) {

        // Mostrar mensaje al no quedar más filas en la tabla
        const msg_vacio = document.createElement ('tr');
        msg_vacio.classList.add ('motivos-vacio');
        msg_vacio.innerHTML = `
        <td colspan="${ colspan }">
            <h6 class="text-center">${ msg_tabla_vacia }</h6>
        </td>`;
        tbody.appendChild (msg_vacio);
    }
}

function EliminarMotivo (btn) {

    const fila =      btn.parentElement;
    const id_motivo = fila.dataset.id;
    const motivo =    fila.querySelector ('span').textContent;

    const eliminarMotivoBD = () => {

        return new Promise (async (resolve, reject) => {
            const formData = new FormData ();
            formData.append ('accion', 'eliminar-motivo');
            formData.append ('id', id_motivo);

            await fetch ('config/bd.php', {
                method: 'POST',
                body: formData
            })
            .then ((res) => res.json ())
            .then ((eliminacion) => {
                if (
                    ('error' in eliminacion) || 
                    ('eliminados' in eliminacion && eliminacion.eliminados == '0')
                ) {
                    // No se pudo eliminar el motivo de la base de datos
                    console.error (eliminacion.error);
                    reject (eliminacion.error); return;
                }

                // Registro eliminado de la base de datos
                MSG.MostrarMensaje ({
                    titulo: 'Motivo eliminado',
                    mensaje: `
                    <div class="d-flex mt-3 mb-3">
                        <svg class="me-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"width="70"><path fill="#5c7927ff" d="M320 576C178.6 576 64 461.4 64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576zM320 112C205.1 112 112 205.1 112 320C112 434.9 205.1 528 320 528C434.9 528 528 434.9 528 320C528 205.1 434.9 112 320 112zM390.7 233.9C398.5 223.2 413.5 220.8 424.2 228.6C434.9 236.4 437.3 251.4 429.5 262.1L307.4 430.1C303.3 435.8 296.9 439.4 289.9 439.9C282.9 440.4 276 437.9 271.1 433L215.2 377.1C205.8 367.7 205.8 352.5 215.2 343.2C224.6 333.9 239.8 333.8 249.1 343.2L285.1 379.2L390.7 234z"/></svg>
                        <p class="my-auto">A partir de ahora, los empleados ya no podrán seleccionar este motivo</p>
                    </div>
                    <div class="alert alert-primary" role="alert">
                        <small><b>Nota: </b>Considera que la aplicación de los cambios tardará 1 día en reflejarse en el sistema.</small>
                    </div>`
                });

                // Eliminar registro (fila) de la tabla
                EliminarFilaTabla (
                    fila, '.tabla-motivos', 1, 
                    'No hay más motivos de ausencia'
                );

            }).catch ((error) => reject (error));
        });
    };

    MSG.MostrarMensajeAsincrono ({
        titulo: 'Eliminar motivo',
        mensaje: `
        <div class="d-flex mt-3">
            <svg class="me-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="70"><path fill="#CCC" d="M320 64C334.7 64 348.2 72.1 355.2 85L571.2 485C577.9 497.4 577.6 512.4 570.4 524.5C563.2 536.6 550.1 544 536 544L104 544C89.9 544 76.8 536.6 69.6 524.5C62.4 512.4 62.1 497.4 68.8 485L284.8 85C291.8 72.1 305.3 64 320 64zM320 416C302.3 416 288 430.3 288 448C288 465.7 302.3 480 320 480C337.7 480 352 465.7 352 448C352 430.3 337.7 416 320 416zM320 224C301.8 224 287.3 239.5 288.6 257.7L296 361.7C296.9 374.2 307.4 384 319.9 384C332.5 384 342.9 374.3 343.8 361.7L351.2 257.7C352.5 239.5 338.1 224 319.8 224z"/></svg>
            <p class="my-auto">Se eliminará el motivo <b>"${ motivo }"</b>, ¿Deseas continuar?</p>
        </div>
        `,
        tiene_opciones: true,
        backdrop_close: false,
        opciones: { 
            aceptar: 'Continuar',
            cancelar: 'Cancelar' 
        },
        accion: () => eliminarMotivoBD (),
        on_error: () => {
            MSG.MostrarMensaje ({
                titulo: 'Error',
                mensaje: 'Hubo un error al eliminar el motivo. Por favor, inténtalo de nuevo más tarde.'
            });
        }
    });        
}

function AgregarMotivoLista (motivo, id) {
    const msg_vacio = document.querySelector ('tr.motivos-vacio');
    const tbody =     document.querySelector ('table.tabla-motivos tbody');
    const fila =      document.createElement ('tr');

    fila.innerHTML = `
    <td data-id="${ id }">
        <span>${ motivo }</span>
        <button class="btn-eliminar px-4" onclick="EliminarMotivo (this)">Eliminar</button>
    </td>`;

    // Eliminar mensaje de tabla vacía, en caso de que exista
    if (msg_vacio) msg_vacio.setAttribute ('hidden', 'true');

    // Agregar nuevo motivo como primera fila de la tabla
    tbody.insertAdjacentElement ('afterbegin', fila);
}

function ProcesarNuevoMotivo () {
    const modal_in = document.querySelector ('#in-nuevo-motivo');

    const CampoValido = () => {
        let errores = [];

        const validaciones = [
            // Validaciones que se aplicarán
            ValidarCampoVacio (modal_in),
            ValidarSinCaracteresEspeciales (modal_in)
        ];

        // Obtener los errores de validación
        errores = validaciones.filter ((resultado) => resultado instanceof ErrorValidacion);
        
        if (errores.length) {
            // Mostrar errores de validación
            errores.forEach ((error) => ColocarTooltip (error, 3000));
            return false;
        }
        return true;
    };

    const AgregarMotivoBD = () => {
        return new Promise (async (resolve, reject) => {

            const formData = new FormData ();
            formData.append ('accion', 'agregar-motivo');
            formData.append ('motivo', modal_in.value.trim ());

            // Agregar motivo a la base de datos
            await fetch ('config/bd.php', {
                method: 'POST',
                body: formData
            })
            .then ((res) => res.json ())
            .then ((insercion) => {
                if ('error' in insercion) {

                    // Error al insertar motivo en la BD
                    console.error (insercion.error);
                    reject (); return;
                }
                resolve (insercion.id);
            })
            .catch ((error) =>{
                console.error (error);
                reject (error);
            });
        });
    };

    return new Promise (async (resolve, reject) => {

        // Realizar la validación del campo
        if (!CampoValido ()) {
            reject (); return;
        }

        // Agregar motivo a la base de datos
        await AgregarMotivoBD ()
        .then ((id) => {
            MSG.MostrarMensaje ({ 
                titulo: 'Motivo agregado correctamente', 
                mensaje: `
                <div class="d-flex mt-3 mb-3">
                    <svg class="me-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"width="70"><path fill="#5c7927ff" d="M320 576C178.6 576 64 461.4 64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576zM320 112C205.1 112 112 205.1 112 320C112 434.9 205.1 528 320 528C434.9 528 528 434.9 528 320C528 205.1 434.9 112 320 112zM390.7 233.9C398.5 223.2 413.5 220.8 424.2 228.6C434.9 236.4 437.3 251.4 429.5 262.1L307.4 430.1C303.3 435.8 296.9 439.4 289.9 439.9C282.9 440.4 276 437.9 271.1 433L215.2 377.1C205.8 367.7 205.8 352.5 215.2 343.2C224.6 333.9 239.8 333.8 249.1 343.2L285.1 379.2L390.7 234z"/></svg>
                    <p class="my-auto">A partir de ahora los empleados podrán seleccionar este motivo</p>
                </div>
                <div class="alert alert-primary" role="alert">
                    <small><b>Nota: </b>Considera que la aplicación de los cambios tardará 1 día en reflejarse en el sistema.</small>
                </div>
                `
            });
            // Actualizar nuevo motivo en la lista
            AgregarMotivoLista (modal_in.value.trim (), id);
            resolve ();
        })
        .catch ((error) => {
            console.log (error);
            MSG.MostrarMensaje ({ 
                titulo: 'Error', 
                mensaje: `
                <div class="d-flex mt-3">
                    <svg class="me-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="70"><path fill="#bc1717ff" d="M320 112C434.9 112 528 205.1 528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112zM320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM231 231C221.6 240.4 221.6 255.6 231 264.9L286 319.9L231 374.9C221.6 384.3 221.6 399.5 231 408.8C240.4 418.1 255.6 418.2 264.9 408.8L319.9 353.8L374.9 408.8C384.3 418.2 399.5 418.2 408.8 408.8C418.1 399.4 418.2 384.2 408.8 374.9L353.8 319.9L408.8 264.9C418.2 255.5 418.2 240.3 408.8 231C399.4 221.7 384.2 221.6 374.9 231L319.9 286L264.9 231C255.5 221.6 240.3 221.6 231 231z"/></svg>
                    <p class="my-auto">Hubo un problema al intentar agregar el motivo. Por favor, inténtalo de nuevo más tarde.</p>
                </div>
                `
            });
            reject ();
        });
    });
}

function AgregarMotivo () {
    MSG.MostrarMensajeAsincrono ({ 
        titulo: 'Agregar nuevo motivo', 
        mensaje: `
        <div>
            <input id="in-nuevo-motivo" class="form-control mt-3" placeholder="Escribe el nuevo motivo...">
        </div>`,
        opciones: { aceptar: 'Agregar' },
        accion: () => ProcesarNuevoMotivo (),
        on_close: () => { tooltip_activo = false }
    });
}

ConfigurarUI ();