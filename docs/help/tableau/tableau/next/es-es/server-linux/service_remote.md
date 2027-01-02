---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0db5d9bdc3ec22a98e45983f96644ff45195c8e453ccaa7ab901cb5d2d7668cf
title: Acceder al estado de forma remota
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/service_remote.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/service_remote.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb5baa679e1938e24bc67f2b6868bd17a7b10ac38c45eb59b7e8bdc7803e0b22
description: Grant remote access to the Tableau Server status page.
---
[Saltar al contenido principal](#main-content)

# Acceder al estado de forma remota

**Nota:** La información de este artículo hace referencia a la página de estado de Tableau Server. Para obtener información sobre la página de estado de Tableau Server y la de TSM, consulte [Ver el estado de los procesos de servidor](https://help.tableau.com/v0.0/server-linux/es-es/service_viewstatus.htm).

Para ver la página Estado del servidor tiene que ser administrador de Tableau Server, pero puede conceder acceso remoto a otros equipos a fin de permitir el acceso a una versión legible por máquina (XML) de la tabla Estado por parte de usuarios que no sean administradores y de equipos que no sean el nodo inicial de Tableau Server. Una razón para hacerlo es como parte de un proceso de supervisión remoto.

Para otorgar acceso remoto al estado de Tableau Server:

1. Abra una línea de comando como administrador y escriba lo siguiente:
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v <ip address>
    ```
    
    En el comando anterior, `<ip address>` es la dirección IPv4 del equipo para el que quiere habilitar el acceso remoto en el estado XML de Tableau Server.
    
    Por ejemplo:
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v 10.32.139.31
    ```
    
    .
    
    Si otorga acceso remoto a más de un equipo, use comas para separar cada dirección IP.
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v 10.32.139.31,10.32.139.35
    ```
2. Confirme el cambio de configuración:
    
    tsm pending-changes apply
    
    Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/es-es/cli_pending-changes.htm#pending-changes-apply).
    
    Ahora, los usuarios de equipos cuyas direcciones IP se hayan agregado pueden ver el estado de los procesos de Tableau si escriben la URL `http://<server>/admin/systeminfo.xml` en un navegador o desde una línea de comando (por ejemplo, `curl http://jsmith/admin/systeminfo.xml`).
    
    Si Tableau Server está configurado para trabajar con un balanceador de carga o servidor proxy, use el nombre de host o la dirección IP del nodo inicial de Tableau Server para acceder a la versión XML de la página de estado.

Para obtener detalles sobre el XML devuelto, consulte [Obtener estado de proceso como XML](https://help.tableau.com/v0.0/server-linux/es-es/service_status_xml.htm).