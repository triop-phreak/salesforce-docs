---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca4ccc17dd1e9c961e2803f672916e58ba388d403f59cde91ee747913b13d589
title: Solución de errores de instalación y actualización de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/trouble_install_upgrade.md
canonical_url: https://help.tableau.com/current/server/es-es/trouble_install_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 820fd3e59d739b58158fc0ce83c11015087ac590466398a710566dcdb3e976b5
description: Troubleshoot Tableau Server install and upgrade issues.
---
[Saltar al contenido principal](#main-content)

# Solución de errores de instalación y actualización de Tableau Server

Siga las sugerencias de este tema para resolver problemas comunes de Tableau Server. Para ver más pasos de solución de problemas en función del estado de proceso que se visualiza en la página Estado, consulte [Solución de problemas de los procesos del servidor](https://help.tableau.com/current/server/es-es/service_status_troubleshoot.htm).

**Importante:** A partir de la versión 2026.3, Tableau Server instala servicios que requieren la extensión pgvector en la base de datos PostgreSQL (repositorio).Esto ya está instalado a partir de Tableau Server la versión 2026.2, pero si utiliza un repositorio externo, es posible que deba instalar y configurar la extensión pgvector por separado.Para obtener más información, consulte [Acerca de Tableau Server y la extensión pgvector en PostgreSQL](https://help.tableau.com/current/server/es-es/server_repository_pgvector.htm).

## Pasos generales de solución de problemas

Muchos problemas de Tableau Server pueden tratarse con algunos pasos básicos:

1. Asegúrese de que haya suficiente espacio en disco en todos los equipos que ejecutan Tableau Server. Si el espacio en disco está limitado, se pueden producir errores en la instalación o actualización, o bien problemas de ejecución de Tableau Server.
2. Reinicie Tableau Server. Los problemas relacionados con los procesos no iniciados completamente pueden solucionarse reiniciando Tableau Server de un modo controlado. Para reiniciar Tableau Server, use el comando [`tsm restart`](https://help.tableau.com/current/server/es-es/cli_restart_tsm.htm#restart). Se detendrán y reiniciarán todos los procesos asociados a Tableau Server.
3. Vuelva a indexar Tableau Server. Los problemas relacionados con la indexación se pueden resolver si se vuelve a indexar Tableau Server. Para volver a indexar Tableau Server, use el comando [`tsm maintenance reindex-search`](https://help.tableau.com/current/server/es-es/cli_maintenance_tsm.htm#tsmmaintenancereindex). Para obtener más información, consulte la sección [Reindexar el servidor de índice y búsqueda de Tableau (2023.3 y posteriores)](#Reindexing) que aparece a continuación.
4. Reinicie el equipo en el que se ejecuta Tableau Server. Algunos problemas, como los relacionados con la conectividad de la fuente de datos, se pueden resolver reiniciando el equipo servidor.

## Problemas habituales de instalación de Tableau Server

### Ubicación de los registros de instalación

Los registros de instalación se escriben en el directorio `\Temp` de la cuenta de usuario que ejecuta la configuración. En la mayoría de los casos, se encuentra en `C:\Users\<user>\AppData\Local\Temp`.

Para determinar dónde está el directorio `\Temp` para el usuario con la sesión iniciada, ejecute el siguiente comando en el símbolo del sistema de Windows: `ECHO %Temp%`.

### El programa de instalación no solicita la ubicación de la instalación

La primera vez que instale Tableau Server, se le pedirá la ubicación de destino de la instalación. _Si no ve este mensaje, puede que tenga archivos o directorios de una instalación anterior que no se eliminaron, incluso si desinstaló Tableau._ Para eliminar por completo todos los rastros de Tableau Server, ejecute el script `tableau-server-obliterate.cmd`, luego reinicie el equipo y vuelva a intentar la instalación.

**Importante:** Si ha creado una copia de seguridad de Tableau (`<file>.tsbak`) que desea conservar (por ejemplo, para restablecerla en la nueva instalación), copie ese archivo en una ubicación segura en otro equipo para garantizar que no se elimine cuando limpie el equipo de Tableau.

### El programa de instalación no reinicia Windows

Cuando usted instala Tableau Server, el programa de instalación puede pedirle que reinicie Windows al final de la instalación. En algunos casos, al hacer clic en Reiniciar no se reinicia el equipo. Esto puede ocurrir cuando un instalador de componentes externo solicita un reinicio de Windows.

Si al hacer clic en Reiniciar no se reinicia Windows, complete la instalación reiniciando manualmente Windows.

### La instalación de TSM falla con el error “initialization failed”

Si intenta instalar Tableau Server y la instalación falla con este error:

Tableau server initialization failed  
See install log at C:\\ProgramData\\Tableau\\Tableau Server\\logs

Este problema puede estar relacionado con los permisos de su equipo. El usuario que ha iniciado sesión en Windows y está instalando Tableau debe tener permisos de administrador en la unidad C, en las carpetas C:\\Windows y C:\\Windows\\System32 y en el archivo cmd.exe. Esto debe cumplirse aunque no esté instalando Tableau en la unidad C.

Para obtener más información, consulte la [Base de conocimientos de Tableau](https://kb.tableau.com/articles/issue/errors-tableau-server-initialization-failed-and-initdb-could-not-execute-command?lang=es-es).

### No se muestra la pantalla Inicializar TSM

Al instalar o actualizar Tableau Server, si el navegador se abre, pero no aparece nada, podría tener que añadir el nombre de host a la lista de sitios de confianza. También puede borrar la memoria caché del navegador o utilizar un navegador diferente. Para obtener más información, consulte la [base de conocimientos de Tableau Server](https://kb.tableau.com/articles/issue/tsm-initialization-window-does-not-render-in-server-side-web-browser-window?lang=es-es).

### Varios intentos de instalación producen errores

Si intenta instalar Tableau Server y se producen errores, es probable que los siguientes intentos de instalación también produzcan errores, excepto si ejecuta el script `tableau-server-obliterate``.cmd` para eliminar Tableau completamente del equipo.

> [!IMPORTANT]
> 
> **Importante:** Debe ejecutar el script `tableau-server-obliterate.cmd` desde una línea de comandos de 64 bits. Por ejemplo, ejecute `cmd.exe` en la carpeta `C:\Windows\System32`. Si ejecuta el script desde una línea de comandos de 32 bits, el script no eliminará Tableau completamente, y las instalaciones posteriores pueden fallar. Para determinar si está ejecutando una línea de comandos de 64 bits, escriba `echo %processor_architecture%` en su ventana de comandos. Si el resultado incluye “64” (por ejemplo, `AMD64`), la línea de comandos es del sistema de 64 bits. Si el resultado incluye “x86” se está ejecutando una línea de 32 bits. Para obtener más información, consulte la documentación de Microsoft apropiada para sus versiones de Windows.

Un intento de instalación con errores puede dejar el equipo en un estado en el que los intentos posteriores también produzcan errores que no parezcan estar relacionados directamente con un intento de instalación anterior.

Para solucionar este problema, ejecute el script `tableau-server-obliterate``.cmd` para eliminar los elementos que permanezcan del intento de instalación anterior y luego reinicie el equipo. Para obtener más información, consulte Ejecutar el script [Ejecutar el script tableau-server-obliterate](https://help.tableau.com/current/server/es-es/remove_tableau.htm#RunObliterate).

**Importante:** Si ha creado una copia de seguridad de Tableau (`<file>.tsbak`) que desea conservar (por ejemplo, para restablecerla en la nueva instalación), copie ese archivo en una ubicación segura en otro equipo para garantizar que no se elimine cuando limpie el equipo de Tableau.

### El script obliterate genera el error: "refresh-environment-variables.cmd" no se reconoce como un comando externo o interno

Si usa el Panel de control para desinstalar Tableau Server y, después, ejecuta el script `tableau-server-obliterate.cmd` para eliminar por completo Tableau de su equipo, el script podría generar un error sobre refresh-environment-variables. Eso sucede porque no se movió al directorio temporal un segundo script que invoca el script obliterate. Puede ignorar este error.

### Errores de instalación debido a los requisitos de hardware

Tableau Server no se puede instalar si el equipo en el que se lleva a cabo la instalación no cumple los requisitos mínimos de hardware. Los requisitos se aplican a todos los equipos en los que esté instalando Tableau Server. Para obtener información detallada sobre los requisitos mínimos de hardware, consulte [Recomendaciones y requisitos de hardware mínimos para Tableau Server](https://help.tableau.com/current/server/es-es/server_hardware_min.htm).

### Errores de instalación o actualización debido a los requisitos de CPU

Tableau Server requiere CPU compatibles con los conjuntos de instrucciones SSE4.2 y POPCNT. No puede instalar ni actualizar Tableau Server en equipos que tengan CPU que no sean compatibles estos conjuntos de instrucciones.

Es posible que vea este mensaje de error al instalar una nueva instalación o en preparación para actualizar una instalación existente: 

Your computer’s processor doesn’t meet the minimum requirements that Tableau requires to install the software. If you are using a VM, make sure Processor compatibility mode is off.

Los conjuntos de instrucciones SSE4.2 y POPCNT llevan utilizándose habitualmente más de 10 años y son compatibles con la mayoría de las CPU nuevas, pero si recibe un error relacionado con los requisitos mínimos del procesador al intentar instalar o actualizar Tableau Server en una máquina virtual (VM), el modo de compatibilidad del procesador puede estar activado en la máquina virtual. Para instalar o actualizar Tableau correctamente en una máquina virtual, asegúrese de que el modo de compatibilidad del procesador esté desactivado.

## Problemas habituales de actualización de Tableau Server

### Ubicación de los registros de actualización

De forma predeterminada, el registro de actualización (`app-upgrade.log`) se escribe en `C:\ProgramData\Tableau\Tableau Server\logs`.

### Error: No se pudo establecer una conexión con Active Directory

Tableau Server requiere conexiones seguras con Active Directory. Si su instancia actual de Tableau Server se comunica con Active Directory a través de un canal no cifrado, la actualización fallará.

Para resolver este problema siga estos pasos:

- Investigue y resuelva la conexión segura fallida. Consulte el tema de Microsoft [Problemas de conexión LDAP sobre SSL](https://docs.microsoft.com/es-es/troubleshoot/windows-server/identity/ldap-over-ssl-connection-issues) .
- Ejecute los siguientes comandos para permitir una conexión no segura en su versión actual de Tableau Server antes de actualizar:
    
    `tsm configuration set -k wgserver.domain.allow_insecure_connection -v true --force-keys`
    
    `tsm pending-changes apply`
    
    Una vez completada la actualización, recomendamos proteger el canal y luego configurar esta opción en`false` .
    
    **Nota:** Por defecto (cuando`wgserver.domain.allow_insecure_connection` se establece en`false` ), la sincronización del grupo de Active Directory fallará si el canal de comunicación con Active Directory no está cifrado.

### Después de la actualización, los mapas no se ven o no se muestran completos

Confirme que su entorno está configurado para permitir el acceso en el puerto 443 a `mapsconfig.tableau.com` y `api.mapbox.com`.

Para obtener más información sobre los requisitos de acceso a Internet, consulte [Comunicando con Internet](https://help.tableau.com/current/server/es-es/plan_network.htm).

### Error en el script de actualización: "Error al validar el cambio de versión de Tableau Server".

A la hora de actualizar, si ejecuta el script `upgrade-tsm` del directorio `scripts.<version_code>` de la versión anterior, se producirá un error:

Tableau Server Version change validation failed.
Tableau Server <version> is already installed.

Si aparece este error, cambie al directorio `scripts.<version_code>` de la versión que acaba de instalar y ejecute el script desde allí.

### En la actualización de varios nodos, la inicialización de un modo adicional produce el error “Vuelve a escribir tus credenciales”.

Si intenta inicializar un nodo adicional al actualizar Tableau Server y aparece este error:

Enter your credentials again. The credentials you enter must provide administrative access to the computer where you generated the configuration file.

se trata de una indicación de que el nodo no puede conectarse ni comunicarse con el nodo inicial. Esto puede ocurrir por varios motivos:

- Las credenciales especificadas no son válidas o no las ha escrito bien. Las credenciales deben corresponderse con un usuario que tenga permisos administrativos en el equipo en el que se instaló Tableau Server por primera vez. No necesita usar las credenciales del usuario que creó el archivo de arranque, aunque estas garantizarán que está utilizando credenciales válidas.
- El firewall local del equipo que está intentando añadir no permite la comunicación con el nodo inicial. Para obtener más información, consulte [Configuración del firewall local](https://help.tableau.com/current/server/es-es/requ.htm#firewall).

### Errores de actualización debido a la falta de espacio en disco

Si no hay suficiente espacio en disco para ejecutar el programa de instalación de Tableau Server y llevar a cabo la actualización, se produce un error de instalación. La cantidad necesaria de espacio en disco depende del tamaño de la base de datos del repositorio y del número y el tamaño de las extracciones.

Para liberar espacio en disco:

1. Cree una instantánea de los archivos de registro mediante el comando [`tsm maintenance ziplogs`](https://help.tableau.com/current/server/es-es/cli_maintenance_tsm.htm#tsm4ziplogs).
    
    Después de crear el archivo ziplogs, guárdelo en una ubicación segura que no forme parte de la instalación de Tableau Server.
2. Limpie los archivos innecesarios con el comando [`tsm maintenance cleanup`](https://help.tableau.com/current/server/es-es/cli_maintenance_tsm.htm#cleanup). Para obtener más información, consulte [Eliminar archivos innecesarios](https://help.tableau.com/current/server/es-es/maintenance_cleanup.htm).

### La actualización falla en el trabajo RebuildSearchIndex

El último paso de una actualización es volver a generar el índice de búsqueda. En este momento se han actualizado todos los servicios, por lo que si se produce un error en este trabajo, puede restablecer manualmente el servidor de búsqueda. No es necesario borrarlo todo y empezar de nuevo.

El error será:

An error occurred while rebuilding search index.

Para restablecer el servidor de búsqueda:

1. En el nodo inicial, abra un símbolo del sistema como administrador.
    
    Debe ser un nuevo símbolo de sistema porque el script de actualización actualiza el entorno del sistema a la nueva versión.
2. Vuelva a generar el índice de búsqueda mediante el comando [tsm maintenance reindex-search](https://help.tableau.com/current/server/es-es/cli_maintenance_tsm.htm#tsmmaintenancereindex) (2023.3 y versiones posteriores) o el comando [tsm maintenance reset-searchserver](https://help.tableau.com/current/server/es-es/cli_maintenance_tsm.htm#tsm_maint_reset_searchsvr) (2023.1 y versiones anteriores).

### La actualización falla

Después de actualizar Tableau Server, la restauración de una copia de seguridad de Tableau Server como parte de su proceso de actualización puede generar el siguiente error:

_"La copia de seguridad no se puede restaurar porque Tableau Server usa las nuevas tablas del servicio de identidad de forma predeterminada"._

Este problema ocurre porque Tableau Server 2022.1 (y versiones posteriores) usa un esquema de identidad que es diferente del esquema de identidad que usa la copia de seguridad. Para resolver este problema, consulte [Solucionar problemas con la migración de identidades](https://help.tableau.com/current/server/es-es/identity_migration_troubleshoot.htm).

### La actualización falla

La funcionalidad de actualización de punto de control le permite reintentar una actualización fallida. En general, esto es más útil para administradores de servidores experimentados y profesionales de TI que se sienten cómodos con los archivos de registro de Tableau Server y están dispuestos a buscar a través de ellos. Pero la funcionalidad puede ayudar en todas las actualizaciones con errores porque le permite volver a ejecutar el script upgrade-tsm y el script se ejecuta desde el último paso correcto, lo que ahorra bastante tiempo. Los usuarios con experiencia pueden identificar problemas, como los de espacio en disco o problemas de permisos, corregirlos y volver a ejecutar la actualización.

Si va a actualizar y se produce un error en la actualización, los pasos siguientes pueden ayudarle a completarla:

- Vuelva a ejecutar el script `upgrade-tsm`. Los errores de actualización a veces son el resultado de los tiempos de espera durante el proceso de actualización, y volver a ejecutar el script puede permitir que la actualización supere los problemas de sincronización intermitentes u ocasionales. Este es también un paso sencillo y seguro. Volver a ejecutar el script no hará ningún daño y, en el peor de los casos, la actualización volverá a fallar en el mismo punto, pero sin necesidad de seguir ningún paso anterior.
    
    El script se ubica en el directorio `\scripts`:
    
    De forma predeterminada:
    
    `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\upgrade-tsm.cmd`
    
    Si la actualización de Tableau Server no se realiza correctamente al volver a ejecutar el script de actualización y se siente cómodo con los registros de Tableau Server, puede seguir estos pasos adicionales para solucionar problemas:
- Observe la salida del script en la ventana de comandos (vuelva a ejecutar el script si ya no tiene la ventana de comandos abierta). Debe ejecutar el script en una ventana de comandos con acceso de administrador. Los mensajes de error útiles pueden ayudarle a identificar la causa del error de actualización y darle algunas ideas sobre cómo corregir el problema.
- Consulte el archivo `app-upgrade.log`. Los errores que se muestran en la línea de comandos también aparecerán en el archivo `app-upgrade.log`, a menudo con más detalles.
- Consulte el archivo `tabadmincontroller.log`. Los problemas de actualización que no son fácilmente identificables en las dos instancias anteriores son probablemente el resultado de un problema en un trabajo. El archivo `tabadmincontroller.log` puede tener más información que le ayude a diagnosticar el problema.
    
    **Nota:** Para obtener información sobre las ubicaciones de los archivos de registro, consulte [Registros de Tableau Server y ubicación del archivo de registro](https://help.tableau.com/current/server/es-es/logs_loc.htm).

### La actualización falla debido a problemas de permisos con la ubicación del archivo de copia de seguridad/restauración

El script de actualización confirma los permisos de la ubicación del archivo para el archivo de copia de seguridad/restauración antes de iniciar la actualización, de modo que el archivo se pueda escribir y leer desde la ubicación durante la actualización a la nueva versión de Tableau Server.

Permisos necesarios para la ubicación del archivo de copia de seguridad/restauración:

- NetworkService: permiso de lectura/escritura/ejecución
- Cuenta de servicio Ejecutar como: permiso de lectura/escritura/ejecución

Los errores serán similares a estos:

The runas user does not have permission to read the backup file: <backup/restore basefilepath>.

Repository restore failed.
An error occurred during installation.
An error occurred while restoring repository.

La ubicación que utiliza TSM para la copia de seguridad y la restauración está definida por la clave de configuración `basefilepath.backuprestore` y tiene un valor predeterminado que el programa de instalación establece con los permisos correctos, pero estos pueden verse afectados por las reglas de TI de la organización o si cambia la ubicación a una que haya creado usted mismo. Un nuevo comando disponible a partir de 2022.1 le permite comprobar los permisos en la ubicación del archivo de copia de seguridad/restauración inmediatamente después de crearlo, para evitar problemas relacionados con los permisos. Para obtener detalles sobre ese comando, consulte [tsm maintenance validate-backup-basefilepath](https://help.tableau.com/current/server/es-es/cli_maintenance_tsm.htm#tsmValidateBackupBasefilepath).

Para obtener más información sobre la ubicación del archivo, consulte [tsm File Paths](https://help.tableau.com/current/server/es-es/cli_default_filepaths_tsm.htm).

### La actualización se realizó correctamente, pero no se puede acceder a las fuentes de datos publicadas

En escenarios específicos y limitados, después de actualizar Tableau Server de la versión 2021.3 a las versiones anteriores de 2023.1 o 2023.3, los intentos de conectarse o actualizar las fuentes de datos publicadas existentes fallan con este error:

java.io.FileNotFoundException: Unable to fetch data from any other host. This may indicate a lost or invalid folder.

Esto podría suceder si:

1. Puede actualizar una instalación de Tableau Server que era la versión 2021.3.x en cualquier momento (podría estar ejecutando la versión 2021.3 o haber actualizado de la versión 2021.3 a una versión 2022.x)  
      
    _y_
2. Actualiza esa instalación _a_ primeras versiones de 2023.1 o 2023.3

#### Sin impacto

No hay problemas en las siguientes situaciones:

- En todas las demás rutas de actualización _de_ 2021.3
- En todas las demás rutas de actualización _a_ 2023.1 o 2023.3
- En todas las nuevas instalaciones de 2023.1 y 2023.3

#### Más información

A partir del 16 de septiembre de 2024, todas las versiones problemáticas se eliminarán del sitio de descargas. Si necesita actualizar a la versión 2023.1.x o 2023.3.x, actualice a las versiones de lanzamiento de mantenimiento 2023.1.16 o superior, o 2023.3.9 o superior.

Para obtener más información sobre este problema, consulte [Problema conocido](https://issues.salesforce.com/issue/a028c00000zJkyhAAC/tableau-server--following-upgrade-from-2022311-to-202334-published-data-sources-not-embedded-cannot-be-accessed).

## Problemas comunes de importar la configuración

### La importación del archivo de configuración provoca un error de validación "no presente en ningún nodo" debido a la falta de servicios

Si va a realizar una actualización a una nueva versión de Tableau Server instalándola e importando un archivo de configuración de una versión anterior, es posible que se produzcan errores de validación de topología al ejecutar el comando `tsm settings import`.

Esto puede suceder cuando exporta un archivo de configuración de una versión anterior de Tableau Server y lo importa a una nueva versión, y se han agregado nuevos servicios a Tableau entre las dos versiones.

Los errores serán similares a esto (puede que el servicio específico sea diferente):

c:\\Users\\mytableau\\Desktop>tsm settings import -f 20183-export.json  
  
Pending topology set.  
There are 1 topology validation errors/warnings.  
  
Service 'elasticserver' is not present on any node in the cluster.  
Service: Elastic Server

Para resolver este problema, añada los servicios que faltan a Tableau Server:

1. En el caso de cualquier servicio que haya generado un error de validación, añada el servicio con un recuento de instancias de 1.
    
    Por ejemplo, si Elastic Server no está presente en el clúster, configure el recuento de instancias de proceso en 1 usando el nombre del servicio que aparece en la primera línea del mensaje de error de validación:
    
    tsm topology set-process -n node1 -pr elasticserver -c 1
    
    Repita este paso para cada servicio en el que se produzca un error.
2. Cuando no haya más advertencias o errores, aplique los cambios pendientes:
    
    tsm pending-changes apply

La configuración debería importarse correctamente.

### La importación del archivo de configuración provoca el error "el valor de configuración especificado no coincide"

Si va a instalar a una nueva versión de Tableau Server e importar un archivo de configuración de una versión anterior, es posible que se produzcan errores de validación de configuración al ejecutar el comando `tsm settings import`. Esto puede ocurrir cuando un archivo de configuración incluye un valor de configuración que se ha eliminado de Tableau desde entonces.

El error será similar a esto (puede que la clave de configuración sea diferente):

c:\\Users\\mytableau\\Desktop>tsm settings import -f 20183-export.json
Configuration error: At least one configuration value you specified does not match a known configuration key. This applies to the following keys: '\[features.TsmConfigFileService\]'
Use this parameter to override unknown key error: --force-keys

Para resolver este problema, edite el archivo de configuración que está importando para quitar la referencia a la clave de configuración o a las claves del error:

1. Copie el archivo de configuración JSON y guarde una copia de seguridad.
2. Abra el archivo de configuración de JSON en un editor de texto sin formato.
3. Busque y elimine toda la línea que incluye la clave. En este ejemplo, `features.TsmConfigFileService`:
    
    "configKeys" : {
      "config.version" : 19,
      "tabadmincontroller.port" : "8850",
      "endpoints.enabled" : false,
      "endpoints.health.enabled" : true,
      "features.TsmConfigFileService" : true,
      "tableau\_projects.language" : "en",
    
    Lo anterior es un ejemplo de una pequeña sección de un archivo de configuración exportado y no está pensado para representar todo el contenido del archivo.
4. Guarde el archivo de configuración e impórtelo de nuevo.

Puede encontrar errores adicionales relacionados con la validación de topología. Para obtener información sobre cómo resolver esos errores, consulte [La importación del archivo de configuración provoca un error de validación "no presente en ningún nodo" debido a la falta de servicios](#ImportValidationError).

### Error "No se pueden modificar directamente las instancias del servicio de coordinación"

Este error puede ocurrir en dos situaciones:

- Al importar un archivo de configuración de Tableau Server en una instalación que tiene una topología de servicio de coordinación diferente a la que tiene el archivo de configuración.
- Cuando intenta configurar el servicio de coordinación mediante el comando `tsm topology set-process`.

#### Si ve este error después de importar un archivo de configuración:

El archivo de configuración de Tableau Server tiene una topología de servicio de coordinación diferente a la del servidor de destino. Esto puede suceder si va a actualizar Tableau Server instalando una nueva versión e importando un archivo de configuración de una versión anterior. Si no ha implementado explícitamente un conjunto del servicio de coordinación en el servidor de destino, tiene una única instancia del servicio de coordinación, en el nodo inicial.

Para corregir este error, puede corregir la discordancia de la línea de comandos o editar el archivo de importación de configuración. También puede descartar todos los cambios pendientes, implementar el servicio de coordinación en el equipo de destino para que coincida con la configuración del archivo de importación y volver a importar el archivo de configuración.

Para corregir la discordancia desde la línea de comandos, para cada nodo que genere un error utilice el comando tsm topology set-process para revertir el recuento de instancias del servicio de coordinación.

1. Ejecute el comando `tsm pending-changes list`. Los resultados muestran qué nodos tienen cambios.
2. Busque el nodo o los nodos donde se cambia el recuento de servicios de coordinación.
    
    Por ejemplo, si el archivo de configuración tenía una instancia de servicio de coordinación en node2, pero el sistema de destino no tenía ninguna instancia de servicio de coordinación en ese nodo, el recuento para el nodo 2 se mostraría como cambiado de 0 a 1 por la importación del archivo de configuración:
    
    C:\\Windows\\system32>tsm pending-changes list
    Configuration
    There are no pending configuration changes.
    Topology
    node2:
                Coordination Service
                                    New Instance Count:1 
                                    Old Instance Count:0
3. Utilice el comando `tsm topology set-process` para volver a establecer el recuento en el valor "Instancia antigua".
    
    Para el ejemplo anterior:
    
    tsm topology set-process -n node2 -c 0 -pr "Coordination Service"
4. Una vez que haya restablecido cualquier recuento de instancias del servicio de coordinación que se haya cambiado, aplique los cambios pendientes:
    
    tsm pending-changes apply

#### Si ve el error al establecer el recuento de procesos para el servicio de coordinación manualmente:

Este error también puede producirse si intenta actualizar el servicio de coordinación directamente, mediante el comando `tsm topology set-process` en lugar de los comandos `tsm topology` para administrar el servicio de coordinación. Si lo ha intentado:

1. Utilice el comando `tsm pending-changes discard` para eliminar los cambios pendientes.
2. Utilice los comandos adecuados para configurar el servicio de coordinación. Para obtener más información, consulte [Implementar un conjunto de Servicio de coordinación.](https://help.tableau.com/current/server/es-es/distrib_ha_zk.htm).

## Solucionar problemas de conexión a TSM

### No puede conectarse a TSM

Si puede conectarse a TSM desde el equipo en el que ha instalado Tableau (mediante `https://localhost:8850`, por ejemplo), pero no puede conectarse desde otro equipo (con `https://<server-name>:8850`), puede que tenga que configurar el firewall local en el equipo de Tableau Server.

Debe configurar el firewall manualmente. Para obtener más información, consulte [Configuración del firewall local](https://help.tableau.com/current/server/es-es/requ.htm#firewall).

## Iniciar Tableau Server

### Tableau Server no puede determinar si se inició completamente

En algunos casos, es posible que Tableau Server no pueda determinar si todos los componentes se han iniciado correctamente durante el arranque. Si es así, se muestra un mensaje: "No se pudo determinar si todos los componentes del servicio se han iniciado correctamente."

Si ve este mensaje después del inicio, compruebe que Tableau Server se esté ejecutando según lo esperado con el comando [`tsm status -v`](https://help.tableau.com/current/server/es-es/cli_status_tsm.htm#status).

Si el estado muestra que está en ejecución ("Status: RUNNING"), significa que el servidor se inició correctamente y puede ignorar el mensaje. Si el estado es DEGRADED (degradado) o STOPPED (detenido), consulte "Tableau Server no se inicia" en la siguiente sección.

### Tableau Server no se inicia

Si Tableau Server no se inicia o se ejecuta en estado degradado, ejecute el comando [`tsm restart`](https://help.tableau.com/current/server/es-es/cli_restart_tsm.htm#restart) desde un símbolo del sistema. Se cerrarán todos los procesos en ejecución y se reiniciará Tableau Server.

## Reindexar el servidor de índice y búsqueda de Tableau (2023.3 y posteriores)

### Problemas que se pueden resolver volviendo a crear el servidor de índice y búsqueda

Entre los síntomas que indican que se debe volver a generar un índice se encuentran los siguientes:

- Una lista de sitios vacía cuando un usuario intenta iniciar sesión
- Una lista de proyectos vacía cuando un usuario intenta seleccionar un proyecto
- Falta de contenido (libros de trabajo, vistas o dashboards)
- Alertas inesperadas o imprecisas (por ejemplo, una alerta "No se pudo actualizar" en un libro de trabajo que no incluye una extracción)

Si observa cualquiera de estos comportamientos, use el comando [`tsm maintenance reindex-search`](https://help.tableau.com/current/server/es-es/cli_maintenance_tsm.htm#tsmmaintenancereindex) para reiniciar y volver a generar el servidor de índice y búsqueda.

## Reindexar la función Buscar y explorar de Tableau Server (2023.1 y anteriores)

### Problemas que se pueden resolver volviendo a crear el índice Buscar y explorar

Entre los síntomas que indican que se debe volver a generar un índice se encuentran los siguientes:

- Una lista de sitios vacía cuando un usuario intenta iniciar sesión
- Una lista de proyectos vacía cuando un usuario intenta seleccionar un proyecto
- Falta de contenido (libros de trabajo, vistas o dashboards)
- Alertas inesperadas o imprecisas (por ejemplo, una alerta "No se pudo actualizar" en un libro de trabajo que no incluye una extracción)

Si observa cualquiera de estos comportamientos, use el comando [`tsm maintenance reset-searchserver`](https://help.tableau.com/current/server/es-es/cli_maintenance_tsm.htm#tsm_maint_reset_searchsvr) para reiniciar y volver a generar el índice de Buscar y explorar.

## Activar Tableau Server

### Error de activación de licencia de Tableau Server

En algunos casos, la activación de licencia de Tableau Server podría fallar. Los mensajes de error pueden abarcar desde uno muy genérico:

- An error has occurred

Hasta mensajes más específicos:

- Function flxActCommonLicSpcPopulateFromTS returned error 50030, 71521,
- No license found for 'Tableau Server'

Para solucionar este problema, pruebe estas soluciones en el orden en que aparecen:

#### Confirme que puede acceder al servidor de licencias

Para probar el acceso, escriba la dirección URL y el puerto del servidor de licencias en un explorador:

https://licensing.tableau.com:443

y

https://atr.licensing.tableau.com/\_status/healthz

Si puede acceder al servidor, aparece un mensaje "Probar éxito" para el primer servidor y aparece un mensaje "Aceptar" para el segundo.

Tableau Server necesita conectarse a las siguientes ubicaciones de Internet por cuestiones relacionadas con licencias:

- atr.licensing.tableau.com:443
- licensing.tableau.com:443
- register.tableau.com:443
- o.ss2.us
- s.ss2.us
- crt.rootca1.amazontrust.com
- crt.sca1b.amazontrust.com
- crt.sca0a.amazontrust.com
- crt.sca1a.amazontrust.com
- crt.sca2a.amazontrust.com
- crt.sca3a.amazontrust.com
- crt.sca4a.amazontrust.com
- \*.digicert.com
- ocsp.\*.amazontrust.com
- crl.\*.amazontrust.com
- crt.rootg2.amazontrust.com

Las solicitudes de los dominios anteriores pueden estar en el puerto 80 o 443. El puerto 80 se utiliza para la validación de certificados (revocación, cadena de certificados, etc.). El puerto 443 se utiliza para las conexiones SSL.

Las solicitudes a los dominios `ocsp.*.amazontrust.com` y `crl.*.amazontrust.com` son administradas por Amazon para obtener información sobre la revocación de certificados. Consulte [Características del certificado ACM](https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate.html) para obtener más información. Le recomendamos que instale los certificados raíz de Amazon en el almacén de confianza de certificados en el equipo que ejecuta Tableau. Para descargar e instalar los certificados raíz de Amazon, consulte [Autoridades de certificación](https://www.amazontrust.com/repository/#cas) en el sitio web de Amazon Trust Services.

#### Verificar la fecha y la hora

Compruebe que la fecha y la hora del equipo inicial de Tableau Server sean correctas. Si el reloj está establecido en una hora y una fecha anteriores a las actuales, no se podrá activar Tableau Server.

#### Comprobar que el servicio de licencias FlexNet se ha iniciado

Si la fecha y la hora del equipo de Tableau Server son correctas, compruebe que el servicio de licencias FlexNet se esté ejecutando en el equipo inicial de Tableau Server.

1. En el equipo inicial, desde el menú Inicio de Windows, abra services.msc.
2. En el cuadro de diálogo Servicios, compruebe que el estado de _Servicio de licencias FlexNet 64_ (64 bits) o _Servicio de licencias FlexNet_ (32 bits) sea Iniciado.
    
    Si FlexNet no aparece como Iniciado, haga clic con el botón derecho en el servicio de licenciamiento FlexNet y seleccione Iniciar.
    
    Si la opción Iniciar está atenuada, es posible que el servicio esté establecido en Deshabilitado. Para habilitar el servicio:
    
    1. Haga clic con el botón derecho en el servicio de licenciamiento FlexNet y seleccione Propiedades.
    2. En la lista desplegable Tipo de inicio, seleccione Automático.
    3. Haga clic en el botón Iniciar y, a continuación, en Aceptar.

#### Obligar a la relectura de la clave de producto

1. En el equipo inicial de Tableau Server, inicie sesión como administrador y abra un símbolo del sistema.
2. Cambie al directorio bin de Tableau Server. De forma predeterminada, es el siguiente:
    
    `C:\Program Files\Tableau\Tableau Server\packages\bin.<version_code>`
3. Escriba los siguientes comandos:
    
    tsm stop  
    lmreread
      
    tsm start

#### Enviar el contenido del almacenamiento de confianza al servicio de soporte de Tableau

Si el servicio de licencias FlexNet está instalado y ejecutándose, pero sigue viendo un error, es posible que haya un problema con la información de la clave de producto de Tableau. Para solucionar este problema, realice los pasos siguientes para crear un archivo de información de la clave ubicada en el almacenamiento de confianza.

1. En el equipo inicial de Tableau Server, inicie sesión como administrador y abra un símbolo del sistema.
2. Escriba el comando siguiente:
    
    serveractutil -view > <machine\_name>-LicResults.txt
    
    Esto crea el archivo `<machine_name>-LicResults.txt` en el directorio actual. Si no tiene permisos de escritura para esa ubicación y ve un error, cambie a una ubicación en la que tenga permiso para crear un archivo y ejecute el comando de nuevo.
3. Póngase en contacto con Asistencia al cliente de Tableu ([http://www.tableau.com/es-es/support/request](http://www.tableau.com/es-es/support/request)) e incluya el archivo `<machine_name>-LicResults.txt` que ha creado.

## Problemas de instalación de tabcmd

### Instalación de tabcmd por separado

tabcmd se instala automáticamente en los nodos de Tableau Server al instalar Tableau Server, pero si desea ejecutarlo en otro equipo, debe descargar e instalar tabcmd por separado. Para obtener información detallada, consulte [Instalar tabcmd](https://help.tableau.com/current/server/es-es/tabcmd.htm#tabcmd-install).

### Problemas al instalar tabcmd en Linux

tabcmd requiere Java 11 para funcionar correctamente. En sistemas de tipo RHEL esto se instalará como una dependencia cuando se instale tabcmd. En sistemas de tipo Debian, necesita instalar Java 11 por separado si no está ya instalado.

A partir de julio de 2022, las distribuciones de Debian ya no son compatibles. Para obtener más información, consulte [esta publicación de la Comunidad de Tableau](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life).

#### Java no está instalado

Si ve errores similares a este al instalar tabcmd, confirme que Java 11 está instalado en su equipo Linux:

Cannot find 'java' in your PATH. Install 'java' and make sure it is in your PATH to continue.

#### Se ha instalado una versión incorrecta de Java

Si usted ve los errores similares a estos, confirme que Java 11 está instalado:

Exception in thread "main" java.lang.UnsupportedClassVersionError: com/tableausoftware/tabcmd/Tabcmd : Unsupported major.minor version 52.0

o

\*\*\* Uncaught exception NoClassDefFoundError: javax/xml/bind/JAXBException
\*\*\* See the logs for the stacktrace.