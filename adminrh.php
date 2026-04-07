<?php
require_once ('config/bd.php');

$bd = new BD ();

// Número máximo de registros por página 
define ('MAX_REG_PAG', 50);

// Parámetros de paginado
$criterio_busqueda = isset ($_GET ['buscar']) ? $_GET ['buscar'] : '';
$num_pags =          $bd->ObtenerNumPagsRegAusencia (MAX_REG_PAG, $criterio_busqueda);
$pag_actual =        isset ($_GET ['pag']) ? $_GET ['pag'] <= $num_pags ? $_GET ['pag'] : 1 : 1;

$registro_ausencias = $bd->RecuperarRegistrosAusencia (MAX_REG_PAG, $pag_actual, $criterio_busqueda);
$motivos_ausencia =   $bd->RecuperarMotivosAusencia ();

?>
<!DOCTYPE html>
<html lang="es">
    <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="stylesheet" href="css/bootstrap.min.css">
        <link rel="stylesheet" href="css/estilo.css">
        <link rel="stylesheet" href="css/paginacion.css">
        <link rel="stylesheet" href="css/tooltip.css">
        <link rel="stylesheet" href="css/preloader.css">
        <link rel="stylesheet" href="css/modal.css">
        <script src="js/bootstrap.bundle.min.js"></script>
        <title>Panel de Ausencias Para RR.HH</title>
    </head>
    <body class="d-flex">
        <main class="pe-5 py-5 pb-5 shadow">
            <img id="logo" src="#" class="pb-3">   
            <img id="aftermarket" src="#">
    
            <h4>Panel de Ausencias Para RR.HH</h4>

            <div class="d-flex flex-column my-3">
                <div class="d-flex flex-column flex-md-row">
                    <div class="flex-fill me-md-4">
                        <div class="campo-icono">
                            <span class="my-auto">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="25"><path fill="#AAA" d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z"/></svg>
                            </span>
                            <input id="in-busqueda" class="form-control" placeholder="Realizar búsqueda...">
                        </div>
                    </div>
                    <div class="w-md-25 ms-0 ms-md-auto mt-3 mt-md-0 campo-icono" title="Ordenar por...">
                        <span class="my-auto">
                            <button id="btn-ordenamiento" data-ordenamiento="desc">
                                <div class="icono-wrapper">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="25"><path fill="#AAA" d="M278.6 438.6L182.6 534.6C170.1 547.1 149.8 547.1 137.3 534.6L41.3 438.6C28.8 426.1 28.8 405.8 41.3 393.3C53.8 380.8 74.1 380.8 86.6 393.3L128 434.7L128 128C128 110.3 142.3 96 160 96C177.7 96 192 110.3 192 128L192 434.7L233.4 393.3C245.9 380.8 266.2 380.8 278.7 393.3C291.2 405.8 291.2 426.1 278.7 438.6zM352 544C334.3 544 320 529.7 320 512C320 494.3 334.3 480 352 480L384 480C401.7 480 416 494.3 416 512C416 529.7 401.7 544 384 544L352 544zM352 416C334.3 416 320 401.7 320 384C320 366.3 334.3 352 352 352L448 352C465.7 352 480 366.3 480 384C480 401.7 465.7 416 448 416L352 416zM352 288C334.3 288 320 273.7 320 256C320 238.3 334.3 224 352 224L512 224C529.7 224 544 238.3 544 256C544 273.7 529.7 288 512 288L352 288zM352 160C334.3 160 320 145.7 320 128C320 110.3 334.3 96 352 96L576 96C593.7 96 608 110.3 608 128C608 145.7 593.7 160 576 160L352 160z"/></svg>
                                </div>
                            </button>
                        </span>
                        <select id="in-ordenar" class="form-control">
                            <option value="0">Fecha</option>
                            <option value="1">Nombre</option>
                            <option value="2">No. de nómina</option>
                        </select>
                    </div>
                </div>

                <div id="filtro-busqueda" class="my-3" <?php echo $criterio_busqueda == '' ? 'hidden' : ''?>>
                    <div class="d-flex tags">
                        <div class="removable-tag d-flex">
                            <span class="descripcion my-auto"><?php echo $criterio_busqueda ?></span>
                            <button title="Limpiar búsqueda" onclick="LimpiarParametros ()">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="30"><path fill="#555" d="M320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM231 231C240.4 221.6 255.6 221.6 264.9 231L319.9 286L374.9 231C384.3 221.6 399.5 221.6 408.8 231C418.1 240.4 418.2 255.6 408.8 264.9L353.8 319.9L408.8 374.9C418.2 384.3 418.2 399.5 408.8 408.8C399.4 418.1 384.2 418.2 374.9 408.8L319.9 353.8L264.9 408.8C255.5 418.2 240.3 418.2 231 408.8C221.7 399.4 221.6 384.2 231 374.9L286 319.9L231 264.9C221.6 255.5 221.6 240.3 231 231z"/></svg>
                            </button>
                        </div>
                    </div>
                </div>
        
                <hr id="separador-barra" class="border-0 my-3" <?php echo $criterio_busqueda == '' ? '' : 'hidden' ?>>
                <div class="table-wrapper">
                    <table class="table tabla-ausencias">
                        <thead>
                            <tr>
                                <th colspan="4"><h5 class="text-uppercase">Registros de Ausencia</h5></th>
                                <th>
                                    <div class="d-flex">
                                        <button id="btn-exportar-xls" title="Exportar registros" class="ms-auto btn">
                                            <svg xmlns="http://www.w3.org/2000/svg" version="1.0" width="30" viewBox="0 0 100.000000 100.000000" preserveAspectRatio="xMidYMid meet">
                                                <g transform="translate(0.000000,100.000000) scale(0.100000,-0.100000)" fill="#000000" stroke="none">
                                                <path fill="#FFF" d="M208 904 c-34 -18 -37 -32 -41 -169 l-2 -110 -43 -6 c-71 -9 -77 -21 -80 -174 l-4 -135 30 -30 c23 -22 40 -30 66 -30 l36 0 0 -57 c1 -104 20 -113 239 -113 94 0 171 4 171 8 0 4 -17 25 -38 45 l-38 37 -127 0 -127 0 0 40 0 40 210 0 210 0 0 75 c0 88 7 95 99 95 l61 0 0 147 0 148 -102 102 -103 103 -195 0 c-153 -1 -201 -4 -222 -16z m372 -154 l0 -80 85 0 c84 0 85 0 85 -25 l0 -25 -250 0 -250 0 0 105 0 105 165 0 165 0 0 -80z m-387 -242 l14 -33 17 33 c12 23 23 32 41 32 l25 0 -26 -52 -27 -52 27 -47 c32 -58 32 -59 1 -59 -19 0 -28 8 -41 38 l-16 37 -15 -37 c-12 -29 -21 -38 -39 -38 -30 0 -30 0 2 61 l25 50 -25 44 c-32 54 -32 55 -1 55 19 0 28 -8 38 -32z m179 -50 l3 -83 43 -3 c34 -3 42 -7 42 -23 0 -18 -6 -20 -62 -17 l-63 3 -3 103 c-3 96 -2 102 17 102 18 0 20 -8 23 -82z m232 66 c9 -8 16 -22 16 -30 0 -19 -30 -18 -45 3 -13 17 -35 10 -35 -11 0 -7 17 -24 38 -37 28 -18 38 -32 40 -56 6 -65 -85 -82 -115 -22 -11 20 -10 25 4 28 9 2 22 -4 28 -13 16 -22 45 -20 45 2 0 11 -17 29 -37 43 -43 27 -54 66 -28 93 21 20 69 21 89 0z"/>
                                                <path fill="#FFF" d="M750 250 l0 -80 -62 0 -63 0 85 -85 85 -85 77 77 c43 43 78 81 78 85 0 5 -27 8 -60 8 l-60 0 0 80 0 80 -40 0 -40 0 0 -80z"/>
                                                </g>
                                            </svg>
                                        </button>
                                    </div>
                                </th>
                            </tr>
                            <tr>
                                <th class="text-center">No. nómina</th>
                                <th class="text-center">Nombre</th>
                                <th class="text-center">Fecha ausencia</th>
                                <th class="text-center">Fecha registro</th>
                                <th class="text-center">Motivo</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr <?php echo count ($registro_ausencias) > 0 ? 'hidden' : '' ?>>
                                <td colspan="5"><h6 class="text-center">No se encontraron resultados para esta búsqueda</h6></td>
                            </tr>
                            <?php
                            
                            foreach ($registro_ausencias as $registro) {
                                $motivo = $registro ['Motivo'] == 'Otro' ? $registro ['Motivo_adicional'] : $registro ['Motivo'];
                                $fecha_registro = date_create ($registro ['Fecha_registro']);
                                echo '
                                <tr>
                                    <td class="text-center" data-info="no_nomina">'.$registro ['no_nomina'].'</td>
                                    <td data-info="nombre">'.$registro ['nombre'].'</td>
                                    <td class="text-center" data-info="fecha_ausencia">'.$registro ['Fecha_ausencia'].'</td>
                                    <td class="text-center" data-info="fecha_registro">'.date_format ($fecha_registro, 'Y/m/d H:i:s').'</td>
                                    <td data-info="motivo">'.$motivo.'</td>
                                </tr>
                                ';
                            }
                            
                            ?>
                        </tbody>
                    </table>

                </div>

                <div class="d-flex">
                    <div class="paginacion mx-auto mt-3">
                        <button type="button" class="selector" onclick="PagAnterior (<?php echo $pag_actual ?>)"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" width="15"><path fill="#888" d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg></button>
                        <div class="scroll-indicadores <?php echo $num_pags > 1 ? '' : 'pagina-unica' ?>">
                            <?php
                                for ($i = 0; $i < $num_pags; $i++) {
                                    if ($i == ($pag_actual - 1)) echo '<button type="button" class="indicador-pag actual" onclick="CambiarPag ('.($i + 1).')">'.($i + 1).'</button>';
                                    else echo '<button type="button" class="indicador-pag" onclick="CambiarPag ('.($i + 1).')">'.($i + 1).'</button>';
                                }
                            ?>
                        </div>
                        <button type="button" class="selector" onclick="PagSiguiente (<?php echo $pag_actual ?>, <?php echo $num_pags?>)"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" width="15"><path fill="#888" d="M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg></button>
                    </div>
                </div>

            </div>

            <div class="d-flex flex-column my-3">
                <div class="table-wrapper">
                    <table class="table tabla-motivos">
                        <thead>
                            <tr>
                                <th style="width: 80%">
                                    <h5>Motivos de Ausencia</h5>
                                    <button class="me-2" title="Agregar nuevo motivo" onclick="AgregarMotivo ()">
                                        <span>AGREGAR</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="30"><path fill="#FFF" d="M320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM296 408L296 344L232 344C218.7 344 208 333.3 208 320C208 306.7 218.7 296 232 296L296 296L296 232C296 218.7 306.7 208 320 208C333.3 208 344 218.7 344 232L344 296L408 296C421.3 296 432 306.7 432 320C432 333.3 421.3 344 408 344L344 344L344 408C344 421.3 333.3 432 320 432C306.7 432 296 421.3 296 408z"/></svg>
                                    </button>
                                </th>
                            </tr>
                        </thead>
                        <tbody>

                            <?php

                            if (count ($motivos_ausencia) == 1 && $motivos_ausencia [0]['Id_motivo'] == '1') {
                                echo '
                                <tr class="motivos-vacio"><td>
                                    <h6 class="text-center">No se han agregado motivos de ausencia todavía</h6>
                                </td></tr>';
                            }

                            foreach ($motivos_ausencia as $motivo) {
                                if ($motivo ['Id_motivo'] != '1') {
                                    echo '
                                    <tr><td data-id="'.$motivo ['Id_motivo'].'">
                                        <span>'.$motivo ['Motivo'].'</span>
                                        <button class="btn-eliminar px-4" onclick="EliminarMotivo (this)">Eliminar</button>
                                    </td></tr>';
                                }
                            }
                            ?>

                        </tbody>
                    </table>
                </div>
            </div>

        </main>
    </body>
    <script src="js/paginacion.js"></script>
    <script src="js/validacion_in.js"></script>
    <script src="js/paginacion_overflow.js"></script>
    <script src="js/tbl_ordenamiento.js"></script> 
    <script src="js/idlein.js"></script>
    <script>
        var MAX_REG = <?php echo MAX_REG_PAG ?>;
        var pag_actual = <?php echo $pag_actual ?>;
    </script> 
    <script src="js/gestiontabla.js"></script>
    <script src="js/gestionmotivos.js"></script>
    <script src="js/xls.js"></script>
    <script src="js/reportexls.js"></script>
</html>