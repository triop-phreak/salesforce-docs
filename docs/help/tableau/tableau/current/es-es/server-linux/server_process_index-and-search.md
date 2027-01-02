---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab7149caa7f9d325823dcb13c46a63ceb23c271e48a726ba12c9982de82ae1b9
title: Index and Search Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process_index-and-search.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process_index-and-search.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33dbebfb49cc96257cf5079c87d49eeceaf40c03bd288a12da88610cf80fb031
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Saltar al contenido principal](#main-content)

# Index and Search Server

El proceso de Tableau Server Index and Search Server, basado en OpenSearch, maneja la búsqueda rápida, el filtrado, la recuperación y la visualización de metadatos de contenido en su sitio de Tableau Server. A partir de la versión 2023.3 de Tableau Server, Index and Search Server reemplaza por completo el proceso de Search and Browse.

## Configuración del servidor

Index and Search Server se instala automáticamente en el nodo inicial.

### Configuración multinodo

Para configurar Index and Search Server para alta disponibilidad, configure el proceso en varios nodos. Le recomendamos configurar un número impar de instancias de Index and Search Server. En los clústeres de Tableau Server que tienen 3 o más nodos, debe configurar Index and Search Server en al menos tres nodos diferentes.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Index and Search Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado de   Index and Search Server se puede ver en la página de estado y se puede acceder usando la interfaz de línea de comandos de TSM para visualizarlo. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por  Index and Search Server se encuentran en <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>indexandsearchserver</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

**¿Qué sucede cuando falla Index and Search Server?**

Si Index and Search Server falla, los usuarios todavía pueden iniciar sesión en Tableau Server. Sin embargo, los diferentes tipos de contenido (libros de trabajo, proyectos, fuentes de datos y vistas, por ejemplo) no aparecerán en la página de inicio, la barra de búsqueda o la página Explorar. Los libros de trabajo y las vistas existentes todavía deberían ser accesibles y completamente funcionales si se accede a ellos desde una URL guardada en marcadores. El contenido en realidad no falta. En realidad, el contenido no se indica en los resultados de la búsqueda. Se mostrará nuevamente después de que se reinicie el proceso de Index and Search Server. Index and Search Server con errores se reinicia automáticamente; siempre y cuando el propio equipo esté en buen estado, se reiniciará el servicio.

Si se configura más de un Index and Search Server y se ejecuta en varios nodos cuando se produce el error, las solicitudes realizadas a un Index and Search Server con errores también provocarán errores, pero las solicitudes posteriores se dirigirán a instancias de Index and Search Server que funcionen. Cada instancia de Index and Search Server indexa en todos los nodos del clúster; por lo tanto, mientras se esté ejecutando una instancia de Index and Search Server, se seguirán devolviendo resultados en todos los nodos.

## Ajuste del rendimiento

El tamaño de pila de Index and Search Server se puede configurar mediante la opción de configuración TSM `tsm set configuration` con la opción `indexandsearchserver.vmopts`. Para obtener más información, consulte [indexandsearchserver.vmopts](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#indexandsearchserver)

## Reindexar

Durante la restauración, el proceso de restauración iniciará una reindexación completa del contenido y de los activos externos administrados por Tableau Server. El proceso de reindexación consume recursos de CPU que pueden ser perceptibles durante la copia de seguridad y restauración.