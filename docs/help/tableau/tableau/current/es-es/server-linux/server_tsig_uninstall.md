---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b77cf15fbf1fd5e24f8adde655478dec8f3ff9c59e2eb63488108bb0cef961fd
title: Desinstalar la puerta de enlace independiente de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68dcc75da93f2503aa2523bbf0659cd413ea5ac02bcc664a9ea8d51279716021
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
    
    Para desinstalar la puerta de enlace independiente de un equipo con Linux, ejecute el script `tableau-tsig-obliterate` en el directorio`/opt/tableau/tableau_tsig/packaged/scripts.<version_code>`. Este proceso eliminará por completo la puerta de enlace independiente del equipo.
    
    sudo /opt/tableau/tableau\_tsig/packages/scripts.<version\_code>/tableau-tsig-obliterate -y -y -y

Para desinstalar una instancia de la puerta de enlace independiente, elimínela del clúster de servidores con TSM y luego, después de que Tableau Server esté completamente reconfigurado, desinstale la puerta de enlace independiente del equipo donde se instaló. Si utiliza TSM para eliminar la instancia de Tableau Server , TSM ya no enviará ninguna comunicación a la instancia de la puerta de enlace independiente, por lo que la puerta de enlace independiente no sabrá si se producen cambios en la configuración; no obstante la puerta de enlace independiente continuará respondiendo según la última configuración conocida y Tableau Server continuará aceptando esas respuestas. También tiene que eliminar la instancia de la puerta de enlace independiente del equipo en el que se está ejecutando.