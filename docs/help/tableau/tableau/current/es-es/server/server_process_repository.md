---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a78baedc51bddb5532b568bad43f2610cce15599bebe6b1a606f5d6fb75a45c2
title: Repositorio de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/server_process_repository.md
canonical_url: https://help.tableau.com/current/server/es-es/server_process_repository.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f6f809a048c08924d1a6b67e0f86dfe45d1d56c758697f69513529cf6c119c72
description: Understand the Tableau Server Repository PostgreSQL database.
---
[Saltar al contenido principal](#main-content)

# Repositorio de Tableau Server

El repositorio de Tableau Server es una base de datos que almacena datos de servidor. Estos datos incluyen información sobre usuarios, grupos y asignaciones de grupo, permisos, proyectos, fuentes de datos, libros de trabajos, metadatos de extracciones e información de actualización de Tableau Server.

El repositorio también se denomina base de datos o repositorio de _PostgreSQL_.

**Importante:** No modifique directamente el repositorio. Si lo hace, podría dañar Tableau Server. Cualquier modificación del repositorio por parte del cliente hará que Tableau no pueda admitir su instalación.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Repositorio</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del repositorio se ve en la página Estado. Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el repositorio se encuentran en <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>pgsql</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

## Repositorio activo preferido

Al configurar Tableau Server, tiene la opción de especificar un nodo como repositorio activo preferido. Cuando Tableau Server se configura para la conmutación por error de repositorio, el nodo del repositorio activo preferido es el que se usa para el repositorio activo. Este paso es opcional. Si no especifica un nodo de repositorio activo preferido, Tableau Server selecciona el nodo del repositorio activo al iniciarse.

Para configurar el repositorio activo preferido, use el comando `tsm configuration set` para configurar la opción `pgsql.preferred_host`:

`tsm configuration set -k pgsql.preferred_host -v "<host_name>"`

**Nota:** El `host_name` distingue entre mayúsculas y minúsculas y debe coincidir con el nombre del nodo mostrado en la salida de `tsm status -v`.

Configure un nodo de repositorio activo preferido si quiere que Tableau Server seleccione un nodo específico al iniciarse. Puede hacer esto si desea utilizar un servidor concreto para el repositorio activo (un equipo con más espacio en disco o memoria, por ejemplo) o si utiliza vistas administrativas personalizadas. Las vistas administrativas personalizadas tienen información de conexión incrustada que hace referencia al repositorio para el que ha creado las vistas. Para obtener más información sobre cómo conectarse al repositorio de Tableau Server, consulte [Recopilar datos con el repositorio de Tableau Server](https://help.tableau.com/current/server/es-es/perf_collect_server_repo.htm)

## El comando failoverrepository

Si se produce la conmutación tras error y el repositorio pasivo se convierte en el repositorio activo, seguirá siendo el repositorio activo hasta que Tableau Server se reinicie o hasta que use el comando `tsm topology failover-repository` para volver al otro. Especifique el repositorio que quiere que esté activo o especifique que el repositorio activo preferido (si se configuró) deba volver a estar activo. Para obtener más información, consulte [tsm topology failover-repository](https://help.tableau.com/current/server/es-es/cli_topology_tsm.htm#TSMFailoverRepository).

## Otros artículos de esta sección