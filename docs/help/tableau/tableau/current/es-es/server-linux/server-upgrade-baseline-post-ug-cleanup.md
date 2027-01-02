---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c33d47482c80fd1d828218a92f8ce724a2f301e92ebb29440c61ff92ebc0efee
title: Limpieza posterior a la actualización
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 606cdd08d8b373c60a02e63bca5dc3ff6cbad0596a1b95825bc6db731c35ae46
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Saltar al contenido principal](#main-content)

# Limpieza posterior a la actualización

Como se explica en [Cómo funcionan las actualizaciones de Tableau Server](https://help.tableau.com/current/server-linux/es-es/server-upgrade-how-upgrade-works.htm), el proceso de actualización de Tableau Server instala una nueva versión en paralelo con su versión existente. Ahora que la actualización está completa y verificada, puede eliminar la versión anterior de Tableau Server para liberar espacio en disco. Este es un paso opcional.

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