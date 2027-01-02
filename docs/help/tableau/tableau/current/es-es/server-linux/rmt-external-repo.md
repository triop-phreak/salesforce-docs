---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ad7617449bf861aa0131e4f65d718d7c10f5da3fdaba4db3c5ba44f22e68862
title: Repositorio externo para Resource Monitoring Tool de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-external-repo.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-external-repo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3dec97dab71c68593cacf0ab8e2f889b3142e0cb5748f01f8062cd277f69f3f7
description: Configure an external PostgreSQL repository for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Repositorio externo para Resource Monitoring Tool de Tableau

Resource Monitoring Tool de Tableau usa una base de datos PostgreSQL como su repositorio para recopilar y almacenar datos de supervisión de Tableau Server que se usan para proporcionar información de rendimiento y uso. Esta base de datos es independiente de la base de datos de Tableau Server.

Antes de la versión 2022.3, este repositorio de PostgreSQL se instalaba automáticamente con el servidor RMT, en el mismo equipo que el servidor RMT y esta era la única opción disponible. A partir de la versión 2022.3, puede reconfigurar el servidor RMT para usar una base de datos PostgreSQL alojada externamente en lugar de la base de datos instalada localmente. Cuando el servidor RMT está configurado para usar una base de datos PostgreSQL alojada externamente, nos referimos a él como el repositorio externo.

La plataforma admitida para alojar el repositorio externo es una instancia de AWS RDS. El alojamiento externo de la base de datos del repositorio le permite administrar la disponibilidad, las copias de seguridad y la recuperación ante desastres del componente del repositorio del servidor RMT.

Con la adición de esta opción para configurar un repositorio externo, el servidor RMT se puede configurar de las siguientes maneras:

- **Continuar usando el repositorio instalado localmente:** Esto significa que la base de datos PostgreSQL que se instala automáticamente con RMT Server en el mismo equipo se usará como repositorio para RMT Server y no se realizarán más cambios en esta configuración.
- **Configure el servidor RMT para usar un repositorio externo:** esto significa que la base de datos PostgreSQL que usa RMT está alojada fuera del servidor RMT. Esto requiere realizar algunos cambios de configuración posteriores a la instalación. Actualmente, solo se admiten instancias de AWS RDS como plataforma de alojamiento para la base de datos de PostgreSQL.

Para configurar y administrar el repositorio externo, debe tener un buen conocimiento de la plataforma AWS RDS y la base de datos PostgreSQL. Le recomendamos que utilice la [documentación en el sitio de AWS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html) para obtener instrucciones relacionadas con la plataforma.

También necesitará saber cómo configurar y administrar la configuración del repositorio externo para Resource Monitoring Tool. Este tema le proporcionará esa información en las secciones a continuación.

## Nueva instalación de Resource Monitoring Tool

Las instrucciones detalladas en esta sección se aplican a una nueva instalación de Resource Monitoring Tool. Si tiene una implementación existente de RMT y desea pasar a una configuración de repositorio externo, consulte la sección [Instalación existente de Resource Monitoring Tool](#Migratin) de este tema.

Cuando instala RMT Server, automáticamente instala la base de datos del repositorio en el mismo equipo que RMT Server. El proceso para configurar el repositorio externo es una configuración posterior a la instalación en la que reconfigurará el servidor RMT para usar una base de datos PostgreSQL alojada externamente.

Use los siguientes pasos para instalar Resource Monitoring Tool y vuelva a configurar RMT Server para usar un repositorio externo:

1. **Cree el repositorio externo:** cree una instancia de RDS para alojar el repositorio externo con las siguientes recomendaciones.
    
    - **Especificaciones de instancia de PostgreSQL mínimas recomendadas:**
        
        - db.m6g.2xlarge (8 vcpu, 32 GiB RAM)
        - Almacenamiento SSD con 500 GB de espacio en disco
    - **Valores de configuración de la instancia:**
        - Procesos máximos de trabajador: Procesadores lógicos totales
        - Máximo de trabajadores por reunión: Mín. (Procesadores lógicos totales / 2, 4)
        - Trabajadores paralelos máximos: Procesadores lógicos totales
        - Máximo de trabajadores de mantenimiento en paralelo: Mín. (Procesadores lógicos totales / 2, 4)
        - Búferes compartidos: memoria total / 4
        - Tamaño de caché efectivo: 75 % de la memoria total
        - Memoria de trabajo de mantenimiento: Memoria total / 16 Linux, Max 2GB - 1MB en Windows
        - Wal Buffers: Derivado de Shared Buffers, probablemente alrededor de 16 MB
        - Memoria de trabajo: derivada de búferes compartidos y Máx. de trabajadores por reunión
    
    Para obtener información sobre cómo crear y conectarse a una instancia de base de datos de PostgreSQL en AWS, consulte [esta página en el sitio de documentación de AWS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.PostgreSQL.html).
2. **Instalar RMT:** siga las instrucciones [Instalar el servidor de RMT mediante la línea de comandos.](https://help.tableau.com/current/server-linux/es-es/rmt-admin-master-install-cli.htm) para instalar el servidor RMT, pero **omita los pasos para crear un entorno. Lo hará más tarde después de configurar RMT Server para usar el repositorio externo**. **Tenga en cuenta que esto instalará inicialmente una base de datos PostgreSQL local.**
3. **Pruebe la conexión con el repositorio externo:** pruebe la conexión con la nueva base de datos mediante psql, una herramienta administrativa de PostgreSQL que se instala con el servidor RMT;
    
    - Navegue a la carpeta 'bin' del directorio de instalación de PostgreSQL instalado localmente.
        
        `/var/opt/tableau/tabrmt/prerequisites/postgresql<version number>/bin`
    - Ejecute el siguiente comando para probar la conexión. Sustituya su propio valor a continuación por **aws\_rds\_servername** y proporcione la contraseña de PostgreSQL que creó en AWS cuando se le solicite.
        
        `psql -h <aws_rds_servername> -p 5432 -d postgres -U postgres`
        
        Si recibe un error en este punto y no puede conectarse correctamente, revise los valores de los parámetros en el comando con los valores de la consola de AWS RDS.
    - Una vez que la conexión se haya establecido con éxito, puede cerrar la sesión de psql con el siguiente comando:
        
        `\q`
4. Ejecute `rmtadmin master-setup` **para configurar RMT Server para usar el repositorio externo**. Utilice los siguientes ejemplos de comandos y edite el comando para reflejar su ruta de instalación de Resource Monitoring Tool, nombre de instancia de AWS RDS, número de puerto y contraseña de usuario administrador de RDS PostgreSQL:
    
    - Vaya al directorio de instalación del servidor RMT Resource Monitoring Tool:
        
        `sudo /var/opt/tableau/tabrmt/master`
    - Ejecute el comando para configurar el repositorio externo:
        
        `rmtadmin master-setup --db-config=external --db-server=<aws_rds_servername> --db-database=<aws_rds_database_name> --db-port=5432 --db-admin-username=postgres --db-admin-password=<postgres_user_password>`
5. Ahora **cree un entorno** y descargue el archivo de arranque:
    
    - Ejecute el siguiente comando para crear un entorno:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
    - Descargue el archivo de arranque para registrar agentes:
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`
        
        Los pasos se describen con todo detalle aquí: [Instalar el servidor de RMT mediante la línea de comandos.](https://help.tableau.com/current/server-linux/es-es/rmt-admin-master-install-cli.htm).
6. Siga las instrucciones [Instalar el agente usando la línea de comandos](https://help.tableau.com/current/server-linux/es-es/rmt-admin-agent-install-cli.htm) para instalar y registrar agentes en los nodos de Tableau Server.

## Instalación existente de Resource Monitoring Tool

En esta versión, para configurar un repositorio externo, básicamente tendrá que comenzar con una nueva instalación de Resource Monitoring Tool de Tableau utilizando los pasos descritos en la [sección anterior](#New).

## Practicas recomendadas sobre la actualización

Estos son los pasos generales que debe seguir si desea actualizar Tableau Resource Monitoring Tool y migrar a un repositorio externo al mismo tiempo:

**Migración con recreación ambiental:**

1. [Actualice el servidor RMT y todos los agentes](https://help.tableau.com/current/server-linux/es-es/rmt-admin-upgrade.htm) a 2022.3 o posterior.
2. Los pasos del 2 al 4 son muy similares a los pasos que seguiría para realizar una nueva instalación; consulte [Nueva instalación de Resource Monitoring Tool](#New) más arriba. Esto implica principalmente:
    - Crear una instancia de base de datos de AWS PostgreSQL.
    - Configure el servidor RMT para usar el repositorio externo.
    - Recrear entornos y volver a registrar a todos los Agentes.
3. Volver a configurar cualquier configuración personalizada.

**Nota:** Perderá datos históricos y también tendrá que reconfigurar cualquier configuración personalizada.

### Actualización cuando la nueva versión de RMT requiere una versión principal de actualización de PostgreSQL

Cuando hay un cambio en el requisito de la versión principal de PostgreSQL para Resource Monitoring Tool, se recomienda actualizar la versión de PostgreSQL del repositorio externo antes de actualizar Resource Monitoring Tool. Se proporcionan más detalles a continuación. Para ver si debe actualizar la versión de PostgreSQL de su repositorio externo, consulte la [tabla de compatibilidad de productos](#product-compat).

Use los siguientes pasos para actualizar RMT y la instancia de RDS cuando se requiera una actualización de la versión principal de PostgreSQL

1. Realice una copia de seguridad de su instancia de RDS. La necesitará en caso de que necesite revertir la actualización. Para obtener más información, consulte el tema [Copia de seguridad y restauración de una instancia de base de datos de Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_CommonTasks.BackupRestore.htm) en el sitio de AWS.
2. Realice una copia del archivo de configuración en el directorio Resource Monitoring Tool. El archivo de configuración se encuentra en:
    
    `/var/opt/tableau/tabrmt/master/config.json`
3. Actualice la instancia de RDS a la nueva versión de PostgreSQL Para obtener más información, consulte el tema [Actualización del motor de base de datos de PostgreSQL para Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.PostgreSQL.html) en el sitio de AWS.
4. Actualice el servidor de RMT. Si la actualización, incluida la migración de la base de datos, se completa correctamente, continúe con el siguiente paso. Si la actualización falla, consulte las instrucciones de esta sección sobre cómo recuperar y revertir la actualización.
5. Actualice todos los agentes en los nodos de Tableau Server a la nueva versión de RMT. Para obtener más información, consulte [Actualización de Resource Monitoring Tool](https://help.tableau.com/current/server-linux/es-es/rmt-admin-upgrade.htm).

#### Recuperación de una actualización fallida

1. Desinstale el servidor RMT actualizado.
2. Restaure la instancia de AWS RDS a la versión anterior a la actualización. Para obtener más información, consulte el tema [Copia de seguridad y restauración de una instancia de base de datos de Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_CommonTasks.BackupRestore.htm) en el sitio de AWS.
3. Reemplace el archivo de configuración del que realizó una copia de seguridad antes de la actualización en la siguiente ubicación. Es posible que deba crear esta carpeta, ya que podría haberse eliminado durante la desinstalación:
    
    `/var/opt/tableau/tabrmt/master/config.json`
4. Instale el servidor RMT que instala un repositorio local.
5. Configure el servidor RMT para usar el repositorio externo:
    
    `rmtadmin master-setup --db-config=external --db-server=<aws_rds_servername> --db-database=<aws_rds_database_name> --db-port=5432 --db-admin-username=postgres --db-admin-password=<postgres_user_password>`

### Compatibilidad de versiones de RMT y PostgreSQL

Esta tabla enumera la versión RMT 2022.3 y posteriores únicamente, ya que el repositorio externo solo está disponible a partir de la versión 2022.3 y posteriores.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td>Versión de RMT</td><td>Versión de PostgreSQL enviada con RMT</td><td>Versión de PostgreSQL compatible para repositorio externo</td></tr><tr><td>2022.3 - 2024.2</td><td>13.7</td><td>13.7</td></tr><tr><td>2025.0 - 2025.3.2</td><td>15.6</td><td>15.6</td></tr><tr><td>2025.3.3 - 2026.x</td><td>15.14</td><td>15.14</td></tr></tbody></table>

## ¿Quién puede hacer esto?

Para instalar Resource Monitoring Tool, debe tener todo lo siguiente:

- Cuenta de usuario con acceso sudo completo.
- Rol en el sitio Administrador de Tableau Server.
- Cuenta de administrador en Resource Monitoring Tool.