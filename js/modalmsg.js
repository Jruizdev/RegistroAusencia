/*

    Manejo de mensajes medainte componentes Modal; SE REQUIERE el uso de la librería de Bootstrap.

    Uso de parámetros para las funciones "MostrarMensajeAsincrono" y "MostrarMensaje":

    - titulo:         Título que se mostrará en el modal.
    - mensaje:        Cuerpo del modal; será tomado como texto, a menos que el parámetro "html" sea "true".
    - icono:          Ícono opcional para mostrar en el modal. Consultar sección de íconos disponibles.
    - backdrop_close: Al ser "true" el modal podrá ser cerrado dando clic fuera del modal.
    - tiene_opciones: Al ser "true" el modal mostrará dos botones; "aceptar" y "cancelar". El texto de estos botones puede personalizarse.
    - accion:         Acción que se realizará al presionar el botón "aceptar". Esta acción puede ser asíncrona, en dado caso, se deberá utilizar la función "MostrarMensajeAsincrono".
    - on_error:       Acción que se ejecutará al generarse un error durante la ejecución de una acción asíncrona.
    - opciones:       Etiquetas correspondientes a los botones "aceptar" y "cancelar". Se especifican de la siguiente forma: opciones: {aceptar: 'texto', cancelar: 'texto'}.
    - on_finally:     Acción que se ejecutará siempre al terminar una acción asíncrona, independientemente de si la ejecución fué correcta o no.
    - on_close:       Acción que se ejecutará siempre al cerrar un mensaje (modal) no asíncrono.

    */

const modals = [];

function ObtenerModalHTML (titulo_modal, contenido_modal) {
    const html =
    '<div class="modal-dialog modal-dialog-centered" role="document">' +
        '<div class="modal-content">' +
        '<div class="modal-header">' +
            '<h5 class="modal-title">' + titulo_modal + '</h5>' +
            '<button type="button" class="close btn-svg" data-tipo="cerrar-modal">' +
                '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" width="20"><path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/></svg>' +
            '</button>' +
        '</div>' +
        '<div class="modal-body">' +
            contenido_modal +
        '</div>' +
        '<div class="modal-footer">' +
            '<button type="button" class="btn btn-secondary py-2" data-tipo="btn-accion">Aceptar</button>' +
        '</div>' +
        '</div>' +
    '</div>';

    return html;
}

function ConfigurarModal (titulo, mensaje, icono, backdrop_close = true) {
    let icono_msg =       null;
    let contenido_modal = null;

    switch (icono) {
        case 'success': icono_msg =  iconos ['success']; break;
        case 'error': icono_msg =    iconos ['error']; break;
        case 'pregunta': icono_msg = iconos ['pregunta']; break;
    }
    if (icono_msg) {
        contenido_modal = 
        '<div class="d-flex flex-wrap mb-3">' + 
            '<div class="d-flex col-10 order-2 order-md-1 mx-auto"><p class="my-auto text-center text-sm-start">' + mensaje+ '</p></div>' + '<div class="mx-auto px-2 py-3 my-auto order-1 order-md-2">' + icono_msg + '</div>'
        '</div>';
    }
    else {
        contenido_modal =
        '<p class="mb-0">' + mensaje + '</p>';
    }
    const modal_html =       ObtenerModalHTML (titulo, contenido_modal);
    const componente_modal = document.createElement ('div');

    componente_modal.classList.add ('modal', 'fade');
    componente_modal.innerHTML = modal_html;

    if (!backdrop_close) {
        componente_modal.setAttribute ('data-bs-backdrop', 'static');
    }
    return componente_modal;
}

const iconos = {
    pregunta: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="50"><path fill="#CCC" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM169.8 165.3c7.9-22.3 29.1-37.3 52.8-37.3l58.3 0c34.9 0 63.1 28.3 63.1 63.1c0 22.6-12.1 43.5-31.7 54.8L280 264.4c-.2 13-10.9 23.6-24 23.6c-13.3 0-24-10.7-24-24l0-13.5c0-8.6 4.6-16.5 12.1-20.8l44.3-25.4c4.7-2.7 7.6-7.7 7.6-13.1c0-8.4-6.8-15.1-15.1-15.1l-58.3 0c-3.4 0-6.4 2.1-7.5 5.3l-.4 1.2c-4.4 12.5-18.2 19-30.6 14.6s-19-18.2-14.6-30.6l.4-1.2zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',
    success: '<svg class="icono-success" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="50"><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-111 111-47-47c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l64 64c9.4 9.4 24.6 9.4 33.9 0L369 209z"/></svg>',
    error: '<svg class="icono-error" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="50"><path d="M256 32c14.2 0 27.3 7.5 34.5 19.8l216 368c7.3 12.4 7.3 27.7 .2 40.1S486.3 480 472 480L40 480c-14.3 0-27.6-7.7-34.7-20.1s-7-27.8 .2-40.1l216-368C228.7 39.5 241.8 32 256 32zm0 128c-13.3 0-24 10.7-24 24l0 112c0 13.3 10.7 24 24 24s24-10.7 24-24l0-112c0-13.3-10.7-24-24-24zm32 224a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>'
};

function CrearMensaje () {
    const MostrarProcesoAccion = async ({
        titulo, 
        mensaje,
        accion = null,
        on_error = null,
        on_finally = null,
    }) => {
        const componente_modal = ConfigurarModal (titulo, mensaje, null, false);
        const btns_cerrar = componente_modal.querySelectorAll ('.close');
        const footer = componente_modal.querySelector ('.modal-footer');

        btns_cerrar.forEach ((btn) => btn.remove ());
        footer.remove ();

        // Eliminar otros modal (en caso de que existan)
        modals.forEach ((modal, i) => {
            modal.hide ();
            modals.splice (i, 1);

            modal._element.blur ();
            modal._element.remove ();
        });
        document.body.appendChild (componente_modal);

        const modal = new bootstrap.Modal (componente_modal);

        if (!accion) { 
            modal.hide (); return true; 
        }

        modals.push (modal);
        modal.show ();

        // Acción asíncrona (requiere una respuesta)
        return await accion ()
        .then (() => {
            // Se terminó de ejecutar la acción; cerrar modal
            modal.hide ();
            return true;
        })
        .catch (() => {
            // Se produjo un error al ejecutar la acción; ejecutar acción "on error"
            modal.hide ();
            if (on_error) on_error ();
            return false;
        })
        .finally (() => {
            modal.hide ();
            if (on_finally) on_finally ();
        });
    };

    const MostrarMensajeAsincrono = ({
        titulo, 
        mensaje,
        icono = null, 
        backdrop_close = true,
        tiene_opciones = false, 
        accion = null,
        on_error = null,
        on_finally = null,
        on_close = null,
        opciones = { aceptar: 'Aceptar', cancelar: 'Cancelar' }
    }) => {
        const componente_modal = ConfigurarModal (titulo, mensaje, icono, backdrop_close);

        if (tiene_opciones) {
            const btn_cerrar = document.createElement ('button');
            const footer = componente_modal.querySelector ('.modal-footer');

            btn_cerrar.innerHTML = opciones.cancelar;
            btn_cerrar.onclick = () => modal.hide ();
            footer.insertAdjacentElement ('afterbegin', btn_cerrar);
        }
        
        // Eliminar otros modal (en caso de que existan)
        modals.forEach ((modal, i) => {
            modal.hide ();
            modals.splice (i, 1);

            modal._element.blur ();
            modal._element.remove ();
        });
        document.body.appendChild (componente_modal);

        const modal =         new bootstrap.Modal (componente_modal);
        const btns_cerrar =   componente_modal.querySelectorAll ('button[data-tipo="cerrar-modal"]');
        const btn_accion =    componente_modal.querySelector ('button[data-tipo="btn-accion"]');
        const spinner_carga = document.createElement ('span');

        spinner_carga.classList.add ('spinner-border', 'spinner-border-sm', 'ms-2');
        btn_accion.innerHTML = opciones.aceptar;

        // Configurar botónes para cerrar
        btns_cerrar.forEach ((btn) => {
            btn.addEventListener ('click', () => {
                modal.hide ();
            });
        });
        // Configurar evento al cerrar modal
        componente_modal.addEventListener ('hidden.bs.modal', async () => {
            if (on_close instanceof Function) on_close ();
            componente_modal.remove ();
        });

        // Configurar eventos al cerrar modal
        componente_modal.addEventListener ('hide.bs.modal', (e) => {
            componente_modal.querySelectorAll ('button').forEach ((btn) => btn.blur ());
        });
        btn_accion.addEventListener ('click', async () => {
            if (!accion) { 
                modal.hide (); return true; 
            }
            btn_accion.appendChild (spinner_carga);

            // Acción asíncrona (requiere una respuesta)
            return await accion ()
            .then (() => {
                // Se terminó de ejecutar la acción; cerrar modal
                modal.hide ();
                return true;
            })
            .catch (() => {
                spinner_carga.remove ();
                // Se produjo un error al ejecutar la acción; ejecutar acción "on error"
                if (on_error) on_error ();
                return false;
            })
            .finally (() => {
                if (on_finally) on_finally ();
                return false;
            });
        });
        modals.push (modal);
        modal.show ();
        return true;
    };

    const MostrarMensaje = ({
            titulo, 
            mensaje, 
            icono = null, 
            backdrop_close = true, 
            tiene_opciones = false, 
            accion = null,
            on_cancelar = null,
            on_close = null,
            opciones = { aceptar: 'Aceptar', cancelar: 'Cancelar' }
    }) => {
        const componente_modal = ConfigurarModal (titulo, mensaje, icono, backdrop_close);

        if (tiene_opciones) {
            const btn_cerrar = document.createElement ('button');
            const footer = componente_modal.querySelector ('.modal-footer');

            btn_cerrar.textContent = opciones.cancelar;
            btn_cerrar.onclick = () => modal.hide ();
            btn_cerrar.setAttribute ('data-tipo', 'cerrar-modal')
            footer.insertAdjacentElement ('afterbegin', btn_cerrar);
        }

        // Eliminar otros modal (en caso de que existan)
        modals.forEach ((modal, i) => {
            modal.hide ();
            modals.splice (i, 1);
            
            modal._element.blur ();
            modal._element.remove ();
        });
        document.body.appendChild (componente_modal);

        const modal =         new bootstrap.Modal (componente_modal);
        const btns_cerrar =   componente_modal.querySelectorAll ('button[data-tipo="cerrar-modal"]');
        const btn_accion =    componente_modal.querySelector ('button[data-tipo="btn-accion"]');

        btn_accion.textContent = opciones.aceptar;

        // Configurar botónes para cerrar
        btns_cerrar.forEach ((btn) => {
            btn.addEventListener ('click', () => {
                if (on_cancelar) on_cancelar ();
                modal.hide ();
            });
        });
        
        // Configurar eventos al cerrar modal
        componente_modal.addEventListener ('hide.bs.modal', (e) => {
            componente_modal.querySelectorAll ('button').forEach ((btn) => btn.blur ());
        });
        componente_modal.addEventListener ('hidden.bs.modal', () => {
            if (on_close) on_close ();
            componente_modal.remove ();
        });

        // Configurar botón de acción
        btn_accion.addEventListener ('click', () => {
            //Ejecutar acción y cerrar modal
            if (accion) accion ();
            modal.hide ();
        });
        modal.show ();
        modals.push (modal);
        return true;
    }

    const CerrarMensaje = () => {
        modals.forEach ((modal, i) => {
            modal.hide ();
            modals.splice (i, 1);
            
            modal._element.blur ();
            modal._element.remove ();
        });
    };

    return { MostrarMensaje, MostrarMensajeAsincrono, MostrarProcesoAccion, CerrarMensaje }
}

export { CrearMensaje }