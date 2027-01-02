---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34e5e4ea37673b4ef9b42e4659f7d01c8c62f903159c49a7b1416494876faf2f
title: Automatizar las tareas de licencia
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/license_automating.md
canonical_url: https://help.tableau.com/current/server/es-es/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eeb2e0352e07d0d89dc88c009122d44c6da248d423fed3d0ac524b42c41e3274
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Saltar al contenido principal](#main-content)

# Automatizar las tareas de licencia

Hay varias opciones de línea de comando que permiten realizar tareas de licencias comunes de Tableau Server mediante scripts automatizados.

Si desea realizar estas tareas de licencias para Tableau Desktop mediante scripts automatizados, consulte [Implementar Tableau Desktop](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_automate.htm).

## Opciones de la herramienta de línea de comando y mejora de la automatización de scripts

Puede usar una utilidad llamada `tabinstallck.exe` para activar, actualizar y desactivar claves de producto del servidor mediante scripts.`tabinstallck.exe` se instala en el directorio Tableau Server \\bin en el nodo inicial.De forma predeterminada, es el siguiente:

`C:\Program Files\Tableau\Tableau Server\packages\bin.<version_code>`

También puede usar `tsm licenses` para gestionar las tareas de licencia, como activar o desactivar una clave de producto de Tableau Server con o sin conexión u obtener los archivos que corresponda para la activación o desactivación sin conexión.Sin embargo, Tableau Server ya debe estar implementado y configurado.Puede automatizar estas tareas de licencia utilizando la [API de Tableau Services Manager](http://onlinehelp.tableau.com/v0.0/api/tsm_api/es-es/index.htm).Además, `tabinstallck.exe` ofrece una manera de hacer, mediante scripts, el paso de obtención de una licencia de una nueva instalación de Tableau Server que aún no está totalmente configurada.

Para usar `tabinstallck.exe`, tiene que ejecutar los comandos o scripts como administrador del nodo primario de Tableau Server.

**Nota**: `tabinstallck.exe` no admite la activación y la desactivación sin conexión.Para obtener más información, consulte [Activar Tableau Server sin conexión](https://help.tableau.com/current/server/es-es/activate_off.htm).

## Operaciones de clave de producto con servidores proxy de reenvío

Si el equipo en el que está ejecutando Tableau Server está configurado para conectarse a Internet mediante un proxy de reenvío, siga el procedimiento del apartado [Configurar operaciones de clave de producto con proxy de reenvío](https://help.tableau.com/current/server/es-es/activate_proxy.htm) antes de intentar activar, actualizar o desactivar claves de producto.

## Activar

Activar una licencia de Tableau Server con la opción `-activate`:

start/wait tabinstallck.exe -activate <product\_key>

## Actualizar

Actualizar una licencia de Tableau Server con la opción `-refresh`:

start/wait tabinstallck.exe -refresh <product\_key>

## Desactivar

Desactivar una licencia de Tableau Server con la opción `-return`:

start/wait tabinstallck.exe -return <product\_key>

## Ejemplo

Un ejemplo de script para activar Tableau Server podría ser el siguiente:

@echo off
start/wait tabinstallck.exe -activate <product\_key>
if %errorlevel% EQU 0 (ECHO SUCCESS) ELSE (ECHO FAILED)

## Tratamiento de los errores

Al usar `tabinstallck.exe` para automatizar tareas de licenciamiento de Tableau Server, la información de estado se devuelve como un código de salida en la variable de entorno ERRORLEVEL.Si la activación se realiza correctamente, el código de salida es `0` (cero).En la tabla siguiente se muestran los códigos de salida del proceso de activación y su significado.También puede encontrar información sobre errores en el archivo `tabinstallck.log`.Este archivo de registro se encuentra de forma predeterminada en la carpeta Tableau Server\\logs:

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`

La carpeta ProgramData está oculta de forma predeterminada.

En este script de ejemplo se muestra cómo activar Tableau Server y buscar errores específicos, como una clave de producto no válida (536871018) y problemas de licenciamiento generales (536871012).

@echo off
start/wait tabinstallck.exe -activate  _<product\_key>_
if %errorlevel% EQU 536871018 (ECHO TABLEAU\_ERROR\_LICENSING\_INVALID\_KEY)
if %errorlevel% EQU 536871012 (ECHO TABLEAU\_ERROR\_LICENCING\_GENERAL)
if %errorlevel% EQU 0 (ECHO SUCCESS)

<table class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Código de salida</th><th>Mensaje</th><th>Valor</th></tr><tr><td><code>536871012</code></td><td><code>TABLEAU_ERROR_LICENSING_GENERAL</code></td><td>Error desconocido durante la operación de licencias.</td></tr><tr><td><code>536871013</code></td><td><code>TABLEAU_ERROR_LICENSING_INTERNAL</code></td><td>El producto no se puede iniciar debido a un error interno de licencia.</td></tr><tr><td><code>536871014</code></td><td><code>TABLEAU_ERROR_LICENSING_SETUP</code></td><td>El producto no se puede iniciar debido a un error interno de licencia.</td></tr><tr><td><code>536871015</code></td><td><code>TABLEAU_ERROR_LICENSING_CONNECT</code></td><td>Error al establecer contacto con el servidor de licencias de Tableau.</td></tr><tr><td><code>536871017</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_ASR</code></td><td>Error al activar el ASR.</td></tr><tr><td><code>536871016</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_GENERAL</code></td><td>Error de activación, vuelva a intentarlo.</td></tr><tr><td><code>536871018</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_KEY</code></td><td>Clave de producto no válida.</td></tr><tr><td><code>536871019</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_OFFLINE</code></td><td>No se puede completar la activación sin conexión.</td></tr><tr><td><code>536871020</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_MODEL</code></td><td>El servidor de licencias indicó un error.Para obtener más información, consulte el archivo de registro de Tableau.</td></tr><tr><td><code>536871021</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_MAX_REHOSTS</code></td><td>Error al desactivar la licencia porque se alcanzó el límite de desactivaciones para esta licencia.</td></tr><tr><td><code>536871033</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_MAX_EXTRA_ACTIVATIONS</code></td><td>Error al desactivar la licencia porque se alcanzó el límite de activaciones para esta licencia.</td></tr><tr><td><code>536871022</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_GENERAL</code></td><td>Error desconocido durante la operación de anulación de licencia.Compruebe la clave de producto o póngase en contacto con el servicio de soporte.</td></tr><tr><td><code>536871023</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_NONE_FOUND</code></td><td>No se encontraron licencias.</td></tr><tr><td><code>536871024</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED</code></td><td>Solo se encontraron claves de producto expiradas.</td></tr><tr><td><code>536871025</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_TRIAL</code></td><td>Finalizó la prueba de esta versión.</td></tr><tr><td><code>536871026</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_SUBSCRIPTION</code></td><td>La clave de producto ha expirado.</td></tr><tr><td><code>536871027</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_MAINTENANCE</code></td><td>El mantenimiento ha expirado.</td></tr><tr><td><code>536871028</code></td><td><code>TABLEAU_ERROR_LICENSING_RESYNC_GENERAL</code></td><td>Error al sincronizar las claves de producto.</td></tr><tr><td><code>536871029</code></td><td><code>TABLEAU_ERROR_LICENSING_REGISTRATION_GENERAL</code></td><td>Error al registrar el producto.</td></tr><tr><td><code>536871030</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_INSTALL</code></td><td>Ocurrió un error desconocido durante las operaciones de licencias.</td></tr><tr><td><code>536871031</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_UNINSTALL</code></td><td>Ocurrió un error desconocido durante las operaciones de licencias.</td></tr><tr><td><code>536871032</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_NOT_PRESENT</code></td><td>El servicio de licencia de FLEXnet no está en el sistema.</td></tr></tbody></table>