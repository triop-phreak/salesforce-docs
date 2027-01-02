---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e304152d1f78df6935873d6070035bf7b49072476ce88ae3834e791436adb8df
title: Guardar y compartir el trabajo de Tableau Prep
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_save_share.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_save_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 204dc266ccf99e53547b53801082fa3370f6ff2592f51e1ab6b0497cedcf3ff6
description: Save and share Tableau Prep work, including extracts and published data sources.
---
[Saltar al contenido principal](#main-content)

# Guardar y compartir el trabajo

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

En cualquier momento del flujo, puede guardar manualmente su trabajo o dejar que Tableau lo haga automáticamente al crear o editar flujos en la web.Cuando se trabaja con flujos en la web, hay algunas diferencias.

Para obtener más información acerca de la creación de flujos en la web, consulte **Tableau Prep en la web** en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/prep_web_auth.htm) y [Tableau Cloud](https://help.tableau.com/current/online/es-es/prep_web_auth.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><th>Tableau Prep Builder</th><th>Tableau Prep en la web</th></tr><tr><td><ul><li>Vea una vista previa de los datos del flujo en <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</li><li>Incluya conexiones directas de archivos en la entrada de flujo o empaquete los archivos y publique el flujo empaquetado en el servidor.</li><li>Envíe el flujo a un archivo, una fuente de datos publicada o a una base de datos.</li></ul></td><td><ul><li>Cree y edite flujos en la web.</li><li>Cargue archivos para las entradas de flujo y conéctese a una variedad de fuentes de datos.</li><li>Envíe el flujo a una fuente de datos publicada o a una base de datos.</li></ul></td></tr></tbody></table>

Para mantener los datos actualizados, puede ejecutar manualmente los flujos desde Tableau Prep Builder o desde la línea de comandos.También puede ejecutar flujos publicados en Tableau Server o Tableau Cloud manualmente o siguiendo un programa.Para obtener más información sobre la ejecución de flujos, consulte [Publicar un flujo en Tableau Server o Tableau Cloud](https://help.tableau.com/current/prep/es-es/prep_conductor_publish_flow.htm#run_flows).

## Guardar un flujo

En Tableau Prep Builder, puede guardar manualmente el flujo para tener una copia de seguridad del trabajo antes de realizar más operaciones.El flujo se guarda con el formato de archivos de flujo de Tableau Prep (.tfl).

También puede empaquetar archivos locales (Excel, archivos de texto y extracciones de Tableau) con el flujo para compartirlo con otras personas, al igual que se empaqueta un libro de trabajo para compartirlo en Tableau Desktop.En un flujo solo pueden empaquetarse archivos locales.No se incluyen, por ejemplo, datos de conexiones de bases de datos.

En la creación web, los archivos locales se empaquetan automáticamente con nuestro flujo.Aún no se admiten las conexiones directas de archivos.

La configuración de rendimiento del flujo (como la optimización de consultas y las reglas de intercalación configuradas en el cuadro de diálogo Configuración de rendimiento) se guarda en el archivo de definición de flujo (.tfl / .tflx).Para obtener más información sobre esta configuración, consulte [Optimizar el rendimiento del flujo](https://help.tableau.com/current/prep/es-es/prep_optimize_performance.htm).

Los flujos empaquetados se guardan con el formato de archivos de flujo empaquetado de Tableau (.tflx).

- Para guardar el flujo manualmente, seleccione Archivo > Guardar en el menú superior.
- En Tableau Prep Builder, para empaquetar los archivos de datos con el flujo, siga una de estas opciones en el menú superior:
    - Seleccione Archivo > Exportar flujo empaquetado.
    - Seleccione Archivo > Guardar como.En el cuadro de diálogo Guardar como, seleccione Archivos de flujo de Tableau empaquetados en el menú desplegable Guardar como tipo.

### Guardar flujos automáticamente en la web

Si crea o edita flujos en la web, en cuanto realice un cambio en el flujo (conectarse a una fuente de datos, agregar un paso, etc.) su trabajo se guardará automáticamente cada pocos segundos como borrador para que no lo pierda.

Solo puede guardar flujos en el servidor en el que ha iniciado sesión.No puede crear un flujo borrador en un servidor e intentar guardarlo o publicarlo en otro servidor.Si desea publicar el flujo en un proyecto diferente en el servidor, utilice la opción del menú Archivo > Publicar como y, a continuación, seleccione el proyecto en el cuadro de diálogo.

Solo usted podrá ver los flujos borrador hasta que los publique y los haga disponibles para cualquier persona que tenga permisos para acceder al proyecto en su servidor.Los flujos en estado de borrador se categorizan con el distintivo Borrador para que pueda identificar fácilmente los flujos que están en curso.Si el flujo nunca se ha publicado, aparece el distintivo Nunca publicado junto al de Borrador.

![Una tabla de flujos por nombre y estado, como borrador o nunca publicado.](/tableau/current/es-es/prep/es-es/Img/prep_save_drafts.png)

Después de publicar un flujo y editarlo para volverlo a publicar, se crea una nueva versión.Puede ver una lista con las versiones del flujo en el cuadro de diálogo Historial de revisiones.En la página Explorar, haga clic en el menú **Acciones ![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png)** y seleccione Historial de revisiones.

Para obtener más información para gestionar el historial de revisiones, consulte [Trabajar con revisiones de contenido](https://help.tableau.com/current/pro/desktop/es-es/qs_revision_history.htm) en la ayuda de Tableau Desktop.

**Nota**: La opción de guardado automático está habilitada de manera predeterminada.Aunque no se recomienda, los administradores pueden deshabilitar el guardado automático en un sitio.Para desactivar el guardado automático, utilice el método de la API de REST de Tableau Server "Actualizar sitio" y establezca el atributo `flowAutoSaveEnabled` en false.Para obtener más información, consulte [Métodos del sitio de la API de REST de Tableau Server: actualizar sitio](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_sites.htm#update_site).

### Recuperación automática de archivos

De forma predeterminada, Tableau Prep Builder guarda automáticamente un borrador de cualquier flujo abierto si la aplicación se bloquea o da un error.Los flujos de borrador se guardan en la carpeta Flujos recuperados de Mi repositorio de Tableau Prep.La próxima vez que abra la aplicación, se mostrará un cuadro de diálogo con una lista de los flujos recuperados que puede seleccionar.Puede abrir un flujo recuperado y continuar donde lo dejó, o eliminar el archivo de flujo recuperado si no lo necesita.

**Nota:** Si ha recuperado flujos en la carpeta de Flujos recuperados, este cuadro de diálogo se muestra cada vez que abra la aplicación hasta que la carpeta esté vacía.

![El cuadro de diálogo de recuperación de archivos que muestra un único archivo recuperado llamado "Superstore", modificado por última vez el 7 de agosto de 2020.](/tableau/current/es-es/prep/es-es/Img/prep_filerecovery.png)

Si no desea que esta funcionalidad esté habilitada, como administrador, puede desactivarla durante la instalación o después de la instalación.Para obtener más información sobre cómo deshabilitar esta funcionalidad, consulte [Desactivar la recuperación de archivos](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_setting_changes.htm#turn-off-autosave-tableau-desktop-only) en la Guía de implementación de Tableau Desktop y Tableau Prep.

### Recuperar flujos eliminados

_Compatible con la creación web de Tableau Prep en Tableau Cloud y Tableau Server (versión 2025.3 o posterior)._

En la creación web, puede recuperar flujos eliminados previamente de la Papelera de reciclaje.Si la Papelera de reciclaje está activada, en lugar de eliminarse permanentemente, los flujos se mueven temporalmente a la Papelera de reciclaje, donde puede recuperarlos o eliminarlos permanentemente.Los flujos en estado de borrador se siguen eliminando de forma permanente.Para obtener más información sobre la Papelera de reciclaje, consulte [Papelera de reciclaje](https://help.tableau.com/current/online/es-es/recycle_bin.htm).

**Nota**: Esta funcionalidad aún no está disponible en Tableau Prep Builder.

Se necesita lo siguiente para usar esta funcionalidad:

- **Permisos**: debe tener asignado el rol de Administrador del sitio, Administrador del servidor, Creator o Explorer (puede publicar).
- **Configuración del sitio**: la Papelera de reciclaje está activada para su sitio
- **Estado del flujo**: el flujo debe estar publicado.

Su administrador establece el período de tiempo que los flujos se almacenan en la Papelera de reciclaje.

#### Recuperar un flujo

1. Desde la página de inicio, expanda el panel lateral y luego seleccione Papelera de reciclaje.
2. En la página Papelera de reciclaje, seleccione Flujos en el menú desplegable Tipo de contenido.
    
    ![Página Papelera de reciclaje, opciones de menú desplegable que muestran Flujos seleccionados.](/tableau/current/es-es/prep/es-es/Img/prep_recycle_bin_content_type.png)
3. Seleccione el menú Más acciones para el flujo que desea restaurar y luego seleccione Restaurar.
    
    ![Página de la papelera de reciclaje que muestra el menú Más acciones del flujo para restaurar un flujo eliminado.](/tableau/current/es-es/prep/es-es/Img/prep_recycle_bin_restore_menu.png)
4. Seleccione un proyecto como ubicación de restauración.
    
    ![Cuadro de diálogo Restaurar donde selecciona un proyecto para restaurar el flujo eliminado desde la Papelera de reciclaje.](/tableau/current/es-es/prep/es-es/Img/prep_recycle_bin_restore_dialog.png)
5. Seleccione Restaurar.

## Ver la salida del flujo en Tableau Desktop

**Nota**: Esta opción no está disponible en la web.

En ocasiones, al limpiar los datos es recomendable comprobar el progreso en Tableau Desktop.Cuando el flujo se abre en Tableau Desktop, Tableau Prep Builder crea un archivo .hyper de Tableau permanente y un archivo de fuente de datos de Tableau (.tds).Los archivos se guardan en el repositorio de Tableau en el archivo Fuentes de datos para que pueda experimentar con los datos en cualquier momento.

Cuando abre el flujo en Tableau Desktop, puede ver la muestra de datos con la que está trabajando en el flujo con las operaciones que se han aplicado hasta el paso seleccionado.

**Nota**: Aunque puede experimentar con los datos, Tableau solo expone una muestra de los datos y no podrá guardar el libro de trabajo como un libro empaquetado (.twbx).Cuando esté preparado para trabajar con los datos en Tableau, cree un paso de salida para el flujo y guarde el resultado en un archivo o como fuente de datos publicada, y luego conéctese a la fuente de datos completa en Tableau.

Para ver la muestra de datos en Tableau Desktop, haga lo siguiente:

1. Haga clic con el botón derecho en el paso en el que desee ver los datos y seleccione Vista previa en Tableau Desktop en el menú contextual.
    
    ![Un diagrama de flujo de datos con la opción Vista previa en Tableau Desktop seleccionada.](/tableau/current/es-es/prep/es-es/Img/prep_preview_in_desktop.png)
2. Tableau Desktop se abre en la pestaña Hoja.

## Crear archivos de extracción de datos y fuentes de datos publicadas

Para crear una salida de flujo, ejecútelo.Cuando ejecuta el flujo, los cambios se aplican a todo el conjunto de datos.Ejecutar el flujo da como resultado un archivo de fuente de datos de Tableau (.tds) y un archivo de extracción de datos de Tableau (.hyper).

**Nota**: Los flujos que incluyen datos espaciales solo se pueden generar en archivos .hyper o como una fuente de datos publicada.Actualmente no se admiten otros tipos de salida.Para obtener más información sobre el trabajo con datos espaciales, consulte [Crear cálculos y uniones espaciales.](https://help.tableau.com/current/prep/es-es/prep_spatial_calculations_and_joins.htm)

#### Tableau Prep Builder

Puede crear un archivo de extracción en la salida del flujo para usarlo en Tableau Desktop o compartir los datos con terceros.Cree un archivo de extracción en los formatos siguientes:

- Extracción Hyper (.hyper): este es el tipo de archivo de extracción de Tableau más reciente.
- Valores separados por comas (.csv): guarde la extracción en un archivo .csv para compartir los datos con terceros.La codificación del archivo CSV exportado será UTF-8 con BOM.
- Microsoft Excel (.xlsx): una hoja de cálculo de Microsoft Excel.

#### Tableau Prep Builder y en la web

Publique su salida de flujo como fuente de datos publicada o salida a una base de datos.

- Guarde la salida de su flujo como fuente de datos en Tableau Server o Tableau Cloud para compartir sus datos y proporcionar acceso centralizado a los datos que ha limpiado, a los que ha dado forma y combinado.
- Guarde su salida de flujo a una base de datos para crear, reemplazar o agregar los datos de la tabla con sus datos de flujo limpios y preparados.Para obtener más información, consulte [Guardar datos de salida de flujo en bases de datos externas](#write_to_DB)

Use la actualización incremental cuando ejecute su flujo para ahorrar tiempo y recursos al actualizar solo los datos nuevos en lugar de su conjunto de datos completo.Para obtener información sobre cómo configurar y ejecutar el flujo mediante una actualización incremental, consulte [Actualizar datos de flujo mediante la actualización incremental](https://help.tableau.com/current/prep/es-es/prep_incremental_refresh.htm).

Si tiene activada la configuración de rendimiento del flujo (como la optimización de consultas y las reglas de compaginación configuradas en el cuadro de diálogo Configuración de rendimiento), al publicar flujos en Tableau Server para ejecuciones de flujo programadas, la configuración de rendimiento de consultas guardada regirá la ejecución por lotes en el motor del procesador en segundo plano, tal como lo hace durante la creación interactiva en Tableau Prep Builder.Para obtener más información, consulte [Optimizar el rendimiento del flujo](https://help.tableau.com/current/prep/es-es/prep_optimize_performance.htm).

**Nota:** Para publicar la salida de Tableau Prep Builder en Tableau Server, la API de REST de Tableau Server debe estar activada.Para obtener más información, consulte [Requisitos de la API de REST](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_requ.htm) en la ayuda de la API de REST de Tableau.Para publicar en un servidor que use certificados de cifrado de la Capa de sockets seguros (SSL), se necesitan más pasos de configuración en el equipo donde se ejecute Tableau Prep Builder.Para obtener más información, consulte [Antes de instalar](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_intro.htm) en la guía de implementación de Tableau Desktop y Tableau Prep Builder.

#### Incluir parámetros en su flujo de salida

_Compatible con Tableau Prep Builder y en la web a partir de la versión 2021.4_

Incluya valores de parámetros en los nombres de archivo de salida, rutas, nombres de tablas o scripts de SQL personalizado de su flujo, (versión 2022.1.1 y posteriores) para ejecutar fácilmente sus flujos para diferentes conjuntos de datos.Para obtener más información, consulte [Crear y usar parámetros en flujos](https://help.tableau.com/current/prep/es-es/prep_parameters.htm).

### Crear una extracción en un archivo

**Nota:** Esta opción de salida no está disponible al crear o editar flujos en la web.

1. Haga clic en el icono del signo más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) en un paso y seleccione Añadir salida.
    
    Si ha ejecutado el flujo previamente, haga clic en el botón de ejecución del flujo ![El botón Ejecutar flujo se muestra como una flecha que apunta hacia la derecha.](/tableau/current/es-es/prep/es-es/Img/prep_run_flow.png) en el paso Salida.Esto ejecuta el flujo y actualiza la salida.
    
    Se abre el panel Salida y se muestra una instantánea de los datos.
    
    ![Panel de salida de Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_outputpane.png)
2. En el panel izquierdo del menú desplegable Guardar salida en, seleccione Archivo.En versiones anteriores, seleccione Guardar en archivo.
3. Haga clic en el botón Examinar y, en el cuadro de diálogo Guardar extracción como, escriba un nombre para el archivo y haga clic en Aceptar.
4. En el campo Tipo de salida, seleccione uno de los siguientes tipos de salida.
    - Extracción de datos de Tableau (.hyper)
    - Valores separados por comas (.csv)
    
    **Nota**: A partir de la versión 2026.3, al generar un archivo .csv, puede incluir un separador de campos (como coma, barra vertical o barra partida).Si utiliza esta salida como entrada para otro flujo, Tableau Prep detectará automáticamente el separador de campos al ingerir la fuente de datos.
5. (Tableau Prep Builder) En la sección Opciones de escritura, vea la opción de escritura predeterminada para escribir los nuevos datos en los archivos y realice los cambios necesarios.Para obtener más información, consulte [Configurar opciones de escritura](https://help.tableau.com/current/prep/es-es/prep_incremental_refresh.htm#flow-writeoptions).
    
    - Crear tabla: esta opción crea una nueva tabla o reemplaza la tabla actual con la nueva salida.
    - Anexar a la tabla: esta opción agrega los nuevos datos a la tabla actual.Si la tabla aún no existe, se crea una nueva tabla y las ejecuciones posteriores agregarán nuevas filas a esta tabla.
        
        **Nota**: Anexar a la tabla no es compatible con el tipo de salida .csv.Para obtener más información acerca de las combinaciones de actualización admitidas, consulte [Opciones de actualización de flujo](https://help.tableau.com/current/prep/es-es/prep_incremental_refresh.htm#refresh-options)
6. Haga clic en Ejecutar flujo para ejecutar el flujo y generar el archivo de extracción.

### Crear una extracción en una hoja de trabajo de Excel

_Compatible con Tableau Prep Builder 2021.1.2 y versiones posterioresEsta opción de salida no está disponible al crear o editar flujos en la web ni al crear salidas para flujos que incluyen datos espaciales._

Al generar datos de flujo a una hoja de cálculo de Microsoft Excel, puede crear una nueva hoja de cálculo o anexar o reemplazar datos en una hoja de cálculo existente.Se aplican las siguientes condiciones:

- Solo se admiten formatos de archivo .xlsx de Microsoft Excel.
- Las filas de la hoja de cálculo comienzan en la celda A1.
- Al anexar o reemplazar datos, se supone que la primera fila son encabezados.
- Los nombres de encabezado se agregan al crear una nueva hoja de cálculo, pero no al agregar datos a una hoja de cálculo existente.
- Cualquier formato o fórmula en las hojas de cálculo existentes no se aplica a la salida del flujo.
- Actualmente no se admite escribir en tablas o rangos con nombre.
- Actualmente no se admite la actualización incremental.

**Datos de flujo de salida a un archivo de hoja de cálculo de Microsoft Excel**

1. Haga clic en el icono del signo más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) en un paso y seleccione Añadir salida.
    
    Si ha ejecutado el flujo previamente, haga clic en el botón de ejecución del flujo ![El botón Ejecutar flujo se muestra como una flecha que apunta hacia la derecha.](/tableau/current/es-es/prep/es-es/Img/prep_run_flow.png) en el paso Salida.Esto ejecuta el flujo y actualiza la salida.
    
    Se abre el panel Salida y se muestra una instantánea de los datos.
    
    ![Datos de flujo de salida a un archivo de hoja de cálculo de Microsoft Excel](/tableau/current/es-es/prep/es-es/Img/prep_write_to_excel3.png)
2. En el panel izquierdo del menú desplegable Guardar salida en, seleccione Archivo.
3. Haga clic en el botón Examinar y, en el cuadro de diálogo Guardar extracción como, escriba o seleccione el nombre del archivo y haga clic en Aceptar.
4. En el campo Tipo de salida, seleccione Microsoft Excel (.xlsx).
    
    ![Datos de flujo de salida a un archivo de hoja de cálculo de Microsoft Excel](/tableau/current/es-es/prep/es-es/Img/prep_write_to_excel4.png)
5. En el campo Hoja de cálculo, seleccione la hoja de cálculo en la que desea escribir los resultados o escriba un nuevo nombre en el campo en su lugar y, a continuación, haga clic en Crear nueva tabla.
6. En la sección Opciones de escritura, seleccione una de las siguientes opciones:
    - Crear tabla: crea o vuelve a crear (si el archivo ya existe) la hoja de cálculo con los datos de flujo.
    - Anexar a la tabla: agrega nuevas filas a una hoja de cálculo existente.Si la hoja de cálculo no existe, se crea una y las ejecuciones de flujo posteriores agregan filas a esa hoja de cálculo.
    - Reemplazar datos: reemplaza todos los datos existentes excepto la primera fila de una hoja de cálculo existente por los datos de flujo.
        
        Una comparación de campos muestra los campos del flujo que coinciden con los campos de la hoja de cálculo, si ya existe.Si la hoja de cálculo es nueva, se muestra una coincidencia de campo uno a uno.Se omiten los campos que no coincidan.
        
        ![Datos de flujo de salida a un archivo de hoja de cálculo de Microsoft Excel](/tableau/current/es-es/prep/es-es/Img/prep_write_to_Excel2.png)
7. Haga clic en Ejecutar flujo para ejecutar el flujo y generar el archivo de extracción de Microsoft Excel.

### Crear una fuente de datos publicada

1. Haga clic en el icono del signo más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) en un paso y seleccione Añadir salida.
    
    **Nota**: Tableau Prep Builder actualiza las fuentes de datos publicadas previamente y mantiene cualquier modelado de datos (por ejemplo, campos calculados, formato de números, etc.) que pueda incluirse en la fuente de datos.Si la fuente de datos no se puede actualizar, la fuente de datos, incluido el modelado de datos, se reemplazará en su lugar.
2. Se abre el panel Salida y se muestra una instantánea de los datos.
    
    ![El campo Guardar salida en está configurado en Fuente de datos publicada.Se muestra una tabla de datos.](/tableau/current/es-es/prep/es-es/Img/prep_publishasdatasource2.png)
3. En la lista desplegable Guardar salida en, seleccione Fuente de datos publicada (Publicar como fuente de datos en versiones anteriores).Complete los campos siguientes:
    - Servidor (solo en Tableau Prep Builder): seleccione el servidor donde desea publicar la fuente y la extracción de datos.Si no ha iniciado sesión en un servidor, se le pedirá que inicie sesión.
        
        **Nota:** A partir de la versión 2020.1.4 de Tableau Prep Builder, después de iniciar sesión en el servidor, Tableau Prep Builder recuerda el nombre del servidor y las credenciales al cerrar la aplicación.La próxima vez que abra la aplicación, se abrirá su sesión en el servidor.
        
        En Mac, se le pedirá que proporcione acceso al almacén de claves de Mac para que Tableau Prep Builder pueda usar certificados SSL de forma segura con el fin de conectarse a su entorno de Tableau Server o Tableau Cloud.
        
        Si usted está saliendo a Tableau Cloud, incluya el pod en el que está alojado su sitio en el “serverUrl”.Por ejemplo, “https://eu-west-1a.online.tableau.com”, no “https://online.tableau.com”.
    - Proyecto: seleccione el proyecto en el que desea cargar la fuente y la extracción de datos.
    - Nombre: escriba un nombre de archivo.
    - Descripción: escriba una descripción de la fuente de datos.
4. (Tableau Prep Builder) En la sección Opciones de escritura, vea la opción de escritura predeterminada para escribir los nuevos datos en los archivos y realice los cambios necesarios.Para obtener más información, consulte [Configurar opciones de escritura](https://help.tableau.com/current/prep/es-es/prep_incremental_refresh.htm#flow-writeoptions)
    - Crear tabla: esta opción crea una nueva tabla o reemplaza la tabla actual con la nueva salida.
    - Anexar a la tabla: esta opción agrega los nuevos datos a la tabla actual.Si la tabla aún no existe, se crea una nueva tabla y las ejecuciones posteriores agregarán nuevas filas a esta tabla.
5. Haga clic en Ejecutar flujo para ejecutar el flujo y publicar la fuente de datos.

## Guardar datos de salida de flujo en bases de datos externas

_Esta opción de salida no está disponible al crear salidas para flujos que incluyen datos espaciales._

> [!IMPORTANT]
> 
> **Importante:** esta función le permite eliminar y reemplazar datos de forma permanente en una base de datos externa.Asegúrese de que tiene permisos para escribir en la base de datos.  
> Para evitar la pérdida de datos, puede usar la opción SQL personalizado para realizar una copia de los datos de la tabla y ejecutarlos antes de escribir los datos de flujo en la tabla.

Puede conectarse a datos desde cualquiera de los conectores que Tableau Prep Builder o la web admitan y generar datos a una base de datos externa.Esto le permite agregar o actualizar datos en la base de datos con datos limpios y preparados del flujo cada vez que se ejecuta el flujo.Esta funcionalidad está disponible para las opciones de actualización incremental y completa salvo que se indique lo contrario.Para obtener más información sobre cómo ejecutar configurar la actualización incremental, consulte [Actualizar datos de flujo mediante la actualización incremental](https://help.tableau.com/current/prep/es-es/prep_incremental_refresh.htm).

Al guardar la salida de flujo en una base de datos externa, Tableau Prep hace lo siguiente:

1. Genera las filas y ejecuta los comandos SQL en la base de datos.
2. Escribe los datos en una tabla temporal (o área de ensayo si se envía a Snowflake) en la base de datos de salida.
3. Si la operación se realiza correctamente, los datos se mueven de la tabla temporal (o el área de ensayo de Snowflake) a la tabla de destino.
4. Ejecuta los comandos SQL que desea ejecutar después de escribir los datos en la base de datos.

Si se produce un error en el script SQL, se producirá un error en el flujo.Sin embargo, los datos se seguirán cargando en las tablas de base de datos.Puede intentar ejecutar el flujo de nuevo o ejecutar manualmente el script SQL en la base de datos para aplicarlo.

### Opciones de salida

Puede seleccionar las siguientes opciones al escribir datos en una base de datos.Si la tabla aún no existe, se crea cuando se ejecuta el flujo por primera vez.

- Anexar a la tabla: esta opción agrega datos a la tabla actual.Si la tabla no existe, se crea cuando se ejecuta por primera vez el flujo y se agregan datos a esa tabla con cada ejecución de flujo posterior.
- Crear tabla: esta opción crea una nueva tabla con los datos del flujo.Si la tabla ya existe, la tabla y cualquier estructura de datos o propiedades existentes definidas para la tabla se eliminan y se reemplazan por una nueva tabla que utiliza la estructura de datos de flujo.Los campos que existen en el flujo se agregan a la nueva tabla de base de datos.
- Reemplazar datos: esta opción elimina los datos de la tabla existente y los reemplaza por los datos del flujo, pero conserva la estructura y las propiedades de la tabla de base de datos.Si la tabla no existe, la tabla se crea cuando se ejecuta el flujo por primera vez y los datos de la tabla se reemplazan con cada ejecución de flujo posterior.

### Opciones adicionales

Además de las opciones de escritura, también puede incluir scripts SQL personalizados o agregar nuevas tablas a la base de datos.

- **Scripts de SQL personalizado**: especifique su SQL personalizado y seleccione si desea ejecutar su script antes, después o antes y después de que los datos se escriban en las tablas de base de datos.Puede usar estos scripts para crear una copia de la tabla de su base de datos antes de que los datos de flujo se escriban en la tabla, añadir un índice, otras propiedades de la tabla, etc.
    
    **Nota**: a partir de la versión 2022.1.1, también puede insertar parámetros en sus scripts de SQL.Para obtener más información, consulte [Aplicar parámetros de usuario a los pasos de salida](https://help.tableau.com/current/prep/es-es/prep_parameters.htm#output_parameters) .
- **Agregar una nueva tabla**: agregue una nueva tabla con un nombre único a la base de datos en lugar de seleccionar una de la lista de tablas existente.Si desea aplicar un esquema distinto del esquema predeterminado (Microsoft SQL Server y PostgreSQL), puede especificarlo mediante la sintaxis `[schema name].[table name]`.

### Bases de datos compatibles y requisitos de bases de datos

Tableau Prep admite la escritura de datos de flujo en tablas en un número selecto de bases de datos.Los flujos que se ejecutan siguiendo un programa en Tableau Cloud solo pueden escribir en estas bases de datos si están alojados en la nube.

Si se conecta a fuentes de datos locales, a partir de la versión 2025.1, puede usar un cliente de Tableau Bridge para conectarse y actualizar sus datos en Tableau Cloud.Esto requiere un cliente de Tableau Bridge configurado en una agrupación de clientes de Bridge, con el dominio agregado a la Lista de admisión de redes privadas.En Tableau Prep Builder y en la web, cuando se conecte a su fuente de datos, asegúrese de que la URL del servidor coincida con el dominio en la agrupación de Bridge.Para obtener más información, consulte "Bases de datos" en la sección Tableau Cloud en [Publicar un flujo desde Tableau Prep Builder](https://help.tableau.com/current/prep/es-es/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder).

Algunas bases de datos tienen restricciones o requisitos de datos.Tableau Prep también puede imponer algunos límites para mantener el máximo rendimiento al escribir datos en las bases de datos compatibles.En la tabla siguiente se enumeran las bases de datos donde puede guardar los datos de flujo y las restricciones o requisitos de la base de datos.Los datos que no cumplen estos requisitos pueden producir errores al ejecutar el flujo.

**Nota**: Aún no se admite la configuración de límites de caracteres para los campos.Sin embargo, puede crear las tablas de la base de datos que incluyan restricciones de límite de caracteres y, a continuación, usar la opción Reemplazar datos para reemplazar los datos pero mantener la estructura de la tabla en la base de datos.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Base de datos</th><th>Requisitos o restricciones</th></tr><tr><td>Amazon Redshift</td><td><ul><li>No se admiten secuencias de compilación.Consulte la documentación de <a href="https://docs.aws.amazon.com/es_es/redshift/index.html" target="_blank">Amazon Redshift</a> para obtener más información.</li><li>Los nombres de campo se escriben completamente en minúsculas.</li><li>Se pueden escribir hasta 8192 caracteres para los valores de campo de texto.Los valores más largos se truncan.</li></ul></td></tr><tr><td>Amazon S3 (solo salida)</td><td>Consulte <a href="#AmazonS3" class="xref">Guardar datos de salida de flujo en Amazon S3</a></td></tr><tr><td>Databricks</td><td><ul><li><p>Tableau Prep Builder o Tableau Server requieren el controlador ODBC de Databricks versión 2.8.2 o más reciente.Los controladores necesarios se implementan automáticamente en entornos de Tableau Cloud.</p></li><li><p>Compatible con Tableau Cloud o al publicar en Tableau Cloud (a partir de la versión 2025.3).</p></li><li><p>El nombre de la tabla no puede superar los 255 caracteres ni incluir ninguno de los siguientes caracteres:</p><ul><li><p>Punto (.)</p></li><li><p>Espacio ( )</p></li><li><p>Barra diagonal (/)</p></li><li><p>Todos los caracteres de control ASCII (00-1F hexadecimal)</p></li><li><p>El carácter SUPRIMIR (hexadecimal 7F)</p></li><li><p>Punto y coma (;)</p></li></ul></li><li><p>Solo admite las opciones de escritura <span class="uicontrol">Create</span> y <span class="uicontrol">Replace</span>.Actualmente, no se admite <span class="uicontrol">Append</span>.</p></li><li><p>Solo admite la actualización <span class="uicontrol">completa</span>.No se admite la actualización incremental.</p></li></ul></td></tr><tr><td>Google BigQuery</td><td><ul><li><p>Tableau puede escribir hasta 2 GB como resultados en la tabla.</p></li></ul></td></tr><tr><td>Microsoft SQL Server</td><td><ul><li>Se pueden escribir hasta 3072 caracteres para los valores de campo de texto.Los valores más largos se truncan.</li><li>(Versión: 2022.3.1 y posteriores) Las salidas de flujo publicadas en Tableau Server tienen acceso de escritura a una base de datos de Microsoft SQL Server mediante credenciales de ejecución.Consulte <code>maestro.output.write_to_mssql_using_runas</code> en <a href="https://help.tableau.com/current/server/es-es/cli_configuration-set_tsm.htm">Opciones de tsm configuration set</a>.</li></ul></td></tr><tr><td>MySQL</td><td><ul><li>Se pueden escribir hasta 8192 caracteres para los valores de campo de texto.Los valores más largos se truncan.</li></ul></td></tr><tr><td>Oracle</td><td><ul><li>Los nombres de campo y tabla no pueden superar los 30 caracteres.</li><li>Se pueden escribir hasta 1000 caracteres para los valores de campo de texto.Los valores más largos se truncan.</li><li>Los caracteres especiales en los nombres de campo pueden causar errores.</li></ul></td></tr><tr><td>Pivotal Greenplum Database</td><td><ul><li>Se pueden escribir hasta 8192 caracteres para los valores de campo de texto.Los valores más largos se truncan.</li></ul></td></tr><tr><td>PostgreSQL</td><td><ul><li>Se pueden escribir hasta 8192 caracteres para los valores de campo de texto.Los valores más largos se truncan.</li></ul></td></tr><tr><td>SAP HANA</td><td><ul><li>Se pueden escribir hasta 8192 caracteres para los valores de campo de texto.Los valores más largos se truncan.</li></ul></td></tr><tr><td>Snowflake</td><td><ul><li>Se pueden escribir hasta 8192 caracteres para los valores de campo de texto.Los valores más largos se truncan.</li><li><p>Las opciones de almacén deben configurarse para reanudarse automáticamente, de forma que Tableau Prep pueda escribir datos en el almacén de la base de datos.Para obtener más información, consulte <a href="https://docs.snowflake.com/en/user-guide/warehouses-overview.html#auto-suspension-and-auto-resumption" target="_blank">Suspensión y reanudación automáticas</a>en la documentación de Snowflake.</p></li></ul></td></tr><tr><td>Teradata</td><td><ul><li>Se pueden escribir hasta 1000 caracteres para los valores de campo de texto.Los valores más largos se truncan.</li></ul></td></tr><tr><td>Vertica</td><td><ul><li>Se pueden escribir hasta 8192 caracteres para los valores de campo de texto.Los valores más largos se truncan.</li></ul></td></tr></tbody></table>

### Guardar datos de flujo en una base de datos

**Nota**: Puede insertar sus credenciales para la base de datos al publicar el flujo.Para obtener más información sobre cómo insertar credenciales, consulte la sección **Bases de datos** en [Publicar un flujo desde Tableau Prep Builder](https://help.tableau.com/current/prep/es-es/prep_conductor_publish_flow.htm#Publish).

1. Haga clic en el icono del signo más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) en un paso y seleccione Añadir salida.
2. En la lista desplegable Guardar salida en, seleccione Base de datos y almacenamiento en la nube.
3. En la pestaña Configuración, introduzca la siguiente información:
    - En la lista desplegable Conexión, seleccione el conector de base de datos donde desea escribir la salida de flujo.Solo se muestran los conectores compatibles.Puede ser el mismo conector que usó para la entrada de flujo o un conector diferente.Si selecciona un conector diferente, se le pedirá que inicie sesión.
        
        > [!IMPORTANT]
        > 
        > **Importante:** asegúrese de tener permiso de escritura en la base de datos que seleccione.De lo contrario, el flujo podría procesar parcialmente los datos solamente.
        
        ![Guardar datos de flujo en una base de datos.](/tableau/current/es-es/prep/es-es/Img/prep_wtdb1_254.png)
    - En la lista desplegable Base de datos, seleccione la base de datos donde desea guardar los datos de salida de flujo.Los esquemas o bases de datos deben contener al menos una tabla para ser visibles en la lista desplegable.
    - En la lista desplegable Tabla, seleccione la tabla donde desea guardar los datos de salida de flujo.Según la opción de escritura que seleccione, se creará una nueva tabla, los datos de flujo reemplazarán los datos existentes en la tabla o los datos de flujo se agregarán a la tabla existente.
        
        Para crear una nueva tabla en la base de datos, escriba un nombre de tabla único en el campo y, a continuación, haga clic en Crear nueva tabla.Cuando se ejecuta el flujo por primera vez, independientemente de la opción de escritura que seleccione, la tabla se crea en la base de datos utilizando el mismo esquema que el flujo.
        
        ![Cuadro de diálogo Guardar la salida en.](/tableau/current/es-es/prep/es-es/Img/prep_wtdb3.png)
4. El panel Salida muestra una instantánea de los datos.Una comparación de campos muestra los campos del flujo que coinciden con los campos de la tabla, si la tabla ya existe.Si la tabla es nueva, se muestra una coincidencia de campo uno a uno.
    
    ![Guardar datos de flujo en una base de datos.](/tableau/current/es-es/prep/es-es/Img/prep_wtdb1.png)
    
    Si hay alguna discrepancia de campo, una nota de estado le muestra los errores.
    
    - **Sin coincidencia (se omite el campo)**: los campos existen en el flujo, pero no en la base de datos.El campo no se agregará a la tabla de base de datos a menos que seleccione la opción de escritura Crear tabla y realice una actualización completa.A continuación, los campos de flujo se agregan a la tabla de base de datos y utilizan el esquema de salida de flujo.
    - **Sin coincidencia (el campo contendrá valores Null)**: los campos existen en la base de datos pero no en el flujo.El flujo pasa un valor Null a la tabla de base de datos para el campo.Si el campo existe en el flujo, pero no coincide porque el nombre del campo es diferente, puede usar un paso de limpieza y editar el nombre del campo para que coincida con el nombre del campo de la base de datos.Para saber cómo editar el nombre del campo, consulte [Aplicar operaciones de limpieza](https://help.tableau.com/current/prep/es-es/prep_clean.htm#clean_list).
    - **Error: Los tipos de datos de campo no coinciden**: el tipo de datos asignado a un campo tanto en el flujo como en la tabla de base de datos para que escriba la salida debe coincidir, de lo contrario, se producirá un error en el flujo.Puede usar un paso de limpieza y editar el tipo de datos de campo para solucionarlo.Para obtener más información sobre cómo cambiar los tipos de datos, consulte [Revisar los tipos de datos asignados a los datos](https://help.tableau.com/current/prep/es-es/prep_explore.htm#reviewdatatypes).
5. Seleccione una opción de escritura.Puede seleccionar una opción diferente para la actualización completa e incremental y la opción se aplica al seleccionar el método de ejecución de flujo.Para obtener más información sobre cómo ejecutar un flujo mediante la actualización incremental, consulte [Actualizar datos de flujo mediante la actualización incremental](https://help.tableau.com/current/prep/es-es/prep_incremental_refresh.htm).
    - Anexar a la tabla: esta opción agrega datos a la tabla actual.Si la tabla no existe, se crea cuando se ejecuta por primera vez el flujo y se agregan datos a esa tabla con cada ejecución de flujo posterior.
    - Crear tabla: esta opción crea una nueva tabla.Si la tabla con el mismo nombre ya existe, la tabla existente se elimina y se reemplaza por la nueva tabla.Cualquier estructura de datos existente o propiedades definidas para la tabla también se eliminan y se reemplazan por la estructura de datos de flujo.Los campos que existen en el flujo se agregan a la nueva tabla de base de datos.
    - Reemplazar datos: esta opción elimina los datos de la tabla existente y los reemplaza por los datos del flujo, pero conserva la estructura y las propiedades de la tabla de base de datos.
6. (opcional) Haga clic en la pestaña SQL personalizado e introduzca su script SQL.Puede escribir un script para ejecutar antes y después de que los datos se escriban en la tabla.
    
    ![Guardar la salida en la tabla de base de datos.](/tableau/current/es-es/prep/es-es/Img/prep_wtdb4.png)
7. Haga clic en Ejecutar flujo para ejecutar el flujo y escribir los datos en la base de datos seleccionada.

## Guardar datos de salida de flujo en conjuntos de datos en CRM Analytics

_Compatible con Tableau Prep Builder y en la web a partir de la versión 2022.3._

**Nota**: CRM Analytics tiene varios requisitos y algunas limitaciones al integrar datos de fuentes externas.Para asegurarse de que puede escribir correctamente la salida de su flujo en CRM Analytics, consulte [Consideraciones antes de integrar datos en conjuntos de datos](https://help.salesforce.com/s/articleView?id=sf.bi_integrate_considerations.htm) en la ayuda de Salesforce.

Limpie sus datos con Tableau Prep y obtenga mejores resultados de predicción en CRM Analytics.Simplemente conéctese a los datos desde cualquiera de los conectores admitidos por Tableau Prep Builder o Tableau Prep en la web.Luego, aplique transformaciones para limpiar sus datos y envíe sus datos de flujo directamente a conjuntos de datos en CRM Analytics a los que tenga acceso.

Los flujos que envían datos a CRM Analytics no se pueden ejecutar mediante la interfaz de línea de comandos.Puede ejecutar flujos manualmente con Tableau Prep Builder o con una programación en la web con Tableau Prep Conductor.

### Requisitos previos

Para enviar datos de flujo a CRM Analytics, verifique que tenga las siguientes licencias, acceso y permisos en Salesforce y Tableau.

#### Requisitos de Salesforce

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisitos</th><th class="table--plain" style="text-align: left;">descripción</th></tr></thead><tbody><tr><td class="table--plain"><b>Permisos de Salesforce</b></td><td class="table--plain"><p>Debe tener una licencia de <span class="uicontrol">CRM Analytics Plus</span> o <span class="uicontrol">CRM Analytics Growth</span>.</p><p>La licencia <span class="uicontrol">CRM Analytics Plus</span> incluye los conjuntos de permisos:</p><ul><li><p><span class="uicontrol">Administrador de CRM Analytics Plus</span>: habilita todos los permisos necesarios para administrar la plataforma de CRM Analytics y Einstein Discovery, incluidos los permisos para crear y administrar aplicaciones y aplicaciones con plantillas de CRM Analytics.</p></li><li><p><span class="uicontrol">Usuario de CRM Analytics Plus</span>: habilita todos los permisos necesarios para usar la plataforma de CRM Analytics, Einstein Discovery y las aplicaciones y aplicaciones con plantilla de CRM Analytics.</p></li></ul><p>La licencia <span class="uicontrol">CRM Analytics Growth</span> incluye los conjuntos de permisos:</p><ul><li><p><span class="uicontrol">Administrador de CRM Analytics Growth</span>: habilita todos los permisos necesarios para administrar la plataforma de CRM Analytics, incluidos los permisos para crear y administrar aplicaciones y aplicaciones con plantillas de CRM Analytics.</p></li><li><p><span class="uicontrol">Usuario de CRM Analytics Growth</span>: habilita todos los permisos necesarios para usar la plataforma de CRM Analytics y las aplicaciones y aplicaciones con plantilla de CRM Analytics.</p></li></ul><p>Para obtener más información, consulte <a href="https://help.salesforce.com/s/articleView?id=sf.bi_help_setup_general.htm" target="_blank">Más información sobre las licencias y los conjuntos de permisos de CRM Analytics</a> y <a href="https://help.salesforce.com/s/articleView?id=sf.bi_help_setup_basic.htm" target="_blank">Seleccionar y asignar conjuntos de permisos de usuario</a> en la ayuda de Salesforce.</p></td></tr><tr><td class="table--plain"><p><b>Configuración del administrador</b></p></td><td class="table--plain"><p>Los administradores de Salesforce tendrán que configurar:</p><ul><li><b>Extensiones de Tableau Prep</b>: configurar Salesforce para <a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm" target="_blank">crear una aplicación cliente externa</a> (recomendado) o <a href="https://help.tableau.com/current/server/es-es/config_oauth_sfdc.htm#step-1-create-a-salesforce-connected-app" target="_blank">crear una aplicación conectada</a> (obsoleto) para Tableau Server (básico).Requerido solo para Tableau Server.</li></ul></td></tr></tbody></table>

#### Requisitos de Tableau Prep

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisitos</th><th class="table--plain" style="text-align: left;">descripción</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licencia y permisos de Tableau Prep</b></p></td><td class="table--plain"><p>Licencia Creator.</p><p>Como Creator, debe iniciar sesión en su cuenta de organización de Salesforce y autenticarse antes de poder seleccionar Aplicaciones y conjuntos de datos para generar sus datos de flujo.</p></td></tr><tr><td class="table--plain"><p><b>Conexiones de datos de OAuth</b></p></td><td class="table--plain"><p>Como administrador del servidor, configure Tableau Server con un ID de cliente de OAuth y un secreto en el conector.Esto es necesario para ejecutar flujos en Tableau Server.</p><p>Para obtener más información consulte <a href="https://help.tableau.com/current/server/es-es/config_oauth_sfdc.htm#step-2-configure-tableau-server-for-salesforcecom-oauth" target="_blank">Configurar <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> para OAuth de Salesforce.com</a> en la ayuda de Tableau Server.</p></td></tr></tbody></table>

### Guardar datos de flujo en CRM Analytics

Los siguientes límites de entrada de CRM Analytics se aplican al guardar desde Tableau Prep Builder a CRM Analytics.

- Tamaño máximo de archivo para cargas de datos externos: 40 GB
- Tamaño máximo de archivo para todas las cargas de datos externos en un período continuo de 24 horas: 50 GB

1. Haga clic en el icono del signo más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) en un paso y seleccione Añadir salida.
2. En la lista desplegable Guardar salida en, seleccione CRM Analytics.
    
    ![Opciones para guardar el conjunto de datos con el menú desplegable Conexión expandido.](/tableau/current/es-es/prep/es-es/Img/prep_output_crma_signin.png)
3. En la sección Conjunto de datos, conéctese a Salesforce.
    
    Inicie sesión en Salesforce y haga clic en Permitir para dar acceso a Tableau a las aplicaciones y conjuntos de datos de CRM Analytics o seleccione una conexión de Salesforce existente.
4. En el campo Nombre, seleccione un nombre de conjunto de datos existente.Esto sobrescribirá y reemplazará el conjunto de datos con su salida de flujo.De lo contrario, escriba un nuevo nombre y haga clic en Crear nuevo conjunto de datos para crear un nuevo conjunto de datos en la aplicación CRM Analytics seleccionada.
    
    **Nota**: Los nombres de los conjuntos de datos no pueden exceder los 80 caracteres.
    
    ![Opciones para guardar el conjunto de datos con MyDataSet indicado en el campo de nombre.](/tableau/current/es-es/prep/es-es/Img/prep_output_crma_dataset.png)
5. Debajo del campo Nombre, verifique que la aplicación que se muestra sea la aplicación en la que tiene permisos para escribir.
    
    Para cambiar la aplicación, haga clic en Examinar conjuntos de datos, luego seleccione la aplicación de la lista, especifique el nombre del conjunto de datos en el campo Nombre y haga clic en Aceptar.
    
    ![Cuadro de diálogo Seleccionar conjunto de datos que muestra una lista de conjuntos de datos.](/tableau/current/es-es/prep/es-es/Img/prep_output_crma_dataset_app.png)
6. En la sección Opciones de escritura, Actualización completa y Crear tabla son las únicas opciones admitidas.
7. Haga clic en Ejecutar flujo para ejecutar el flujo y escribir los datos en el conjunto de datos de CRM Analytics.
    
    Si su ejecución de flujo es exitosa, puede verificar los resultados de salida en CRM Analytics en la pestaña Monitor del administrador de datos.Para obtener más información sobre esta funcionalidad, consulte [Supervisar una carga de datos externos](https://help.salesforce.com/s/articleView?id=sf.bi_integrate_systemjob_monitoring.htm) en la ayuda de Salesforce.

## Guardar datos de salida de flujo en Data Cloud

_Compatible con Tableau Prep Builder y en la web a partir de la versión 2023.3._

Prepare sus datos con Tableau Prep y luego asócielos con conjuntos de datos existentes en Data Cloud.Utilice cualquiera de los conectores que admite Tableau Prep Builder o Tableau Prep en la web para importar sus datos, limpiarlos y prepararlos, y luego enviar sus datos de flujo directamente a Data Cloud mediante la API de ingesta.

### Requisitos previos del permiso

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><tbody><tr><td class="table--plain"><p><b>Licencia de Salesforce</b></p></td><td class="table--plain"><p>Para obtener información sobre las ediciones de Data Cloud y las licencias complementarias, consulte <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm">Ediciones y licencias estándar de Data Cloud</a> en la ayuda de Salesforce.</p><p>Consulte también <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_limits_and_guidelines.htm">Límites y pautas de Data Cloud</a>.</p></td></tr><tr><td class="table--plain"><b>Permisos de espacio de datos</b></td><td class="table--plain"><p>Debe estar asignado a un espacio de datos y a uno de los siguientes conjuntos de permisos en Data Cloud:</p><ul><li>Administrador de Customer Data Cloud</li><li>Administrador de Data Cloud para marketing</li><li>Especialista sobre datos de Data Cloud para marketing</li></ul><p>Para obtener más información, consulte <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_data_spaces.htm" target="_blank">Administrar espacios de datos</a> y <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_data_space_permission_sets.htm" target="_blank">Administrar espacios de datos con conjuntos de permisos heredados</a>.</p></td></tr><tr><td class="table--plain"><p><b>Permiso de transferencia a Data Cloud</b></p></td><td class="table--plain"><p>Debe estar asignado a lo siguiente para acceder a los campos para la ingesta en Data Cloud:</p><ul><li>Conector de Salesforce de Data Cloud</li></ul><p>Para obtener más información, consulte <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_user_permissions_external_salesforce_org.htm">Habilitar permisos de objetos y campos</a>.</p></td></tr><tr><td class="table--plain"><b>Perfiles de Salesforce</b></td><td class="table--plain"><p>Habilite el acceso al perfil para:</p><ul><li>Permisos administrativos: API habilitada</li><li>Acceso a aplicaciones (aplicación cliente externa o aplicación conectada): <i>NombreDeAplicación</i></li></ul></td></tr><tr><td class="table--plain"><b>Licencia y permisos de Tableau Prep</b></td><td class="table--plain">Licencia Creator.Como Creator, debe iniciar sesión en su cuenta de organización de Salesforce y autenticarse antes de poder seleccionar Aplicaciones y conjuntos de datos para generar sus datos de flujo.</td></tr></tbody></table>

### Guardar datos de flujo en Data Cloud

Si ya utiliza la API de ingesta y llama manualmente a las API para guardar conjuntos de datos en Data Cloud, puede simplificar ese flujo de trabajo con Tableau Prep.Las configuraciones de requisitos previos son las mismas para Tableau Prep.

Si es la primera vez que guarda datos en Data Cloud, siga los requisitos de configuración en [Requisitos previos de configuración de Data Cloud](#saveDC_setup).

1. Haga clic en el icono del signo más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) en un paso y seleccione Añadir salida.
2. En la lista desplegable Guardar salida en, seleccione **Salesforce Data Cloud**.

![Un menú desplegable de opciones para guardar su salida.](/tableau/current/es-es/prep/es-es/Img/prep_saveDC.png)

4. En la sección Objeto, seleccione la organización de Salesforce Data Cloud para iniciar sesión.
    
    ![Ejemplo de cómo guardar la salida en Salesforce Data Cloud.](/tableau/current/es-es/prep/es-es/Img/prep_saveDCName.png)
5. Desde el menú de Salesforce Data Cloud, haga clic en Iniciar sesión.

Se abrirá una ventana del navegador para _https://login.salesforce.com/_.

![La ventana de autenticación de Salesforce Data Cloud solicita a los usuarios que inicien sesión mediante OAuth.](/tableau/current/es-es/prep/es-es/Img/prep_saveDC_login.png)

8. Inicie sesión en la organización de Data Cloud con su nombre de usuario y contraseña.
9. En el formulario Permitir acceso, haga clic en **Permitir**.

![El formulario Permitir acceso que se muestra al iniciar sesión en Data Cloud.](/tableau/current/es-es/prep/es-es/Img/prep_saveDC_allow.png)

11. En la sección Guardar resultado en, especifique el conector de la API de ingesta y el nombre del objeto.

![Un formulario para guardar la salida en Salesforce Data Cloud.](/tableau/current/es-es/prep/es-es/Img/prep_saveDC_ingestion.png)

13. Para encontrar el nombre de Conector de API de ingesta y el correspondiente Nombre del objeto, haga lo siguiente:
    - Inicie sesión en Salesforce Data Cloud y vaya hasta Configuración de Data Cloud.
        
        ![El menú Configuración en una organización de Salesforce que muestra la opción de menú Configuración de Data Cloud.](/tableau/current/es-es/prep/es-es/Img/prep_wtdb_DC_setup.png)
    - En el cuadro Búsqueda rápida, escriba API de ingesta y luego seleccione API de ingesta en los resultados.
        
        ![El menú de búsqueda rápida de configuración de Salesforce Org Data Cloud que muestra la opción de menú API de ingesta.](/tableau/current/es-es/prep/es-es/Img/prep_wtdb_DC_Ingestion_API_menu.png)
    - En la página API de ingesta, verá los conectores disponibles enumerados en Nombre del conector.
        
        ![Página de API de ingesta de Salesforce Data Cloud que muestra la lista de nombres de conectores de la API de ingesta.](/tableau/current/es-es/prep/es-es/Img/prep_wtdb_DC_Ingestion_API_Connectors.png)
    - Para encontrar el correspondiente Nombre del objeto para el conector que desea utilizar, seleccione un conector en la lista.En la página Detalles del conector en la sección Esquema, verá los objetos correspondientes enumerados en Nombre del objeto.
        
        ![Página de detalles del conector de API de ingesta de Salesforce Data Cloud, que muestra los objetos correspondientes al conector.](/tableau/current/es-es/prep/es-es/Img/prep_wtdb_DC_Ingestion_API_Connectors_Object.png)
14. La sección Opciones de escritura indica que las filas existentes se actualizarán si el valor especificado ya existe en una tabla, o se insertará una nueva fila si el valor especificado aún no existe.
15. Haga clic en Ejecutar flujo para ejecutar el flujo y escribir los datos en Data Cloud.
16. Valide los datos en Data Cloud viendo el estado de ejecución en Data Stream y los objetos en Data Explorer.

#### Consideraciones

- Puede ejecutar un flujo a la vez.La ejecución debe completarse en Data Cloud antes de poder ejecutar otra salida de Guardar.
- Los tiempos de espera para guardar un flujo en Data Cloud pueden tardar algún tiempo en completarse.Verifique el estado en Data Cloud.
- Los datos se guardan en Data Cloud mediante la función Upsert.Si un registro en un archivo coincide con un registro existente, el registro existente se actualiza con los valores de sus datos.Si no se encuentra ninguna coincidencia, el registro se crea como una nueva entidad.
- Para Prep Conductor, si programa el mismo flujo para que se ejecute automáticamente, los datos no se actualizarán.Esto se debe a que solo se admite Upsert.
- No puede cancelar el trabajo durante el proceso de guardar en Data Cloud.
- No hay validación de los campos que se guardan en Data Cloud.Validar los datos en Data Cloud.

### Requisitos previos de configuración de Data Cloud

Estos pasos son un requisito previo para guardar flujos de Tableau Prep en Data Cloud.Para obtener información detallada sobre los conceptos de Data Cloud y la asignación de datos entre fuentes de datos de Tableau y Data Cloud, consulte [Acerca de Salesforce Data Cloud](https://help.salesforce.com/s/articleView?id=sf.c360_a_data_cloud.htm).

#### Configurar un conector de API de ingesta

Cree un flujo de datos de la API de ingesta a partir de sus objetos de origen cargando un archivo de esquema en formato OpenAPI (OAS) con una extensión de archivo .yaml.El archivo de esquema describe cómo se estructuran los datos de su sitio web.Para obtener más información, consulte el [Ejemplo de archivo YAML](#YMAL) y la [API de ingesta.](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api.htm)

1. Haga clic en el icono de engranaje de Configuración y luego en Configuración de Data Cloud.
2. Haga clic en API de ingesta.
3. Haga clic en Nuevo y proporcione un nombre de conector.
4. En la página de detalles del nuevo conector, cargue un archivo de esquema en formato OpenAPI (OAS) con una extensión de archivo `.yaml`.El archivo de esquema describe cómo se estructuran los datos transferidos a través de la API.

**Nota**: Los esquemas de API de ingesta tienen requisitos establecidos.Consulte [Requisitos del esquema](#saveDC_schemReq) antes de la ingesta.

6. Haga clic en Guardar en el formulario Vista previa del esquema.

#### Crear un flujo de datos

Los flujos de datos son una fuente de datos que se incorpora a Data Cloud.Consiste en las conexiones y los datos asociados ingeridos en Data Cloud.

1. Vaya al Iniciador de aplicaciones y seleccione Data Cloud.
2. Haga clic en la pestaña Flujos de datos.
3. Haga clic en Nuevo y seleccione API de ingesta, luego haga clic en Siguiente.
4. Seleccione la API de ingesta y los objetos.
5. Seleccione el espacio de datos, la categoría y la clave principal y luego haga clic en Siguiente.

Se debe utilizar una clave principal verdadera para Data Cloud.Si no existe ninguna, debe crear un campo de fórmula para la clave principal.

Para Categoría, elija entre Perfil, Interacción u Otro.Debe haber un campo de fecha y hora para los objetos destinados a la categoría Interacción.Los objetos de tipo perfil u otros no imponen este mismo requisito.Para obtener más información, consulte [Categoría](https://help.salesforce.com/s/articleView?id=sf.c360_a_category.htm) y [Clave principal](https://help.salesforce.com/s/articleView?id=sf.c360_a_primary_key.htm).

8. Haga clic en Implementar.

Ahora tiene un flujo de datos y un objeto de mar de datos.Su flujo de datos ahora se puede agregar a un espacio de datos.

![Una página de flujo de datos en Salesforce Data Cloud.](/tableau/current/es-es/prep/es-es/Img/prep_saveDC_data_stream.png)

#### Agregar un flujo de datos a un espacio de datos

Cuando añade datos de cualquier fuente a Data Cloud, asocia los objetos del mar de datos (DLO) al espacio de datos relevante con o sin filtros.

1. Haga clic en la pestaña Espacios de datos.

![Una tabla de espacios de datos vistos recientemente.](/tableau/current/es-es/prep/es-es/Img/prep_saveDCSF_recent.png)

3. Elija el espacio de datos predeterminado o el nombre del espacio de datos al que está asignado.
4. Haga clic en Añadir datos.
5. Seleccione el objeto de mar de datos que creó y haga clic en Siguiente.
6. (Opcional) Seleccione filtros para el objeto.
7. Haga clic en Guardar.

#### Asignar el objeto de mar de datos a objetos de Salesforce

El mapeo de datos relaciona los campos de objetos de mar de datos con los campos de objetos de modelo de datos (DMO).

1. Vaya a la pestaña Flujo de datos y seleccione el flujo de datos que creó.
    
    ![Formulario de estado de mapeo de datos con botón Iniciar.](/tableau/current/es-es/prep/es-es/Img/prep_saveDC_map.png)
2. En la sección Mapeo de datos, haga clic en Comenzar.

El lienzo de mapeo de campos muestra los DLO de origen a la izquierda y los DMO de destino a la derecha.Para obtener más información, consulte [Mapear objetos de modelo de datos](https://help.salesforce.com/s/articleView?id=sf.c360_a_map_custom_data_model_objects.htm).

#### Crear una aplicación de cliente externa conectada para la API de ingesta de Data Cloud

Antes de poder enviar datos a Data Cloud mediante la API de ingesta, debe configurar Salesforce para usar una aplicación cliente externa (recomendado) o una aplicación conectada (obsoleto).Para obtener más información, consulte el siguiente artículo de la ayuda de Salesforce:

- Para aplicaciones de cliente externo: [Configurar los ajustes de OAuth de la aplicación de cliente externo](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_oauth_settings.htm&type=5) y [Crear una aplicación de cliente externo](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)
- Para aplicaciones conectadas: [Habilitar la configuración de OAuth para la integración de API](https://help.salesforce.com/s/articleView?id=sf.connected_app_create_api_integration.htm) y [Crear una aplicación conectada para la API de ingesta de Data Cloud](https://help.salesforce.com/s/articleView?id=sf.c360_a_create_ingestion_api_connected_app.htm)

Como parte de la configuración de su aplicación cliente externa o conectada para la API de ingesta, debe seleccionar los siguientes ámbitos de OAuth:

- Acceda y administre sus datos de la API de ingesta de Data Cloud (cdp\_ingest\_api)
- Administrar datos de perfil de Data Cloud (cdp\_profile\_api)
- Realizar consultas ANSI SQL en los datos de Data Cloud (cdp\_query\_api)
- Administre los datos de usuarios a través de las API (api)
- Realice las solicitudes en su nombre en cualquier momento (refresh\_token, offline\_access)

#### Requisitos del esquema

Para crear una fuente de API de ingesta en Data Cloud, el archivo de esquema que cargue debe cumplir requisitos específicos.Consulte [Requisitos para el esquema de API de ingesta](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api_schema_req.htm).

- Los esquemas cargados deben estar en formato OpenAPI válido con una extensión .yml o .yaml.Se admite la versión 3.0.x de OpenAPI.
- Los objetos no pueden tener objetos anidados.
- Cada esquema debe tener al menos un objeto.Cada objeto debe tener al menos un campo.
- Los objetos no pueden tener más de 1000 campos.
- Los objetos no pueden tener más de 80 caracteres.
- Los nombres de los objetos deben contener únicamente a-z, A-Z, 0–9, \_, -.Sin caracteres Unicode.
- Los nombres de los campos deben contener solo a-z, A-Z, 0–9, \_, -.Sin caracteres Unicode.
- Los nombres de los campos no pueden ser ninguna de estas palabras reservadas: date\_id, location\_id, dat\_account\_currency, dat\_exchange\_rate, pace\_period, pace\_end\_date, row\_count, version.Los nombres de los campos no pueden contener la cadena \_\_.
- Los nombres de campo no pueden superar los 80 caracteres.
- Los campos deben cumplir con el siguiente tipo y formato:
    - Para texto o tipo booleano: cadena
    - Para tipo de número: número
    - Para tipo de fecha: cadena; formato: fecha-hora
- Los nombres de los objetos no se pueden duplicar; no distinguen entre mayúsculas y minúsculas.
- Los objetos no pueden tener nombres de campos duplicados; no distinguen entre mayúsculas y minúsculas.
- Los campos de tipo de datos DateTime en sus cargas útiles deben estar en ISO 8601 UTC Zulu con formato aaaa-MM-dd’T’HH:mm:ss.SSS’Z'.

Al actualizar su esquema, tenga en cuenta que:

- Los tipos de datos de campo existentes no se pueden cambiar.
- Al actualizar un objeto, todos los campos existentes para ese objeto deben estar presentes.
- Su archivo de esquema actualizado solo incluye objetos modificados, por lo que no es necesario que proporcione una lista completa de objetos cada vez.
- Debe haber un campo de fecha y hora para los objetos destinados a la categoría Interacción.Objetos de tipo `profile` o `other` no imponen este mismo requisito.

#### Ejemplo de archivo YAML

openapi: 3.0.3
  components:
    schemas:
      owner:
        type: object
        required:
          - id
          - name
          - region
          - createddate 
        properties: 
          id: 
            type: integer 
            format: int64 
          name: 
            type: string 
            maxLength: 50 
          region: 
            type: string 
            maxLength: 50 
          createddate: 
            type: string 
            format: date-time 
       car: 
         type: object 
         required: 
           - car\_id 
           - color 
           - createddate 
         properties: 
           car\_id: 
             type: integer 
             format: int64 
         color:
           type: string 
           maxLength: 50
         createddate: 
           type: string 
           format: date-time 

## Guardar datos de salida de flujo en Amazon S3

_Disponible en Tableau Prep Builder 2024.2 y posteriores, en la Creación web y en Tableau Cloud.Esta funcionalidad aún no está disponible en Tableau Server._

Puede conectarse a los datos desde cualquiera de los conectores que admite Tableau Prep Builder o la web y guardar la salida del flujo como un archivo .parquet o .csv en Amazon S3.La salida se puede guardar como datos nuevos o puede sobrescribir los datos S3 existentes.Para evitar la pérdida de datos, puede usar la opción SQL personalizado para realizar una copia de los datos de la tabla y ejecutarlos antes de guardar los datos de flujo en S3.

Guardar su salida de flujo y conectarse al conector S3 son independientes entre sí.No puede reutilizar una conexión S3 existente que utilizó como conexión de entrada de Tableau Prep.

El volumen total de datos y la cantidad de objetos que puede almacenar en Amazon S3 son ilimitados.Los objetos individuales de Amazon S3 pueden variar en tamaño desde un mínimo de 0 bytes hasta un máximo de 5 TB.El objeto más grande que se puede cargar en un solo PUT es de 5 GB.Para objetos de más de 100 MB, los clientes deberían considerar utilizar la capacidad de carga multiparte.Consulte [Cargar y copiar objetos mediante carga multiparte](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html).

#### Permisos

Para escribir en su depósito de Amazon S3, necesita la región del depósito, el nombre del depósito, el ID de la clave de acceso y la clave de acceso secreta.Para obtener estas claves, deberá crear un usuario de Identity and Access Management (IAM) dentro de AWS.Consulte [Administrar claves de acceso para usuarios de IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html).

### Guardar datos de flujo en Amazon S3

1. Haga clic en el icono del signo más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) en un paso y seleccione Añadir salida.
2. En la lista desplegable Guardar salida en, seleccione **Base de datos y almacenamiento en la nube**.
3. En la sección Tabla > Conexión, seleccione Amazon S3 (solo salida).
4. En el formulario de Amazon S3 (solo salida), agregue la siguiente información:
    
    - **ID de clave de acceso**: el ID de clave que utilizó para firmar las solicitudes que envía a Amazon S3.
    - **Clave de acceso secreta**: credenciales de seguridad (contraseñas, claves de acceso) utilizadas para verificar que tiene permiso para acceder al recurso de AWS.
    - **Región del depósito**: la ubicación del depósito de Amazon S3 (punto final de la región de AWS).Por ejemplo: us-east-2.
    - **Nombre del depósito**: el nombre del depósito de S3 donde desea escribir la salida del flujo.Los nombres de depósito de dos cuentas de AWS en la misma región no pueden ser iguales.
    
    **Nota**: Para encontrar su región de S3 y el nombre del depósito, inicie sesión en su cuenta de AWS S3 y navegue hasta la consola de AWS S3.
5. Haga clic en Iniciar sesión.
6. En el campo URI de S3, escriba el nombre del archivo `.csv` o `.parquet`.De forma predeterminada, el campo se rellena con `s3://<your_bucket_name>`.El nombre del archivo debe incluir la extensión. `.csv` o `.parquet.`
    
    Puede guardar la salida del flujo como un nuevo objeto S3 o sobrescribir un objeto S3 existente.
    
    - Para un nuevo objeto S3, escriba el nombre del archivo `.parquet` o `.csv`.El URI se muestra en el texto de Vista previa.Por ejemplo: `s3://<bucket_name><name_file.csv>`.
    - Para sobrescribir un objeto S3 existente, escriba el nombre del archivo `.parquet` o `.csv` o haga clic en Explorar para encontrar archivos `.parquet` o `.csv` de S3 existentes.
        
        **Nota**: La ventana Examinar objeto solo mostrará archivos que se hayan guardado en inicios de sesión anteriores en Amazon S3.
7. Para las opciones de escritura, se crea un nuevo objeto S3 con los datos de su flujo.Si los datos ya existen, cualquier estructura de datos o propiedades existentes definidas para el objeto se eliminan y se reemplazan por nuevos datos de flujo.Los campos que existen en el flujo se agregan al nuevo objeto de S3.
8. Haga clic en Ejecutar flujo para ejecutar el flujo y escribir los datos en S3.
    
    Puede verificar que los datos se guardaron en S3 iniciando sesión en su cuenta de AWS S3 y navegando a la consola de AWS S3.

## Otros artículos de esta sección