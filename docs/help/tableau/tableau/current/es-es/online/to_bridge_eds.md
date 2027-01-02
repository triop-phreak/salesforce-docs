---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58da1d721bd2b0826a8b306a1a55259beb5a898258420acd1655508df2f3d89e
title: Usar fuentes de datos insertadas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_bridge_eds.md
canonical_url: https://help.tableau.com/current/online/es-es/to_bridge_eds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3dda99b31105d4a3f50af725874344d079798421e7f36a5b72d993e7d939975b
description: Use embedded data sources with Tableau Bridge.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Usar fuentes de datos insertadas

Tableau Bridge admite fuentes de datos insertadas (EDS) y fuentes de datos publicadas. Con soporte EDS, el contenido existente que requiere Bridge se puede migrar tal cual en lugar de convertir fuentes de datos insertadas en fuentes de datos publicadas.

**Nota**: Para conexiones de actualización de extracciones de Bridge que contienen fuentes de datos insertadas, puede combinar datos de varias fuentes. Consulte [Casos de conexiones múltiples](https://help.tableau.com/current/online/es-es/to_bridge_manage.htm).

## Consideraciones

- Bridge admite hasta 16 consultas en tiempo real por cliente. Con la compatibilidad con fuentes de datos insertadas, hay un recuento adicional en la cuota actualizada.
- Consulte [Capacidad del sitio de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_site_capacity.htm) para obtener información sobre cómo Tableau Bridge puede afectar la capacidad del sitio.
- Cuando los datos se insertan en el libro de trabajo, son exclusivos del libro de trabajo; no están disponibles para que otros usuarios de Tableau Desktop se conecten a ellos. Puede configurar programas de actualización de extracción tal y como lo haría para las fuentes de datos publicadas.
- Cada fuente de datos insertada tiene una conexión independiente para los datos. El rendimiento puede verse afectado al conectarse a copias de datos duplicadas, por ejemplo, al conectarse a los mismos datos originales y cada libro de trabajo tiene su propio programa de actualización.
- Los trabajos programados existentes se enrutarán a Bridge una vez que se configuren las asignaciones del grupo y la lista de permitidos de la red privada para la fuente de datos. Esto se debe a que el tipo de red para fuentes de datos insertadas está determinado por las asignaciones del grupo y la lista de redes permitidas privadas.
- Una fuente de datos publicada suele ser la mejor opción para tareas de actualización de extracciones de larga duración. Para obtener más información, consulte [Optimizar el rendimiento de actualización de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_eds_performance.htm).
- Las extracciones insertadas actualizadas con Tableau Bridge usan consultas en tiempo real. La extracción se escribe en el servidor de Tableau Cloud, en lugar de en el equipo cliente de Tableau Bridge. Por lo tanto, tenga en cuenta el tiempo de espera de las consultas en tiempo real cuando planifique el uso de las extracciones insertadas de su organización. Consulte [Límites de tiempo de espera](https://help.tableau.com/current/online/es-es/to_bridge_scale.htm#timeout).

### Limitaciones

- No se admiten programas heredados de Bridge.
- El grupo predeterminado no admite fuentes de datos insertadas. Debe utilizar un grupo que haya sido configurado. Para obtener más información, consulte [Configurar la agrupación de clientes de Bridge](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm).
- Bridge no admite conexiones para datos de archivos (como .cvs y .xlsx) cuando la conexión es una fuente de datos insertada.
- Las actualizaciones de extracción para archivos de fuentes de datos insertadas son compatibles con el cliente Bridge de Windows. Debe utilizar un grupo configurado para fuentes de datos insertadas y la ruta del archivo debe utilizar el formato UNC. Tableau recomienda limitar el tamaño de los archivos a 5 GB.
- Los datos de archivos no son compatibles con Bridge para Linux para contenedores.
- Los libros de trabajo publicados con la API de REST de Tableau, o las herramientas que utilizan la API (como Content Migration Tool), no admiten actualizaciones de datos a través de Tableau Bridge si las fuentes de datos están insertadas.
    - Esta limitación también se aplica a los libros de trabajo cargados manualmente con la opción “Cargar” directamente dentro de la interfaz web de Tableau Cloud.
    - En el caso de Excel o archivos planos que apunten a una ruta UNC, la publicación con la API de REST provocará un [error `FAKEPATH`](https://help.salesforce.com/s/articleView?id=005232592&type=1). Esto sucede porque el proceso de publicación basado en API no puede resolver correctamente la ruta del archivo local o de red para el cliente Bridge.
    - Solución alternativa: Para asegurarse de que las fuentes de datos de Excel insertadas se puedan actualizar correctamente con Tableau Bridge, debe publicar el libro de trabajo directamente desde Tableau Desktop. Alternativamente, recomendamos publicar la fuente de datos por separado en Tableau Cloud y luego conectar el libro de trabajo a esa fuente de datos publicada.

### Insertar una fuente de datos con una conexión en tiempo real

1. Configure mapeos de grupos para la fuente de datos. Para obtener más información, consulte [Configurar la agrupación de clientes de Bridge](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm).
2. Desde Tableau Desktop, configure la conexión de la fuente de datos a En tiempo real.
3. Desde la hoja de trabajo, haga clic en Servidor \> Publicar libro de trabajo.

![](/tableau/current/es-es/online/es-es/Img/bridge_eds_wb.png)

5. Para ver las fuentes de datos insertadas en el libro de trabajo, haga clic en Fuentes de datos.

![](/tableau/current/es-es/online/es-es/Img/bridge_eds_ds.png)

7. Haga clic en Publicar.

Una vez publicado el libro de trabajo, se representa con las fuentes de datos incluidas en el libro de trabajo.

### Insertar una fuente de datos con una conexión de extracción

1. Configure mapeos de grupos para la fuente de datos. Para obtener más información, consulte [Configurar la agrupación de clientes de Bridge](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm).
2. Desde Tableau Desktop, configure la conexión de la fuente de datos a Extracción.
3. Haga clic en la hoja de trabajo y en el formulario Guardar extracción como y proporcione un nombre para la fuente de datos de extracción.
4. Desde la hoja de trabajo, haga clic en Servidor \> Publicar libro de trabajo.

![](/tableau/current/es-es/online/es-es/Img/bridge_EDS_extract2.png)

6. (Opcional) En el menú Administrar fuentes de datos, elija permitir el acceso de actualización.

![](/tableau/current/es-es/online/es-es/Img/bridge_EDS_extract_access.png)

8. Haga clic en Publicar.

Una vez publicado el libro de trabajo, se representa con las fuentes de datos incluidas en el libro de trabajo.

### Editar la fuente de datos

Opcionalmente, después de publicar el libro de trabajo, puede cambiar el tipo de conexión de En tiempo real a Extracción desde la pestaña Fuentes de datos o desde el libro de trabajo. También puede cambiar el tipo de conexión de Extracción a En tiempo real desde el libro de trabajo.

Para cambiar el tipo de conexión de En tiempo real a Extracción desde la pestaña Fuentes de datos:

1. Vaya a la pestaña Fuentes de datos.
2. En el menú Acciones, seleccione Extracción.

![](/tableau/current/es-es/online/es-es/Img/bridge_eds_extract.png)

Para cambiar el tipo de conexión de En tiempo real a Extracción desde el libro de trabajo:

1. Vaya a la pestaña Vista.
2. Haga clic en Editar libro de trabajo.

![](/tableau/current/es-es/online/es-es/Img/bridge_eds_edit_workbook.png)

4. Haga clic en la pestaña Fuente de datos en la esquina inferior izquierda y luego haga clic en Extracción en la esquina superior derecha.
5. Haga clic en Crear extracción.

Cuando la fuente de datos de un libro de trabajo se cambia a Extracción, se crea automáticamente un trabajo.

Para cambiar el tipo de conexión de Extracción a En tiempo real, cambie la conexión del libro de trabajo. No cambie la fuente de datos de Extracción a En tiempo real desde la pestaña Fuentes de datos.

1. Vaya a la pestaña Vista.
2. Haga clic en Editar libro de trabajo.

![](/tableau/current/es-es/online/es-es/Img/bridge_eds_edit_workbook.png)

4. Haga clic en la pestaña Fuente de datos en la esquina inferior izquierda y luego haga clic en En tiempo real en la esquina superior derecha.
5. Haga clic en Publicar y actualice la página del libro de trabajo.

### Ver trabajos de actualización

Hay varios tipos de tareas disponibles que se pueden ver desde la página Trabajos.

Para fuentes de datos insertadas que utilizan Bridge, el tipo de tarea es Actualización/Creación de extracción. Para las fuentes de datos publicadas que utilizan el cliente de Bridge, el tipo de tarea es Actualizar Bridge.

![](/tableau/current/es-es/online/es-es/Img/bridge_eds_jobs2.png)

> [!IMPORTANT]
> 
> **Nota**: Al cambiar el tipo de conexión del libro de trabajo publicado de En tiempo real a Extracción, se crea un trabajo programado. Sin embargo, el tipo de tarea no indica que se utilizó el cliente de Bridge para la fuente de datos para la actualización del trabajo programado o al ejecutar Actualizar ahora. El tipo de tarea aparece como Actualización/Creación de extracción.

### Actualizar una extracción

Puede actualizar extracciones de datos alojadas con la mayoría de los proveedores de datos en la nube directamente en Tableau Cloud.

1. Inicie sesión en el sitio de Tableau Cloud en el que se publica la fuente de datos.
2. En la página Fuente de datos, seleccione el icono Más acciones (…) al lado de la fuente de datos que desea actualizar y, a continuación, seleccione Actualizar extracciones o Actualizar extracciones desde el menú.

![](/tableau/current/es-es/online/es-es/Img/bridge_edsextract_refresh.png)

4. Al seleccionar Actualizar extracción, se programa la actualización, pero no se ejecuta inmediatamente. Para ejecutar la actualización, vaya a la pestaña Actualizaciones de extracciones, seleccione el icono Mas acciones (…) junto a la fuente de datos y luego haga clic en Ejecutar ahora.

## Otros artículos de esta sección