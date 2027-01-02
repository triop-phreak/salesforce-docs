---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2481b811d5a2e3145a581758820562c7c46ec852532ca821b39e035c73e59178
title: "Paso 2: Configurar las opciones de flujo de Tableau Server"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/prep_conductor_configure_server_site_settings.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/prep_conductor_configure_server_site_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 039fd5118e3dea82d196fd3dfdfd73a2d2ff8c6eb5b5d3df306fce034031560b
description: Configure flow publishing, scheduling, and notification settings on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Paso 2: Configurar las opciones de flujo de Tableau Server

En este tema, se describen las distintas opciones de flujos que puede configurar para Tableau Server. Para obtener más información sobre las diferentes configuraciones necesarias para habilitar la creación web de flujos, consulte [Crear flujos e interactuar con ellos en Internet](https://help.tableau.com/current/server-linux/es-es/web_author_flows.htm).

## Opciones de publicación, programas y credenciales

Al activar Tableau Prep Conductor con la clave de producto de Administración de datos, Tableau Prep Conductor se habilitará para toda la instalación de Tableau Server. Puede modificar y personalizar la configuración para los sitios.

Siga estas instrucciones para configurar opciones relacionadas con los flujos para todos los sitios o para sitios individuales:

Siga estas instrucciones para iniciar sesión en las páginas de administración de Tableau Server:

- Windows: [páginas de administración de Tableau Server](https://help.tableau.com/current/server/es-es/sign_in_server_admin.htm).
- Linux: páginas de administración de Tableau Server.

**Configure si el flujo de publicación y programas debe permitirse para un sitio:**

1. **Permitir que los usuarios puedan publicar y programar flujos:** esta opción está habilitada de forma predeterminada al habilitar Tableau Prep Conductor. Si tiene varios sitios, puede desactivar de forma selectiva Tableau Prep for Server para sitios individuales. Si deshabilita esta opción para un sitio que antes permitía los flujos, consulte la sección [Implicación de deshabilitar Tableau Prep Conductor](#Implicat) para obtener más información.
    
    En la página **General**, en **Configuración**, desplácese hasta la sección **Tableau Prep Conductor** y desactive la casilla **Permitir a los usuarios programar y supervisar flujos**.
2. **Permitir a los usuarios vincular las ejecuciones de flujo mediante tareas vinculadas (versión 2021.3 y posteriores):** Permita que los usuarios programen tareas de flujo para que se ejecuten una tras otra. A partir de la versión 2022.1, esta opción está habilitada de forma predeterminada. En versiones anteriores, los administradores tenían que habilitar primero esta funcionalidad.
    
    Si tiene varios sitios, puede desactivar de forma selectiva las tareas vinculadas para sitios individuales, pero la opción debe habilitarse primero en el nivel de configuración del servidor.
    
    Si la configuración se desactiva después de programar las tareas vinculadas, todas las tareas que se estén ejecutando se completarán y las tareas vinculadas programadas se ocultarán y ya no se mostrarán en la pestaña Tareas programadas.
3. **Insertar credenciales**
    
    **\- Permitir que los publicadores incrusten credenciales en un libro de trabajo o una fuente de datos**: esta opción permite a los publicadores adjuntar contraseñas a flujos publicados para autenticar automáticamente a los usuarios web.
    
    **\- Permitir que los publicadores programen ejecuciones de flujos y actualizaciones de extracciones de datos**: esta opción solo está disponible si se habilita el parámetro anterior. Al habilitar esta opción, los publicadores verán opciones de programas en el cuadro de diálogo Publicar.

### Implicación de deshabilitar Tableau Prep Conductor

Si deshabilita Tableau Prep Conductor después de usarlo durante un tiempo, no verá los flujos, programas ni tareas, ni tampoco otros aspectos relacionados con los flujos. En la tabla siguiente, se proporciona más información sobre lo que puede ver y no al deshabilitar Tableau Prep for Server completamente, o bien solo para sitios específicos:

<table class="simple-table" style="width: 100%;"><colgroup><col><col><col><col style="width: 139px;"></colgroup><tbody><tr><td>&nbsp;</td><td><b>Prep no habilitado en el nivel de servidor</b></td><td><b>Prep habilitado en el nivel de servidor, pero deshabilitado para un sitio</b></td><td><b>Prep habilitado para el servidor y para el sitio</b></td></tr><tr><td><b>Mostrar flujos</b></td><td>Sí</td><td>Sí</td><td>Sí</td></tr><tr><td><b>Mostrar tareas/programas en la vista del servidor</b></td><td>No</td><td>Sí</td><td>Sí</td></tr><tr><td><b>Mostrar tareas/programas en la vista del sitio</b></td><td>No</td><td>No</td><td>Sí</td></tr><tr><td><b>Mostrar configuración del sitio (solo para administradores de servidor)</b></td><td>Sí (deshabilitado)</td><td>Sí</td><td>Sí</td></tr><tr><td><b>Mostrar estado de TSM</b></td><td>Sí (Tableau Prep Conductor no se muestra)</td><td>Sí</td><td>Sí</td></tr><tr><td><b>Mostrar configuración de TSM</b></td><td>Sí (deshabilitado)</td><td>Sí</td><td>Sí</td></tr></tbody></table>

> [!IMPORTANT]
> 
> **Importante:** Las tareas programadas seguirán ejecutándose incluso después de deshabilitar Tableau Prep Conductor para el sitio, pero producirán errores.

## Configurar notificaciones para errores de flujo

Puede configurar Tableau Server para enviar notificaciones por correo electrónico cuando se produzcan errores de ejecuciones de flujo. Las notificaciones se envían cuando se producen errores al ejecutar los flujos, ya sea mediante una tarea programada, tarea vinculada o mediante una ejecución manual con la opción de menú **Ejecutar ahora**. Primero, debe habilitar la configuración para todo el servidor y, a continuación, configurarla en el nivel de sitio.

### Para habilitar la notificación por correo electrónico de todo el servidor

Puede usar la interfaz web de Tableau Services Manager (TSM) o la CLI de TSM, como se describe a continuación:

Utilizar la interfaz web de TSM

1. Abra TSM en un navegador:
    
    https://<nombre-equipo-tsm>:8850.
2. Haga clic en Notificaciones en la pestaña Configuración y seleccione Servidor de correo electrónico.
3. Escriba la información del servidor de correo electrónico.
4. Haga clic en la pestaña **Eventos**.
5. En **Actualizaciones de contenido**, seleccione **Enviar correos electrónicos cuando se ejecute el flujo, para trabajos de cifrado o si las actualizaciones programadas fallan** (si no está habilitado de forma predeterminada).
6. Haga clic en Guardar cambios pendientes una vez especificada la información de configuración.
7. Haga clic en Aplicar cambios y reiniciar.

Usar la CLI de TSM

Los valores de notificación se pueden establecer de forma individual con el comando tsm configuration set:

Windows: [tsm configuration](https://help.tableau.com/current/server/es-es/cli_configuration_tsm.htm#tsm-configuration-set).

Linux: [tsm configuration.](https://help.tableau.com/current/server-linux/es-es/cli_configuration_tsm.htm#tsm-configuration-set)

#### Establecer los valores de notificación

Use el comando tsm configuration set con la sintaxis siguiente para

para habilitar las notificaciones de errores de flujo, ejecute el comando siguiente:

`tsm configuration set -k backgrounder.notifications_enabled -v true`

**Nota:** Esto habilitará las notificaciones por correo electrónico, tanto para los errores de actualizaciones de extracciones como para los errores de flujo.

Después de completar los valores de configuración, debe ejecutar el comando siguiente:

`tsm pending-changes apply`

El comando “pending-changes apply” muestra un mensaje para informarle de que se reiniciará Tableau Server si el servidor está en ejecución. El mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede descartar el mensaje con la opción “--ignore-prompt”, pero no se modificará el comportamiento de reinicio.

### Para configurar la notificación de un sitio:

En la página **General**, en **Configuración**, vaya a Administrar notificaciones y seleccione los tipos de notificación que desea que reciban los usuarios del sitio.

Puede recibir notificaciones por correo electrónico, en el sitio de Tableau o en su espacio de trabajo de Slack si su administrador ha conectado su sitio a Slack. Para obtener información, consulte [Referencia de configuración del sitio](https://help.tableau.com/current/server/es-es/sites_add.htm).

![Centro de notificaciones de configuración del sitio](/tableau/current/es-es/server-linux/es-es/Img/prep_conductor_notification_center22_1.png)

**Nota:** Vuelva a crear la configuración de sus notificaciones cuando actualice de la versión 2020.4 o anterior a 2021.1 y posterior. Las configuraciones de notificaciones más antiguas no se mueven automáticamente a la configuración de Administrar notificaciones.

## Paso siguiente

[Paso 3: Crear programas para tareas de flujo](https://help.tableau.com/current/server-linux/es-es/prep_conductor_create_schedule_definitions.htm)

### ¿Quién puede hacer esto?

Los administradores de Tableau Server pueden configurar opciones de nivel de sitio y de nivel de servidor. Los administradores de sitio de Tableau pueden configurar opciones de nivel de sitio.