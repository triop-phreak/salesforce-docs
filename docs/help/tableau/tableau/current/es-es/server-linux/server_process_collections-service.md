---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd87795763c61c817986eb12ca6d14b51a47fd7b4d36688d5a6b31905981bb5e
title: Servicio de colecciones de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process_collections-service.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process_collections-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f09f47e2f4e3a9b2e373307ae7f739f6555fe3e2af4d98b8c25eb1bda2f19ee1
description: Understand the Tableau Server Collections Service that powers collections and favorites.
---
[Saltar al contenido principal](#main-content)

# Servicio de colecciones de Tableau Server

El servicio de colecciones de Tableau Server se agregó en la versión 2021.2 de Tableau Server. El servicio de colecciones potencia la función Colecciones. Proporciona información sobre colecciones y se conecta con el servicio de exploración de contenido para obtener metadatos sobre colecciones y elementos dentro de las colecciones. El servicio de colecciones también admite la función Favoritos.

## Configuración del servidor

El servicio de colecciones se instala automáticamente en el primer nodo donde está instalado el servidor de aplicaciones (VizPortal).

### Configuración multinodo

Para una alta disponibilidad y un mejor rendimiento, se recomienda instalar una instancia del servicio de colecciones en cada nodo que ejecuta el servidor de aplicaciones (VizPortal).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Collections Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del  Collections Service se puede ver en la página de estado y desde la línea de comandos mediante el comando <code> tsm status -v</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de  Collections Service se encuentran en <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>collections</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

## Impacto si el servicio de colecciones no funciona correctamente

Si el servicio de colecciones se detiene, se debería reiniciar automáticamente siempre y cuando el propio equipo esté en buen estado.

### Una sola instancia del servicio de colecciones

Si tiene configurada una sola instancia del servicio de colecciones y esa instancia falla, las colecciones y los favoritos no estarán disponibles.

### Varias instancias del servicio de colecciones

Si tiene una instalación de varios nodos de Tableau Server y ha configurado instancias del servicio de colecciones en varios nodos, cuando una instancia falla, es posible que las colecciones y los favoritos no estén disponibles para algunos usuarios.

## Archivos de registro

El servicio de colecciones crea dos conjuntos de archivos de registro:

- `control_collections*.log`: estos registros contendrán información sobre el servicio que se va a iniciar y habilitar.
- `collections_*.log`: cualquier error o problema se registra aquí.

Para obtener más información, consulte [Registros de Tableau Server y ubicación del archivo de registro](https://help.tableau.com/current/server-linux/es-es/logs_loc.htm).