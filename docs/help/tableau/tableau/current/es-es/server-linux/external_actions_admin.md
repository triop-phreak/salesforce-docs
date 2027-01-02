---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22abd384e459e2eef2055869ff9d37bf90954bb869831f99a62839161a3b171b
title: Configurar la integración del flujo de trabajo de acciones externas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/external_actions_admin.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/external_actions_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4e9aeb4cc868eced789dd87d4dc008d05bce44af74bb6d4e1d22d6b7c7766c4
description: Configure external action workflow integrations and site-level settings on Tableau Server.
products:
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Configurar la integración del flujo de trabajo Acciones externas

**Nota:** Las acciones externas en Tableau se basan en la funcionalidad proporcionada por Salesforce Flow.La función envía sus datos seleccionados a Salesforce Flow, que se ejecuta en una infraestructura de Salesforce independiente.El uso de Salesforce Flow y otros productos y servicios de Salesforce está sujeto a su acuerdo con Salesforce.

Para obtener más información sobre cómo usar Acciones externas, consulte [Integrar Acciones externas](https://help.tableau.com/current/pro/desktop/es-es/external_actions.htm).

## Requisitos de ediciones, roles en el sitio y permisos

Para configurar y usar flujos de trabajo Acciones externas, usted y cualquier persona que vaya a usar flujos de trabajo deben tener ciertos roles y permisos en el sitio en las ediciones de Salesforce y Tableau que admiten Acciones externas.

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Producto</th><th>Ediciones</th><th>Roles en el sitio y permisos</th></tr></thead><tbody><tr><td>Tableau</td><td><a href="https://www.tableau.com/es-es/products/cloud-bi" target="_blank">Tableau Cloud</a>, <a href="https://www.tableau.com/es-es/products/desktop" target="_blank"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a> o <a href="https://www.tableau.com/es-es/products/server" target="_blank">Tableau Server</a> versiones 2022.3 o posteriores</td><td><p><b>Para crear o editar un flujo de trabajo:</b> Rol en el sitio <a href="https://help.tableau.com/current/blueprint/es-es/bp_license_types.htm#tableau-creator" target="_blank">Creator</a> o <a href="https://help.tableau.com/current/blueprint/es-es/bp_license_types.htm#tableau-explorer" target="_blank">Explorer</a> (puede publicar) y permisos para editar y guardar libros de trabajo (<a href="https://help.tableau.com/current/server-linux/es-es/web_author_who.htm" target="_blank">Linux</a> | <a href="https://help.tableau.com/current/server/es-es/web_author_who.htm" target="_blank">Windows</a>)</p><p><b>Para enviar datos</b>: permisos para descargar los datos resumidos <img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_downloadsumdata_icon.png" alt=""></p><p><b>Para usar un flujo de trabajo:</b> cualquier rol en el sitio</p></td></tr><tr><td>Salesforce</td><td>Edición Essentials, Professional, Enterprise, Performance, Unlimited o Developer (consulte <a href="https://help.salesforce.com/s/articleView?id=sf.overview_edition.htm&amp;type=5" target="_blank">Ediciones de Salesforce</a>)</td><td><p><b>Para crear o editar un flujo:</b><a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">permiso Administrar flujos</a></p><p><b>Para usar un flujo:</b><a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">Permiso Ejecutar flujos</a> o <a href="https://help.salesforce.com/s/articleView?id=sf.user_fields.htm&amp;type=5" target="_blank">Configuración de usuario Flujo en la página de detalles del usuario</a> o <i>anule el comportamiento predeterminado y restrinja el acceso a los perfiles habilitados o la configuración de conjuntos de permisos</i> en el nodo de Flow (consulte <a href="https://help.salesforce.com/s/articleView?id=sf.flow_distribute_security.htm&amp;type=5" target="_blank">¿Cómo funciona la seguridad de Flow?</a>)</p></td></tr></tbody></table>

## Requisitos de implementación para Acciones externas

Para usar la extensión del flujo de trabajo de elAcciones externas, el administrador de Salesforce debe [crear una aplicación conectada](https://help.salesforce.com/s/articleView?id=sf.connected_app_create.htm) en Salesforce para Tableau Server.

Además, el dominio para el sitio de Tableau Server o Tableau Cloud donde se implementará la extensión debe agregarse a la [lista de admisión de Intercambio de recursos entre orígenes (CORS) de Salesforce](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm).

## Habilitar o deshabilitar Acciones externas

En Tableau 2022.3 y posteriores, la funcionalidad Acciones externas de Tableau está habilitada de manera predeterminada.Para deshabilitar la funcionalidad, puede usar la interfaz de línea de comandos (CLI) de Tableau Services Manager (TSM) o configure ajustes a nivel de sitio.

### Utilizar la interfaz de línea de comandos de TSM

[Utilice la CLI de TSM](https://help.tableau.com/current/server/es-es/tsm.htm) para establecer el valor de la clave de configuración `vizqlserver.workflow_objects_enabled` a `tsm configuration set -k vizqlserver.workflow_objects_enabled -v false`.

Después de cambiar el valor de la clave de configuración, asegúrese de aplicar el cambio usando el comando `tsm pending-changes apply`.Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio.Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará.Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio.Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje.Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/current/server/es-es/cli_pending-changes.htm#pending-changes-apply).

### Modificar la configuración a nivel del sitio

Para obtener más información sobre cómo personalizar la configuración de nivel de sitio en Tableau Server, consulte [Referencia de configuración del sitio](https://help.tableau.com/current/server/es-es/sites_add.htm).