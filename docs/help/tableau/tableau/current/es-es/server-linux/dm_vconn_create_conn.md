---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65d009a12998089e6bdb789823b53e6add400eab543d638dacd10025141d5afc
title: Crear una conexión virtual
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/dm_vconn_create_conn.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/dm_vconn_create_conn.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28d4516fb8f7f94e2183888906cc109759b495f376d700fd03cd2c061ccb63e1
description: Create a virtual connection to provide a shared, central access point to data with row-level security.
products:
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Crear una conexión virtual

Una conexión virtual es un tipo de contenido de Tableau que proporciona un punto de acceso central a los datos que se puede compartir y es compatible con la seguridad a nivel de fila en el nivel de conexión. La creación de una conexión virtual es un proceso de varios pasos. Este tema cubre la conexión a los datos que desea compartir y el trabajo en la pestaña Tablas del editor de conexión virtual.

## Conectarse a los datos

Para crear una conexión virtual en Tableau Cloud o Tableau Server:

1. En las páginas Inicio o Explorar, haga clic en Nuevo > Conexión virtual.
2. En el cuadro de diálogo Conectarse a datos, seleccione el conector de sus datos. Para obtener una lista de conectores compatibles para conexiones virtuales, consulte [Creators: conectarse a datos](https://help.tableau.com/current/pro/desktop/es-es/creator_connect.htm#connector_list) en la ayuda de Tableau Desktop y creación web.
3. Escriba la información que se le solicite. Las credenciales que indica se guardan en la conexión virtual, por lo que los usuarios de la conexión no tienen que escribir credenciales para conectarse a los datos.
4. Haga clic en Iniciar sesión si se le solicita. Para agregar otra conexión, haga clic en ![Agregar una conexión con el signo más en el editor de conexión virtual](/tableau/current/es-es/server-linux/es-es/Img/ipa_vconns_add_connection_plus.png) y seleccione un conector, escriba las credenciales e inicie sesión.

Una conexión virtual puede tener múltiples conexiones. Cada conexión accede a una base de datos o archivo.

**Nota:** Para Tableau Cloud, las conexiones virtuales que se conectan a datos de red privada usan Tableau Bridge para mantener los datos actualizados. Para obtener más información sobre cómo configurar Tableau Bridge, consulte [Configurar y administrar la agrupación de clientes de Bridge](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm). Para obtener más información sobre las conexiones compatibles, consulte [Conectividad con Bridge](https://help.tableau.com/current/online/es-es/to_sync_local_data.htm).

## Añadir otra conexión

Según sea necesario, agregue otra conexión a una conexión virtual y conéctese a más de una base de datos haciendo clic en ![Agregar una conexión con el signo más en el editor de conexión virtual](/tableau/current/es-es/server-linux/es-es/Img/ipa_vconns_add_connection_plus.png) junto a **Conexiones**. Puede agregar una conexión a un servidor o base de datos diferente, o al mismo servidor o base de datos.

Con las conexiones múltiples, puede:

- Utilice una tabla de cualquier conexión o base de datos como tabla de derechos en una directiva de datos que proteja las tablas de otras conexiones y bases de datos.
- Agregue o reemplace tablas en una conexión virtual con tablas de una base de datos diferente. Por ejemplo, supongamos que migra datos de una base de datos a otra. En el editor de conexiones virtuales, puede agregar una conexión a la segunda base de datos y reemplazar las tablas existentes de la primera base de datos con tablas de la segunda.
- Agregue varias conexiones al mismo servidor o base de datos. Esto puede ser útil cuando necesita, por ejemplo, acceder a datos de la misma base de datos pero con diferentes credenciales.
- Comparta un grupo de tablas que estén relacionadas o destinadas a usarse juntas, sin importar dónde se encuentren físicamente. Por ejemplo, desde varias bases de datos puede agrupar tablas relacionadas con la información de los empleados.

Cuando abre una conexión virtual para editarla, si se le solicita, debe autenticar las conexiones en secuencia. Si alguna conexión no se autentica, no puede editar la conexión virtual.

## Seleccionar tablas para incluirlas en la conexión

Si es necesario, seleccione una base de datos para ver las tablas que contiene.

1. A la izquierda, en Tablas, seleccione las tablas y haga clic o arrástrelas a la pestaña Tablas de la derecha. Puede incluir tablas de diferentes conexiones. Incluya una tabla de derechos, si está usando una.
2. (Opcional) Haga clic en Nuevo SQL personalizado para crear un esquema de tabla personalizado.

**Nota:** Las conexiones virtuales no admiten tablas con un tipo de datos espaciales.

## Seleccione el modo En tiempo real o de Extracción para las tablas

Puede configurar tablas individuales, ya sea que provengan de varias conexiones o no, en modo En tiempo real o de Extracción en la misma conexión virtual.

- En tiempo real: las tablas se consultan directamente desde la base de datos. (En tiempo real es el valor predeterminado).
- Extracciones: las tablas se extraen y guardan en Tableau.

Como ejemplo, puede configurar algunas tablas en modo de extracción para que no se vean afectadas por la generación de informes o el tráfico intenso de clientes.

En Tablas, seleccione la tabla o tablas para las que desea cambiar el modo y seleccione Comportamiento, y Cambiar a En tiempo real o Cambiar a Extracción. Alternativamente, seleccione el Menú Acciones (...) en la fila de la tabla y seleccione En tiempo real o Extracción.

### Extracciones incrementales

A partir de Tableau Cloud de junio de 2024 y Tableau Server 2024.2, puede configurar extracciones de tablas para una actualización incremental.

Al configurar una extracción incremental, se especifica una columna clave que se utiliza para identificar nuevas filas. Cuando se actualiza la extracción incremental, solo se agregarán a la extracción las filas donde la columna clave haya aumentado. Menos filas procesadas significan un trabajo de actualización de extracción más rápido y menos carga en la base de datos.

Por ejemplo, supongamos que tenemos una extracción para la tabla **Bateadores**, y los datos en la extracción son:

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><strong>Año</strong></td><td><strong>Equipo</strong></td></tr><tr><td>1978</td><td>Lions</td></tr><tr><td>1979</td><td>Tigers</td></tr></tbody></table>

La tabla **Bateadores** está configurada para la actualización de extracción incremental y la columna de clave es **Año**.

La tabla en tiempo real se actualiza con una nueva fila para **1980**:

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><strong>Año</strong></td><td><strong>Equipo</strong></td></tr><tr><td>1978</td><td>Lions</td></tr><tr><td>1979</td><td>Tigers</td></tr><tr><td>1980</td><td>Bears</td></tr></tbody></table>

Cuando la extracción de la tabla **Bateadores** se actualiza de forma incremental, solo se agregan las filas que exceden el valor mayor en la columna clave de la extracción. En este caso, eso significa que la fila **1980** se agrega a la extracción. En lugar de actualizar todo el archivo de extracción, solo se procesa y agrega 1 fila.

Aún puede realizar una actualización completa en una extracción configurado para actualización incremental si desea actualizar toda la extracción.

Para configurar la actualización incremental para una extracción de tabla:

1. Cambie la tabla de En tiempo real a Extracción.
2. Seleccione el menú Acciones (...) en la fila de la tabla y seleccione Configuración de extracción....
3. Marque Habilitar actualización incremental.
4. Seleccione una columna incremental para usar al determinar qué filas agregar.
5. Seleccione Guardar configuración.  
    ![Cuadro de diálogo de configuración de extracción con la actualización incremental habilitada](/tableau/current/es-es/server-linux/es-es/Img/vconn-extract-settings.png)

### Convertir a SQL personalizado

A partir de Tableau Cloud de junio de 2024 y Tableau Server 2024.2, puede aproximar el SQL utilizado para conectarse a una tabla y usarlo como punto de partida para su propio SQL personalizado. SQL personalizado le permite filtrar o realizar otros cambios en la consulta que pueden modificar el conjunto de resultados. Creando SQL personalizado de esta manera en lugar de usar Nuevo SQL personalizado en el panel Datos tiene menos impacto en las conexiones virtuales existentes. Los recursos descendentes ven la tabla como la misma tabla en lugar de una nueva.

Para convertir una tabla a SQL personalizado:

1. Seleccione el menú Acciones (...) en la fila de la tabla.
2. Seleccione Convertir a SQL personalizado.
3. En el cuadro de diálogo Editar SQL personalizado, edite el SQL según sea necesario.
4. Seleccione Generar tabla.

Nota: El SQL que aparece por primera vez en el cuadro de diálogo debe considerarse un punto de partida y es posible que no funcione sin modificaciones. El editor de conexiones virtuales carece de información matizada sobre la sintaxis SQL específica utilizada en la conexión. Si encuentra errores al seleccionar el botón Generar tabla, intente eliminar o cambiar las comillas simples, las comillas dobles, las comillas inversas y los corchetes para que SQL sea compatible con la base de datos que está utilizando.

Para editar SQL personalizado:

1. Seleccione el menú Acciones (...) en la fila de la tabla.
2. Seleccione Editar SQL personalizado.
3. En el cuadro de diálogo Editar SQL personalizado, edite el SQL.
4. Seleccione Generar tabla.

Para devolver la tabla a su estado predeterminado, sin SQL personalizado:

1. Seleccione el menú Acciones (...) en la fila de la tabla.
2. Seleccione Reemplazar.
3. En el cuadro de diálogo Reemplazar tabla, seleccione el nombre de la tabla original.
4. Seleccione Aceptar.

### Extraer los datos de tablas

Después de que una tabla o tablas cambien de En tiempo real a Extracción pero aún no se hayan extraído, haga clic en Crear extracciones pendientes (o Ejecutar extracciones pendientes en Tableau Server 2023.3 y anteriores) para ejecutar las extracciones pendientes. Después de ejecutar todas las extracciones pendientes, haga clic en Actualizar todas las extracciones (o Ejecutar todas las extracciones en Tableau Server 2023.3 y versiones anteriores) para extraer todos los datos de la tabla en ese momento.

Como alternativa, en Tableau Cloud de junio de 2024 o Tableau Server 2024.2 y versiones posteriores, seleccione el menú Acciones (...) en la fila de la tabla y seleccione Actualizar extracción... Si la actualización incremental no está configurada para la tabla, solo puede seleccionar Actualizar (completo). Si se configura la actualización incremental, puede elegir entre Actualizar (completo) para actualizar la extracción por completo, o Actualizar (incremental) para actualizar incrementalmente la extracción.

Debe ejecutar cualquier extracción pendiente antes de publicar la conexión virtual. No puede editar la conexión mientras se están generando extracciones.

Programe actualizaciones de extracción de las tablas de su conexión virtual en la página de conexión virtual después de publicar la conexión. Consulte [Actualizaciones de extracción programadas para una conexión virtual](https://help.tableau.com/current/server-linux/es-es/dm_vconn_extract.htm)

## Establecer el estado de visibilidad de la tabla

Utilice el botón de Visibilidad en la pestaña Tablas para mostrar u ocultar tablas y sus datos a los usuarios.

![La marca de verificación significa mostrar](/tableau/current/es-es/server-linux/es-es/Img/ipa_vconn_check_mark_show.png) Los usuarios pueden ver los datos de la tabla. Puede crear una directiva de datos para regular qué datos pueden ver los usuarios. (Visible es el valor predeterminado).

![X significa ocultar](/tableau/current/es-es/server-linux/es-es/Img/ipa_vconn_x_hide.png) Los usuarios no pueden ver los datos de la tabla. Puede utilizar tablas ocultas en una directiva de datos y como tabla de derechos.

## Consultar los detalles de la tabla

Haga clic en una tabla en la parte superior de la pestaña Tablas para ver sus detalles. Puede realizar ediciones simples en la sección Detalles de la tabla, como cambiar el nombre de una tabla, ocultar o cambiar el nombre de una columna o cambiar un tipo de datos.

Cambie la información de la tabla que ve usando estos iconos:

<table style="width: 100%;"><colgroup><col style="width: 30px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/ipa_Tag_16px_medium.png" alt="El icono de categoría representa el tipo de datos de la columna."></td><td>Una lista de columnas en la tabla y el tipo de datos de cada columna.</td></tr><tr><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/ipa_Table_16px_medium.png" alt="El icono de tabla representa datos de muestra de columna."></td><td>Datos de muestra para cada columna y claves vinculadas, si están disponibles. Las claves vinculadas muestran qué columnas se vinculan a otras tablas. Son visibles solo cuando las bases de datos tienen información de clave primaria y externa.</td></tr><tr><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/ipa_Panes_show_16px_medium.png" alt="El icono de perfil representa el rango de valores de la columna."></td><td>El rango de valores en un histograma para cada columna seleccionada.</td></tr></tbody></table>

Your browser does not support the video tag.

## Actualizar datos de la base de datos

Haga clic en el icono de actualización ![El icono de actualización en la barra de herramientas del editor de conexión virtual](/tableau/current/es-es/server-linux/es-es/Img/ipa_vconns_refresh_icon.png) en la barra de herramientas para obtener los datos más recientes de la base de datos para todas las conexiones en una conexión virtual, incluyendo:

- Las listas de bases de datos, tablas y columnas. Se actualizan tanto las tablas incluidas en una conexión virtual como las no incluidas.
- Datos de tabla e histograma.

Para tablas en modo En tiempo real, la actualización recupera la lista más reciente de bases de datos, tablas y columnas y los datos de tabla e histograma más recientes. Para las tablas en modo de extracción, la actualización recupera la lista actualizada de tablas y columnas. Pero para ver los datos de la tabla y el histograma más recientes, debe iniciar una nueva extracción. Por ejemplo, cuando hay una nueva columna en una tabla de base de datos y hace clic en el icono de actualización, la nueva columna aparece en el editor pero no sus datos. Para ver los datos más actuales, debe iniciar una nueva extracción.

La actualización de datos invalida cualquier dato almacenado en caché actualmente. Cerrar y volver a abrir el editor, cambiar las tablas del modo de extracción al modo En tiempo real y cambiar una credencial de conexión como el nombre de usuario o la contraseña también actualiza los datos.

## ¿Quién puede hacer esto?

Para crear una conexión virtual, debe

- tener credenciales para la base de datos a la que se conecta la conexión virtual, y
- ser administrador del sitio o del servidor, o tener una licencia Creator.

## Pasos siguientes

Una vez añadidas y configuradas las tablas en la pestaña Tablas, puede elegir [Crear una directiva de datos para la seguridad a nivel de fila](https://help.tableau.com/current/server-linux/es-es/dm_vconn_create_rlspolicy.htm) o [Publicar una conexión virtual y configurar permisos](https://help.tableau.com/current/server-linux/es-es/dm_vconn_publish_save.htm).

## Consulte también

[Utilice un archivo .properties para personalizar una conexión JDBC](https://help.tableau.com/current/pro/desktop/es-es/connect_customize.htm): si quiere personalizar una conexión basada en JDBC, también puede realizar personalizaciones en un archivo .properties