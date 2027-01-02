---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24ec880c1c8b6ffade711d403844f28611b8e1dce96dd99e6f198399f359a2fd
title: "Opcional: Configurar coincidencia de IP de cliente"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/trusted_auth_optional.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/trusted_auth_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7adf2a4339d24fc7cbc64a434ee945cb59158d433c1c6486824c995eaa48170b
description: Configure client IP matching for trusted authentication.
---
[Saltar al contenido principal](#main-content)

# Opcional: Configurar coincidencia de IP de cliente

De forma predeterminada, Tableau Server no considera la dirección IP del navegador web del cliente cuando crea o valida vales. Para cambiar esto, debe hacer dos cosas: especificar la dirección IP con el parámetro `client_ip` en la solicitud POST que obtiene el vale y seguir los pasos siguientes para configurar Tableau Server a fin de ejecutar la coincidencia de dirección IP de clientes.

1. Use la CLI de TSM para ejecutar el siguiente comando:
    
    tsm configuration set -k wgserver.extended\_trusted\_ip\_checking -v true
2. Luego escriba el siguiente comando:
    
    tsm pending-changes apply 
    
    Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/es-es/cli_pending-changes.htm#pending-changes-apply).