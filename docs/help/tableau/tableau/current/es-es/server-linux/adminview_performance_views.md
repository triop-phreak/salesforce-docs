---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c20b778f88641f7b9e8808a5352877023a9592d620b6f9f0dde80da30483dd6
title: Rendimiento de las vistas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/adminview_performance_views.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/adminview_performance_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cab0d9182f7e38bf321ead2072c926b855c802591962ec512b7fc0798225b001
description: Use the Performance of Views admin view to see view load times and concurrent session counts.
---
[Saltar al contenido principal](#main-content)

# Rendimiento de las vistas

**Nota:** esta vista solo está disponible para los administradores del servidor. Para obtener acceso a las vistas del servidor en implementaciones de varios sitios, haga clic en el menú Sitio y seleccione **Administrar todos los sitios**. Para obtener información sobre cómo acceder a las vistas administrativas, consulte [Vistas administrativas](https://help.tableau.com/current/server-linux/es-es/adminview.htm) .

En la vista administrativa Rendimiento de las vistas se muestra el tiempo de carga necesario de las vistas y las sesiones que se ejecutan a la vez en el servidor.

**Importante:** Si está actualizando desde una versión anterior de Tableau Server a la versión 2025.1.x o posterior, tenga en cuenta que la forma en que se calcula la visualización de la vista hace que parezca que los tiempos de carga aumentan significativamente. Esto no refleja un cambio real en el rendimiento de la vista. Esto se debe a un cambio en la forma en que se muestra el gráfico.

![Un gráfico de serie temporal muestra los tiempos de carga de las vistas durante la última semana, un gráfico de barras ilustra los recuentos de sesiones y un gráfico de barras horizontales delinea las vistas individuales.](/tableau/current/es-es/server-linux/es-es/Img/adminview_performance_of_views.png)

Puede comparar los picos en el número de sesiones con picos en los tiempos de carga lentos a fin de identificar los intervalos del día en los que el elevado tráfico de usuarios ralentiza el servidor. También puede ver las vistas individuales por tiempo de carga para averiguar qué vistas tardan más en cargarse.

Es posible que algunas vistas tarden bastante en cargarse, independientemente del momento en que se visualizan. Puede identificar los libros de trabajo que deben optimizarse con la vista administrativa Estadísticas de tiempos de carga. Para optimizar los libros de trabajo, puede efectuar estas sencillas acciones:

- Mostrar menos información en cada vista.
- Dividir las vistas.
- Reducir el número de filtros.
- Utilizar extractos de datos.