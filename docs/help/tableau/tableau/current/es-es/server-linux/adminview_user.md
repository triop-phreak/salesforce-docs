---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a09e28823a55918d095881348a575588c2ed8cc8f01148809c927b94a82f6aa
title: Acciones de un usuario concreto
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/adminview_user.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/adminview_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 969757b1a2afbc044c36d75b88e5a689af96c02764aa2331fc780bb821aef6ec
description: Use the Actions by Specific User view to see how an individual user works in Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Acciones de un usuario concreto

La vista Acciones por usuario específico contiene información sobre cómo trabajan los usuarios individuales en una instalación de Tableau Server. La vista se puede filtrar por nombre de usuario, por acciones y por intervalo de tiempo. Los administradores del servidor en instalaciones de múltiples sitios se pueden filtrar por sitio.

![La visualización muestra las acciones del servidor de un usuario durante la última semana, con líneas distintas para cada tipo de acción, incluidos el acceso y las interacciones, las publicaciones y descargas, y las suscripciones.](/tableau/current/es-es/server-linux/es-es/Img/adminview_user_specific.png)

Se usan hasta tres grupos distintos de líneas de tiempo para mostrar cómo el usuario seleccionado usa Tableau Server durante un intervalo de tiempo específico (el intervalo predeterminado son los últimos 7 días). Si no se selecciona ninguna acción para un grupo concreto, o si no se realizó ninguna acción, no se mostrará el grupo. Los posibles grupos son:

- Acceso e interacciones: muestra su actividad de inicio de sesión, el acceso a vistas y el uso de fuentes de datos. Esto significa que cualquier interacción con una fuente de datos por parte del usuario seleccionado, como las actualizaciones de extracción programadas por el usuario o cuando este accede a un libro de trabajo que está asociado con esa fuente de datos.
- Publicación y descarga: muestra la publicación y descarga de flujos, libros de trabajo y fuentes de datos.
- Suscripciones: muestra el número de correos de suscripción enviados para libros de trabajo y vistas. También muestra el número de ejecuciones de flujo.

En la parte inferior de la vista, se muestran en un gráfico de barras los elementos que usa el usuario seleccionado.

Utilice la leyenda que hay en la parte inferior para ver un subconjunto de las acciones mostradas. Haga clic en una acción para resaltar la línea de esa acción o use **Ctrl + clic** en varias acciones para resaltar más de una. Para anular la selección y mostrar todas las acciones seleccionadas, haga clic en cualquier acción de la leyenda.