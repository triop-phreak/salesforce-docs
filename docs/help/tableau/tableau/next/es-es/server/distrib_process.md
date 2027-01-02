---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 286b6e0ee4f8d6c89c28d96c7cdd7c9bc3bdc2fb9f5fe02bde4bb9fa4b889743
title: Límites de los procesos de servidor
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/distrib_process.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/distrib_process.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d3948a838fa055d0aebd0111ecc4f85d650ed7c3ebdca2f4b9221299eac1f20
description: Change server process instance limits using the service.max_procs configuration option.
---
[Saltar al contenido principal](#main-content)

# Límites de los procesos de servidor

Al reconfigurar los procesos para Tableau Server, existe un límite a la cantidad en la que se puede aumentar el número de instancias de proceso. De forma predeterminada, el límite está establecido en ocho. Si el equipo tiene suficientes núcleos de CPU y memoria RAM, y quiere superar el límite, puede cambiarlo con la opción de configuración `service.max_procs`. Para cada instancia de proceso, Tableau recomienda que el equipo que ejecuta el proceso tenga al menos 1 GB de RAM y 1 núcleo de CPU lógico.

Para cambiar la cantidad máxima de procesos permitidos:

1. Escriba el siguiente comando, donde `number` es la cantidad máxima de instancias de proceso que desea permitir:
    
    `tsm configuration set -k service.max_procs -v <number>`
    
    Por ejemplo:
    
    `tsm configuration set -k service.max_procs -v 10`.
2. A continuación, escriba:
    
    `tsm pending-changes apply`
    
    Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/v0.0/server/es-es/cli_pending-changes.htm#pending-changes-apply).