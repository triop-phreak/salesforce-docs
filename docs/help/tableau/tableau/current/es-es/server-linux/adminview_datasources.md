---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8782498cb6103240ccc9937ee8841d4a36ea600dd6f0ae640ab47497956d4236
title: Tráfico a fuentes de datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/adminview_datasources.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/adminview_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d037f0f2754b88fe38e780f534faa4344efaaa05dc4ffa2bb917fc6de1c705f0
description: Use the Traffic to Data Sources view to see which published data sources are most heavily used.
---
[Saltar al contenido principal](#main-content)

# Tráfico a fuentes de datos

La vista Tráfico a fuentes de datos permite ver el uso de fuentes de datos en una instalación de Tableau Server. Esto puede ayudar a determinar las fuentes de datos que más se usan y las que menos se usan. Se puede filtrar la información visualizada (por fuente de datos, por acción realizada en la fuente de datos y por intervalo de tiempo). Los administradores de servidor pueden especificar el sitio.

![Un gráfico de líneas muestra el uso total diario de la fuente de datos durante los últimos siete días, con un máximo de 35 el 30 de enero.](/tableau/current/es-es/server-linux/es-es/Img/adminview_datasource.png)

En la línea de tiempo de la parte superior de la vista se muestra cómo se han usado las fuentes de datos durante el intervalo de tiempo especificado (el intervalo predeterminado es 7 días):

- Uso total de fuente de datos por día: muestra el uso total de fuente de datos por día, según los filtros que se especifiquen. Sitúe el puntero del ratón sobre un punto de la línea para ver el recuento. Elija el punto para actualizar las otras secciones de la vista según lo que haya seleccionado.

En la parte inferior de la vista, dos gráficos de barras muestran los resultados filtrados por el filtro Interacciones mín. (en la parte superior de la vista). En estos gráficos se muestran las fuentes de datos más usadas y los usuarios que más han usado fuentes de datos. Solo se muestran las fuentes de datos y los usuarios con recuentos de interacciones mayores o iguales que el valor de interacciones mínimo:

- Fuentes de datos más usadas: en esta lista se muestran las fuentes de datos más usadas. Como en las otras secciones de la vista, la información está limitada por los filtros y las selecciones que haga.
- Usuarios que usan fuentes de datos con más frecuencia: muestra los usuarios que más han usado las fuentes de datos. Esto depende de los filtros y las selecciones realizadas.