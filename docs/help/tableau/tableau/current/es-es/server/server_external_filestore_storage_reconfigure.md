---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4554c8aa82a0c1f6a557249f1ef97262b8506a5778e2122349576c971bc1c378
title: Reconfigurar el Almacén de archivos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/server_external_filestore_storage_reconfigure.md
canonical_url: https://help.tableau.com/current/server/es-es/server_external_filestore_storage_reconfigure.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea38d6413a2b325c74d75b2a418a0c5ed6085b7f49b574f188497f8eecafdbff
description: Reconfigure Tableau Server to use external or local File Store.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Reconfigurar el Almacén de archivos

Tableau Server puede configurarse con un almacén de archivos local o con un almacén de archivos externo. Este tema describe los pasos necesarios para reconfigurar Tableau Server:

- [Vuelva a configurar Tableau Server para usar el Almacén de archivos externo](#reconfigure-external). Esto llevará su almacén de archivos a un recurso compartido de la red.
- [Vuelva a configurar Tableau Server para que ejecute el Almacén de archivos de forma local](#reconfigure-local). Esto moverá su Almacén de archivos del almacenamiento externo a Tableau Server.
- [Configure Tableau Server para usar un almacenamiento diferente](#configure-new-storage). Un ejemplo de esto puede ser cuando el recurso compartido de la red actual está al final de su vida útil y necesita usar un nuevo recurso compartido de la red con nuevo hardware.

## Reconfigurar Tableau Server con el Almacén de archivos externo

### Requisitos previos

- Tableau Server versión 2020.1 o posterior.
- Debe tener una solución de recurso compartido de la red para utilizar un almacenamiento externo.
    
    Utilice recursos compartidos SMB para instalaciones de Windows.
    
    Consideraciones de red y almacenamiento: consulte [Consideraciones de rendimiento para el Almacén de archivos externo](https://help.tableau.com/current/server/es-es/server_external_filestore_performance.htm).
    
    Estimación del tamaño de almacenamiento: debe tener en cuenta la cantidad de almacenamiento necesaria para publicar y actualizar extracciones. Además, también debe tener en cuenta el tamaño de la copia de seguridad del repositorio, a menos que elija específicamente la opción de realizar la copia de seguridad del repositorio por separado, como se describe en el tema [Opción 2: Realizar una copia de seguridad independiente del repositorio](https://help.tableau.com/current/server/es-es/server_external_filestore_storage_backup_restore.htm#backup-repository-separately).
    
    - Extracciones:
        - Tenga en cuenta el número de extracciones que se publicarán en Tableau Server y el tamaño de cada extracción. Averigüe sus requisitos publicando varias extracciones en Tableau Server y comprobando el espacio en disco utilizado. Puede usar esta cantidad de espacio en disco para estimar cuántas extracciones se publicarán en Tableau Server a lo largo del tiempo y cómo aumentará el tamaño de cada extracción existente.
        - Tenga en cuenta el espacio requerido por el directorio temporal durante una actualización de extracción. El directorio temporal, que es la ubicación donde se almacena una extracción durante una actualización, podría requerir hasta tres veces el tamaño del archivo final de la extracción.
    - Copia de seguridad del repositorio:
        - Para obtener una estimación de los datos del repositorio, compruebe el tamaño del directorio `<data directory>/pgsql/data/base`.
        - Para obtener el tamaño exacto de los datos del repositorio, abra el archivo de copia de seguridad y utilice el tamaño del archivo `workgroup.pg_dump`.
- Tableau Server debe tener una licencia de Advanced Management activada.

### Paso 1: Actualizar Tableau Server

Actualice Tableau Server a la versión 2020.1 o posterior: [Actualización de Tableau Server (Windows)](https://help.tableau.com/current/server/es-es/sug_plan.htm). Si Tableau Server ya está en la versión 2020.1 o posterior, puede omitir este paso.

### Paso 2: Activar la licencia de Advanced Management

1. [Ver licencias de servidor](https://help.tableau.com/current/server/es-es/view_licenses.htm) para asegurarse de que tiene una licencia de Advanced Management activada en Tableau Server.
2. Si no tiene una Advanced Management en su Tableau Server, use el siguiente comando tsm para activar la licencia. Proporcione la clave de Advanced Management como su clave de producto:
    
    `tsm licenses activate -k <product key>`

### Paso 3: Configurar el Almacén de archivo para que utilice un almacenamiento externo

Una vez completada la actualización y verificadas las licencias, configure Tableau Server con el Almacén de archivos externo. Esto moverá cualquier dato existente de su almacén de archivos local al Almacenamiento externo de su elección.

1. Configure un recurso compartido de la red. En el Servidor de archivos:
    - Cree y comparta un directorio para alojar los archivos
    - En todos los nodos de Tableau Server, asigne el recurso compartido de la red o use una ruta UNC.
2. Cree un directorio de Tableau en su recurso compartido de la red y otorgue acceso completo a la cuenta del **Servicio de red**. Recomendamos llamar al directorio **"tableau"**.
    
    **Nota:**  
    \- La cuenta de servicio de red se puede utilizar para acceder a los recursos de los equipos remotos dentro del mismo dominio de Active Directory, pero se recomienda configurar una cuenta de dominio para la cuenta de servicio **Ejecutar como** para utilizarla en estos casos. Para obtener más información, consulte [Cuenta Ejecutar como servicio](https://help.tableau.com/current/server/es-es/runas.htm).  
    \- Los servicios que se ejecutan como la cuenta de servicio de red acceden a los recursos de la red utilizando las credenciales de la cuenta del equipo en el formato _<domain\_name>\\<computer\_name>$_.  
    Si utiliza Active Directory para administrar los permisos y el acceso a los usuarios, esta es una forma recomendada de administrar los permisos para el recurso compartido de red:  
    \- Crear un grupo de seguridad de Active Directory.  
    \- Agregar las cuentas de los equipos del clúster de Tableau junto con el **Usuario Ejecutar como** a este grupo.  
    \- Conceder acceso al grupo de seguridad en el recurso compartido de red. De esta manera, si necesita agregar o quitar un equipo del clúster, puede realizar el cambio en el grupo de seguridad.
3. Habilite la función de recurso compartido de la red mediante los siguientes comandos de tsm:
    
    tsm topology external-services storage enable --network-share \\\\hostname\\<network share>\\tableau\\
    
    El programa de instalación crea automáticamente la siguiente estructura de directorios y mueve los datos desde el Almacén de archivos local al almacenamiento externo. Los almacenes de archivos locales se desactivarán automáticamente durante este proceso.
    
    **Extracciones y revisiones de libros de trabajo:**
    
    _tableau\_data tabsvc/dataengine/extracts_
    
    _tableau\_data/tabsvc/dataengine/revisions_
    
    **Copias de seguridad de datos PostgreSQL:**
    
    _tableau\_data/tabsvc/repository\_backup_
    
    **Nota:** Este directorio se creará la primera vez que se cree una copia de seguridad.

## Volver a configurar Tableau Server para usar el Almacén de archivos local

1. Ejecute este comando para detener Tableau Server:
    
    `tsm stop`
2. Ejecute el siguiente comando para mover los datos del Almacén de archivos del almacenamiento externo Tableau Server:
    
    `tsm topology external-services storage disable –fsn <node1, node2>`
3. Ejecute este comando para iniciar Tableau Server:
    
    `tsm start`

En el caso de un clúster de Tableau Server, indique los nodos donde debe instalarse el Almacén de archivos. Los datos se copian al primer nodo especificado en el comando y luego se replican a los otros nodos.

**Nota:** Al mover el almacén de archivos de externo a local, asegúrese de que el proceso del motor de datos no esté instalado por sí mismo en un nodo independiente y se instale junto con uno de los servicios principales que incluyen el almacén de archivos, el servidor de aplicaciones (VizPortal), VizQL Server, el servidor de datos y el procesador en segundo plano.  
  
Normalmente, la instalación del motor de datos de Tableau Server se realiza automáticamente y se instala en los nodos que tienen uno o varios de los servicios principales. Sin embargo, al configurar Tableau Server para usar el almacenamiento externo, tendrá la capacidad de instalar manualmente el motor de datos en un nodo por sí mismo sin colocalizar con los procesos principales.  
  
Si actualmente tiene un proceso de motor de datos instalado en un nodo independiente, puede elegir instalar el almacén de archivos en ese nodo o quitar el motor de datos de ese nodo, antes de ejecutar el comando disable. Si instala el almacén de archivos en un nodo que actualmente no tiene instalado el motor de datos, el motor de datos se agregará automáticamente.  
  
Si tiene un nodo de solo motor de datos cuando ejecuta el comando disable, se producirá un error.

## Configure Tableau Server para usar un almacenamiento diferente externo

1. Configure el nuevo recurso compartido de red. En el Servidor de archivos:
    
    1. Cree y comparta un directorio para alojar los archivos.
    2. En todos los nodos de Tableau Server, asigne el recurso compartido de la red o use una ruta UNC.
2. Cree un directorio de Tableau en su recurso compartido de la red y otorgue acceso completo a la cuenta del **Servicio de red**. Recomendamos llamar al directorio **"tableau"**.
3. Ejecute este comando para detener Tableau Server:
    
    `tsm stop`
4. Ejecute el siguiente comando para configurar Tableau Server para utilizar el nuevo recurso compartido de red:
    
    tsm topology external-services storage switch-share --network-share \\\\<newshare>\\tableau
5. Ejecute este comando para iniciar Tableau Server:
    
    `tsm start`

## ¿Quién puede hacer esto?

Los administradores de Tableau Server pueden mover ubicaciones del almacén de archivos. Además, necesitará acceso al almacenamiento externo que se utiliza para el almacén de archivos externo.