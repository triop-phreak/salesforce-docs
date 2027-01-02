---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7136bc25b0ab74d83f84f7f88bd0377b74a1e2dfe8ded9bae2a1f12b8eb14fde
title: Tableau Server Content Exploration Service
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process_content-exploration.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process_content-exploration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b95201b790764b3e69eb6d431fed2bd8215a5ae45f97c4ad68c1373b806b6379
description: Understand the Tableau Server Content Exploration Service for indexing content.
---
[Saltar al contenido principal](#main-content)

# Tableau Server Content Exploration Service

Tableau Server Content Exploration Service amplía las capacidades del proceso Buscar y examinar y es responsable de indexar todo el contenido en Tableau Server. Este servicio está disponible en Tableau Server 2021.1 y versiones posteriores y es necesario para buscar y examinar activos externos, como bases de datos y tablas. Las bases de datos y las tablas solo están disponibles si ha habilitado [Tableau Catalog](https://help.tableau.com/current/server-linux/es-es/dm_catalog_enable.htm).

Content Exploration Service se puede aplicar a la búsqueda rápida y filtrada. Este servicio no se basa en SOLR, sino que depende de la búsqueda elástica para realizar sus funciones.

## Configuración del servidor

Content Exploration Service se instala automáticamente en el nodo inicial.

### Configuración multinodo

Para una alta disponibilidad y un mejor rendimiento, se recomienda instalar al menos una instancia de Content Exploration Service en cada nodo que ejecuta el servidor de aplicaciones.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Content Exploration Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado de  Content Exploration Service se puede ver en la página de estado y se puede acceder usando la interfaz de línea de comandos de TSM para visualizarlo. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por  Content Exploration Service se encuentran en <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>contentexploration</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

**¿Qué sucede cuando falla Content Exploration Service?**

Si Content Exploration Service deja de funcionar, las solicitudes de búsqueda del tipo de contenido que proporciona no aparecerán en los resultados de búsqueda. Si se instalan varias instancias del servicio, las solicitudes posteriores se redirigen a una instancia en buen estado.

Un servicio de exploración de contenido con errores se reinicia automáticamente; siempre y cuando el propio equipo esté en buen estado, se reiniciará el servicio.

## Ajuste del rendimiento

Content Exploration Service tiene la capacidad de escalar verticalmente según sea necesario, pero en función de la memoria disponible en el nodo. Sin embargo, hay una asignación de memoria establecida de forma predeterminada que determina la cantidad máxima de memoria que puede usar el servicio. Aunque normalmente no se recomienda cambiar esta configuración si experimenta problemas de rendimiento debido a una asignación de memoria insuficiente, puede ejecutar los siguientes comandos para cambiar la configuración de asignación de memoria máxima.

En primer lugar, recupere la asignación de memoria máxima actual ejecutando el siguiente comando:

`tsm configuration get -k contentexploration.vmopts`

Ejecute el siguiente comando establecido para cambiar la asignación de memoria máxima al actualizar el valor -Xmx y aplicar los cambios pendientes No cambie ninguna otra opción:

tsm configuration set -k contentexploration.vmopts -v "-Xmx**<new value>**m -XX:+ExitOnOutOfMemoryError -Dspring.profiles.active=monolith"

Por ejemplo:

tsm configuration set -k contentexploration.vmopts -v "-Xmx**1024**m -XX:+ExitOnOutOfMemoryError -Dspring.profiles.active=monolith"

`tsm pending-changes apply`

## Archivos de registro

Content Exploration Service crea dos conjuntos de archivos de registro:

- `control_contentexploration*.log`: estos registros contendrán información sobre el servicio que se va a iniciar y habilitar.
- `contentexploration_*.log`: cualquier error o problema se registra aquí.

Para obtener más información, consulte [Registros de Tableau Server y ubicación del archivo de registro](https://help.tableau.com/current/server-linux/es-es/logs_loc.htm).

## Precisión de búsqueda

Hay un par de formas de utilizar Content Exploration Service para asegurarse de que el contenido que se puede buscar se mantiene actualizado:

- Siempre que se modifique el contenido administrado por Tableau Server o Tableau Cloud, incluidos los permisos, Content Exploration Service vuelve a indexar los documentos relevantes para mantener actualizados sus índices de búsqueda.
- Una tarea de procesador en segundo plano generada por el sistema que valida periódicamente que todo el contenido se sincroniza correctamente y vuelve a indexar las discrepancias que se encuentran.

## Reindexar

Durante la restauración, el proceso de restauración iniciará una reindexación completa del contenido y de los activos externos administrados por Tableau Server. El proceso de reindexación consume recursos de CPU que pueden ser perceptibles durante la copia de seguridad y restauración.