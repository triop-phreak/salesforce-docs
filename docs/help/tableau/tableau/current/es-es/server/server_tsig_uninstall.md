---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2864b4eefe455fb14c9da96d6015f87366ff647428a7e66a249743cec3eb3d1
title: Desinstalar la puerta de enlace independiente de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server/es-es/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7fe65099e4b6d927e72d756c38ba0b678de38b4ace4795af23b3d66687396dec
description: Uninstall Tableau Server Independent Gateway.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Desinstalar la puerta de enlace independiente de Tableau Server

Este tema le guiará a través del proceso de desinstalación de la puerta de enlace independiente de Tableau Server.

## Desinstalar la puerta de enlace independiente

Desinstalar la puerta de enlace independiente es un proceso que consta de dos pasos:

1. Deshabilitar la instancia de la puerta de enlace independiente en Tableau Server mediante TSM.
    
    Para deshabilitar la puerta de enlace independiente en Tableau Server, ejecute este comando en el símbolo del sistema del nodo inicial de Tableau Server:
    
    tsm topology external-services gateway disable
2. Desinstalar la instancia de la puerta de enlace independiente que está actualizando del sistema en el que se está ejecutando.
    
    Para desinstalar la puerta de enlace independiente de un equipo con Windows, ejecute el programa de instalación y seleccione Desinstalar. Una vez finalice el programa de instalación, la puerta de enlace independiente se habrá desinstalado.

Para desinstalar una instancia de la puerta de enlace independiente, elimínela del clúster de servidores con TSM y luego, después de que Tableau Server esté completamente reconfigurado, desinstale la puerta de enlace independiente del equipo donde se instaló. Si utiliza TSM para eliminar la instancia de Tableau Server , TSM ya no enviará ninguna comunicación a la instancia de la puerta de enlace independiente, por lo que la puerta de enlace independiente no sabrá si se producen cambios en la configuración; no obstante la puerta de enlace independiente continuará respondiendo según la última configuración conocida y Tableau Server continuará aceptando esas respuestas. También tiene que eliminar la instancia de la puerta de enlace independiente del equipo en el que se está ejecutando.