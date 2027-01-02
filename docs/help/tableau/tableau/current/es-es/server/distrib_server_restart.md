---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4cd06f48f743d02f8b0f28bd1b0d58899c745405c624b63b28d557138fe4ba7e
title: Reiniciar equipos con instalación distribuida de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/distrib_server_restart.md
canonical_url: https://help.tableau.com/current/server/es-es/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d44a60f7c5810f4eb03cc871b0f9473a823bd2773947486eff3dd76ed9b43ff5
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[Saltar al contenido principal](#main-content)

# Reiniciar equipos con instalación distribuida de Tableau Server

Reiniciar los equipos que ejecutan una instalación distribuida de Tableau Server requiere que siga algunos pasos específicos.

Para reiniciar equipos que ejecutan una instalación distribuida de Tableau Server:

1. Detenga Tableau Server. Para hacerlo:
    
    1. En el nodo inicial, abra un símbolo del sistema como administrador.
    2. Ejecute este comando tsm:
        
        tsm stop
    3. Espere hasta que se detenga Tableau Server.
2. Reinicie los equipos de nodo adicionales. Estos son todos los demás equipos _excepto_ el que ejecuta TSM Controller.
3. Espere hasta que cada uno de los equipos de nodos adicionales se haya reiniciado por completo (incluidos los procesos de Tableau Services Manager instalados).
4. Reinicie el equipo del nodo inicial (el equipo que ejecuta TSM Controller). Cuando se haya reiniciado por completo y Tableau Server se esté ejecutando, se deben restaurar las conexiones a cada nodo adicional.