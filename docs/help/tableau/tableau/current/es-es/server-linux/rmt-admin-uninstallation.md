---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22f5e3a07575255743d9409523e607feb37a11f750a7db49d748f64d92aae09f
title: Desinstalación de Resource Monitoring Tool
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 07581570b870d7d8bed3e8fadc86ef5da96794c1190f37ddc53e6deb75434991
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Desinstalación de Resource Monitoring Tool

Hay dos escenarios principales de "desinstalación" admitidos por Resource Monitoring Tool:

- **Desinstalar Resource Monitoring Tool:**Resource Monitoring Tool se puede desinstalar usando el comando `remove` que elimina cada servicio de Resource Monitoring Tool de Tableau del equipo en el que se ejecute el comando. También elimina los datos, cuentas y grupos de Resource Monitoring Tool, pero conserva los archivos de configuración, registros y los archivos de copia de seguridad, moviéndolos a un directorio temporal en la carpeta `/opt/tableau/tabrmt/data`.
- **Eliminar Resource Monitoring Tool:** Si quiere eliminar Resource Monitoring Tool completamente de un equipo puede usar un script proporcionado por Tableau para eliminar Resource Monitoring Tool y todos los archivos relacionados. _De esta forma, se eliminarán todos los datos y componentes de Resource Monitoring Tool, por lo que solo debe hacerlo si está seguro de que quiere restablecer el equipo a un estado anterior a la instalación de Tableau._ Es posible que necesite hacer esto si el servicio de soporte técnico recomienda este paso al solucionar un problema en la instalación. Elimine completamente Resource Monitoring Tool sin desinstalar antes ninguna versión. El script desinstalará todas las versiones existentes que se encuentren en el equipo. Si ya ha desinstalado su versión existente y ahora quiere eliminar Tableau por completo, puede encontrar el script para hacerlo en una ubicación temporal.

## Desinstalar Resource Monitoring Tool usando `remove`:

- Para distribuciones similares a RHEL incluyendo CentOS:

`sudo yum remove tabrmt-master`

`sudo yum remove tabrmt-agent`

- Para distribuciones de Ubuntu:

`sudo apt remove tabrmt-master`

`sudo apt remove tabrmt-agent`

## Eliminar Resource Monitoring Tool usando el script `tableau-rmt-obliterate`:

Si tiene problemas al desinstalar usando el comando `remove`, puede utilizar el script obliterate proporcionado por Tableau para eliminar todos los archivos de instalación del equipo. De forma predeterminada, el script de eliminación se encuentra en `/opt/tableau/tabrmt/master/install-scripts/tableau-rmt-obliterate` del equipo del servidor de RMT y`/opt/tableau/tabrmt/agent/install-scripts/tableau-rmt-obliterate` en los equipos del agente.

Si ya intentó desinstalar Resource Monitoring Tool utilizando el comando `remove`, el script de eliminación se copia automáticamente a: `/var/tmp/tableau-rmt-obliterate`

La información para ejecutar el script se describe a continuación:

1. Como usuario raíz, ejecute el siguiente comando en el quipo del servidor de RMT para desinstalar completamente el servidor de RMT:
    
    `/var/tmp/tableau-rmt-obliterate -m -y -y -y`
2. Como usuario raíz, ejecute el siguiente comando en cada equipo agente para desinstalar completamente los agentes:
    
    `/var/tmp/tableau-rmt-obliterate -a -y -y -y`

Puede forzar la eliminación de todos los archivos, incluidos los registros y copias de seguridad utilizando los parámetros:

`-y`

Requerido.

Elimina Resource Monitoring Tool de este equipo. Debe especificarse tres veces (`-y-y-y`) para confirmar.

`-m`

Necesario para desinstalar el servidor de RMT.

Elimina el servidor de RMT.

`-a`

Necesario para desinstalar el agente.

Quita el agente de Resource Monitoring Tool si está instalado.

`-k`

Opcional.

No copia copias de seguridad en el directorio `logs-temp`.

`-g`

Opcional.

No copia los registros en los registros en el directorio `logs-temp`.

## ¿Quién puede hacer esto?

Para desinstalar Resource Monitoring Tool, debe tener todo lo siguiente:

- Permisos de administrador en el equipo en el que está instalando Resource Monitoring Tool.
- Rol en el sitio Administrador de Tableau Server.
- Cuenta de administrador en Resource Monitoring Tool.