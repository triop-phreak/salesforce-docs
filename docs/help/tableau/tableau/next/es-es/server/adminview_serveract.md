---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 279362f2965af26a6df8673746e12bac4a0a2d6f5013cccda131ad6ff059748b
title: Tráfico a vistas
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/adminview_serveract.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/adminview_serveract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4888af6111ddbf299c3172db8af06fcd2de63bfe87f0e801dfe80ad9135806bc
description: Use the Traffic to Views admin view to see how much user traffic individual views receive.
---
[Saltar al contenido principal](#main-content)

# Tráfico a vistas

La vista Tráfico a vistas permite visualizar la parte del tráfico de un usuario destinado a vistas.

Se puede filtrar la información que se muestra y el intervalo de tiempo de origen (se puede seleccionar la vista, el libro de trabajo y el intervalo de tiempo). Los administradores del servidor pueden especificar el sitio.

![Dos gráficos de líneas muestran el número total de visualizaciones por día y hora para dos usuarios distintos.](/tableau/next/es-es/server/es-es/Img/adminview_user_traffic_views.png)

En las dos líneas de tiempo de la parte superior de la vista se muestra cómo se han usado las vistas durante el intervalo de tiempo especificado (el intervalo predeterminado es 7 días):

- Recuento total de vistas por día: muestra el recuento total de vistas por día, según los filtros que se especifiquen. Sitúe el puntero del ratón sobre un punto de la línea para ver el recuento de las vistas. Elija el punto para actualizar las otras secciones de la vista según lo que haya seleccionado.
- Recuento total de vistas por hora: muestra el recuento total de vistas por día por hora del día. Los filtros usados y las selecciones realizadas afectan a lo que se muestra en el gráfico.

En la parte inferior de la vista, dos gráficos de barras muestran los resultados filtrados por el filtro Recuento de vistas mín. (en la parte superior de la vista). En estos gráficos se muestran las vistas a las que se accede con más frecuencia y los usuarios que acceden con más frecuencia a las vistas. Solo se muestran las vistas y los usuarios con recuentos mayores o iguales que el valor de recuento de vistas mínimo:

- Vistas más visitadas: en esta lista se muestran las listas más usadas. Como en las otras secciones de la vista, la información está limitada por los filtros y las selecciones que haga.
- Usuarios que accedieron con mayor frecuencia a vistas: en esta lista se muestran los usuarios que más han accedido a las vistas (se pueden limitar mediante filtros o selecciones).