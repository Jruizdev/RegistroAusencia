<?php
require_once ('../vendor/autoload.php');

use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use PhpOffice\PhpSpreadsheet\Style\Alignment;
use PhpOffice\PhpSpreadsheet\Style\Border;
use PhpOffice\PhpSpreadsheet\Style\Color;
use PhpOffice\PhpSpreadsheet\Style\Fill;

$FORMATO = [

    // Arrays de formato
    'CABECERA' => [
        'alignment' => [
            'vertical' => Alignment::VERTICAL_CENTER,
            'horizontal' => Alignment::HORIZONTAL_CENTER
        ],
        'fill' => [
            'fillType'   => Fill::FILL_SOLID,
            'startColor' => ['rgb' => '2B2A2A'],
        ],
        'font' => [ 
            'color' => ['rgb' => 'FFFFFF'],
            'bold' => true
        ]
    ],
    'CELDAS_LEFT' => [
        'alignment' => [
            'vertical' => Alignment::VERTICAL_CENTER,
            'horizontal' => Alignment::HORIZONTAL_LEFT
        ],
        'borders' => [
            'allBorders' => [
                'borderStyle' => Border::BORDER_THIN, 
                'color' => ['argb' => 'FF000000'], 
            ],
        ]
    ],
    'CELDAS_RIGHT' => [
        'alignment' => [
            'vertical' => Alignment::VERTICAL_CENTER,
            'horizontal' => Alignment::HORIZONTAL_RIGHT
        ],
        'borders' => [
            'allBorders' => [
                'borderStyle' => Border::BORDER_THIN, 
                'color' => ['argb' => 'FF000000'], 
            ],
        ]
    ],
    'CELDAS_CENT' => [
        'alignment' => [
            'vertical' => Alignment::VERTICAL_CENTER,
            'horizontal' => Alignment::HORIZONTAL_CENTER
        ],
        'borders' => [
            'allBorders' => [
                'borderStyle' => Border::BORDER_THIN, 
                'color' => ['argb' => 'FF000000'], 
            ],
        ]
    ],
];

if (!isset ($_POST ['info_json'])) {
    echo "No se recibió la información"; exit;
} 
else GenerarReporteXLS ();

function NumeroALetraColumna ($number) {
    $letter = '';
    while ($number > 0) {
        $mod = ($number - 1) % 26;
        $letter = chr(65 + $mod) . $letter;
        $number = (int)(($number - $mod) / 26);
    }
    return $letter;
}

function CrearPagina ($pagina, $info, $alineacion_col) {
    global $FORMATO;

    foreach ($info as $i => $datos) {

        $j = 0;

        foreach ($datos as $key => $dato) {
            $columna = NumeroALetraColumna ($j + 1);
            $celda = $columna.($i + 2);

            if ($i == 0) {
                $pagina->setCellValue ($columna.($i + 1), str_replace ('_', ' ', $key));
                $pagina->getStyle ($columna.($i + 1))->applyFromArray ($FORMATO ['CABECERA']);
            }

            $pagina->setCellValue ($celda, $dato);
            $pagina->getColumnDimension ($columna)->setAutoSize (true);

            if (isset ($alineacion_col) && isset ($alineacion_col [$j])) 
                // Aplicar alineación personalizada correspondiente a la columna
                $pagina->getStyle ($celda)->applyFromArray ($FORMATO [$alineacion_col [$j]]);
            else
                // Alineación por defecto a la izquierda
                $pagina->getStyle ($celda)->applyFromArray ($FORMATO ['CELDAS_LEFT']);
            $j++;
        }
    } 
}

function GenerarReporteXLS () {

    // Obtener infomación que se convertirá en tabla
    $informacion = json_decode ($_POST ['info_json']);
    $alineacion =  null;
    
    // Obtener la alineación de las columnas de la tabla
    if (isset ($_POST ['alineacion_col'])) 
        $alineacion = explode (',', $_POST ['alineacion_col']);

    $spreadsheet = new Spreadsheet (); 
    $pagina = $spreadsheet->getActiveSheet ();

    // Información que se mostrará en la hoja
    /*$informacion = [
        '0' => [
            'No_nomina' => '2572',
            'Nombre' => 'Jonathan Ruiz Olvera',
            'Fecha_ausencia' => '12/18/2025',
            'Fecha_registro' => '12/18/2025 06:30:00',
            'Motivo' => 'Enfermedad'
        ]
    ];*/

    // Alineación de las columnas
    /*$alineacion = [
        'CELDAS_CENT', 
        'CELDAS_LEFT', 
        'CELDAS_CENT', 
        'CELDAS_CENT', 
        'CELDAS_LEFT'
    ];*/

    @CrearPagina ($pagina, $informacion, $alineacion);

    ///////////////////////////////////////////////////
    //header ('Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    //header ('Content-Disposition: attachment; filename="reporte.xlsx"');
    //header ('Cache-Control: max-age=0');
    ///////////////////////////////////////////////////

    // Generar y devolver archivo de reporte
    $spreadsheet->setActiveSheetIndex (0);
    $writer = new Xlsx ($spreadsheet);
    ob_start ();
    $writer->save ('php://output');
    $archivo_excel = @ob_get_contents ();
    ob_end_clean ();

    $base64 = base64_encode ($archivo_excel);
    echo $base64; exit;
}

?>