---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2fc428dbc88ef607fb12a695724c7d034c496bc9db5d1f1c01093cc21fa8b8f7
title: Limpieza posterior a la actualización
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cde6aa2fc0ff48478dbadc272b4565c2ec52ca7a4f92a65bbb496eb7d1405dcb
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Saltar al contenido principal](#main-content)

# Limpieza posterior a la actualización

Como se explica en [Cómo funcionan las actualizaciones de Tableau Server](https://help.tableau.com/v0.0/server-linux/es-es/server-upgrade-how-upgrade-works.htm), el proceso de actualización de Tableau Server instala una nueva versión en paralelo con su versión existente. Ahora que la actualización está completa y verificada, puede eliminar la versión anterior de Tableau Server para liberar espacio en disco. Este es un paso opcional.

## Desinstalar la versión anterior

Use este procedimiento para liberar espacio en disco desinstalando paquetes de versiones anteriores de Tableau Server después de actualizar a una versión más reciente de Tableau Server.

1. Consulte el archivo environment.bash para confirmar la versión de Tableau Server que se está utilizando. En un símbolo del sistema, escriba:
    
    grep TABLEAU\_SERVER\_DATA\_DIR\_VERSION /etc/opt/tableau/tableau\_server/environment.bash
2. Averigüe qué versiones del paquete de Tableau Server están instaladas en el equipo.
    
    - En distribuciones de tipo RHEL, incluido CentOS, ejecute el siguiente comando:
        
        yum list installed tableau-server"\*"
    - En Ubuntu, ejecute el siguiente comando:
        
        apt list --installed tableau-server"\*"
3. Elimine el paquete de Tableau Server con el administrador de paquetes.
    
    - En distribuciones de tipo RHEL, incluido CentOS, ejecute el siguiente comando:
        
        sudo yum remove tableau-server-<version>.x86\_64
    - En Ubuntu, ejecute los siguientes comandos:
        
        ```
        sudo apt-get purge tableau-server-<version>
        ```