---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 117e94a57e391e01b35b9f9946f9e2b1c4b3490736aaa42a848f6f799a6b0b6c
title: Historial de advertencias de calidad de los datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/dm_adminview_dqw.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/dm_adminview_dqw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed2022930d376e0b59d0c35d0cbc09314fff78591641fd57dec5ee8b1ac64ae7
description: Use the Data Quality Warning History admin view to see how warnings are used on a site.
products:
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Historial de advertencias de calidad de los datos

Cuando Tableau Catalog está habilitado en su entorno, los administradores del sitio pueden consultar el uso de las advertencias de calidad de los datos en el sitio utilizando la vista administrativa predeterminada Historial de advertencias de calidad de los datos.

(Para obtener más información sobre Tableau Catalog, parte de Data Management, consulte "Acerca de Tableau Catalog" en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/dm_catalog_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/es-es/dm_catalog_overview.htm)).

En la página Estado del sitio, seleccione el dashboard Historial de advertencias de calidad de los datos:

![Vista administrativa del historial de advertencias de calidad de los datos](/tableau/current/es-es/server-linux/es-es/Img/dm_dqw_admin_view0.png)

El dashboard muestra cuántas advertencias de calidad de datos están activas durante un determinado periodo de tiempo. También muestra cuántas advertencias se han cambiado (creado, actualizado y eliminado) durante ese mismo periodo.

## Ver detalles de advertencia

En los gráficos de líneas se encuentran los detalles sobre las advertencias de calidad de los datos, que incluyen:

- **Fecha y hora**: cuándo se creó o cambió la advertencia por última vez.
- **Tipo de contenido**: el tipo de recurso en el que se establece la advertencia, como una base de datos, una tabla o una fuente de datos.
- **Nombre del contenido**: nombre del recurso en el que se establece la advertencia.
- **Cambiado por**: nombre de la persona que creó o cambió la advertencia por última vez.
- **Estado:** si la advertencia está activa o inactiva.
- **Tipo:** el tipo de advertencia puede ser Datos obsoletos, Advertencia, En desuso, Datos confidenciales o En mantenimiento.
- **Visibilidad:** la advertencia se puede configurar para que tenga una visibilidad normal (predeterminada) o alta.
- **Mensaje:** el mensaje que el creador de la advertencia escribió para mostrar a los usuarios cuando ven los detalles de la advertencia.

## Filtrar el historial de advertencias

Al revisar el historial de advertencias de calidad de datos, puede hacer clic en una marca de la vista para filtrar los detalles que se muestran debajo de la vista.

![Dashboard del historial de advertencias de calidad de los datos que muestra la cantidad de alertas de calidad de datos activas y modificadas a lo largo del tiempo](/tableau/current/es-es/server-linux/es-es/Img/dm_dqw_admin_view.png)

Los números del eje Día representan la fecha dentro del intervalo de tiempo. Por ejemplo, si hoy es el 18 de noviembre y se filtran los últimos 7 días, el eje Día muestra desde el día 12 al 18.

Hay más filtros disponibles al hacer clic en el icono de filtro en la esquina superior derecha: filtrar por intervalo de tiempo y por tipo de contenido.

### Filtrar por intervalo de tiempo

Puede configurar el intervalo de tiempo de años a minutos.

![Un menú de filtro que le permite seleccionar un intervalo de tiempo](/tableau/current/es-es/server-linux/es-es/Img/dm_dqw_admin_view_filter_time.png)

### Filtrar por tipo de contenido

Puede ver todas las advertencias de calidad de datos en su sitio, o puede filtrar para ver advertencias para tipos específicos de activos, como la fuente de datos o la tabla:

![Un menú de filtro con opciones de intervalo de tiempo y tipo de contenido](/tableau/current/es-es/server-linux/es-es/Img/dm_dqw_admin_view_filter_type.png)

## Acceder a los datos del historial de advertencias de calidad de datos

Además de utilizar la vista administrativa Historial de advertencias de calidad de los datos, también puede acceder a los datos de este historial en la base de datos PostgreSQL "Grupo de trabajo" del repositorio de Tableau Server. Antes de acceder a estos datos, debe [habilitar el acceso al repositorio de Tableau Server](https://help.tableau.com/current/server/es-es/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository).

Consulte [Acerca del Diccionario de datos de Tableau](https://help.tableau.com/current/server/es-es/data_dictionary.htm) para obtener un vínculo para abrir el diccionario de datos más reciente, donde puede buscar estas tablas con datos del historial de advertencias de calidad:

- historical\_events
- historical\_event\_types
- hist\_data\_quality\_indicators
- data\_quality\_indicators

## ¿Quién puede hacer esto?

Para establecer una advertencia de calidad de los datos debe ser un administrador del sitio o del servidor.