---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c30f2f64716538f5535ecdcebc9c6b0eb3d18157dbd53fef1d21e35894cd2675
title: Configurar el informador de bloqueo de servidor
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/crashdata_server_config_keys.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/crashdata_server_config_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91d9726b97eb11a0c9c580f5a55b605ae3d69f34f0a2dfecb7ff211cfbc04dba
description: Enable and configure the Server Crash Reporter, including proxy settings.
---
[Saltar al contenido principal](#main-content)

# Configurar el informador de bloqueo de servidor

La generación de informes de bloqueo del servidor está deshabilitada de manera predeterminada. En este tema se describe cómo habilitar y configurar la generación de informes de bloqueo de servidor. Los informes de bloqueo están cifrados y se envían a Tableau. Consulte [Informador de bloqueo de servidor](https://help.tableau.com/current/server-linux/es-es/crashdata_server.htm) para obtener más información.

Si su organización utiliza un servidor proxy para conectarse a Internet, debe configurar el creador de informes de bloqueo del servidor para que use el proxy. Aunque ya haya configurado Tableau Server para que utilice un proxy, también debe configurar el creador de informes de bloqueo del servidor por separado. Para configurar el proxy para usar el creador de informes de bloqueo del servidor, debe usar el procedimiento de la interfaz de línea de comandos de TSM como se describe en este tema.

**Importante:** no habilite la generación de informes de bloqueo si sus datos están sujetos a alguna normativa de privacidad.

1. Abra TSM en un navegador:
    
    https://<nombre-equipo-tsm>:8850. Para obtener más información, consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server-linux/es-es/sign_in_tsm.htm).
2. Haga clic en la pestaña Mantenimiento.
3. Dentro de Otras tareas de mantenimiento, en Informador de bloqueo de servidor, seleccione Habilitar generación de informes de bloqueo:
    
    ![Un informador de bloqueo de servidor con la opción de habilitar el informe de fallos.](/tableau/current/es-es/server-linux/es-es/Img/tsm-ui-crash-reporter.png)
4. Especifique la hora del día programada para cargar los informes de bloqueo a Tableau.
5. Cuando haya terminado, haga clic en Cambios pendientes y, luego, en Aplicar cambios y reiniciar.

Utilice la plantilla del archivo de configuración a continuación para crear un archivo json. Cuando haya indicado las opciones con los valores adecuados, pase el archivo JSON y aplique la configuración con los siguientes comandos:

`tsm settings import -f path-to-file.json`

`tsm pending-changes apply`.

Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/es-es/cli_pending-changes.htm#pending-changes-apply).

Como el archivo de configuración utiliza la clase configKey, los valores que pasa no son validados por TSM tal cual están cuando utiliza la clase configEntities. Puede comprobar y establecer las opciones individuales utilizando los comandos [tsm configuration](https://help.tableau.com/current/server-linux/es-es/cli_configuration_tsm.htm).

### Configuración del informador de bloqueo

La configuración del informador de bloqueos de la plantilla a continuación especifica diversas opciones para la configuración de Tableau Server para que envíe informes de bloqueo a Tableau.

### Plantilla de configuración

Utilice esta plantilla para configurar los ajustes de la puerta de enlace.

Para obtener más información sobre los archivos de configuración, las entidades y las claves, consulte [Ejemplo de archivo de configuración](https://help.tableau.com/current/server-linux/es-es/config_file_example.htm).

 {
	"configKeys": {
	 "servercrashupload.enabled": "true",
	 "servercrashupload.scheduled\_time": "1:00:00 UTC",
	 "servercrashupload.proxy\_server\_host": " ,
	 "servercrashupload.proxy\_server\_port": " ,
	 "servercrashupload.proxy\_server\_username": " ,
	 "servercrashupload.proxy\_server\_password": " ,
	 "servercrashupload.preserve\_upload\_packages": "false",
	 "servercrashupload.delete\_completed\_dumps": "false"
	 }
 }

### Referencia del archivo de configuración

Esta tabla incluye claves que puede establecer para configurar la generación de informes de bloqueo.

servercrashupload.enabled

Predeterminado: `false`.

Establézcalo en `true` para habilitar la generación de informes de bloqueo.

servercrashupload.scheduled\_time

Predeterminado: `1:00:00 UTC`

Especifica el tiempo programado en el que se iniciarán las cargas de bloqueos. Introduzca una hora del día en formato de 24 horas.

servercrashupload.proxy\_server\_host

Si su organización utiliza un servidor proxy para comunicarse con Internet, especifique un nombre de host.

servercrashupload.proxy\_server\_port

Si su organización utiliza un servidor proxy para comunicarse con Internet, especifique un número de puerto.

servercrashupload.proxy\_server\_username

Si su servidor proxy requiere autenticación, especifique el nombre de usuario con esta clave.

servercrashupload.proxy\_server\_password

Si su servidor proxy requiere autenticación, especifique la contraseña con esta clave.

servercrashupload.preserve\_upload\_packages

Predeterminado: `false`.

Para guardar todos los paquetes que se crean a partir de la generación de informes de bloqueo, establezca esta clave a `true`.

De forma predeterminada, los paquetes se guardan en `/var/opt/tableau/tableau_server/data/tabsvc/clustercontroller/tabcrashreporter`.

servercrashupload.delete\_completed\_dumps

Predeterminado: `false`.

Para eliminar todos los volcados después de que hayan sido enviados, establezca esta clave en `true`.