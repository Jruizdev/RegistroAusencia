## Descripción general del proyecto

Aplicación web basada en PHP diseñada para gestionar y controlar las ausencias de los empleados. Proporciona una interfaz simplificada para que los empleados registren sus ausencias y un panel administrativo completo para que Recursos Humanos (RR. HH.) supervise, filtre y exporte estos registros.

## Propósito y alcance del sistema

El sistema presta servicio a dos grupos de usuarios principales:

* **Empleados:** Utilizan el formulario público para enviar solicitudes de ausencia, incluyendo detalles como el número de identificación del empleado, la fecha y el motivo de la ausencia.
* **Administradores de RR. HH.:** Utilizan un panel de control protegido para revisar el historial, buscar registros específicos, gestionar la lista de motivos de ausencia válidos y generar informes de Excel para fines de nómina o cumplimiento normativo.

## Puntos de entrada principales

La aplicación está estructurada en torno a dos puntos de acceso principales que satisfacen las necesidades específicas de empleados y administradores.

* **1. Registro de empleados**
Esta es la página de inicio predeterminada. Sirve como interfaz para que los empleados ingresen sus datos. Inicializa la conexión a la base de datos para obtener los "Motivos de Ausencia" disponibles y muestra el formulario de registro.

* **2. Panel de Administración de Recursos Humanos**
Esta página ofrece una visión general de todas las ausencias registradas. Incluye paginación del lado del servidor, filtros de búsqueda y opciones de ordenación.

