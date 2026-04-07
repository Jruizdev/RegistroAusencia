// Bandera para evitar múltiples tooltips activos al mismo tiempo
let tooltip_activo =   false;

class ErrorValidacion extends Error {
    constructor (msg, campo) {
        super (msg);
        this.campo = campo;
    }

    ObtenerMensaje () {
        return this.message;
    }
    ObtenerCampo () {
        return this.campo;
    }
}

class ErrorCampoVacio extends ErrorValidacion {
    constructor (msg, campo) {
        super (msg, campo);
        this.name = 'ErrorCampoVacio';
    }
}

class ErrorCampoNumerico extends ErrorValidacion {
    constructor (msg, campo) {
        super (msg, campo);
        this.name = 'ErrorCampoNumerico';
    }
}

class ErrorFecha extends ErrorValidacion {
    constructor (msg, campo) {
        super (msg, campo);
        this.name = 'ErrorCampoFecha';
    }
}

class ErrorCaracteresEspeciales extends ErrorValidacion {
    constructor (msg, campo) {
        super (msg, campo);
        this.name = 'ErrorCaracteresEspeciales';
    }
}

function ValidarSinCaracteresEspeciales (campo) {
    
    const no_permitir = /[!@#$%^&*(),.?":{}|<>]/g;

    if (no_permitir.test (campo.value.trim ())) 
        return new ErrorCaracteresEspeciales (
            'Este campo contiene uno o más caracteres especiales no permitidos', campo
        );
    return true;
}

function ValidarCampoVacio (campo) {
    if (
        campo.dataset.nulleable &&
        campo.dataset.nulleable == 'true'
    ) return true;

    const valido = campo.value.trim () != '';
    if (!valido) return new ErrorCampoVacio ('Es necesario llenar este campo.', campo);
    return true;
}

function ValidarLongitud (campo) {
    const max = campo.dataset.longitud_max || null;

    if (max && campo.value.length > max) {
        return new ErrorValidacion (`El valor no puede tener más de ${ max } caracteres.`, campo);
    }
    return true;
}

function ValidarSelector (campo) {
    if (!campo.tagName.toLowerCase ()) return true;

    if (campo.dataset.default && campo.value == campo.dataset.default) {
        return new ErrorValidacion ('Es necesario seleccionar una opción', campo);
    }
    return true;
}

function ValidarMultiplesCampos (campos) {
    if (!Array.isArray (campos)) {
        throw new Error ('El parámetro recibido en la validación de múltiples campos no es un arreglo.');
    }
    const errores = [];

    campos.forEach (campo => {
        const resultado = [
            // Realizar validación de cada campo
            ValidarCampoVacio (campo),
            ValidarSelector (campo),
            ValidarLongitud (campo),
            ValidarCampoNumerico (campo),
            ValidarFecha (campo)
        ];
        errores.push (
            ...resultado.filter (res => res instanceof ErrorValidacion)
        );
    });

    if (errores.length) {
        // Mostrar errores de los campos, en caso de que existan
        errores.forEach (error => ColocarTooltip (error, 3000, true));
        tooltip_activo = true;
        return false;
    }
    return true;
}

function ValidarFecha (campo) {
    if (campo.type != 'date') return true;

    const min = new Date (campo.dataset.min) || null;
    const max = new Date (campo.dataset.max) || null;
    const fecha_campo = new Date (campo.value);

    if (max && fecha_campo > max) {
        return new ErrorFecha (`La fecha no puede ser mayor a ${ max.toLocaleDateString () }.`, campo);
    } 
    else if (min && fecha_campo < min) {
        return new ErrorFecha (`La fecha no puede ser menor a ${ min.toLocaleDateString () }.`, campo);
    }
    return true;
}

function ValidarCampoNumerico (campo) {
    if (campo.type != 'number') return true;

    const valor = campo.value;
    const min = campo.dataset.min || null;
    const max = campo.dataset.max || null;

    if (isNaN (valor)) {
        return new ErrorCampoNumerico ('Éste campo únicamente acepta números.', campo);
    }
    if (min && valor < min) {
        return new ErrorCampoNumerico (`El valor no puede ser menor a ${ min }.`, campo);
    }
    if (max && valor > max) {
        return new ErrorCampoNumerico (`El valor no puede ser mayor a ${ max }.`, campo);
    }
    return true;
} 

function ColocarTooltip (error, tiempo_ms, validacion_multiple = false) {
    if (tooltip_activo) return;

    const tooltip =        document.createElement ('span');
    const campo_error =    error.ObtenerCampo ();

    tooltip.classList.add ('tooltip-msg');
    tooltip.textContent = error.ObtenerMensaje ();
    campo_error.insertAdjacentElement ('afterend', tooltip);
    campo_error.parentElement.style.position = 'relative';
    if (!validacion_multiple) tooltip_activo = true;

    setTimeout (() => {
        const EliminarToolip = () => {
            tooltip.remove ();
            tooltip.removeEventListener ('animationend', EliminarToolip);
            tooltip_activo = false;
        };
        tooltip.style.animation = 'FadeOut .3s';
        tooltip.addEventListener ('animationend', EliminarToolip);
    }, tiempo_ms);
}