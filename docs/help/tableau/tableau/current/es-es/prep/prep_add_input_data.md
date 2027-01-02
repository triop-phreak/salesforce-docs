---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0eb0f61fcd17a114a739351abb1834d9b603760cb8007fa73f3cc0606427d897
title: Añadir más datos en el paso de entrada
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_add_input_data.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_add_input_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8f3969ea1306ffbd12d4d956c097c5a86866efb769550e6ca9efffe3133ba90
description: Add, refresh, replace, and union data in the input step of a Tableau Prep flow.
---
[Saltar al contenido principal](#main-content)

# Añadir más datos en el paso de entrada

**Nota:** a partir de la versión 2020.4.1, puede crear y editar flujos en Tableau Server y Tableau Cloud. El contenido de este tema se aplica a todas las plataformas, a menos que se especifique lo contrario. Para obtener más información acerca de la creación de flujos en la web, consulte **Tableau Prep en la web** en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/prep_web_auth.htm) y [Tableau Cloud](https://help.tableau.com/current/online/es-es/prep_web_auth.htm).

Después de conectarse a sus fuentes de datos y comenzar a construir su flujo, es posible que desee actualizar sus conexiones de datos a medida que ingresan nuevos datos. También puede unir columnas o filas de conjuntos de datos en el paso de entrada para hacer más eficiente el trabajo con fuentes de datos más grandes.

## Actualice los datos del paso de entrada o cambie su conexión

Si los datos cambian en las tablas o archivos de entrada después de haber empezado a trabajar con el flujo, puede actualizar el paso de entrada para incorporar los nuevos datos. También puede cambiar y actualizar fácilmente las conexiones individuales del paso de entrada sin romper su flujo.

### Actualizar la fuente de datos

En una sesión de Tableau Prep, tiene varias opciones para actualizar los datos del flujo. Aunque la mayoría de los tipos de datos se pueden actualizar utilizando las opciones descritas en esta sección, existen algunas limitaciones.

- **Entrada de archivo**: puede actualizar estos tipos de datos en Tableau Prep Builder y Tableau Server. No puede actualizar este tipo de datos en Tableau Cloud. En su lugar, puede actualizar los datos del archivo en Tableau Prep Builder y luego volver a publicar el flujo en Tableau Cloud.
- **Entradas de Google Drive, One Drive, Dropbox, Box**: para actualizar estos tipos de fuentes de datos, edite y reemplace la conexión.

#### Actualizar la fuente de datos en el panel Flujo

En el panel de flujo, haga clic con el botón derecho en el paso de entrada que desee actualizar y seleccione Actualizar del menú.

![Un menú desplegable con la opción de actualizar seleccionado.](/tableau/current/es-es/prep/es-es/Img/prep_refresh_data.png)

#### Actualizar la fuente de datos desde el menú superior

A partir de la versión 2026.1, ahora puede ver la última vez que se actualizó una fuente de datos en una sesión de flujo. Si la fuente de datos no se ha actualizado en la sesión de flujo, el estado de la actualización es Nunca. La primera vez que abra el flujo, todas las fuentes de datos de la lista mostrarán el estado Nunca. Este estado tampoco se actualiza al ejecutar flujos según un programa.

![En Tableau Prep, la lista de fuentes de datos que están en el flujo y la última vez que se actualizaron.](/tableau/current/es-es/prep/es-es/Img/prep_refresh_data_list.png)

Seleccione una fuente de datos concreta de la lista para actualizarla o actualice todas las fuentes de datos del flujo haciendo clic en el botón Actualizar. Las fuentes de datos que no se puedan actualizar con este método aparecerán en la lista, pero se mostrarán en gris.

Para actualizar una fuente datos desde el menú Actualizar, realice una de las siguientes acciones:

- En el panel Flujo del menú superior, haga clic en el botón Actualizar para actualizar los datos de todos los pasos de entrada. Solo se actualizarán las fuentes de datos que se puedan actualizar con este método.
    
    ![El icono de actualización.](/tableau/current/es-es/prep/es-es/Img/prep_refresh_top_menu.png)
- Para actualizar la fuente de datos de un único paso de entrada, haga clic en la flecha del menú desplegable junto al botón de actualizar y seleccione la fuente de datos de la lista.

### Reemplazar su fuente de datos

_Se aplica a tipos de archivos, fuentes de datos y extracciones en Tableau Prep Builder y en la web._

Actualice su fuente de datos editando conexiones de entrada individuales o reemplazando fuentes de datos de flujo individuales con una fuente de datos diferente.

#### Editar la conexión

Utilice esta opción para actualizar sus credenciales o reemplazar la fuente de datos con el mismo tipo de fuente de datos.

**Nota**: para mantener el rendimiento, Tableau Prep toma muestras de grandes conjuntos de datos. Si se muestrean sus datos, es posible que vea o no sus nuevos datos en el panel de perfil. Puede cambiar la configuración de cómo se muestrean los datos en la pestaña Muestra de datos del paso de entrada, pero esto puede afectar al rendimiento. Para más información acerca de la configuración del tamaño de su muestra de datos, consulte [Definir el tamaño de la muestra](https://help.tableau.com/current/prep/es-es/prep_configure_dastaset.htm#sample).

1. En el panel Conexiones, haga clic con el botón derecho o Ctrl+clic (MacOS) en la fuente de datos y seleccione Editar.
    
    ![El menú de clic derecho en una conexión en el panel Datos con la opción Editar resaltada.](/tableau/current/es-es/prep/es-es/Img/prep_edit_connection.png)
2. Vuelva a establecer su conexión iniciando sesión en la base de datos o volviendo a seleccionar el archivo o la extracción de Tableau.

#### Reemplace la conexión de entrada

Reemplace fácilmente una fuente de datos existente en su flujo con cualquier fuente de datos nueva sin interrumpir la conexión del flujo. Según su versión de Tableau Prep, puede arrastrar y soltar una nueva fuente de datos sobre su antigua fuente de datos o desconectar y volver a conectar manualmente su fuente de datos.

**Arrastre y suelte para reemplazar la conexión de entrada** (versión 2022.4 y posteriores)

1. Desde el panel Conexiones, arrastre la nueva tabla al panel Flujo en la parte superior del paso de entrada que desea reemplazar y suéltelo en la opción Reemplazar.
    
    ![Reemplazar un campo en Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_input_replace.png)
2. Vuelva a establecer cualquier configuración y corrija cualquier error según sea necesario.
    
    ![Arrastrar y soltar nuevas tablas en el panel de flujo para reemplazar la conexión de entrada.](/tableau/current/es-es/prep/es-es/Img/prep_replace_input_settings.png)

Desconecte y vuelva a conectar manualmente una fuente de datos de entrada (versión 2022.3 y anterior)

1. En el panel de flujo, haga clic con el botón derecho en el paso de entrada que desee actualizar y seleccione Eliminar del menú.
    
    ![El menú de clic derecho en un paso de entrada de flujo de Tableau Prep con la opción Eliminar resaltada.](/tableau/current/es-es/prep/es-es/Img/prep_refresh1.png)
    
    Esto pondrá el flujo temporalmente en estado de error.
    
    ![Un flujo sin un paso de entrada que muestra un estado de error.](/tableau/current/es-es/prep/es-es/Img/prep_refresh2.png)
2. Conéctese a la fuente de datos nueva o actualizada.
3. Arrastre la tabla al panel de flujo en la parte superior del segundo paso al flujo donde desea añadir el paso de entrada. Suéltelo en la opción Añadir para volver a conectarlo al flujo.
    
    ![Arrastrar una conexión al lienzo de Tableau Prep y soltarla para agregar manualmente un paso de entrada al flujo.](/tableau/current/es-es/prep/es-es/Img/prep_refresh_remove.png)

## Unir filas y tablas de bases de datos en el paso de entrada

_Las uniones de filas de entrada solo se pueden editar y crear en Tableau Prep Builder, pero se pueden programar para ejecutarse en la web._

Si trabaja con varios archivos o tablas de base de datos de una única fuente de datos, puede aplicar filtros para buscar los archivos o tablas mediante una búsqueda con comodines y, a continuación, unir las filas de datos para incluir todo el archivo o la tabla de datos en el paso de entrada. Para la unión de filas de archivos, los archivos deben estar en el mismo directorio o subdirectorio.

**Nota**: Esta opción no está disponible para las extracciones de Tableau.

Los archivos nuevos que se añadan a la misma carpeta que coincida con los criterios de filtros se incluirán automáticamente en la unión de filas la próxima vez que abra el flujo o ejecute la línea de comandos.

Los archivos de flujos empaquetados (.tflx) no elegirán automáticamente archivos nuevos porque los archivos ya están empaquetados en el flujo. Para incluir archivos nuevos para flujos empaquetados, abra el archivo de flujo (.tfl) en Tableau Prep Builder para elegir los nuevos archivos y, luego, vuelva a empaquetar el flujo para incluir los nuevos datos del archivo.

Para unir tablas de base de datos, deben estar en la misma base de datos y la conexión de la misma debe admitir el uso de la búsqueda de comodín. Las bases de datos siguientes admiten este tipo de unión de filas:

- Amazon Redshift
- Microsoft SQL Server
- MySQL
- Oracle
- PostgreSQL

Si añade o elimina archivos o tablas después de crear la unión de filas, puede actualizar el paso de entrada para que el nuevo flujo acepte datos nuevos o modificados.

Si requiere unir filas de datos de diferentes fuentes de datos, puede hacerlo mediante un paso de unión de filas. Para obtener más información sobre los pasos para crear una unión de filas, consulte [Unir filas de datos](https://help.tableau.com/current/prep/es-es/prep_combine.htm#Union).

### Unir filas de archivos

De forma predeterminada, Tableau Prep Builder une filas de todos los archivos .csv en el mismo directorio que el archivo .csv al que se ha conectado, o todas las hojas en el archivo de Excel al que se ha conectado.

Si desea cambiar la unión de filas predeterminada, puede especificar criterios adicionales de filtros para buscar los archivos u hojas que desea incluir en la unión:

#### Criterios de filtro principal

En Tableau Prep Builder 2022.1.1 y anteriores, puede seleccionar entre los siguientes criterios:

- Buscar en: seleccione el directorio donde buscar archivos. Seleccione la casilla de verificación Incluir subcarpetas para incluir archivos de subdirectorios de la carpeta principal.
- Archivos: seleccione si desea incluir o excluir los archivos que coinciden con los criterios de búsqueda con caracteres comodín.
- Patrón coincidente (xxx\*): escriba un patrón de búsqueda con caracteres comodín para buscar archivos que tengan esos caracteres en el nombre de archivo. Por ejemplo, si escribe orden\*, se devuelven todos los archivos que incluyan "orden" en el nombre de archivo. Si deja este campo en blanco, se incluirán todos los archivos del directorio especificado.

#### Filtros adicionales

_Compatible con Tableau Prep Builder 2022.2.1 y posteriores y para flujos publicados en Tableau Cloud._

**Nota**: Si usa filtros adicionales en su flujo, la programación de flujo actualmente solo está disponible usando Tableau Cloud. Puede ejecutar el flujo manualmente en Tableau Prep Builder o a través de la interfaz de línea de comandos. Esta función no es compatible con la versión 2022.1 y anteriores de Tableau Server.

A partir de Tableau Prep Builder 2022.2.1 y posteriores, las opciones de filtrado al buscar archivos para unir han cambiado. Si bien aún especifica un directorio y un subdirectorio para buscar, ahora puede configurar varios filtros para realizar una búsqueda más granular.

Estas opciones de filtrado se aplican a los tipos de archivo Texto, Microsoft Excel y Estadísticos. Puede seleccionar varios filtros. Cada filtro se aplica por separado, en el orden en que los seleccione, de arriba a abajo. Actualmente, los filtros no se pueden mover una vez agregados, pero puede eliminarlos y agregarlos según sea necesario.

![Filtros adicionales en Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_wildcard_union_filters.png)

Seleccione uno de los siguientes filtros:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Filtro</th><th>Descripción</th></tr><tr><td>Nombre de archivo</td><td>Seleccione <span class="uicontrol">Coincidencia</span> o <span class="uicontrol">No coincidencia</span> para un patrón de nombre de archivo. Por ejemplo "pedidos*".</td></tr><tr><td>Tamaño del archivo</td><td><p>Filtre los archivos seleccionando un <span class="uicontrol">rango de tamaños</span> o <span class="uicontrol">clasificados por tamaño</span>.</p><p><span class="uicontrol">Rango de tamaños</span>: Puede seleccionar una de las opciones siguientes:</p><ul><li>Especifique un rango de valores.</li><li>Seleccione un operador <span class="uicontrol">Menor que</span>, <span class="uicontrol">Menor o igual que</span>, <span class="uicontrol">Mayor o igual que</span> o <span class="uicontrol">Mayor que</span> y aplíquelo a un solo valor.</li></ul><p><span class="uicontrol">Clasificado por tamaño</span>: incluya o excluya los N archivos más grandes o más pequeños.</p></td></tr><tr><td>Fecha de creación</td><td><p>Filtre los archivos seleccionando <span class="uicontrol">Rango de fechas</span>, <span class="uicontrol">Fecha relativa</span> o <span class="uicontrol">Clasificado por fecha</span>.</p><p><span class="uicontrol">Rango de fechas</span>: Puede seleccionar una de las opciones siguientes:</p><ul><li>Especifique un rango de fechas y horas.</li><li>Seleccione un operador de <span class="uicontrol">Antes</span>, <span class="uicontrol">Antes o igual que</span>, <span class="uicontrol">Después o igual que</span> o <span class="uicontrol">Después</span> y aplíquelo a un solo valor.</li></ul><p><span class="uicontrol">Fecha relativa</span>: incluya o excluya un rango exacto de años, trimestres, meses, semanas o días. También puede configurar un valor fijo relativo a una fecha específica.</p><p class="note"><b>Nota:</b> Los períodos de fecha “Última” incluyen la unidad de tiempo actual completa, incluso si algunas fechas aún no se han producido. Por ejemplo, si selecciona el último mes y la fecha actual es 7 de enero, Tableau mostrará las fechas del 1 de enero al 31 de enero.</p><p><span class="uicontrol">Clasificado por fecha</span>: incluya o excluya los N archivos más nuevos o más antiguos.</p></td></tr><tr><td>Fecha modificada</td><td><p>Filtre los archivos seleccionando <span class="uicontrol">Rango de fechas</span>, <span class="uicontrol">Fecha relativa</span> o <span class="uicontrol">Clasificado por fecha</span>.</p><p><span class="uicontrol">Rango de fechas</span>: Puede seleccionar una de las opciones siguientes:</p><ul><li>Especifique un rango de fechas y horas.</li><li>Seleccione un operador de <span class="uicontrol">Antes</span>, <span class="uicontrol">Antes o igual que</span>, <span class="uicontrol">Después o igual que</span> o <span class="uicontrol">Después</span> y aplíquelo a un solo valor.</li></ul><p><span class="uicontrol">Fecha relativa</span>: incluya o excluya un rango exacto de años, trimestres, meses, semanas o días. También puede configurar un valor fijo relativo a una fecha específica.</p><p class="note"><b>Nota:</b> Los períodos de fecha “Última” incluyen la unidad de tiempo actual completa, incluso si algunas fechas aún no se han producido. Por ejemplo, si selecciona el último mes y la fecha actual es 7 de enero, Tableau mostrará las fechas del 1 de enero al 31 de enero.</p><p><span class="uicontrol">Clasificado por fecha</span>: incluya o excluya los N archivos más nuevos o más antiguos.</p></td></tr></tbody></table>

**Nota**: Las instrucciones a continuación varían según su versión de Tableau Prep Builder.

#### Crear una unión de filas de entrada

_Se aplica a Tableau Prep Builder 2022.2.1 y posteriores_

1. Haga clic en el botón Añadir conexión ![Un botón para agregar una conexión de datos.](/tableau/current/es-es/prep/es-es/Img/prep_addconnection.png) y, en Conectar, haga clic en Archivo de texto para archivos .csv o Microsoft Excel para archivos de Excel, o Archivo estadístico para archivos estadísticos y seleccione un archivo que desea abrir.
2. En el panel Entrada, seleccione la pestaña Tablas y elija Unir varias tablas.
    
    ![Tabla de entrada con la fuente elegida como Unión de varias tablas.](/tableau/current/es-es/prep/es-es/Img/prep_inputunion1.png)
3. Seleccione una carpeta para buscar. También puede incluir todas las subcarpetas enumeradas en un directorio determinado para expandir su búsqueda.
4. Haga clic en Agregar filtro de archivos y seleccione entre las siguientes opciones:
    
    - Nombre de archivo: especifique un patrón de nombre para buscar.
    - Tamaño de archivo: busque por rango de tamaño o clasificado por tamaño.
    - Fecha de creación: busque por rango de fechas, fecha relativa o clasificada por fecha.
    - Fecha de modificación: busque por rango de fechas, fecha relativa o clasificada por fecha.
5. Haga clic en Agregar filtro de archivo nuevamente para agregar más filtros.
    
    Los resultados del filtro se muestran en la sección Tablas incluidas.
    
    ![Tabla de entrada con dos tablas incluidas.](/tableau/current/es-es/prep/es-es/Img/prep_inputunion2.png)
6. Haga clic en Aplicar para unir filas de los archivos.

Si añade un nuevo paso al flujo, puede ver todos los archivos añadidos al conjunto de datos en el campo Rutas de archivos del panel de perfil. Este campo se añade automáticamente.

![Si añade un nuevo paso al flujo, puede ver todos los archivos añadidos al conjunto de datos en el campo Rutas de archivos del panel de perfil.](/tableau/current/es-es/prep/es-es/Img/prep_inputunion3.png)

Crear una unión de filas de entrada (versión 2022.1.1 y anteriores)

1. Haga clic en el botón Añadir conexión ![Un botón para agregar una conexión de datos.](/tableau/current/es-es/prep/es-es/Img/prep_addconnection.png) y, en Conectar, haga clic en Archivo de texto para archivos .csv o Microsoft Excel para archivos de Excel, y seleccione un archivo que desea abrir.
2. En el panel Entrada, seleccione la pestaña Varios archivos y elija Unión de carácter comodín.
    
    ![Una unión de entrada que utiliza un patrón coincidente.](/tableau/current/es-es/prep/es-es/Img/prep_wildcard.png)
    
    El ejemplo siguiente muestra una unión de filas de entrada mediante un patrón coincidente. El signo más en el icono de archivo del paso de entrada de Orders\_Central en el panel de flujo indica que este paso incluye una unión de filas de entrada. Los archivos de la unión de filas se muestran en Archivos incluidos.
    
    ![Una unión de entrada que utiliza un patrón coincidente.](/tableau/current/es-es/prep/es-es/Img/prep_wildcard_apply.png)
3. Use las opciones de búsqueda, archivo y patrón coincidente para buscar los archivos que desea unir.
4. Haga clic en Aplicar para unir filas de los archivos.

Si añade un nuevo paso al flujo, puede ver todos los archivos añadidos al conjunto de datos en el campo Rutas de archivos del panel de perfil. Este campo se añade automáticamente.

![Todos los archivos agregados al conjunto de datos en el campo Rutas de archivos en el panel Perfil.](/tableau/current/es-es/prep/es-es/Img/prep_wildcard2.png)

### Unión de filas de tablas de bases de datos

_Compatible con Tableau Prep Builder 2018.3.1 y versiones posteriores_

**Nota**: La interfaz de unión de filas de entrada para las tablas de la base de datos se ha actualizado en Tableau Prep Builder 2022.2.1. Las opciones pueden ser diferentes dependiendo de su versión.

1. Haga clic en el botón Agregar conexión![Un botón para agregar una conexión de datos.](/tableau/current/es-es/prep/es-es/Img/prep_addconnection.png) y bajo Conectar, conecte con una base de datos compatible con la unión de filas de entrada.
2. Arrastre una tabla al panel de flujo.
3. En el panel Entrada, seleccione la pestaña Tablas y elija Unir varias tablas.
    
    _En versiones anteriores, seleccione la pestaña Varias tablas y elija Unión de carácter comodín._
    
    ![La pestaña Tablas en el panel de entrada en un flujo de Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_databaseunion_2022.2.png)
4. En el campo Tablas, seleccione Incluir o Excluir de la opción desplegable, luego introduzca un patrón coincidente para encontrar las tablas que desea unir.
    
    _En versiones anteriores, utilice las opciones de búsqueda, tablas y patrones coincidentes._
    
    Solo se pueden incluir en la unión de filas las tablas que se muestran en el panel Conexiones de la sección Tablas. La búsqueda de unión de filas de entrada no busca en los esquemas ni en la conexión de base de datos para encontrar las tablas.
5. Haga clic en Aplicar para unir las filas de datos de la tabla.
    
    Si añade un nuevo paso al flujo, puede ver todas las tablas añadidas al conjunto de datos en el campo Nombres de tablas del panel de perfil. Este campo se añade automáticamente.
    
    ![Un flujo de Tableau Prep que muestra el campo Nombres de tabla agregado después de unir varias tablas en el paso de entrada.](/tableau/current/es-es/prep/es-es/Img/prep_database_tables_2022.2.png)

### Fusionar campos tras una unión de filas

Después de crear una unión de filas en el paso de entrada, es posible que desee fusionar campos. Puede hacerlo en cualquier paso subsiguiente, a excepción de los pasos de entrada y salida. Para obtener más información, consulte [Opciones adicionales de fusión de campos](https://help.tableau.com/current/prep/es-es/prep_combine.htm#merge_fields).

## Unión de columnas de datos en el paso de entrada

En Tableau Prep Builder (2019.3.1 y posteriores) y en la web, al conectarse a bases de datos que incluyen tablas con datos de relaciones, Tableau Prep puede detectar y mostrar los campos de una tabla que se identifican con un identificador único y los que se identifican como un campo relacionado. Asimismo, puede mostrar los nombres de tablas relacionadas para dichos campos.

Una nueva columna denominada Claves vinculadas aparece en el panel Entrada y muestra las siguientes relaciones si existen:

- ![Un icono en forma de llave de casa. ](/tableau/current/es-es/prep/es-es/Img/prep_pirmary_key_icon.png) Identificador único. Este campo identifica de forma única cada fila de la tabla. Puede haber varios identificadores únicos en una tabla. Los valores de los campos deben ser únicos y no pueden estar en blanco ni ser nulos.
- ![El icono de la llave relacionada.](/tableau/current/es-es/prep/es-es/Img/prep_related_key_icon.png) Campo relacionado. Este campo relaciona la tabla con otra tabla de la base de datos. Puede haber varios campos relacionados en una tabla.
- ![Un icono con dos llaves y un enlace que representa el identificador único en una tabla y también relaciona la tabla con otra tabla de la base de datos.](/tableau/current/es-es/prep/es-es/Img/prep_combo_key_icon.png) Identificador único y campo relacionado. El campo es un identificador único en esta tabla y también relaciona la tabla con otra tabla de la base de datos.

![Descripciones de claves vinculadas en una tabla de ejemplo.](/tableau/current/es-es/prep/es-es/Img/prep_linked_keys1.png)

Puede aprovechar estas relaciones para encontrar y añadir rápidamente las tablas relacionadas al flujo o crear uniones de columnas desde el paso de entrada. Esta característica está disponible para cualquier conector de base de datos compatible en el que se definan relaciones de tabla.

1. Conéctese a una base de datos (como Microsoft SQL Server) que contenga datos de relación para campos, como identificadores únicos o campos relacionados (clave externa).
2. En el panel Entrada, haga clic en un campo marcado como campo relacionado ![El icono de la llave relacionada.](/tableau/current/es-es/prep/es-es/Img/prep_related_key_icon.png) o como identificador único y campo relacionado ![Un icono con dos llaves y un enlace que representa el identificador único en una tabla y también relaciona la tabla con otra tabla de la base de datos.](/tableau/current/es-es/prep/es-es/Img/prep_combo_key_icon.png).
    
    Aparece un cuadro de diálogo que muestra una lista de tablas relacionadas.
3. Sitúese sobre la tabla que desee añadir o unir y haga clic en el botón del signo más para añadir la tabla al flujo o en el botón de unión para crear una unión de columnas con la tabla seleccionada.
    
    ![El elemento de menú que muestra tablas relacionadas.](/tableau/current/es-es/prep/es-es/Img/prep_linked_keys2.png)
    
    Si crea una unión de columnas, Tableau Prep usa la relación de campo definida para unir las tablas y muestra una vista previa de las cláusulas de unión que usará para crear la unión.
    
    ![Un ejemplo de claves vinculadas de dos tablas.](/tableau/current/es-es/prep/es-es/Img/prep_linked_keys3.png)
4. También puede unir tablas columnas de relacionadas desde el menú del panel de flujo. Haga clic en el icono más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) y seleccione Añadir unión de columnas para ver una lista de tablas relacionadas. Tableau Prep crea la unión de columnas basándose en los campos que establecen la relación entre las dos tablas.
    
    **Nota**: si la tabla no tiene relaciones de tabla definidas, esta opción no está disponible.
    
    ![Elemento de menú que muestra cómo agregar una unión con tablas de ejemplo.](/tableau/current/es-es/prep/es-es/Img/prep_linked_keys4.png)

Para obtener más información sobre las uniones de columnas, consulte [Unir columnas de datos](https://help.tableau.com/current/prep/es-es/prep_combine.htm#Join).