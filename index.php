<?php

require_once ('config/bd.php');

$bd = new BD ();

//$fecha_actual = new DateTime ();
$fecha_actual = date ('Y-m-d', strtotime('now'));
$fecha_minima = date ('Y-m-d', strtotime('-7 days'));
$fecha_maxima = date ('Y-m-d', strtotime('+7 days'));

$motivos_ausencia = ObtenerMotivosAusencia ();

?>
<!DOCTYPE html>
<html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="stylesheet" href="css/bootstrap.min.css">
        <link rel="stylesheet" href="css/estilo.css">
        <link rel="stylesheet" href="css/tooltip.css">
        <link rel="stylesheet" href="css/preloader.css">
        <link rel="stylesheet" href="css/modal.css">
        <script src="js/bootstrap.bundle.min.js"></script>
        <title>Registro de Ausencias</title>
    </head>
    <body class="d-flex">
        <main class="pe-5 py-5 pb-5 shadow">
            <img id="logo" src="#" class="pb-3">
            <img id="aftermarket" src="#">
            <h4>Registrar Ausencia</h4>
            <div class="contenedor-wrapper flex-column flex-sm-row w-100">
                <div class="contenedor mx-auto my-3 maxw-sm">
                    <div class="titulo px-3 py-3">Datos del Empleado</div>
                    <div class="d-flex flex-column p-4">
                        <div class="d-flex">
                            <svg class="m-auto" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="150"><path fill="#AAA" d="M463 448.2C440.9 409.8 399.4 384 352 384L288 384C240.6 384 199.1 409.8 177 448.2C212.2 487.4 263.2 512 320 512C376.8 512 427.8 487.3 463 448.2zM64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576C178.6 576 64 461.4 64 320zM320 336C359.8 336 392 303.8 392 264C392 224.2 359.8 192 320 192C280.2 192 248 224.2 248 264C248 303.8 280.2 336 320 336z"/></svg>
                        </div>
                        <div class="input-personalizado d-flex mb-3 mt-3">
                            <div class="svg-wrapper d-flex">
                                <svg class="m-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="20"><path fill="#FFF" d="M278.7 64.7C296 68.4 307 85.4 303.3 102.7L284.2 192L410.7 192L432.7 89.3C436.4 72 453.4 61 470.7 64.7C488 68.4 499 85.4 495.3 102.7L476.2 192L544 192C561.7 192 576 206.3 576 224C576 241.7 561.7 256 544 256L462.4 256L435 384L502.8 384C520.5 384 534.8 398.3 534.8 416C534.8 433.7 520.5 448 502.8 448L421.2 448L399.2 550.7C395.5 568 378.5 579 361.2 575.3C343.9 571.6 332.9 554.6 336.6 537.3L355.7 448L229.2 448L207.2 550.7C203.5 568 186.5 579 169.2 575.3C151.9 571.6 140.9 554.6 144.6 537.3L163.8 448L96 448C78.3 448 64 433.7 64 416C64 398.3 78.3 384 96 384L177.6 384L205 256L137.2 256C119.5 256 105.2 241.7 105.2 224C105.2 206.3 119.5 192 137.2 192L218.8 192L240.8 89.3C244.4 72 261.4 61 278.7 64.7zM270.4 256L243 384L369.5 384L396.9 256L270.4 256z"/></svg>
                            </div>
                            <input id="no-nomina" class="form-control" placeholder="No. de nómina" type="number" min="0">
                        </div>
                    </div>
                </div>
                <div class="contenedor mx-auto my-3 p-4">
                    <h5>Detalles de la Ausencia</h5>
                    <div class="d-flex flex-column pt-3">
                        <div>
                            <label for="fecha" class="pb-2">Fecha:</label>
                            <input 
                                class="form-control mb-3" 
                                min="<?php echo $fecha_minima ?>" 
                                max="<?php echo $fecha_maxima?>" 
                                data-min="<?php echo $fecha_minima ?>"
                                data-max="<?php echo $fecha_maxima?>"
                                type="date" 
                                id="fecha" 
                                name="fecha"
                                value="<?php echo $fecha_actual ?>"
                            >
                        </div>
                        <div>
                            <label for="motivo" class="pb-2">Motivo:</label>
                            <select class="form-control" id="motivo" name="motivo" data-default="0">
                                <option value="0" hidden>Selecciona el motivo...</option>
                                <?php
                                // Enlistar motivos recuperados de la BD
                                foreach ($motivos_ausencia as $motivo) {
                                    echo '<option value="'.$motivo ['Id_motivo'].'">'.$motivo ['Motivo'].'</option>';
                                }
                                ?>
                            </select>
                        </div>
                        <div class="collapse" id="collapse-motivo">
                            <div>
                                <input id="motivo-adicional" class="mt-4 form-control" data-habilitado="false" placeholder="Especifique el motivo">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="btn-wrapper ms-auto me-auto ms-sm-auto me-sm-0">
                <button id="btn-enviar" class="btn btn-enviar px-5">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="20"><path fill="#fff" d="M568.4 37.7C578.2 34.2 589 36.7 596.4 44C603.8 51.3 606.2 62.2 602.7 72L424.7 568.9C419.7 582.8 406.6 592 391.9 592C377.7 592 364.9 583.4 359.6 570.3L295.4 412.3C290.9 401.3 292.9 388.7 300.6 379.7L395.1 267.3C400.2 261.2 399.8 252.3 394.2 246.7C388.6 241.1 379.6 240.7 373.6 245.8L261.2 340.1C252.1 347.7 239.6 349.7 228.6 345.3L70.1 280.8C57 275.5 48.4 262.7 48.4 248.5C48.4 233.8 57.6 220.7 71.5 215.7L568.4 37.7z"/></svg>
                </button>
            </div>
        </main>
    </body>
    <script type="module" src="./js/modalmsg.js"></script>
    <script src="js/validacion_in.js"></script>
    <script src="js/ui.js"></script>
</html>