---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33ee14a7fdaa706ef7ae16042fc5d861a53ad2ab0f2e367564000487d7ff5d0c
title: Acciones de usuarios recientes
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/adminview_users_recent.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0cb7fb0f7c5e072a5ab83f362ba8456871c024f64188b9b95ebb2a2c457f7f46
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Saltar al contenido principal](#main-content)

# Acciones de usuarios recientes

En la vista Acciones por usuarios recientes se muestran los usuarios que han iniciado sesión y que han estado activos en Tableau Server durante las últimas 24 horas. Esto puede ser útil si necesita realizar actividades de mantenimiento y desea saber a qué usuarios afectará (así como el número de usuarios) y las acciones que realizan los usuarios en Tableau Server.

La vista Usuarios activos, Activos recientemente e Inactivos que han iniciado sesión en Tableau Server. Para esta vista, un usuario activo es un usuario que realizó una acción en los últimos 5 minutos, un usuario activo recientemente es un usuario que realizó una acción en los últimos 30 minutos y un usuario inactivo es un usuario que realizó una acción hace más de 30 minutos. Las acciones se muestran en la sección inferior de la vista.

![Una tabla con dos secciones. La primera sección contiene una lista de usuarios, los nombres de sus sitios asociados y la hora de su última actividad. La segunda sección muestra un diagrama de dispersión de las acciones del usuario a lo largo del tiempo.](/tableau/current/es-es/server-linux/es-es/Img/adminview_recentuser.png)

Seleccione un usuario para ver las acciones que realizó recientemente. Sitúe el cursor sobre una acción para ver los detalles de la acción.

![La descripción emergente muestra el tipo de acción que realizó un usuario por última vez y cuándo ocurrió la acción.](/tableau/current/es-es/server-linux/es-es/Img/adminview_user_recent01.png)