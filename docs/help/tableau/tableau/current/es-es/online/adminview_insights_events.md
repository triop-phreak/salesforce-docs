---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72a66122c9ae03174be1c489dbf78c51557fe0557baac7e98f2a87d8acfed27b
title: Fuente de datos de eventos de TS
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/adminview_insights_events.md
canonical_url: https://help.tableau.com/current/online/es-es/adminview_insights_events.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4fff228f7e48b6d2a8339d56d76db66c4d6e7dc502bb3151e902e60be8a05622
description: Build custom views from the TS Events audit data source covering sign-in, publishing, and view access.
---
[Saltar al contenido principal](#main-content)

# Fuente de datos de eventos de TS

Eventos de TS funciona como una única fuente de datos. Contiene datos sobre los distintos eventos que tienen lugar en su sitio, incluidos los inicios de sesión, las publicaciones y las vistas a las que se ha accedido.

## Crear vistas personalizadas

Si es un administrador del sitio o un usuario con acceso al proyecto Información de administración, puede acceder a las fuentes de datos de Información de administración directamente desde Tableau Cloud usando la creación web o a través de Tableau Desktop para crear vistas personalizadas. Para obtener más información sobre cómo conectarse a fuentes de datos de Información de administración, consulte [Utilizar Información de administración para crear vistas personalizadas](https://help.tableau.com/current/online/es-es/adminview_insights.htm).

### Ejemplo: ¿cuáles son las vistas más populares?

Utilice los siguientes pasos para crear una vista que muestre las vistas más populares del sitio.

1. Conéctese a la fuente de datos Eventos de TS.
2. En el panel Datos, arrastre Nombre del elemento al estante Filas y Número de eventos al estante Columnas.
3. En el panel Datos, arrastre Tipo de elemento al estante Filtros y seleccione la casilla de verificación Vista.

## Haga más con sus datos

Con Tableau Prep, puede unir eventos de TS con otras fuentes de datos de Información de administración en los siguientes campos para obtener más visibilidad en su sitio. Si está analizando datos de varios sitios de Tableau Cloud, también debe unirse con "Site LUID = Site LUID".

- Unir Eventos de TS a usuarios de TS con "Actor User ID = User ID"
- Unir Eventos de TS al contenido del sitio con "Item ID = Item ID" and "Item Type = Item Type"

Para obtener más información, consulte [Agregar datos y unir filas o columnas](https://help.tableau.com/current/prep/es-es/prep_combine.htm) en la Ayuda de Tableau Prep.

## Esquema de fechas

La siguiente tabla enumera los campos incluidos en la fuente de datos de eventos de TS. Cada fila de datos se correlaciona con un solo evento que ocurre en el sitio de Tableau Cloud.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Carpeta</th><th>Nombre de campo</th><th>Tipo</th><th>Descripción</th></tr><tr><td rowspan="5">Who Acted</td><td>Actor License Role</td><td>Cadena</td><td>El rol de licencia del usuario que inició el evento: Creator, Explorer o Viewer.</td></tr><tr><td>Actor Site Role</td><td>Cadena</td><td>El rol en el sitio que inició el evento</td></tr><tr><td>Actor User Id</td><td>Número</td><td>El ID del usuario que inició el evento.</td></tr><tr><td>Actor User Name</td><td>Cadena</td><td>Dirección de correo electrónico del usuario que inició el evento</td></tr><tr><td>Target User Id</td><td>Número</td><td>El ID de usuario del usuario que fue el objetivo del evento.</td></tr><tr><td rowspan="14">What Was Acted Upon</td><td>Historical Item Name</td><td>Cadena</td><td>El nombre de la fuente de datos o el libro de trabajo en el que se realizó el evento, en el momento en que se realizó el evento.</td></tr><tr><td>Historical Item Repository Url</td><td>Cadena</td><td><p>Una ruta única, de estilo URL, a la fuente de datos, el libro de trabajo o la vista en la que se realizó el evento.</p><p>Este valor conserva la ruta histórica de un elemento durante el tiempo en que se realizó el evento.</p></td></tr><tr><td>Historical Project Name</td><td>Cadena</td><td>El nombre del proyecto en el que se llevó a cabo el evento, tal como se nombró en el momento del evento.</td></tr><tr><td>Item Id</td><td>Número</td><td>El ID de la fuente de datos, el libro de trabajo o la vista en la que se realizó el evento.</td></tr><tr><td>Item LUID</td><td>Cadena</td><td>El LUID de la fuente de datos, el libro de trabajo o la vista en la que se realizaron los eventos.</td></tr><tr><td>Item Type</td><td>Cadena</td><td>Si el evento se realizó contra el contenido, el valor es Fuente de datos, Libro de trabajo o Vista. El tipo de elemento será NULO si el evento no se realizó contra el contenido.</td></tr><tr><td>Item Name</td><td>Cadena</td><td><p>Nombre para mostrar del elemento incluido en la suscripción.</p><p>El nombre actual de la fuente de datos o del libro de trabajo en el que se realizó el evento.</p></td></tr><tr><td>Item Owner Email</td><td>Cadena</td><td><p>Dirección de correo electrónico del propietario del elemento.</p><p>El correo electrónico del usuario que actualmente posee la vista, la fuente de datos o el libro de trabajo en el que se realizó el evento.</p></td></tr><tr><td>Item Owner Id</td><td>Número</td><td>El ID del usuario que actualmente posee la vista, la fuente de datos o el libro de trabajo en el que se realizó el evento.</td></tr><tr><td>Item Repository Url</td><td>Cadena</td><td><p>Una ruta única, de estilo URL, a la fuente de datos, el libro de trabajo o la vista en la que se realizó el evento.</p><p>Este valor describe la ruta ACTUAL en la que está disponible un elemento. Será NULL si el evento no se realizó contra uno de los tres elementos enumerados anteriormente, o si el elemento ha sido eliminado desde entonces.</p></td></tr><tr><td>Project Name</td><td>Cadena</td><td>El nombre actual del proyecto en el que tuvo lugar el evento, si se realizó contra el contenido.</td></tr><tr><td>Site Luid</td><td>Cadena</td><td>LUID del sitio donde tuvo lugar el evento</td></tr><tr><td>Site Name</td><td>Cadena</td><td>El nombre del sitio donde tuvo lugar el evento.</td></tr><tr><td>Workbook Name</td><td>Cadena</td><td>El nombre del libro de trabajo en el que se realizó el evento, en el momento en que se realizó el evento.</td></tr><tr><td rowspan="5">What Action Was Taken</td><td>Event Date</td><td>Fecha-hora</td><td>La fecha y hora en que tuvo lugar el evento en cuestión, en UTC.</td></tr><tr><td>Event Date (local)</td><td>Fecha-hora</td><td><p>La fecha y hora en que tuvo lugar el evento en cuestión, ajustada según el parámetro de zona horaria que haya configurado.</p><p><b>Nota:</b> Para datos más antiguos, un ajuste simple como este no será preciso si su zona horaria utiliza el horario de verano.</p></td></tr><tr><td>Event Id</td><td>Número</td><td>Identificador único para el evento.</td></tr><tr><td>Event Name</td><td>Cadena</td><td>El nombre del evento específico que se produjo.</td></tr><tr><td>Event Type</td><td>Cadena</td><td>Los eventos se agrupan en tipos de acción, como Crear, Acceder, Actualizar y Eliminar.</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>Fecha-hora</td><td>Fecha y hora en que se publicó por última vez la fuente de datos de Información de administración en UTC</td></tr><tr><td>Count of Distinct Actors</td><td>Campo calculado</td><td>Medida que representa el recuento de actores únicos (usuarios que inician los eventos).</td></tr><tr><td>Number of Events</td><td>Campo calculado</td><td>Medida que representa el número total de eventos</td></tr></tbody></table>