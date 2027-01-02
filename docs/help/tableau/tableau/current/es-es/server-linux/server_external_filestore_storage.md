---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32896a45feb4cb216137f1cb24076f5a02738d097aeb527e29e91c76c0c0b300
title: Almacén de archivos externo de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_external_filestore_storage.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_external_filestore_storage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3c104b697b31ae1c06b5fbc22ea9ed38bb0f3db071faae0a8778f4d87120fd8
description: Overview of Tableau Server External File Store for storing extracts on a network share.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Almacén de archivos externo de Tableau Server

Este tema proporciona una visión general del Almacén de archivos externo de Tableau Server.

El Almacén de archivos de Tableau Server almacena extracciones y revisiones de libros de trabajo. Normalmente, el Almacén de archivos de Tableau Server es un proceso incorporado de Tableau Server que se instala localmente en Tableau Server. A partir de Tableau Server 2020.1, puede configurar Tableau Server para que utilice un almacenamiento externo para almacenar los datos del Almacén de archivos. El almacenamiento externo debe ser un recurso compartido de la red: es un almacenamiento de archivos dedicado que permite que varios usuarios y dispositivos cliente heterogéneos recuperen datos de una capacidad de disco centralizada. Puede ser un bloque de mensajes de servidor (SMB) para Windows o un sistema de archivos de red (NFS) para instalaciones de Linux. Los usuarios de una red de área local (LAN) acceden al almacenamiento compartido a través de una conexión Ethernet estándar.

Con esta nueva funcionalidad, Tableau Server puede configurarse de dos maneras:

- Instalar un Almacén de archivos localmente, es decir, en los nodos de Tableau Server.
- Usar Almacén de archivos externo (a partir de 2020.1).

## ¿Por qué utilizar un Almacén de archivos externo?

El uso de almacenamiento externo tiene los siguientes beneficios clave sobre la instalación de un Almacén de archivos de forma local:

- **Ubicación centralizada:** Cuando el Almacén de archivos se instala localmente, los datos se deben replicar en múltiples nodos del Almacén de archivo, lo que consumirá el ancho de banda de la red. El traslado de los datos a una ubicación centralizada eliminará la necesidad de ejecutar el Almacén de archivos en varios nodos de un clúster de Tableau. De esta forma también se pueden reducir los requisitos de espacio de disco en un nodo individual y también el uso de ancho de banda de la red, ya que los datos no se replicarán en varios nodos.
- **Mejora del tiempo de copia de seguridad:** La tecnología de instantáneas de copia de seguridad son muy eficientes ya que, al utilizar la copia de seguridad instantánea de los datos de Tableau, se reduce significativamente la cantidad de tiempo que se necesita para hacer una copia de seguridad de Tableau.

## Administrar el almacenamiento de archivos externo

### Administración de licencias

Para configurar el almacén de archivos externo, debe tener capacidades de Advanced Management para Tableau Server. Para obtener más información, consulte [Acerca de Tableau Advanced Management en Tableau Server](https://help.tableau.com/current/server-linux/es-es/itm_intro.htm). Si no tiene capacidades de Advanced Management, verá el siguiente comportamiento:

- Si intenta configurar Tableau Server para que use un Almacén de archivos externo durante la instalación, verá un mensaje de error, pero podrá continuar la instalación y el Almacén de archivos externo del Tableau Server se instalará localmente.
- Si ya utiliza un Almacén de archivos externo y Advanced Management deja de estar disponible para su instalación, verá el siguiente comportamiento:
    - El servidor dará un error al reiniciarse.
    - No se podrán completar las copias de seguridad.
    - Si ya no tiene capacidades de Advanced Management, pero tiene una licencia válida de Tableau Server, puede migrar el Almacén de archivos externo a un Almacén de archivos local, para poner el servidor en funcionamiento de nuevo. Para obtener más información sobre cómo migrar de un repositorio externo a un repositorio local, consulte [Reconfigurar el Almacén de archivos](https://help.tableau.com/current/server-linux/es-es/server_external_filestore_storage_reconfigure.htm).

### Escenarios de migración admitidos

- Mover el Almacén de archivos instalado localmente en Tableau Server a un almacenamiento externo administrado (almacenamiento conectado a la red).
- Mover el Almacén de archivos desde el almacenamiento externo administrado a Tableau Server.

### Copia de seguridad y restauración

La copia de seguridad en Tableau Server con el Almacén de archivos externo es diferente a la que se crearía cuando el Almacén de archivos se instala localmente. Para obtener más información sobre cómo realizar una copia de seguridad y restaurar los datos en Tableau Server con un Almacén de archivos externo, consulte [Copia de seguridad y restauración con un Almacén de archivos externo](https://help.tableau.com/current/server-linux/es-es/server_external_filestore_storage_backup_restore.htm).

### Consideraciones de actualización

No es necesario realizar ningún paso especial al actualizar Tableau Server configurado con un almacén de archivos externo. Puede seguir el proceso de actualización normal.

### Consideraciones sobre la alta disponibilidad

Tableau Server no gestiona ni configura la disponibilidad del Almacén de archivos externo. Su almacenamiento administrado puede tener soluciones para admitir procesos de redundancia y alta disponibilidad.

## Topología

Cuando configure Tableau Server con el Almacén de archivos externo, ya no ejecutará el Almacén de archivos de forma local. La página de estado de Server indicará que el proceso de Almacenamiento de archivos está en un nodo externo.

Cuando el Almacenamiento de archivos se configura de forma externa a Tableau Server, el Motor de datos y el Almacenamiento de archivos ya no se ubican conjuntamente. Durante la configuración, el Motor de datos continuará instalándose automáticamente con otros procesos, tal y como se describe en [Motor de datos de Tableau Server](https://help.tableau.com/current/server-linux/es-es/data_engine2_intro.htm), excepto para el Almacén de archivos. Sin embargo, cuando tenga configurado Tableau Server con el Almacén de archivos externo, podrá instalar el Motor de datos en un nodo separado sin ningún otro proceso.

Cuando el Almacén de archivos se configura externamente, el Motor de datos accederá a los datos del Almacén de archivos (extracciones) en el sistema de almacenamiento a través de la red. Para asegurarse de que todo el sistema funciona según sus necesidades, hay algunos aspectos que debe tener en cuenta para su red y su sistema de almacenamiento. Para obtener más información, consulte [Consideraciones de rendimiento para el Almacén de archivos externo](https://help.tableau.com/current/server-linux/es-es/server_external_filestore_performance.htm).

**El siguiente diagrama es una versión resumida de la topología de Tableau Server con el Almacén de archivos externo.**

![Un diagrama de un clúster de Tableau Server con un equilibrador de carga externo, tres nodos con varios procesos de servidor y un nodo externo para almacenamiento de archivos.](/tableau/current/es-es/server-linux/es-es/Img/tableau-server-external-filestore-topology-summary.png)

**El siguiente diagrama es una versión detallada de la topología de Tableau Server con el Almacén de archivos externo y muestra todos los procesos instalados en cada nodo.**

![Un diagrama que muestra la arquitectura de una implementación de servidor Tableau.](/tableau/current/es-es/server-linux/es-es/Img/tableau-server-external-filestore-topology-detailed.png)

## Siguiente

[Instalar Tableau Server con el Almacén de archivos externo](https://help.tableau.com/current/server-linux/es-es/server_external_filestore_storage_new_install.htm)

## Otros artículos de esta sección