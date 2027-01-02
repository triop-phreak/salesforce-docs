---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a7167d8df68e7e0d7a623942da831efafb375c2b4718433e573471a0766e585a
title: Ver modelo de datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/viewdatamodel.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/viewdatamodel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9f59dc05880c8d0c662171835fc1fae4c5bf1afe4d8ca8b502150aafaf78874
description: Use View Data Model to understand the structure of your data source.
---
[Saltar al contenido principal](#main-content)

# Utilizar Ver modelo de datos para comprender la fuente de datos

Ver modelo de datos le permite ver la estructura de su fuente de datos mientras se encuentra en el contexto de la visualización. En lugar de alternar entre una visualización y la pestaña de la fuente de datos para verificar cómo se relacionan las tablas, puede abrir un cuadro de diálogo mientras se encuentra en una pestaña de la hoja. Al igual que el editor de cálculos, este cuadro de diálogo le permite interactuar con la visualización mientras está abierta.

## Activar Ver modelo de datos

Para acceder al cuadro de diálogo Ver modelo de datos, abra el menú Hoja de trabajo y seleccione Ver modelo de datos.

- También puede usar el método abreviado de teclado Ctrl+Mayús+I (Windows) o Comando+Mayús+I (Mac).

Aparece un cuadro de diálogo que muestra el modelo de datos de la fuente de datos activa como ayuda visual al crear visualizaciones.

![La interfaz de creación de Tableau con el cuadro de diálogo Ver modelo de datos abierto](/tableau/current/es-es/public/desktop/es-es/Img/viewdatamodel.png)

## Usar Ver modelo de datos

**Ocultar tablas sin usar**

Con Ocultar tablas no utilizadas activado, agregar y eliminar campos en la visualización actualizará automáticamente el diagrama de Ver modelo de datos. Esto puede ser especialmente útil para [Comprender la relación a nivel de campo en fuentes de datos con múltiples tablas base](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/es-es/datasource_mfr_multiple_base_tables.htm%23fieldlevel-relatedness-in-the-analysis&sa=D&source=docs&ust=1732549180113477&usg=AOvVaw3EpjTNuL_nmSIkkr5zC28v).

**Ver de qué tabla proviene un campo**

Seleccione un óvalo en un estante para que el modelo de datos resalte su tabla nativa. En esta imagen, el campo **Pasajero de autobús** del estante Color procede de la tabla **Estudiantes**, como indica el resplandor que rodea la tabla.

![](/tableau/current/es-es/public/desktop/es-es/Img/viewdatamodel_indicatedtable.png "Efecto de resplandor alrededor de la tabla correspondiente en el cuadro de diálogo del modelo de datos de vista")

**Solo lectura**

Ver modelo de datos es de solo lectura y no le permite inspeccionar detalles del modelo de datos (como cláusulas de relación o configuraciones de opciones de rendimiento para una relación, o la capa física subyacente de una tabla). Estos detalles solo están disponibles en la pestaña Fuente de datos.

## Trabajar con varias fuentes de datos

Ver modelo de datos muestra la fuente de datos activa. Qué fuente de datos se considera activa depende de si hay un campo en la visualización o no.

- **Si la pestaña de la hoja tiene al menos un campo en uso**, el cuadro de diálogo siempre mostrará esa fuente de datos independientemente de qué fuente de datos esté seleccionada en el panel Datos.
    - El modelo de datos no se puede mostrar para fuentes de datos de cubo ni hojas de trabajo con combinación de datos activa.
- **Si la pestaña de la hoja está vacía**, el cuadro de diálogo Ver modelo de datos mostrará cualquier fuente de datos que esté seleccionada en el panel Datos. Puede alternar entre las fuentes de datos para ver cada modelo de datos por turno.
- **Si hay capas de mapas** que involucran múltiples fuentes de datos, la capa de mapa que esté activa determina qué fuente de datos está activa.

## Ocultar tablas sin usar

Con el alternador Ocultar tablas sin usar, puede cambiar entre ver la fuente de datos completa y una versión reducida que solo muestra las tablas en uso en la visualización. En este contexto, _en uso_ significa que la tabla:

- Tiene un campo en la visualización.
- Es una tabla de paso que se utiliza para relacionar los campos utilizados en la visualización desde tablas que no tienen una relación directa entre ellos.

![El cuadro de diálogo del modelo de datos de visualización que muestra tres tablas cuando solo se utilizan dos campos en la visualización.](/tableau/current/es-es/public/desktop/es-es/Img/viewdatamodel_passthroughtable.png)

En este caso, la visualización consta de dos campos, uno de la tabla Inventario y otro de la tabla Subcategoría. La tabla Productos está presente cuando Ocultar tablas sin usar está activada porque la tabla de Inventario y Subcategoría están relacionadas con Productos pero no directamente entre sí. Productos es una tabla de paso y es necesaria en el diagrama del modelo de datos.

**Nota**: Ocultar tablas sin usar no está disponible para hojas de trabajo en blanco.