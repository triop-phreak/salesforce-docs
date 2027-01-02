---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5ff67185e8d5d8f9d8c2edf3287c9fa985cd0ebc4f7e6cdd17245e9e3332265
title: Tableau Prep Conductor
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/prep_conductor_online_intro.md
canonical_url: https://help.tableau.com/current/online/es-es/prep_conductor_online_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bde0c0482adae88b4d227dd5b65865021d1cdf80f846dc0c5b28d250a6b61fd4
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Cloud.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor le permite aprovechar la funcionalidad para programar y de seguimiento disponible en Tableau Cloud para ejecutar los flujos automáticamente y actualizar así la salida del flujo. Tableau Prep Conductor forma parte de Data Management y debe estar habilitado para programar la ejecución de los flujos.

**Nota**: Data Management solo es necesario si planea ejecutar flujos según un programa o configurar notificaciones por correo electrónico. No necesita la licencia de Data Management para publicar flujos y ejecutarlos manualmente en la web. Con una licencia de Creator, también puede crear y editar flujos directamente en su servidor. Para obtener más información sobre los flujos de creación en la web, consulte [Tableau Prep en la web](https://help.tableau.com/current/online/es-es/prep_web_auth.htm).

Los flujos creados en Tableau Prep Builder deben publicarse en Tableau Cloud antes de que se pueda programar su ejecución. La publicación de flujos es similar a la publicación de fuentes de datos y libros de trabajo. Puede empaquetar archivos con el flujo o especificar una conexión directa a las fuentes de datos para actualizar la entrada del flujo a medida que cambian los datos. Si el flujo se conecta a bases de datos, especifique el tipo de autenticación y configure las credenciales para acceder a los datos.

También puede publicar un flujo para compartirlo con otros o continuar editándolo en la web. Por ejemplo, publique un flujo incompleto en Tableau Cloud y luego abra el flujo en la web en modo Editar para continuar trabajando en él. También puede crear un flujo con solo pasos de entrada (que estén configurados correctamente) y compartirlo con compañeros de trabajo que luego pueden descargar el flujo en sus equipos y crear y publicar los suyos propios.

Para que los flujos se ejecuten, deben incluir pasos de salida y no tener errores ni características incompatibles. Para obtener más información sobre cómo publicar un flujo, consulte [Publicar un flujo en Tableau Server o Tableau Cloud](https://help.tableau.com/current/prep/es-es/prep_conductor_publish_flow.htm). Para obtener más información sobre la incompatibilidad, consulte [Compatibilidad de versiones con Tableau Prep](https://help.tableau.com/current/prep/es-es/prep_conductor_compatibility.htm).

La siguiente tabla muestra las funciones de administración de flujo que están disponibles con y sin Data Management y Tableau Prep Conductor habilitado.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">Data Management</span> con Tableau Prep Conductor habilitado</th><th>Sin <span class="mc-variable Variables.DM_sku variable">Data Management</span></th></tr><tr><td><ul><li><p>Vea y supervise los detalles sobre su flujo, incluida la actividad reciente en las páginas de <span class="uicontrol">contenido.</span></p></li><li>Edite el flujo (a partir de la versión 2020.4).</li><li><p>Vea los resultados de las ejecuciones de flujo y cualquier error en la pestaña <span class="uicontrol">Historial de ejecuciones.</span></p></li><li><p>Utilice <span class="uicontrol">Vistas administrativas</span> para supervisar la actividad del servidor y del sitio, incluida una nueva vista que rastrea el historial de rendimiento del flujo.</p></li><li><p>Ejecutar flujos mediante la API de REST</p></li><li><p>Vea alertas detalladas para ejecuciones de flujo fallidas.</p></li><li><p>Configure alertas de notificación por correo electrónico para enviar correos electrónicos a los propietarios del flujo notificándoles cuando el flujo no se ha ejecutado y por qué.</p><p>Para obtener más información sobre configurar alertas, consulte <a href="https://help.tableau.com/current/online/es-es/prep_conductor_monitor_flow.htm">Supervisar el estado y el rendimiento de los flujos</a>.</p></li></ul></td><td><ul><li><p>Vea los detalles sobre su flujo, incluida la actividad reciente en las páginas de <span class="uicontrol">contenido.</span></p></li><li><p>Edite el flujo (a partir de la versión 2020.4).</p></li><li><p>Vea y edite sus conexiones en la pestaña <span class="uicontrol">Conexiones.</span></p></li></ul></td></tr></tbody></table>

## Habilitar Tableau Prep Conductor en Tableau Cloud

Después de comprar y obtener la licencia de Data Management, debe habilitar Prep Conductor en Tableau Cloud. Para obtener más información, consulte [](https://help.tableau.com/current/online/es-es/prep_conductor_configure_online)[Habilitar Tableau Prep Conductor en su sitio de Tableau Cloud](https://help.tableau.com/current/online/es-es/prep_conductor_configure_online.htm) y [Licencia de Data Management](https://help.tableau.com/current/online/es-es/dm_license.htm).

## Otros artículos de esta sección