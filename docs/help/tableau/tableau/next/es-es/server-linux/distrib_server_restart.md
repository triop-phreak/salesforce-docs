---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e22a7b96fd4ebc6c2b417a3cf69e949b1a3e6a3637b61d555613ad029fe57ff7
title: Reiniciar equipos con instalación distribuida de Tableau Server
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/distrib_server_restart.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ad3dec2082f06420d03288b873dacd87d717e43b95b72852e1c015fc730f88f
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[Saltar al contenido principal](#main-content)

# Reiniciar equipos con instalación distribuida de Tableau Server

Reiniciar los equipos que ejecutan una instalación distribuida de Tableau Server requiere que siga algunos pasos específicos.

Para reiniciar equipos que ejecutan una instalación distribuida de Tableau Server:

1. Detenga Tableau Server. Para hacerlo:
    
    1. En el nodo inicial, abra una sesión de terminal.
    2. Ejecute este comando tsm:
        
        tsm stop
    3. Espere hasta que se detenga Tableau Server.
2. Reinicie los equipos de nodo adicionales. Estos son todos los demás equipos _excepto_ el que ejecuta TSM Controller.
3. Espere hasta que cada uno de los equipos de nodos adicionales se haya reiniciado por completo (incluidos los procesos de Tableau Services Manager instalados).
4. Reinicie el equipo del nodo inicial (el equipo que ejecuta TSM Controller). Cuando se haya reiniciado por completo y Tableau Server se esté ejecutando, se deben restaurar las conexiones a cada nodo adicional.