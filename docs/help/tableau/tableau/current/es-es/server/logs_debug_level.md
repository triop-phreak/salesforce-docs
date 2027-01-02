---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dcefda9c1e6406608ee67d3e065589a090c36ed88e16fa1bf4483392d5636e36
title: Cambiar niveles de registro
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/logs_debug_level.md
canonical_url: https://help.tableau.com/current/server/es-es/logs_debug_level.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2888aa883efb481099a1dc03f98a4079f04e8abc5223122265b7519d94a52cb
description: Change logging levels for Tableau Services Manager and Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Cambiar niveles de registro

De forma predeterminada, Tableau Services Manager registra los eventos en el nivel de **información**. Puede cambiar esto si necesita recopilar más información (si trabaja con Tableau Support, por ejemplo).

Un buen consejo sería no aumentar los niveles de registros excepto al solucionar un problema, tal y como le indique el equipo de soporte. Solo debe establecer un nivel de registro en debug al investigar un caso específico. Cambiar los niveles de registro puede conllevar lo siguiente:

- Al aumentar el nivel de registro a `debug` o `trace` , se aumenta la cantidad de información que se registra, lo que puede repercutir considerablemente en el rendimiento. Reproduzca el problema y después restablezca el nivel de registro a info.
- Establecer el nivel de registro en `warn` o `error` puede reducir la cantidad de información tanto que no es útil para el equipo de soporte de Tableau.

**Nota:** Al iniciar sesión en el nivel `DEBUG`, la información completa del entorno se recopila cuando se inicia Tableau. Esto significa que si tiene información confidencial en una variable de entorno, puede incluirse en un registro. Iniciar sesión en el valor predeterminado `INFO` solo recopila información sobre el entorno seguro.

## Niveles de registro

Los siguientes niveles de registro se muestran para aumentar la cantidad de información registrada:

- off (desactivado)
- fatal (fatal)
- error (error)
- warn (advertencia)
- info (predeterminado) (información (predeterminado))
- debug (depuración)
- trace (seguimiento)

## Cambiar niveles de registro

Establezca los niveles de registro de TSM y Tableau Server usando las claves de configuración de **tsm configuration set**. La clave que use depende de para qué componente de TSM o Tableau Server desea cambiar el nivel de registro.

### Configuración dinámica en el nivel de registro

En la versión 2020.2, presentamos la configuración dinámica. La funcionalidad se ha ampliado en versiones posteriores. Si solo cambia los niveles de registro de uno o varios de estos componentes, y ejecuta la versión adecuada de Tableau, puede cambiar los niveles de registro sin reiniciar Tableau Server.

Estos niveles de registro son dinámicamente configurables, comenzando con estas versiones:

- 2020.2: servicios de tsm (`tsm.log.level`) y servicios de aplicaciones de control (`tsm.controllerapp.log.level`).
- 2020.3: procesador en segundo plano (`backgrounder.log.level`), controlador de clúster (`clustercontroller.log.level`), servidor de datos (`dataserver.log.level`), almacén de archivos (`filestore.log.level`), propiedades de la fuente de datos (`tdsservice.log.level`) y el servidor VizQL (`vizqlserver.log.level`).
- 2020.4: agrega el contenedor de microservicios interactivo (`tomcatcontainer.log.level`) y el servidor de aplicaciones (`vizportal.log.level`).

## Claves de configuración para cambiar los niveles de registro

Esta tabla incluye tanto claves configurables dinámicamente como aquellas que no son configurables dinámicamente.

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Clave de configuración</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Ubicación de los registros afectados</b><p>(la ruta empieza por <code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>tsm.log.level</code></p><p>Cambia los niveles de registro de TSM para: activationservice, appzookeeper, backuprestore, clientfileservice, databasemaintenance, licenseservice, siteimportexport, tabadminagent, tabadmincontroller y tabsvc</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\&lt;service&gt;\&lt;service&gt;_node&lt;n&gt;-&lt;instance&gt;.log</code></p><p>ejemplo: <code> \clientfileservice\clientservice_node1-0.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>tsm.controlapp.log.level</code></p><p>Cambia los niveles de registro de TSM para: aplicaciones de control</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\&lt;service&gt;\control_&lt;service&gt;_node&lt;n&gt;-&lt;instance&gt;.log</code></p><p>ejemplos: <code> \clientfileservice\control_clientservice_node1-0.log</code></p><p><code> \filestore\control_filestore_node1-0.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code> &lt;process&gt;.native_api.log.level</code></p><p>Los nombres de procesos válidos son backgrounder, vizportal, vizqlserver, dataserver</p><p><strong>Nota:</strong> Estos no se pueden configurar de forma dinámica.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\vizqlserver\*.txt</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>backgrounder.log.level</code></p><p>Cambia los niveles de registro del procesador en segundo plano</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\backgrounder\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>clustercontroller.log.level</code></p><p>Cambia los niveles de registro del controlador de clúster</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\clustercontroller\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>dataserver.log.level</code></p><p>Cambia los niveles de registro del servidor de datos</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\dataserver\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>filestore.log.level</code></p><p>Cambia los niveles de registro del almacén de archivos</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\filestore\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>gateway.log.level</code></p><p>Cambia los niveles de registro de los procesos de control de la puerta de enlace</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\gateway\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>gateway.httpd.loglevel</code></p><p><strong>Nota:</strong>&nbsp;Se ha añadido en la versión 2021.3.0</p><p>Cambia los niveles de registro de la puerta de enlace</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\gateway\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>hyper.log.level</code></p><p>Cambia los niveles de registro de: Hyper</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\hyper\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>tdsservice.log.level</code></p><p>Cambia los niveles de registro del servicio de propiedades de la fuente de datos</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\tdsservice\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>tomcatcontainer.log.level</code></p><p>Cambia los niveles de registro de los microservicios en el contenedor de microservicios interactivo y contenedor de microservicio no interactivo</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\tomcatcontainer\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>vizportal.log.level</code></p><p>Cambia los niveles de registro del servidor de aplicaciones</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\vizportal\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>vizqlserver.log.level</code></p><p>Cambia los niveles de registro de VizQL Server</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\vizqlserver\*.log</code></p></td></tr></tbody></table>

Para obtener más información, consulte [Opciones de tsm configuration set](https://help.tableau.com/current/server/es-es/cli_configuration-set_tsm.htm).

Si solo está cambiando los niveles de registro que se pueden configurar de forma dinámica, no es necesario detener o iniciar el servidor (para obtener más información, consulte el apartado [Configuración dinámica en el nivel de registro](#DynamicLogLevel) que se muestra más arriba). Si va a cambiar otros niveles de registro, debe detener Tableau Server antes de cambiar los niveles de registro y reiniciarlo después. Si este es el caso, se le pedirá.

En una instalación distribuida de Tableau Server, establezca niveles de registro desde el nodo inicial.

Para cambiar el nivel de registro:

1. (Opcional para los niveles de registro que se pueden configurar de forma dinámica en 2020.2.0 y versiones posteriores) Detenga Tableau Server abriendo un símbolo del sistema y escribiendo:
    
    `tsm stop`
2. Establezca el nivel de registro escribiendo `tsm configuration set -k <config.key> -v <config_value>`
    
    donde `<config.key>` es una de las claves de la tabla anterior y `<config_value>` es un nivel de registro válido.
    
    Ejemplos:
    
    - tsm configuration set -k backgrounder.native\_api.log.level -v debug
    - tsm configuration set -k tsm.log.level -v debug
    - tsm configuration set -k tsm.controlapp.log.level -v debug
3. Aplique los cambios pendientes ejecutando el comando `tsm pending-changes apply`,
4. (Opcional, solo si se detiene el servidor) Inicie Tableau Server ejecutando el siguiente comando:
    
    `tsm start`

## Restablecer los niveles de registro

Después de reproducir el problema y recopilar la información relacionada con el mismo, restablezca los niveles de registro para que no se vea afectado el rendimiento ni se agote ningún espacio adicional en el disco.

En Tableau Server 2026.2 y versiones posteriores, puede ver y restablecer todos los niveles de registro de servicios a sus valores predeterminados con comandos `tsm maintenance log-levels`. Para obtener más información, consulte [tsm maintenance](https://help.tableau.com/current/server/es-es/cli_maintenance_tsm.htm).

- Para ver todas las configuraciones en el nivel de registro antes de restablecer, ejecute:
    
    `tsm maintenance log-levels list`
- Para establecer todas las configuraciones de nivel de registro en sus valores predeterminados, ejecute:
    
    `tsm maintenance log-levels reset`

Para versiones anteriores de Tableau Server, o para restablecer claves específicas, ejecute el comando `tsm configuration set` con la opción `-d`.

Ejemplos:

- tsm configuration set -k backgrounder.native\_api.log.level -d
- tsm configuration set -k tsm.log.level -d

Debe aplicar los cambios pendientes después de restablecer los niveles de registro. Si va a restablecer los niveles de registro de los procesos de Tableau Server, consulte la lista de cambios pendientes. Si la actualización requiere un reinicio, detenga el servidor, aplique los cambios y vuelva a iniciarlo.