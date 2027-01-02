---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43cb042b3cf386089c5546a9fa9b12442e784ba1b90eb2aa0876b830134761d7
title: Acciones de resaltado
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/actions_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/actions_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2da8888998b59fab1fd84a6885daa93a1f69a12ca22c8a208ac8091b3ccc21de
description: Use highlight actions to call attention to related marks by coloring them and dimming all others.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Acciones de resaltado

Las acciones de resaltado permiten resaltar marcas de interés (se colorean marcas específicas y se atenúan el resto de las marcas). Puede resaltar marcas de la vista con una serie de herramientas. Por ejemplo, puede seleccionar manualmente las marcas que desee resaltar, usar la leyenda para seleccionar marcas relacionadas, usar el marcador para buscar marcas en contexto, o bien crear una acción de resalto avanzada.

En la siguiente tabla se describen los distintos métodos que puede usar para resaltar las marcas en una vista, en un dashboard o en una historia.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Método de resalto</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ventajas</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Cuándo podría utilizarlo</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/public/desktop/es-es/inspectdata_pan_zoom.htm#Select" class="xref">Seleccionar marcas</a></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Selección manual de un grupo de marcas para resaltarlas en una vista.</li><li><p>La selección se guarda con el libro de trabajo.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Cuando quiera resaltar manualmente una selección de marcas y atenuar el resto.</li><li><p>Funciona bien en el caso de dominios pequeños o vistas con pocos datos.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Leyendas</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Admite el resaltado unidireccional y bidireccional.</li><li><p>Se resalta el color, el tamaño o la forma.</p></li><li><p>Puede deshabilitar o habilitar la acción de resalto del libro de trabajo o de las hojas desde la barra de herramientas.</p></li><li><p>Su selección se guarda con el libro de trabajo y se puede incluir en dashboards e historias o usarse al publicar.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Cuando quiera centrarse en seleccionar miembros de una vista y atenuar el resto.</li><li><p>Cuando quiera resaltar solo mediante la leyenda o la leyenda y la vista.</p></li><li><p>Funciona bien en el caso de dominios pequeños o vistas con pocos datos.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Marcador</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Búsqueda de puntos de datos en una vista mediante palabras clave o selección en una lista desplegable.</li><li><p>Se resaltan las marcas mientras se mantiene el contexto de los otros puntos de datos.</p></li><li><p>Los valores se actualizan automáticamente cuando se actualizan los datos subyacentes.</p></li><li><p>Los marcadores añadidos a las hojas de trabajo también aparecen en dashboards e historias.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Cuando quiera resaltar una marca o grupo de marcas para un campo discreto que esté incluido en la vista.</li><li><p>Cuando quiera realizar comparaciones a propósito con resalto instantáneo.</p></li><li><p>Funciona bien en el caso de dominios grandes y grandes cantidades de datos.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Acciones (<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> solamente)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Los datos se resaltan según los criterios que defina.</li><li><p>Especifique las hojas de origen y objetivo a las que aplicar la acción de resalto.</p></li><li><p>Especifique los campos que desea usar para resaltar.</p></li><li><p>Puede especificar distintos tipos de acciones que ejecutar con el mismo clic (por ejemplo, filtrar y resaltar).</p></li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>Cuando quiera crear una exploración interactiva en un dashboard.</li><li><p>Cuando quiera resaltar puntos de datos en un dashboard con campos específicos.</p></li></ul></td></tr></tbody></table>

## Otros artículos de esta sección