---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b57d906006bcfc79afeaa19ad077d2ba900dd3a370ea923d183b229ffbe3aae0
title: Tráfico a las fuentes de datos conectadas a Bridge
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/online/adminview_bridge_datasources.md
canonical_url: https://help.tableau.com/v0.0/online/es-es/adminview_bridge_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb0aa472d39bdd547295601cb172dc5bd3c56bd6b42545bd1a092dea0ea046b5
description: Use the Traffic to Bridge Connected Data Sources view to monitor usage of live Bridge data sources.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Tráfico a las fuentes de datos conectadas a Bridge

La vista administrativa Tráfico a fuentes de datos conectadas a Bridge permite al administrador del sitio ver el uso de fuentes de datos con conexiones en tiempo real. Esta vista puede ayudar a determinar las fuentes de datos que más se usan y las que menos se usan. Se puede filtrar la información visualizada seleccionando el nombre del cliente de Tableau Bridge, la fuente de datos y el intervalo de tiempo.

Esta vista le ofrece una instantánea de la actividad de Tableau Cloud durante los últimos 30 días.

![Un dashboard que presenta el uso de la fuente de datos de Bridge y la actividad del usuario durante los últimos siete días.](/tableau/next/es-es/online/es-es/Img/adminview_bridge_datasources.png)

En la parte superior de la vista se muestra cómo se han usado las fuentes de datos durante el intervalo de tiempo especificado (el intervalo predeterminado es 7 días):

- Uso de la fuente de datos por proyecto: muestra el uso total de fuente de datos por proyecto, según los filtros que se especifiquen. Pase el ratón sobre una marca para ver el número de veces que se ha utilizado una fuente de datos. Elija la marca para actualizar las otras secciones de la vista según lo que haya seleccionado.
- Uso total de fuente de datos por día: muestra el uso total de fuente de datos por día, según los filtros que se especifiquen. Pase el ratón sobre un punto de la línea para ver el recuento. Elija el punto para actualizar las otras secciones de la vista según lo que haya seleccionado.

En la parte inferior de la vista, dos gráficos de barras muestran los resultados filtrados por el filtro Interacciones mín. En estos gráficos se muestran las fuentes de datos más usadas y los usuarios que más han usado fuentes de datos. Solo se muestran las fuentes de datos y los usuarios con recuentos de interacciones mayores o iguales que el valor de interacciones mínimo:

- Fuentes de datos más usadas: en esta lista se muestran las fuentes de datos más usadas. Como en las otras secciones de la vista, la información está limitada por los filtros y las selecciones que haga.
- Usuarios que usan fuentes de datos con más frecuencia: muestra los usuarios que más han usado las fuentes de datos. Esto depende de los filtros y las selecciones realizadas.