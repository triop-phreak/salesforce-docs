---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15871e9bebcdbe3355296fdc102964051f87adb04b6b5f63acfd8ec8b217e20d
title: Actualizar fuentes de datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/refreshing_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/refreshing_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f0ebb1b985937ccd7ff13d20789adadadc10d087d12b2382312eadf8b591403
description: Refresh live, extract, and published data sources in Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Actualizar fuentes de datos

Si está conectado a una fuente de datos que se modificó, puede actualizar inmediatamente Tableau Desktop con los cambios seleccionando una fuente de datos en el menú Datos y luego Actualizar.

No todas las conexiones se comportarán de la misma manera. Hay tres tipos de conexión principales: Conexión en tiempo real, extracción y fuentes de datos publicadas. El tipo de conexión se indica con el icono junto a su fuente de datos en el panel Datos.

### Conexión en tiempo real

![Icono de fuente de datos.](/tableau/current/es-es/pro/desktop/es-es/Img/Menu_Ds.png)

Una conexión en tiempo real envía consultas a la base de datos y actualiza la vista en función de los resultados. Sin embargo, los campos específicos consultados se definen cuando se crea inicialmente la conexión. Al actualizar la fuente de datos se actualizarán los campos nuevos o modificados. Para obtener más información, consulte [Conectarse a los datos](https://help.tableau.com/current/pro/desktop/es-es/basicconnectoverview.htm).

### Extracción

![Icono Extracción de fuente de datos.](/tableau/current/es-es/pro/desktop/es-es/Img/Menu_Ds_Extract.png)

Al actualizar una extracción, se consultará la fuente de datos desde la que se creó la extracción y se volverá a generar la extracción. Este proceso puede tardar algún tiempo, según el tamaño de la extracción.

Para obtener más información, consulte [Extraer los datos](https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm).

### Publicar una fuente de datos

![Icono de destello de Tableau Cloud.](/tableau/current/es-es/pro/desktop/es-es/Img/Online_Tableau_Sparkle.png)

Cuando se conecta a una fuente de datos publicada, la fuente de datos puede ser una conexión en tiempo real o una extracción. Puede seleccionar la pestaña Fuente de datos para ver si la fuente de datos publicada es una conexión en tiempo real o una extracción. Si la fuente de datos es una extracción, todas las actualizaciones de la extracción se administran mediante Tableau Server y solo el servidor puede actualizarla.

Para obtener más información, consulte [Prácticas recomendadas para fuentes de datos publicadas](https://help.tableau.com/current/pro/desktop/es-es/publish_datasources_about.htm).

## Cambios en los datos subyacentes

Si un campo que se usa en una hoja de trabajo de Tableau se elimina de los datos subyacentes de la fuente de datos y luego la fuente de datos se actualiza, aparecerá un mensaje de advertencia que indica que el campo se eliminará de la vista y la hoja de trabajo no se mostrará correctamente a causa del campo que falta.

Si cambia los datos (por ejemplo, si se agregan nuevos campos o filas, se modifican valores de datos o nombres de campos, o se eliminan datos), Tableau reflejará estos cambios la próxima vez que se conecte a la fuente de datos. Sin embargo, como Tableau Desktop realiza consultas en las fuentes de datos sin importar los datos, puede actualizar Tableau inmediatamente para reflejar las modificaciones en la fuente de datos sin desconectarse (siempre que los cambios se hayan guardado primero en los datos subyacentes).

**Nota sobre la creación web (Tableau Cloud y Tableau Server):** si se conecta a un **archivo plano** publicado (Excel o texto) directamente en Tableau Cloud o Tableau Server, esos datos no se actualizarán aunque se modifiquen. Si sus datos se encuentran en un **servidor local** y publicados en Internet mediante Tableau Desktop, se procesarán como una extracción y no se actualizarán. Si precisa que los datos publicados mediante Tableau Desktop se actualicen en Internet, puede usar Tableau Bridge. Para obtener más información sobre estos requisitos, consulte [Mantener los datos actualizados](https://help.tableau.com/current/online/es-es/to_keep_data_fresh.htm) y [Usar Bridge para mantener los datos actualizados](https://help.tableau.com/current/pro/desktop/es-es/qs_refresh_local_data.htm).