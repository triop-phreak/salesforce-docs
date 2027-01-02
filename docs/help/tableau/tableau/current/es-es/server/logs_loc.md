---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d76fad63b13e837b7ef8d7cfccc06890655b75d4e0203d483cdf57b81e804a33
title: Registros de Tableau Server y ubicación del archivo de registro
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/logs_loc.md
canonical_url: https://help.tableau.com/current/server/es-es/logs_loc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8a512b39ba33f76eb0950d543c8081dc9d75b3d53d8ee78c6059d3cb4c94f56
description: Understand Tableau Server log files and their locations.
---
[Saltar al contenido principal](#main-content)

# Registros de Tableau Server y ubicación del archivo de registro

Tableau Server genera archivos de registro como una parte normal de sus actividades. Cada servicio que se ejecuta como parte de Tableau Server genera sus propios registros. Estos archivos de registro incluyen información sobre lo que está sucediendo en el servidor, lo que está haciendo el servicio o proceso y si se generan errores o advertencias. La extensión de la información de los registros depende de qué servicio está escribiendo los registros, en qué se establecen los niveles de registro y qué sucede en el servidor.

¿Busca Tableau Server en Linux? Consulte [Ubicaciones de archivo de registro de servidor](http://onlinehelp.tableau.com/current/server-linux/es-es/logs_loc.htm).

Los archivos de registro pueden ser útiles para ayudar a identificar y solucionar los problemas que Tableau Server está teniendo. En algunos casos, los administradores del sistema pueden examinar los registros y encontrar pistas sobre lo que está sucediendo, pero en la mayoría de las situaciones los registros de Tableau Server son más útiles para el equipo de soporte de Tableau. Al abrir un caso con el soporte técnico, es posible que se le pida que envíe archivos de registro desde el servidor.

**Nota:** Los directorios y registros específicos generados por Tableau Server dependen de la versión de Server que esté ejecutando y de los procesos que haya configurado. Se agregan nuevos servicios y procesos periódicamente para admitir nuevas funciones. Para obtener más información sobre los procesos o servicios para los que puede encontrar registros, consulte [Procesos de Tableau Server](https://help.tableau.com/current/server/es-es/processes.htm).

## Archivos de registro de Tableau Server en un clúster activo

Como práctica recomendada, no debe editar ni eliminar archivos de registro en una instalación activa de Tableau Server. Esto puede provocar un comportamiento inesperado o un tiempo de inactividad del servidor. La mayoría de los registros de Tableau Server se escriben en una ubicación del directorio de datos. Algunos registros se escriben en otras ubicaciones.

La forma más fácil y segura de recopilar y ver archivos de registro del servidor es crear un archivo de registro, que es una colección comprimida de registros de todos los nodos de un clúster. Si cree que puede necesitar registros antiguos por cualquier motivo, por ejemplo, para compararlos con los nuevos registros después de realizar una actualización, o para enviarlos al equipo de soporte de Tableau al solucionar un problema del servidor, cree un archivo zip y mueva el archivo a una ubicación segura que no forme parte de su infraestructura de Tableau Server. Para obtener más información acerca de los archivos de registro en un archivo de registro, consulte [Archivos de registros de Server en un archivo comprimido](#ServerLogsInArchve).

Los registros pueden ocupar una buena cantidad de espacio, especialmente en un servidor muy utilizado. Puede utilizar el comando [tsm maintenance cleanup](https://help.tableau.com/current/server/es-es/cli_maintenance_tsm.htm#cleanup) para quitar los registros que ya no desea o que no necesita. Sin embargo, si cree pero cree que puede necesitar los registros actuales, archívelos antes de la limpieza.

### Ubicaciones de registro principales en una instalación de Tableau Server en funcionamiento

La mayoría de los registros de Tableau Server se escriben en el directorio de datos, de forma predeterminada`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`. de subdirectorios se crean para cada instancia de un servicio, con un nombre que incluye el nombre del servicio y el código de versión. Por ejemplo:

C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\logs\\backgrounder

### Ubicaciones de archivos de configuración en una instalación de Tableau Server en funcionamiento

Además de los registros de cada servicio o proceso, una de subdirectorio `config` contiene información de configuración sobre el servicio.

C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\config\\backgrounder

El equipo de soporte de Tableau puede solicitarle que recopile algunos de estos si está trabajando con ellos en un problema con el servidor. El equipo de soporte podría analizar los contenidos.

### Registros que no están escritos en la ubicación principal

Algunos registros no forman parte del conjunto principal de registros y se escriben en ubicaciones distintas de las carpetas de registro normales:

- El registro de TSM. El archivo `tsm.log` se encuentra en `C:\Users\<user>\.tableau\tsm`.
- El registro de instalación. De forma predeterminada, el archivo `app-install.log` se encuentra en `C:\ProgramData\Tableau\Tableau Server\logs`.
- El registro de actualización. De forma predeterminada, el archivo `app-upgrade.log` se encuentra en `C:\ProgramData\Tableau\Tableau Server\logs`.
- Registros de scripts de Shell. Los scripts de Tableau Server se encuentran en el directorio de scripts (El directorio predeterminado es:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`). Muchos de ellos generan registros cada vez que se ejecuta un script. Los registros del script se guardan en:
    
    <install\_drive>\\<install\\path>\\logs\\
    
    de forma predeterminada:
    
    C:\\ProgramData\\Tableau\\Tableau Server\\logs

## Archivos de registros de Server en un archivo comprimido

Es posible que desee examinar los archivos de registro de Tableau Server o enviarlos al equipo de soporte de Tableau si tiene un problema con su servidor. Utilice el comando `[tsm maintenance ziplogs](https://help.tableau.com/current/server/es-es/cli_maintenance_tsm.htm#tsm4ziplogs)` para crear un archivo comprimido de archivos de registro de todos los nodos de la instalación. De forma predeterminada, los archivos de registro de Tableau Server se recopilan en un archivo zip denominado `logs.zip`, pero puede especificar un nombre distinto cuando cree el archivo. Puede copiar el archivo del servidor en un equipo local y abrirlo ahí, o enviarlo a Tableau Support.

Al descomprimir el archivo, se crea un directorio para cada nodo del clúster y, en ese directorio, encontramos subdirectorios para cada servicio o proceso con esta convención de nomenclatura:

<service\_name>\_<instance>.<version>.<build>

Si hay varias instancias de un servicio en un nodo, habrá varios directorios para ese servicio, uno para cada instancia. Por ejemplo, si tiene dos procesadores en segundo plano en un nodo, verá directorios como estos:

backgrounder\_0.<version>.<build>
backgrounder\_1.<version>.<build>

Los directorios y registros específicos del archivo .zip dependen de la versión de Tableau Server que tenga y de los procesos que haya configurado. Para obtener más información sobre los procesos o servicios para los que puede encontrar registros, consulte [Procesos de Tableau Server](https://help.tableau.com/current/server/es-es/processes.htm).

## Archivos temporales

Cualquier archivo que comienza con exe\_ en la carpeta a continuación es un archivo de Tableau Server y es posible eliminarlo.

`C:\ProgramData\Tableau\Tableau Server\temp`