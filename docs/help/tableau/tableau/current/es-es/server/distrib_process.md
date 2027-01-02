---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2cacfd9a29c8e230082a4bf69a2bac74fb8004ac3f90768d5bfd5209372e7ad
title: Límites de los procesos de servidor
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/distrib_process.md
canonical_url: https://help.tableau.com/current/server/es-es/distrib_process.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 510837b06ff08e80eedcb9ef60a5ecf3823c082f32c9d218e1f74ca6e6192656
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
    
    Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/current/server/es-es/cli_pending-changes.htm#pending-changes-apply).