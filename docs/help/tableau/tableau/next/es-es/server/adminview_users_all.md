---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 149a7c255439aa6215b7b39415477c50823191390b82737a08c9a791c83960dc
title: Acciones de todos los usuarios
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/adminview_users_all.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/adminview_users_all.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30b235ec92202437959b973b61b92afe00067d4289f7184bee1d542ca6cd2298
description: Use the Actions by All Users view to see overall usage and active user counts on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Acciones de todos los usuarios

La vista Acciones de todos los usuarios contiene información sobre el uso de una instalación de Tableau Server. La vista se puede filtrar por acciones y por intervalo de tiempo. Los administradores de servidor pueden filtrar por sitio. En el recuento Total de usuarios se muestra el número de usuarios que han realizado una acción. Este valor no es afectado por ningún filtro. En el recuento Usuarios activos se muestra el número de usuarios activos que han realizado una de las acciones seleccionadas.

![Un gráfico de líneas muestra las acciones realizadas por los usuarios en un servidor durante un período de siete días.](/tableau/next/es-es/server/es-es/Img/adminview_user_access.png)

Se usan hasta en tres grupos separados de líneas de tiempo para mostrar cómo los usuarios usan Tableau Server durante el intervalo de tiempo especificado (el intervalo predeterminado son los últimos 7 días). Si no se selecciona ninguna acción para un grupo concreto, no se mostrará el grupo. Los posibles grupos son:

- Acceso e interacciones: muestra su actividad de inicio de sesión, el acceso a vistas y el uso de fuentes de datos.
- Publicación y descarga: muestra la publicación y descarga de flujos, libros de trabajo y fuentes de datos.
- Suscripciones: muestra el número de correos de suscripción enviados para libros de trabajo y vistas. También muestra el número de ejecuciones de flujo.

Utilice la leyenda que hay en la parte inferior para ver un subconjunto de las acciones mostradas. Haga clic en una acción para resaltar la línea de esa acción o use **Ctrl + clic** en varias acciones para resaltar más de una. Para anular la selección y mostrar todas las acciones seleccionadas, haga clic en cualquier acción de la leyenda.