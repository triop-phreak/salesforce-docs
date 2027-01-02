---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8e890b48ca5f50c9167cd0dc2d2a3ae65ef08dee490387586e1e0c7b9a3b911
title: Seleccionar mapas de fondo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/maps_mapsources.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/maps_mapsources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb715a9b0335fbce87695ec27d24c101047e9017c39260428b3d707179240fe0
description: Select and change the background map for your map views in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Seleccionar mapas de fondo

Tableau incluye un conjunto de mapas a los que puede acceder para crear vistas de mapas.

De forma predeterminada, los mapas de Tableau aparecen con una capa de fondo Claro proporcionada por los mapas de Mapbox.

En esta tabla, se describen los ocho mapas de fondo que vienen instalados con Tableau.

| Mapa de fondo | Descripción |
| --- | --- |
| Claro | Un mapa sutil que pone énfasis en las marcas al tiempo que proporciona contexto geográfico. Todas las áreas sin datos aparecen en blanco o gris claro. |
| Normal | Un mapa de propósito general similar a Claro. Las áreas de tierra sin datos aparecen en blanco o gris claro, y los cuerpos de agua aparecen en azul claro. |
| Oscuro | Un mapa sutil que pone énfasis en las marcas al tiempo que proporciona contexto geográfico. El inverso del mapa de Claro; las áreas sin datos aparecen en negro o gris oscuro. |
| Calles | Un mapa de uso general que incluye las principales redes de carreteras y tránsito. |
| Exterior | Un mapa de uso general que incluye terreno y características naturales, incluidos cuerpos de agua y parques. |
| Satélite | Un mapa estilizado con imágenes satelitales globales. |
| Sin conexión | Un mapa que puede usar aunque no esté conectado a Internet. Este mapa de fondo almacena en el equipo las imágenes que forman el mapa en una memoria caché para disponer de un rendimiento mejorado y acceso sin conexión. Para obtener más información, consulte la sección sobre mapas sin conexión. |
| Ninguno | Una visualización que muestra datos entre latitud y longitud en un tipo de visualización distinto de un mapa. |

## Para cambiar el mapa de fondo:

En Tableau, seleccione Mapa > Mapas de fondo y, a continuación, seleccione el mapa de fondo que desea usar.

## Cambiar el mapa de fondo predeterminado en Tableau Desktop (funcionalidad obsoleta)

> [!WARNING]
> 
> **Nota:** Cambiar el mapa de fondo predeterminado es una funcionalidad heredada que solo funciona con mapas WMS en Tableau Desktop. No recomendamos utilizar esta funcionalidad.

Puede elegir establecer su mapa de fondo predeterminado en un servicio de mapas web (WMS) o en un mapa sin conexión. Para obtener más información sobre el uso de un mapa WMS, consulte [Utilizar servidores de servicios de mapas web (WMS)](https://help.tableau.com/current/pro/desktop/es-es/maps_mapsources_wms.htm).

Para especificar un mapa de fondo predeterminado:

1. En Tableau Desktop, seleccione Mapa > Mapas de fondo > Añadir mapa WMP o Sin conexión.
2. Seleccione Mapa > Mapas de fondo > Establecer como predeterminado para establecer el mapa de fondo seleccionado como el predeterminado.

El mapa de fondo se guarda automáticamente como una fuente de mapas de Tableau (archivo .tmsd) y se coloca en la carpeta Mapsources de Mi repositorio

de Tableau. Ahora este es el mapa de fondo predeterminado en todas las hojas de trabajo nuevas.

## Usar el mapa de fondo sin conexión

Puede crear e inspeccionar datos en una vista de mapa sin conexión mediante el mapa de fondo sin conexión que incorpora Tableau Desktop.

**Para usar el mapa de fondo sin conexión:**

- En Tableau, seleccione Mapa > Mapas de fondo > Sin conexión

**Nota:** El mapa de fondo sin conexión usa las imágenes del mapa almacenadas en el equipo. Encontrará estas imágenes en las siguientes ubicaciones:

- En Windows: `C:\Program Files\Tableau\<Tableau Version>\Local\Maps`
- En Mac: `//Applications/<Tableau Version>.app/Contents/install/local/maps`

Sin embargo, hay varias acciones que requieren que Tableau recupere una imagen de mapa que puede que no esté almacenada. Si la nueva imagen de mapa no está almacenada en el equipo, no podrá cargar el mapa hasta que se vuelva a conectar al mapa en línea incorporado en Tableau.

Puede que tenga que volver a conectarse al mapa en línea para llevar a cabo una o varias de las acciones siguientes:

- Activar o desactivar capas: si decide activar una capa que no está almacenada en la memoria caché, Tableau tendrá que conectarse para recuperar la información necesaria.
- Acercarse o alejarse: usar el zoom en un mapa requiere diferentes imágenes del mapa. Si las imágenes en el nivel de zoom especificado no existen en la memoria caché, Tableau necesitará recuperar los mapas actualizados.
- Ver una panorámica: en ocasiones, la vista panorámica requiere imágenes de mapas nuevas. Si trabaja sin conexión y no tiene las imágenes de mapas necesarias ni las leyendas almacenadas en la memoria caché, no se podrán cargar las nuevas imágenes y leyendas.

**Para volver a conectarse al mapa de Tableau:**

- En Tableau Desktop, seleccione Mapa \> Mapas de fondo > Tableau.

Nota: Si se establece un mapa como Sin conexión y luego se publica el libro de trabajo, el libro de trabajo publicado seguirá utilizando los mapas almacenados en Sin conexión, con toda la funcionalidad y limitaciones de los mapas Sin conexión mencionados anteriormente.