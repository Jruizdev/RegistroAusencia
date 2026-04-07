const btn_exportar = document.querySelector ('#btn-exportar-xls');

async function ValidarFechasConsulta () {
    return new Promise ((resolve, reject) => {
        const in_fecha_desde = document.querySelector ('.modal.show [data-info="fecha-desde"]');
        const in_fecha_hasta = document.querySelector ('.modal.show [data-info="fecha-hasta"]');

        const fecha_desde = new Date (in_fecha_desde.value);
        const fecha_hasta = new Date (in_fecha_hasta.value);

        let error = null;

        if (fecha_desde > fecha_hasta) error = new ErrorFecha (
            'La fecha de inicio no puede ser mayor que la fecha de fin', 
            in_fecha_desde
        );

        if (error) {
            ColocarTooltip (error, 3000, false);
            reject ();
            return;
        }
        resolve ();
    });
}

function GenerarArchivoDescargable (base64, nombre) {
    const link =    document.createElement ("a");
    link.href =     base64; 
    link.download = nombre; 
    link.type =     'application/octet-stream';
    document.body.appendChild (link);
    link.click(); 
    document.body.removeChild (link);
}

function MostrarDialogoExportacion () {

    const fecha_actual = new Date ();
    const dia = fecha_actual.getDate ();
    const mes = fecha_actual.getMonth () + 1;
    const anno = fecha_actual.getFullYear ();

    const ObtenerReporte = async () => {
        // Validar que el periodo de consulta sea correcto
        await ValidarFechasConsulta ()
        .then (() => {
            MSG.MostrarProcesoAccion ({
                titulo: 'Exportando registros',
                mensaje: `Se está generando el reporte en Excel. Por favor, espera...`,
                accion: () => ExportarRegistros ()
            });
        });
    };

    MSG.MostrarMensajeAsincrono ({
        titulo: 'Exportar registros de ausencia',
        mensaje: `
        <div class="alert alert-light shadow-sm" role="alert">
            <div class="d-flex">
                <svg class="me-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="40"><path fill="#6da1ccff" d="M320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM288 224C288 206.3 302.3 192 320 192C337.7 192 352 206.3 352 224C352 241.7 337.7 256 320 256C302.3 256 288 241.7 288 224zM280 288L328 288C341.3 288 352 298.7 352 312L352 400L360 400C373.3 400 384 410.7 384 424C384 437.3 373.3 448 360 448L280 448C266.7 448 256 437.3 256 424C256 410.7 266.7 400 280 400L304 400L304 336L280 336C266.7 336 256 325.3 256 312C256 298.7 266.7 288 280 288z"/></svg>
                <span>Especifica el periodo de consulta aplicable para el reporte.</span>
            </div>
        </div>
        <div class="d-flex my-3">
            <span class="me-3">Desde:</span>
            <input min="2025-12-18" data-info="fecha-desde" class="form-control" type="date" value="${ anno }-${ mes }-${ dia }">
        </div>
        <div class="d-flex">
            <span class="me-3">Hasta:</span>
            <input min="2025-12-18" data-info="fecha-hasta" class="form-control" type="date" value="${ anno }-${ mes }-${ dia }">
        </div>
        `,
        accion: () => ObtenerReporte (),
        backdrop_close: false
    });
}

function CrearReporteXLS (registros, alineacion_col) {
    return new Promise (async (resolve, reject) => {
        const formData = new FormData ();
        formData.append ('info_json', JSON.stringify (registros));
        formData.append ('alineacion_col', ArrayAString (alineacion_col));

        await fetch ('util/XLS.php', {
            method: 'POST',
            body: formData
        })
        .then ((res) => res.text ())
        .then ((xls) => {

            const fecha = new Date();

            GenerarArchivoDescargable (
                'data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64, ' + xls,
                'Reporte_Ausencias_' + 
                (fecha.getMonth () + 1).toString ().padStart (2, '0') +
                fecha.getDate ().toString ().padStart (2, '0') +   
                fecha.getFullYear ()
            );

            resolve (); return;
        })
        .catch ((error) => {
            MSG.MostrarMensaje ({
                titulo: 'Error',
                mensaje: 'Hubo un error al intentar procesar el reporte. Por favor, inténtalo de nuevo más tarde.'
            });
        });
    });
}

async function ExportarRegistros () {

    return new Promise (async (resolve, reject) => {

        // Obtener registros
        const registros_ausencias = [];
        const formConsulta = new FormData ();
        formConsulta.append ('accion', 'reporte-ausencias');

        await fetch ('config/bd.php', {
            method: 'POST',
            body: formConsulta
        })
        .then ((res) => res.json ())
        .then (async (registros) => {
            registros.forEach ((registro) => {

                const motivo =  registro ['Motivo'] == 'Otro' ? 
                                registro ['Motivo_adicional'] : 
                                registro ['Motivo'];

                registros_ausencias.push ({
                    No_nomina: registro ['no_nomina'],
                    Nombre: registro ['nombre'],
                    Fecha_ausencia: registro ['Fecha_ausencia'],
                    Fecha_registro: registro ['Fecha_registro'],
                    Motivo: motivo
                });
            });

            const alineacion_col = [
                ALINEACION_COLUMNAS.CENTRADA,
                ALINEACION_COLUMNAS.IZQUIERDA,
                ALINEACION_COLUMNAS.CENTRADA,
                ALINEACION_COLUMNAS.CENTRADA,
                ALINEACION_COLUMNAS.IZQUIERDA
            ];

            await CrearReporteXLS (registros_ausencias, alineacion_col)
            .finally (() => setTimeout(() => {
                // Se concluyó con el proceso de generación de reporte.
                // Esperar 500 ms para garantizar que el evento sea escuchado correctamente.
                resolve ();
            }, 500));
        })
        .catch ((error) => {
            MSG.MostrarMensaje ({
                titulo: 'Error',
                mensaje: 'Hubo un error al intentar procesar el reporte. Por favor, inténtalo de nuevo más tarde.'
            });
        });
    });
}

btn_exportar.addEventListener ('click', () => MostrarDialogoExportacion ());