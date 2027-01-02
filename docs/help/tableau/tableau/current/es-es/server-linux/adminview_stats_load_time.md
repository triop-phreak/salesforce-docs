---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94846358f13aa2e2b55ee25c0eb538605db68286420d16144179f55b5f6c624b
title: Estadísticas de tiempos de carga
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d941f38498539cd14f9fa0cf172d1ff720945aa7f3183749bd4fe1808bbc4a5b
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[Saltar al contenido principal](#main-content)

# Estadísticas de tiempos de carga

En la vista Estadísticas para tiempos de carga se muestran las vistas más costosas en términos de rendimiento del servidor. Se puede filtrar por vista y por intervalo de tiempo. Los administradores de servidor pueden filtrar por sitio. También se puede limitar la vista según el tiempo de carga en segundos con el filtro deslizante Tiempo de carga. Los tiempos de carga son para el servidor. Según el navegador y la red de los clientes, el tiempo de carga real podría variar ligeramente.

En el gráfico Promedio de tiempos de carga se muestra el promedio de tiempos de carga de las vistas, según los filtros configurados. Sitúe el puntero sobre un punto para ver los detalles. Seleccione un punto de la línea para actualizar el resto de la vista para la selección:

![El gráfico de líneas muestra los tiempos de carga de las vistas durante la última hora, mientras que el gráfico de dispersión visualiza los tiempos de carga de las vistas individuales.](/tableau/current/es-es/server-linux/es-es/Img/adminview_loadtime.png)

En la vista Tiempos de carga exactos se muestra el tiempo exacto necesario para cargar las vistas de la lista. En una línea vertical se muestra el promedio de tiempo de carga de cada vista. Seleccione una marca para ver los detalles de una instancia específica de la carga de vista:

![Una tabla con una lista de vistas y sus tiempos de carga.](/tableau/current/es-es/server-linux/es-es/Img/adminview_load_time_exact.png)