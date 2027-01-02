---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d48ef9db05eb7d4aaa5ecadcbef08b7dc30b86065dac248f49cd7638b43ae8fc
title: Tableau Prep Conductor
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/prep_publishserver_overview.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/prep_publishserver_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22b455f3ae10d280ffb68f7bedb0243ef66c1f4d8be6dfeaff7a1c47c61ec77e
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Server.
products:
  - Tableau Prep
  - Tableau Server
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor le permite aprovechar la funcionalidad para programar y de seguimiento disponible en Tableau Server para ejecutar los flujos automáticamente y actualizar así la salida del flujo. Tableau Prep Conductor forma parte de Tableau Data Management presentado en la versión 2019.1 de Tableau Server y debe estar habilitado para programar la ejecución de los flujos.

Para obtener más información sobre el proceso de Tableau Prep Conductor en Tableau Server, consulte [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/es-es/server_process_prep_conductor.htm)

**Nota**: A partir de la versión 2020.4, se requiere una licencia Data Management para ejecutar flujos en un horario y cuando se usa la API de REST para ejecutar flujos.  
No se necesita Data Management para publicar flujos y ejecutarlos manualmente en la web; y con licencia Creator, cree y edite flujos directamente en el servidor.  

Los flujos creados en Tableau Prep Builder deben publicarse en Tableau Server antes de que se pueda programar su ejecución.

La publicación de flujos es similar a la publicación de fuentes de datos y libros de trabajo con Tableau Desktop. Puede empaquetar archivos con el flujo o especificar una conexión directa a las fuentes de datos para actualizar la entrada del flujo a medida que cambian los datos. Si el flujo se conecta a bases de datos, especifique el tipo de autenticación y configure las credenciales para acceder a los datos.

También puede publicar un flujo para compartirlo con otros o continuar editándolo en la web. Por ejemplo, publique un flujo incompleto en Tableau Server y luego abra el flujo en la web en modo Editar para continuar trabajando en él. También puede crear un flujo con solo pasos de entrada (que estén configurados correctamente) y compartirlo con compañeros de trabajo que luego pueden descargar el flujo en sus equipos y crear y publicar los suyos propios.

Para que los flujos se ejecuten, deben incluir pasos de salida y no tener errores ni características incompatibles. Para obtener más información sobre cómo publicar un flujo, consulte [Publicar un flujo en Tableau Server o Tableau Cloud](https://help.tableau.com/current/prep/es-es/prep_conductor_publish_flow.htm). Para obtener más información sobre la incompatibilidad, consulte [Compatibilidad de versiones con Tableau Prep](https://help.tableau.com/current/prep/es-es/prep_conductor_compatibility.htm).

Hacer un seguimiento del estado de los flujos es fácil. Si un flujo no se ejecuta debido a errores, como un cálculo que no es válido o una conexión fallida, puede corregir el error directamente en Tableau Server. Puede editar la conexión o editar el flujo para corregir el error, luego volver a publicarlo para continuar donde lo dejó.

La siguiente tabla muestra las funciones de administración de flujo que están disponibles con y sin Data Management y Tableau Prep Conductor habilitado.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">Data Management</span> con Tableau Prep Conductor habilitado</th><th>Sin <span class="mc-variable Variables.DM_sku variable">Data Management</span></th></tr><tr><td><ul><li><p>Vea y supervise los detalles sobre su flujo, incluida la actividad reciente en las páginas de <span class="uicontrol">contenido.</span></p></li><li><p>Edite el flujo (a partir de la versión 2020.4).</p></li><li><p>Vea los resultados de las ejecuciones de flujo y cualquier error en la pestaña <span class="uicontrol">Historial de ejecuciones.</span></p></li><li><p>Utilice <span class="uicontrol">Vistas administrativas</span> para supervisar la actividad del servidor y del sitio, incluida una nueva vista que rastrea el historial de rendimiento del flujo.</p></li><li><p>Ejecute flujos mediante la API de REST.</p></li><li><p>Vea alertas detalladas para ejecuciones de flujo fallidas.</p></li><li><p>Configure alertas de notificación por correo electrónico para enviar correos electrónicos a los propietarios del flujo notificándoles cuando el flujo no se ha ejecutado y por qué.</p><p>Para obtener más información sobre configurar alertas, consulte <a href="https://help.tableau.com/current/server/es-es/prep_conductor_monitor_flow.htm">Supervisar el estado y el rendimiento de los flujos</a>.</p></li></ul></td><td><ul><li><p>Vea los detalles sobre su flujo, incluida la actividad reciente en las páginas de <span class="uicontrol">contenido.</span></p></li><li><p>Edite el flujo (a partir de la versión 2020.4).</p></li><li><p>Vea y edite sus conexiones en la pestaña <span class="uicontrol">Conexiones.</span></p></li></ul></td></tr></tbody></table>

## Habilitar Tableau Prep Conductor en Tableau Server

Antes de empezar a publicar flujos en su Tableau Server, hay configuraciones a nivel del servidor y a nivel del sitio que debe establecer para preparar su Tableau Server para permitir la publicación, la creación de programas y la supervisión de los flujos.

Revise los siguientes temas para comprender el funcionamiento de las licencias de Tableau Prep Conductor y aprender a habilitar Tableau Prep Conductor:

- [Habilitar y configurar Tableau Prep Conductor en Tableau Server](https://help.tableau.com/current/server-linux/es-es/prep_conductor_config_server_overview.htm): en este tema se proporcionan instrucciones detalladas para habilitar y configurar Tableau Prep Conductor y preparar su Tableau Server para permitir la publicación y la creación de programas de flujos, así como su administración y mantenimiento.
- [Licencia de Data Management](https://help.tableau.com/current/server-linux/es-es/dm_license.htm)

## Otros artículos de esta sección