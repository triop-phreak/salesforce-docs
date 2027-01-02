---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e021c5591fa5766bb4d9e838c097b15005c8a10ee37e2b587801c7fd7eac52b
title: Reducción de tiempos de carga
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/perf_reduce_upload_times.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/perf_reduce_upload_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de4a153d838bd23f9fd449a74b18d967a0e5eeb59a22e0098fa45592cdfe40da
description: Reduce upload times when publishing workbooks to Tableau Server.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Reducir los tiempos de carga en Tableau Server

Ya ha creado su libro de trabajo y ha analizado su registro del rendimiento para asegurarse de que está optimizado para la velocidad. Ahora está preparado para publicar el libro de trabajo en Tableau Server. No siempre es posible reducir los tiempos de carga en Tableau Server, pero existen algunas consideraciones que se deben tener en cuenta.

### Evitar publicar libros de trabajo empaquetados

Es una mejor práctica publicar libros de trabajo (archivos .twb) y fuentes de datos de forma separada, en lugar de publicarlos juntos como un libro de trabajo empaquetado (archivos .twbx). Esto puede no hacer que sus cargas iniciales de libros de trabajo y fuentes de datos sean más rápidas que publicarlos juntos, pero agiliza la republicación de libros de trabajo (si no necesita también volver a publicar fuentes de datos), y hace que las fuentes de datos estén disponibles en línea para nuevos libros de trabajo. Para fuentes de datos que consistan en extractos, también le permite programar actualizaciones automáticas.

### Reducir los extractos

Para los extractos Tableau, puede ayudar a agilizar las cargas reduciendo el tamaño de sus extractos. Cuando cree extractos, tenga en cuenta:

- Eliminar campos sin uso de los extractos.
- Reducir el tamaño de los extractos con muestreo y filtros.
- Agregar datos para dimensiones visibles.

### Consulte también

[Extraer los datos](https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm)

[Publicar una fuente de datos](https://help.tableau.com/current/pro/desktop/es-es/publish_datasources.htm)