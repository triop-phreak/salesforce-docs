---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c8d3fd589537bb1cf0a29aa3b2a8f0fe9be67903ca85b0cbcb98b46e285b81e
title: Mover el proceso del servicio de mensajería
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/distrib_msg_svc_move.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/distrib_msg_svc_move.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a524e8ddc112f7012f5c85004d7ae3f2e675a41b55f37729b28ddddcd971c326
description: Move the Messaging Service process between Tableau Server nodes.
---
[Saltar al contenido principal](#main-content)

# Mover el proceso del servicio de mensajería

En este artículo se da por hecho que ha instalado Tableau Server en un nodo inicial y en al menos un nodo adicional. Para obtener más información sobre cómo añadir nodos a Tableau Server, consulte [Instalar y configurar nodos adicionales](https://help.tableau.com/current/server-linux/es-es/install_additional_nodes.htm).

No puede eliminar una instancia del servicio de mensajería si es la única instancia que hay en el servidor. No se puede ejecutar Tableau Server sin una instancia del servicio de mensajería. Esto significa que si necesita mover el servicio de mensajería o si elimina un nodo de servidor que aloja del servicio de mensajería, primero debe moverlo a otro nodo.

El traslado del servicio de mensajería es un proceso sencillo de tres pasos:

- Eliminar la instancia original del servicio de mensajería.
- Añadir una nueva instancia del servicio de mensajería.
- Aplicar los cambios pendientes.

### Trasladar del servicio de mensajería

1. En TSM, en la pestaña Estado, verifique que todos los procesos están activos.
2. Haga clic en la pestaña Configuración.
3. En el nodo en el que va a eliminar el servicio de mensajería, desactive la casilla Servicio de mensajería.
    
    Esto activará el botón Cambios Pendientes , pero en Cambios pendientes aparecerá un error que le dirá que el servicio de mensajería (activemqserver) no está en ningún nodo. Hasta que no lo añada a otro nodo, no podrá aplicar los cambios pendientes.
4. Para el nodo al que está agregando el servicio de mensajería, seleccione la casilla Servicio de mensajería.
5. Haga clic en Cambios pendientes en la parte superior de la página.
6. Haga clic en Aplicar cambios y reiniciar y Confirmar para confirmar el reinicio de Tableau Server.

### Trasladar del servicio de mensajería

1. En el nodo inicial, abra una sesión de terminal.
2. Buscar el ID de nodo que quiere cambiar:
    
    `tsm topology list-nodes -v`
3. Quitar el servicio de mensajería de un nodo:
    
    tsm topology set-process -n <nodeID> -pr activemqserver -c 0
4. Añadir el servicio de mensajería a otro nodo:
    
    tsm topology set-process -n <nodeID> -pr activemqserver -c 1
5. Aplique los cambios de configuración:
    
    `tsm pending-changes apply`
    
    Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/es-es/cli_pending-changes.htm#pending-changes-apply).