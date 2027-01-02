---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0be700101b2e82a495d2a867642ee80b5c6b2793048c7d086a0207330742c190
title: Detener o reiniciar el equipo de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/maintenance_shutdown.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/maintenance_shutdown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb8c5e414532c3fc9bce59d6e851544ab99c8bb34e1dd4139998baf8e4d017bd
description: Stop or restart the computer running Tableau Server safely.
---
[Saltar al contenido principal](#main-content)

# Detener o reiniciar el equipo de Tableau Server

Como práctica recomendada, _siempre_ debe detener Tableau Server antes de detener o reiniciar el equipo en el que se está ejecutando. Es así tanto si ejecuta Tableau Server en máquinas virtuales (MV) o en hardware dedicado. No debe apagar nunca un equipo sin detener primero Tableau Server. Apagar un equipo mientras Tableau se ejecuta puede provocar problemas para reiniciar Tableau Server y resultados inesperados.

Para estar del lado de la seguridad siga los siguientes pasos, tanto si cuenta con un proceso en script para apagar los sistemas como si lo hace de forma manual:

1. Detenga Tableau Server.
    
    Puede hacerlo desde la línea de comandos, con el comando `[tsm stop](https://help.tableau.com/current/server-linux/es-es/cli_stop_tsm.htm)`, o desde la interfaz web de TSM, haciendo clic en Tableau Server está en ejecución y seleccionando Detener Tableau Server.
    
    **Nota:** algunos procesos de TSM seguirán ejecutándose incluso después de detener Tableau Server. Esto es normal y no hay problema en que continúe y detenga el equipo. Los servicios en ejecución están diseñados para apagarse cuando el equipo se detiene.
2. Una vez que Tableau se cierre, detenga el equipo.
3. Cuando esté listo, reinicie el equipo. Podría ser después de completar un mantenimiento planificado o tras tener el equipo apagado durante un tiempo prolongado.
4. Inicie Tableau Server.
    
    Puede hacerlo desde la línea de comandos, con el comando `[tsm start](https://help.tableau.com/current/server-linux/es-es/cli_start_tsm.htm)`, o desde la interfaz web de TSM, haciendo clic en Tableau Server está detenido y seleccionando Iniciar Tableau Server.
    
    TSM se iniciará automáticamente cuando se inicie el equipo, por lo que puede ejecutar comandos de tsm aunque Tableau Server esté detenido.