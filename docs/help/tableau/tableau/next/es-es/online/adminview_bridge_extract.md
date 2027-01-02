---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba8358f2ce707130338188daa69831aabe840e75fc21f3faf53fd73dd43f69ea
title: Extracciones de Bridge
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/online/adminview_bridge_extract.md
canonical_url: https://help.tableau.com/v0.0/online/es-es/adminview_bridge_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef07b3cdcdf76d9cb9459c63fba1d29b072aa3516098ea9368b6d3aba7126068
description: Use the Bridge Extracts view to monitor 30 days of extract refresh activity by Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Extracciones de Bridge

La vista administrativa Extracciones de Bridge captura los últimos 30 días de actividad de actualización de Tableau Bridge.

![Un gráfico de líneas muestra las actualizaciones de extracciones a lo largo del tiempo, acompañado de un segundo gráfico que representa la cantidad de fallas de extracción por motivo.](/tableau/next/es-es/online/es-es/Img/adminview_bridge_extracts.png)

Esta vista administrativa predefinida ayudará a los administradores de sitio a responder a las siguientes preguntas relativas a las actualizaciones realizadas por uno o todos los clientes de Bridge registrados en el sitio:

- **Índice de errores:** ¿con qué frecuencia son correctas o no las actualizaciones? Si las actualizaciones producen errores, ¿a qué se debe?
- **Solicitudes realizadas:** ¿cuántas actualizaciones están programadas?
- **Tiempo transcurrido:** ¿cuánto tiempo tardan las actualizaciones?
- **Saturación:** ¿qué tan ocupado está cada cliente?

Puede filtrar la vista por nombre de cliente, por fecha de creación de la fuente de datos de extracción o el nombre de esta, y por la duración de la actualización.

### Notas sobre esta vista

- Si no ve ningún dato en la vista de administración, compruebe que tiene un cliente de Bridge asociado con su sitio. También puede cambiar el valor por el filtro "Extraer creado" en la esquina superior derecha de la vista.
- Si no ve los datos basados en la duración que espera en la vista, borre la casilla "Promedio de duración de la actualización (segundos)" haciendo clic en el icono Mostrar todos los valores (![Un icono de filtro con una marca X roja.](/tableau/next/es-es/online/es-es/Img/adminview_show_all_values.png)).
- En la tabla "Errores de actualización de extracción comunes", mantenga el cursor sobre cada barra para ver el error y los detalles del mismo. Si hay más de una fuente de datos asociada con el error, se mostrará un asterisco (\*).
- En algunos casos, los datos sobre la vista _Tareas puente para extractos_ no aparecen o están incompletos. Esto se debe a que la vista no incluye determinados trabajos, como trabajos cancelados o fallidos. Use _Tareas en segundo plano para extracciones_ para ver tareas específicas de extracciones.