---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42243537fd7d67febe43b8b6a2363dc9d24a15141ab8d9aea7effa4d9448049f
title: Creación de vistas administrativas personalizadas
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/adminview_postgres.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/adminview_postgres.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59ec94f00ef444a36253a638dfe0a4233ecc3f7555a447b26cbe4978f112bc72
description: Build custom administrative views by connecting Tableau Desktop to the Tableau Server repository.
---
[Saltar al contenido principal](#main-content)

# Creación de vistas administrativas personalizadas

Además de las vistas administrativas preincorporadas disponibles en la página Mantenimiento del servidor, puede usar Tableau Desktop para consultar y crear sus propios análisis de actividad de servidor. Para ello, puede conectarse a Tableau Server y consultar las vistas en el repositorio utilizando uno de los dos usuarios integrados: el usuario "tableau" o "readonly".

Para conectarse al repositorio de Tableau Server, consulte [Recopilar datos con el repositorio de Tableau Server](https://help.tableau.com/v0.0/server-linux/es-es/perf_collect_server_repo.htm).

- Usuario **tableau**: el usuario tableau tiene acceso a vistas especiales y a un subconjunto de tablas de la base de datos del repositorio. Estas vistas y tablas se ofrecen para que los administradores puedan crear vistas administrativas personalizadas. Tableau realiza todos los esfuerzos posibles para limitar la cantidad de cambios realizados en estas tablas y vistas, para que las vistas personalizadas que incluyen no se dividan.
- Usuario **readonly**: el usuario readonly tiene acceso a un gran número de tablas del repositorio, con información adicional sobre el uso del servidor. Los administradores pueden usarlas para crear también vistas administrativas personalizadas, si bien muchas de las tablas están pensadas principalmente para admitir el funcionamiento de Tableau Server y se pueden cambiar o quitar sin previo aviso. Esto quiere decir que las vistas creadas a partir de estas tablas se pueden dividir cuando cambie la estructura de la base de datos.

Para obtener ejemplos de las vistas administrativas personalizadas, consulte la [Comunidad de Tableau](https://help.tableau.com/v0.0/server-linux/es-es/%3Chttps://community.tableau.com/s/global-search/%40uri#q=custom admin views&t=All&f:content-type-facet=[Community]>). También puede utilizar el libro de trabajo temporal que se genera cuando visualiza las vistas administrativas integradas.

Para que se pueda conectar con uno de los usuarios integrados, debe habilitar el acceso a la base de datos de Tableau Server. Tras esto, puede usar Tableau Desktop para conectarse y consultar la base de datos como usuario tableau o como usuario readonly.

La opción de `tsm configuration set` [auditing.enabled](https://help.tableau.com/v0.0/server-linux/es-es/cli_configuration-set_tsm.htm#auditing) controla si Tableau Server recopila actividad histórica del usuario y otra información en el repositorio. Está habilitada de manera predeterminada. Tenga en cuenta que recopilar eventos históricos afecta al tamaño del archivo de respaldo de Tableau Server (.tsbak).

- Todas las tablas `hist_` se gestionan con la opción de `tsm configuration set` [wgserver.audit\_history\_expiration\_days](https://help.tableau.com/v0.0/server-linux/es-es/cli_configuration-set_tsm.htm#wgserver), que controla la cantidad de días del historial de eventos que se conservan en el repositorio y tiene un valor predeterminado de 183 días.
- En la tabla `_http_requests` se eliminan los datos con una antigüedad superior a 7 días cuando se ejecuta [tsm maintenance cleanup](https://help.tableau.com/v0.0/server-linux/es-es/cli_maintenance_tsm.htm#cleanup) con la opción `--http-requests-table`. Para obtener más información, consulte [Eliminar archivos innecesarios](https://help.tableau.com/v0.0/server-linux/es-es/maintenance_cleanup.htm).
- La tabla `_background_tasks` se limpia automáticamente y conserva los datos de los últimos 30 días.
- Todas las demás tablas cuyo nombre empieza por el sufijo "\_" contienen los datos actuales.

Para obtener más información sobre las tablas del repositorio de Tableau Server, consulte [Diccionario de datos de la base de datos de grupos de trabajo](https://tableau.github.io/tableau-data-dictionary/2023.1/data_dictionary.htm).