---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5639a494fdb586ee615fbb5d5a8abddf4128cb3cc73b33ea153d318e822f5338
title: Vista lenta
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-incidents-slow-view.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-incidents-slow-view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3837fb2a278bbdf2c077f73b522604b74a84de0fcbb9b6aa8ad91e211bfb893
description: Understand and configure slow view incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Incidencias de vista lenta

Las incidencias de _vista lenta_ se activan cuando cualquier solicitud de vista tarda demasiado tiempo en cargarse.

De manera predeterminada, una incidencia de vista lenta activa una advertencia si cualquier solicitud de vista tarda al menos 1 minuto en cargarse.

## Configurar umbrales de incidencias de vista lenta

Para establecer los umbrales de los incidentes de vistas lentas, en el menú de **Administración**, seleccione **Configuración**, y vaya a la pestaña de **Incidentes** .

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Clave</th><th>¿Obligatorio?</th><th>Descripción</th></tr></thead><tbody><tr><td><b>Gravedad</b></td><td>Requerido.</td><td><p>Consulte <a href="https://help.tableau.com/current/server-linux/es-es/rmt-incidents-index-incidents.htm#incident-severity-levels">Nivel de gravedad de incidencias</a>.</p></td></tr><tr><td><b>Duración</b></td><td>Requerido.</td><td>La duración mínima para que una consulta se considere lenta. Los valores se expresan en segundos.</td></tr><tr><td><b>Usuarios de Tableau</b></td><td>Requerido.</td><td><p>Este umbral puede aplicarse a usuarios específicos cuando hacen solicitudes de visualización o a todos los usuarios. La configuración predeterminada es aplicarlo a <b>todos los usuarios</b>.</p></td></tr><tr><td><b>Contenido</b></td><td>Requerido.</td><td><p>El contenido incluye libros de trabajo y vistas. Este umbral se puede aplicar a una sola vista o a todas las vistas. Si se especifica un libro de trabajo, el umbral se aplicaría a todas las vistas en ese libro de trabajo. Para especificar una vista, use la URL para compartir. Para obtener más información, consulte <a href="https://help.tableau.com/current/pro/desktop/es-es/embed_structure.htm">Cómo se estructuran las direcciones URL de vista</a>.<br>También puede excluir determinadas vistas o libros de trabajo especificando excepciones.</p><p>La configuración predeterminada es aplicarlo a <b>todas los vistas</b>.</p></td></tr></tbody></table>

Se crea una única incidencia por cada solicitud de vista. Resource Monitoring Tool evalúa todos los desencadenantes de incidentes y, si varios coinciden con una solicitud de visualización específica, los desencadenantes se clasifican en orden de prioridad y especificidad. El desencadenante de mayor rango se utiliza para crear la incidencia.

Por ejemplo, un desencadenante con una gravedad crítica se clasifica por encima de una gravedad de advertencia.