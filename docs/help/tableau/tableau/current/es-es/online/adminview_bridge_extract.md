---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 008d2eb15ac5428f8dafce2e5e41d490160ebcf7621ce251f1d52ddd313a9262
title: Extracciones de Bridge
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/adminview_bridge_extract.md
canonical_url: https://help.tableau.com/current/online/es-es/adminview_bridge_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3fc6d6ef551d745f30c9ff91aeec0f64565949fe6c1261acf7a03e0649a4617
description: Use the Bridge Extracts view to monitor 30 days of extract refresh activity by Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Extracciones de Bridge

La vista administrativa Extracciones de Bridge captura los últimos 30 días de actividad de actualización de Tableau Bridge.

![Un gráfico de líneas muestra las actualizaciones de extracciones a lo largo del tiempo, acompañado de un segundo gráfico que representa la cantidad de fallas de extracción por motivo.](/tableau/current/es-es/online/es-es/Img/adminview_bridge_extracts.png)

Esta vista administrativa predefinida ayudará a los administradores de sitio a responder a las siguientes preguntas relativas a las actualizaciones realizadas por uno o todos los clientes de Bridge registrados en el sitio:

- **Índice de errores:** ¿con qué frecuencia son correctas o no las actualizaciones? Si las actualizaciones producen errores, ¿a qué se debe?
- **Solicitudes realizadas:** ¿cuántas actualizaciones están programadas?
- **Tiempo transcurrido:** ¿cuánto tiempo tardan las actualizaciones?
- **Saturación:** ¿qué tan ocupado está cada cliente?

Puede filtrar la vista por nombre de cliente, por fecha de creación de la fuente de datos de extracción o el nombre de esta, y por la duración de la actualización.

### Notas sobre esta vista

- Si no ve ningún dato en la vista de administración, compruebe que tiene un cliente de Bridge asociado con su sitio. También puede cambiar el valor por el filtro "Extraer creado" en la esquina superior derecha de la vista.
- Si no ve los datos basados en la duración que espera en la vista, borre la casilla "Promedio de duración de la actualización (segundos)" haciendo clic en el icono Mostrar todos los valores (![Un icono de filtro con una marca X roja.](/tableau/current/es-es/online/es-es/Img/adminview_show_all_values.png)).
- En la tabla "Errores de actualización de extracción comunes", mantenga el cursor sobre cada barra para ver el error y los detalles del mismo. Si hay más de una fuente de datos asociada con el error, se mostrará un asterisco (\*).
- En algunos casos, los datos sobre la vista _Tareas puente para extractos_ no aparecen o están incompletos. Esto se debe a que la vista no incluye determinados trabajos, como trabajos cancelados o fallidos. Use _Tareas en segundo plano para extracciones_ para ver tareas específicas de extracciones.