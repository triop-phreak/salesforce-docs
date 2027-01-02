---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 141edb4cef1e633d0089b14dea3b8162425d0ef85c40d4cc286232342e7cc964
title: Fuente de datos Tiempos de carga de visualización
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/adminview_insights_viz_load_times.md
canonical_url: https://help.tableau.com/current/online/es-es/adminview_insights_viz_load_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 254b2c4051374dd6c305276cad297986f2ff9f081d2f29d18e31456f45301d7d
description: Build custom views from the Viz Load Times data source to analyze how long site views take to load.
---
[Saltar al contenido principal](#main-content)

# Fuente de datos Tiempos de carga de visualización

Los tiempos de carga de visualización contienen la información del tiempo de carga de las vistas en su sitio para ayudar a los autores de contenido a comprender mejor la experiencia de usuario al cargar vistas.

## Crear vistas personalizadas

Si es un administrador del sitio o un usuario con acceso al proyecto Información de administración, puede acceder a las fuentes de datos de Información de administración directamente desde Tableau Cloud usando la creación web o a través de Tableau Desktop para crear vistas personalizadas. Para obtener más información sobre cómo conectarse a fuentes de datos de Información de administración, consulte [Utilizar Información de administración para crear vistas personalizadas](https://help.tableau.com/current/online/es-es/adminview_insights.htm).

### Ejemplo: ¿qué vistas tardan más en cargarse?

Utilice los siguientes pasos para crear una vista que muestre los tiempos de carga, lo que ayudará a identificar qué vistas tardan más en cargarse.

1. Conéctese a la fuente de datos Tiempos de carga de visualización.
2. En el panel Datos, arrastre Nombre del elemento al estante Filas y Duración al estante Columnas.
3. En el panel Datos, arrastre Tipo de código de estado al estante Filtros y seleccione la casilla de verificación Éxito.
4. En el estante Columnas, haga clic derecho en Dimensiones y seleccione Medida (Recuento) > Mediana .

## Haga más con sus datos

Con Tableau Prep, puede unir Tiempos de carga de visualización con otras fuentes de datos de Información de administración en los siguientes campos para obtener más visibilidad en su sitio. Si está analizando datos de varios sitios de Tableau Cloud, también debe unirse con "Site LUID = Site LUID".

- Únase a los tiempos de carga de visualización para los eventos de TS y al contenido del sitio en "Item Repository URL = Item Repository URL"
- Únase a los tiempos de carga de visualizaciones a los eventos de TS y al contenido del sitio en "Item Type = Item Type"

Para obtener más información, consulte [Agregar datos y unir filas o columnas](https://help.tableau.com/current/prep/es-es/prep_combine.htm) en la Ayuda de Tableau Prep.

## Esquema de fechas

La siguiente tabla enumera los campos incluidos en la fuente de datos Tiempos de carga de visualización. Cada fila de datos corresponde a una solicitud de un elemento de contenido y la duración de la carga, medida en segundos.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Carpeta</th><th>Nombre de campo</th><th>Tipo</th><th>Descripción</th></tr><tr><td rowspan="6">Item</td><td>Item Hyperlink</td><td>Cadena</td><td>URL completa del elemento en el sitio</td></tr><tr><td>Item Luid</td><td>Cadena</td><td>LUID del elemento (fuente de datos o vista) que se solicitó.</td></tr><tr><td>Item Name</td><td>Cadena</td><td>Nombre de visualización del elemento</td></tr><tr><td>Item Owner Email</td><td>Cadena</td><td>Dirección de correo electrónico del propietario del elemento</td></tr><tr><td>Item Repository URL</td><td>Cadena</td><td>Un nombre único del elemento (fuente de datos o vista) relacionado con la solicitud, a partir de los caracteres ASCII de su nombre, que se pueden usar en las URL para hacer referencia a él.</td></tr><tr><td>Item Type</td><td>Cadena</td><td>El tipo de elemento, como fuente de datos, libro de trabajo o vista.</td></tr><tr><td rowspan="2">Project</td><td>Project Name</td><td>Cadena</td><td><p>Nombre del proyecto que contiene el elemento</p></td></tr><tr><td>Project Owner User Name</td><td>Cadena</td><td>Dirección de correo electrónico del propietario del proyecto</td></tr><tr><td rowspan="7">Request</td><td>HTTP Request URI</td><td>Cadena</td><td>URI de la solicitud</td></tr><tr><td>HTTP User Agent</td><td>Cadena</td><td>La cadena de agente proporcionada por el cliente</td></tr><tr><td>Request ID</td><td>Cadena</td><td>Clave principal de la solicitud</td></tr><tr><td>Request Time</td><td>Fecha-hora</td><td>La fecha y hora en que se inició la solicitud, en UTC.</td></tr><tr><td>Request Time (local)</td><td>Fecha-hora</td><td>La fecha y hora en que se inició la solicitud, ajustada por el parámetro Zona horaria.</td></tr><tr><td>Status Code</td><td>Número</td><td>El estado devuelto por el cliente</td></tr><tr><td>Status Code Type</td><td>Cadena</td><td>El tipo de código de estado. El valor 1 = Respuesta informativa, 2 = Éxito, 3 = Redirección, 4 = Error del cliente y 5 = Error del servidor.</td></tr><tr><td rowspan="2">Workbook</td><td>Workbook Name</td><td>Cadena</td><td>Para las vistas, el nombre del libro de trabajo principal que contiene el elemento solicitado.</td></tr><tr><td>Workbook Owner User Name</td><td>Cadena</td><td>Para las vistas, la dirección de correo electrónico del propietario del libro de trabajo principal que contiene el elemento solicitado.</td></tr><tr><td rowspan="2">-</td><td>Admin Insights Published At</td><td>Fecha-hora</td><td>Fecha y hora en que se publicó por última vez la fuente de datos de Información de administración en UTC</td></tr><tr><td>Timezone</td><td>Cadena</td><td>Especifica la zona horaria para mostrar las fechas. Este campo representa un valor entero utilizado para determinar la cantidad de horas a descontar del UTC. No tiene en cuenta los ajustes del horario de verano.</td></tr></tbody></table>