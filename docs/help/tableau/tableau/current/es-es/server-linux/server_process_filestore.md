---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 451191858468baaab161f54fb85c79ddb34fd9bc4a4912a71b6dd4c702daf7d6
title: Almacén de archivos de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process_filestore.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process_filestore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f19e9b4fb691413add8614a4cd3c36f53f05751589bf687fed7833732af83488
description: Understand the Tableau Server File Store process for storing extracts.
---
[Saltar al contenido principal](#main-content)

# Almacén de archivos de Tableau Server

Este tema describe el proceso de almacenamiento de archivos cuando se configura para ejecutarse localmente en Tableau Server. Sin embargo, el Almacén de archivos puede ejecutarse tanto de forma local como externa a Tableau Server. Para obtener más información sobre el Almacén de archivos externo de Tableau Server, consulte [Almacén de archivos externo de Tableau Server](https://help.tableau.com/current/server-linux/es-es/server_external_filestore_storage.htm).

El proceso File Store de Tableau Server controla el almacenamiento de las extracciones. Cuando se instala el Almacén de archivos, también se instala una instancia de Data Engine a menos que el nodo ya tenga una instancia del motor de datos. En entornos de alta disponibilidad (HA), el File Store garantiza que los extractos se sincronicen con otros nodos de almacén de archivos para que estén disponibles si un nodo de almacén de archivos deja de ejecutarse.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">File Store</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del proceso File Store se ve en la página Estado. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de File Store se encuentran en <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>filestore</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

## El comando decommission

Si quiere o necesita quitar un Almacén de archivos debe desactivar primero el Almacén de archivos con el comando `tsm topology filestore decommission` . Si no retira el Almacén de archivos antes de intentar desinstalarlo, se le pedirá que lo haga. La desactivación pone la instancia del Almacén de archivos en el modo de solo lectura y copia los datos únicos contenidos en la instancia del Almacén de archivos en otro u otros almacenes de archivos que haya en el conjunto. Cuando una instancia del Almacén de archivos se va a desactivar, esto aparece en la página Estado y cuando se ha copiado todo el contenido único a otros nodos de Almacén de archivos, el nodo desactivado aparece como listo para eliminarse.

### Desmantelamiento del Almacén de archivos cuando se coloca junto con el Controlador administrativo

La copia de seguridad de Tableau es más rápida cuando una instancia del Almacén de archivos se encuentra en el mismo nodo que el Controlador administrativo de TSM. Si va a quitar una instancia del Almacén de archivos que se encuentra junto con el Controlador, se le advertirá sobre el impacto en el rendimiento de las copias de seguridad.