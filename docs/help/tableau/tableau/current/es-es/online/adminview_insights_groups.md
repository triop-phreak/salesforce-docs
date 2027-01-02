---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ef04502fb47b8c52bb7962d47a8a32691830cf420e7a960e331a5964dcc4d17
title: Fuente de datos Grupos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/adminview_insights_groups.md
canonical_url: https://help.tableau.com/current/online/es-es/adminview_insights_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57b35f24b7f3eef950a732c5f2402b43981db920c180ab9b692da779851455cf
description: Build custom views from the Groups data source to analyze group membership on your site.
---
[Saltar al contenido principal](#main-content)

# Fuente de datos Grupos

La fuente de datos Grupos identifica la pertenencia al grupo de los usuarios del sitio. Hay una fila de datos para cada combinación única de emparejamiento de grupo y usuario. Los grupos sin miembros y los usuarios que no están en un grupo se incluirán como una fila de datos con valores nulos representados como NULL.

## Crear vistas personalizadas

Si es un administrador del sitio o un usuario con acceso al proyecto Información de administración, puede acceder a las fuentes de datos de Información de administración directamente desde Tableau Cloud usando la creación web o a través de Tableau Desktop para crear vistas personalizadas. Para obtener más información sobre cómo conectarse a fuentes de datos de Información de administración, consulte [Utilizar Información de administración para crear vistas personalizadas](https://help.tableau.com/current/online/es-es/adminview_insights.htm).

### Ejemplo: ¿qué usuarios están en un grupo determinado?

Utilice los siguientes pasos para crear una vista que muestre los usuarios de un grupo.

1. Conéctese a la fuente de datos Grupos.
2. Desde el panel Datos, arrastre Nombre de grupo al estante Filas.
3. (Opcional) En la vista, seleccione los grupos que desea explorar y luego seleccione Conservar solo.
4. En el panel Datos, arrastre Correo electrónico del usuario al estante Filas y colóquelo a la derecha del campo Nombre de grupo.

## Haga más con sus datos

Con Tableau Prep, puede unir Grupos con otras fuentes de datos de Información de administración en los siguientes campos para obtener más visibilidad en su sitio. Si está analizando datos de varios sitios de Tableau Cloud, también debe unirse con "Site LUID = Site LUID".

- Unir filas de grupos a usuarios de TS con "User LUID = User LUID"

Para obtener más información, consulte [Agregar datos y unir filas o columnas](https://help.tableau.com/current/prep/es-es/prep_combine.htm) en la Ayuda de Tableau Prep.

## Esquema de fechas

La siguiente tabla enumera los campos incluidos en la fuente de datos Grupos. Cada fila de datos corresponde a una combinación única de emparejamiento de grupo y usuario.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Carpeta</th><th>Nombre de campo</th><th>Tipo</th><th>Descripción</th></tr><tr><td rowspan="4">Group</td><td>Group Is Licensed On Site</td><td>Booleano</td><td>Si la opción Otorgar licencia al iniciar sesión está habilitada o no</td></tr><tr><td>Group LUID</td><td>Cadena</td><td>LUID del grupo asociado al usuario. Principalmente útil para hacer referencia a un grupo en la API de REST.</td></tr><tr><td>Group Minimum Site Role</td><td>Cadena</td><td>Rol mínimo en el sitio asociado con el grupo. Será NULL si la opción Otorgar licencia al iniciar sesión no está habilitada.</td></tr><tr><td>Group Name</td><td>Cadena</td><td>Nombre del grupo</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Cadena</td><td>LUID del sitio asociado al usuario. Principalmente útil para hacer referencia a un sitio en la API de REST.</td></tr><tr><td>Site Name</td><td>Cadena</td><td>Nombre del sitio asociado al usuario</td></tr><tr><td rowspan="2">User</td><td>User Email</td><td>Cadena</td><td><p>Dirección de correo electrónico de la cuenta del usuario</p></td></tr><tr><td>User LUID</td><td>Cadena</td><td>El LUID del usuario. Principalmente útil para hacer referencia a los usuarios en la API de REST</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>Fecha-hora</td><td>Fecha y hora en que se publicó por última vez la fuente de datos de Información de administración en UTC</td></tr><tr><td>Count of Distinct Groups</td><td>Número</td><td>Recuento distinto de grupos en el sitio</td></tr><tr><td>Count of Distinct Users</td><td>Número</td><td>Recuento distinto de usuarios en el sitio</td></tr></tbody></table>