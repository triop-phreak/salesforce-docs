---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34b7ae812220852f54c355908e4fe44480532d4ec232d06c57ed7c740422d776
title: Prácticas recomendadas para actualizar su equipo de Tableau Server
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 527dd40416bf67374849f20498538d22604a6235d4c2f8baf0529efc13ba7751
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Prácticas recomendadas para actualizar su equipo de Tableau Server

Este tema proporciona los pasos para realizar actualizaciones de versiones menores o parches en un equipo que ejecuta Tableau Server.

**Importante:** Cualquier actualización de la versión principal del sistema operativo o actualización del kernel del sistema Linux (por ejemplo: de Windows 2019 a Windows 2022) debe realizarse utilizando las pautas Azul/Verde. **No realice una actualización de versión principal directamente en un equipo que ya ejecuta Tableau Server.** Incluso si sigue los pasos a continuación, Tableau Server estará en un estado inestable si se inicia.  
  
**Realizar una actualización de la versión principal del sistema operativo directamente en un equipo que ejecuta Tableau Server hará que la instalación de Tableau Server no sea compatible.**  
  
Para obtener más información sobre las actualizaciones azul/verde, consulte [Usar un enfoque azul/verde para actualizar Tableau Server](https://help.tableau.com/v0.0/server/es-es/server-upgrade-blue-green.htm).

Para realizar una actualización o parche de versión menor del sistema operativo o kernel Linux de un equipo que ejecuta Tableau Server:

1. Utilice TSM para detener Tableau Server:
    
    En el símbolo del sistema, escriba: `tsm stop` y espere hasta que todos los servicios se detengan por completo.
2. Detenga los servicios administrativos de TSM ejecutando el script `stop-administrative-services`, de forma predeterminada:
    
    `C:\Program Files\Tableau\Tableau Server\packages\scripts.<Build number>\stop-administrative-services.cmd`
3. Aplique un parche al sistema operativo según las instrucciones de su equipo de TI o el proveedor del sistema operativo para todos los nodos del clúster.
4. Si el parche requiere reiniciar el sistema operativo, asegúrese de que todos los hosts en el clúster de Tableau Server completen el reinicio antes de reiniciar Tableau Server.
5. Inicie Tableau Server con TSM:
    
    En el símbolo del sistema, escriba `tsm start` y espere hasta que todos los servicios se hayan iniciado por completo.