---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89c5cca5777f606ec80452294783a68cccec258ba270605e48f80d0efcdb203e
title: Instalar Tableau Server con el repositorio externo PostgreSQL
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_external_repo_new_install.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_external_repo_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e79a6b5b18c359470eb646db0dd0eb59190cc5792820ceeccb33869e355b29a6
description: Install Tableau Server with an external PostgreSQL repository.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Instalar Tableau Server con el repositorio externo PostgreSQL

Este tema describe cómo instalar y configurar Tableau Server de modo que use un servicio externo como repositorio.

## Antes de instalar

- Debe tener Advanced Management activado en su Tableau Server.Para obtener más información sobre Advanced Management, consulte [Acerca de Tableau Advanced Management en Tableau Server](https://help.tableau.com/current/server-linux/es-es/itm_intro.htm).
- Su entorno de Tableau Server debe implementarse de una de las siguientes maneras:
    
    - Servicios en la nube pública:
        - Servicios en la nube de AWS.Para obtener más información sobre las instalaciones del Tableau Server en AWS, consulte [Instalar Tableau Server en Amazon Web Services](https://help.tableau.com/current/server-linux/es-es/ts_aws_welcome.htm).
        - Servicios en la nube de Azure.Para obtener más información sobre la instalación de Tableau Server en Azure, consulte [Instalar Tableau Server en Microsoft Azure](https://help.tableau.com/current/server/es-es/ts_azure_welcome.htm).
        - Servicios en Google Cloud.Para obtener más información sobre las instalaciones del Tableau Server en Google Cloud, consulte [Instalar Tableau Server for Healthcare en Google Cloud Platform](https://help.tableau.com/current/server/es-es/ts_gcp_welcome.htm).
    - Local: Tableau Server se ejecuta en el hardware ubicado en su organización o empresa y no en una nube pública.
- Debe tener una instancia de base de datos PostgreSQL instalada y lista.También necesitará el extremo de su instancia de base de datos de PostgreSQL.
    
    - Tableau Server en **AWS**
        - Para una opción de servidor completamente administrado, con Amazon RDS, siga las instrucciones detalladas en [Crear una instancia de base de datos PostgreSQL en AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/es-es/server_external_repo_configure_RDS.htm).
        - Para una opción de servidor autoadministrado, use AWS EC2 y [Crear una base de datos de PostgreSQL como instalación independiente](https://help.tableau.com/current/server-linux/es-es/server_external_repo_configure_standalone.htm)
    - Tableau Server en **Azure:**
        - Para una opción de servidor completamente administrado, con Azure DB, consulte [Crear una instancia de PostgreSQL de Azure Database en Azure.](https://help.tableau.com/current/server-linux/es-es/server_external_repo_configure_Azure.htm).
        - Para una opción de servidor autoadministrado, use Azure VM y [Crear una base de datos de PostgreSQL como instalación independiente](https://help.tableau.com/current/server-linux/es-es/server_external_repo_configure_standalone.htm).
    - Tableau Server en **Google Cloud**:
        - Para una opción de servidor completamente administrado, con la instancia de PostgreSQL para Google Cloud, siga las instrucciones en [Crear una instancia de PostgreSQL en Google Cloud](https://help.tableau.com/current/server-linux/es-es/server_external_repo_configure_gcp.htm)
        - Para una opción de servidor autoadministrado, use Google Cloud VM y [Crear una base de datos de PostgreSQL como instalación independiente](https://help.tableau.com/current/server-linux/es-es/server_external_repo_configure_standalone.htm)
    - Si va a realizar la instalación de forma local, consulte [Crear una base de datos de PostgreSQL como instalación independiente](https://help.tableau.com/current/server-linux/es-es/server_external_repo_configure_standalone.htm)
- Descargue el certificado SSL:
    
    **No** se requieren conexiones seguras entre Tableau Server y el repositorio externo, pero se recomiendan.
    
    Si desea configurar conexiones SSL para las comunicaciones entre Tableau Server y el repositorio externo, haga lo siguiente:
    
    - Amazon RDS: consulte [Uso de SSL para cifrar una conexión a una instancia de la base de datos](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL).
    - Azure Database for PostgreSQL: consulte [Configurar la conectividad TLS para Azure Database for PostgreSQL](https://docs.microsoft.com/es-es/azure/postgresql/concepts-ssl-connection-security).
    - Base de datos de Google Cloud: consulte [Configuración de certificados SSL/TLS.](https://cloud.google.com/sql/docs/postgres/configure-ssl-instance#enforcing-ssl)
    - Base de datos PostgreSQL independiente: el certificado de CA que utilizó para configurar SSL para la base de datos debe copiarse en el nodo inicial de Tableau Server.Para obtener más información sobre cómo configurar SSL para su base de datos PostgreSQL, consulte [Configurar SSL](https://help.tableau.com/current/server-linux/es-es/server_external_repo_configure_standalone.htm#configure-ssl).

## Instalar y configurar Tableau Server

### Paso 1: crear un archivo de configuración

Cree un archivo json con los siguientes ajustes de configuración:

{
 "flavor":"<flavor name>",
 "masterUsername":"<admin user name>",
 "masterPassword":"<password>", 
 "host":"<instance host name>",
 "port":5432
}

- **flavor**: este es el tipo de servicio externo que va a utilizar para el repositorio de Tableau Server.
    
    - Amazon RDS: utilice "rds"
    - Azure Database: use "azure"
    - Base de datos de Google Cloud: use "gcp"
    - Base de datos PostgreSQL independiente: use "generic"
- **masterUsername:**
    
    - Amazon RDS: use "rails" como nombre de usuario.Este es el usuario que especificó al crear la instancia de RDS.
        
        > [!IMPORTANT]
        > 
        > Debe utilizar "rails" como nombre de usuario maestro.Es necesario para que el repositorio externo funcione correctamente con Tableau Server.
    - Azure Database, instancia de PostgreSQL para Google Cloud o instancia de PostgreSQL independiente: elija un nombre de usuario que cumpla sus requisitos.Se recomienda usar **postgres** como nombre de usuario administrador.Si elige utilizar un nombre de usuario diferente, asegúrese de que el nombre de usuario no comience por **pg** o **azure**.El nombre de usuario tampoco puede ser **rails**, **tblwgadmin**, **tableau**, **readonly** o **tbladminviews**.
- **masterPassword:** esta es la misma contraseña que especificó al crear la instancia de la base de datos PostgreSQL.
- **host:** este es el extremo de su instancia de base de datos PostgreSQL.
- **port:** el puerto de la base de datos que especificó al crear la instancia de base de datos PostgreSQL.

### Paso 2: instalar Tableau Server y configurar el repositorio externo

**utilizando TSM CLI:**

1. [Instalar e inicializar TSM](https://help.tableau.com/current/server-linux/es-es/setup.htm): siga las instrucciones de este "Utilizar la interfaz de línea de comandos de TSM" y complete los pasos 1-5, que ejecutan el programa de instalación e instalan TSM.
2. [Activar y registrar Tableau Server](https://help.tableau.com/current/server-linux/es-es/activate.htm): proporcione la clave del Tableau Server y la clave de Advanced Management en el paso de activación.Tendrá que ejecutar el siguiente comando dos veces, primero con la clave de producto de Tableau Server y luego con la clave de producto de Advanced Management:
    
    `tsm licenses activate -k <product key>`
3. [Configurar los ajustes de nodo iniciales](https://help.tableau.com/current/server-linux/es-es/config_general.htm): siga las instrucciones del tema "Utilizar la interfaz de línea de comandos de TSM" para configurar las opciones iniciales del nodo.
    
    > [!IMPORTANT]
    > 
    > ¡Importante!No ejecute el paso **Inicializar e Iniciar Tableau Server** cuando configure el nodo inicial.Después de completar otros pasos en el tema [Configurar los ajustes de nodo iniciales](https://help.tableau.com/current/server-linux/es-es/config_general.htm), vuelva a esta página y siga el resto de las instrucciones.
4. Configure Tableau Server para que use el repositorio externo mediante los siguientes comandos:

- Especifique la configuración del repositorio externo utilizando el archivo json que creó en el paso anterior:
    
    `tsm topology external-services repository enable -f <filename>.json -c <ssl certificate file>`
    
    El archivo json es el archivo que creó en el primer paso con los ajustes de configuración.
    
    **Nota:** El certificado SSL es necesario solo si utiliza conexiones cifradas entre Tableau Server y el repositorio externo.Si esto no es obligatorio para usted, debe especificar la opción --no-ssl.En este caso, el comando de tsm tendría este aspecto:  
    `tsm topology external-services repository enable -f <filename>.json --no-ssl`
- Aplique los cambios:
    
    `tsm pending-changes apply`

### Paso 3: completar la inicialización de tsm

Para inicializar e iniciar Tableau Server:

`tsm initialize --start-server --request-timeout 1800`

### Paso 4: completar la instalación

[Añadir una cuenta de administrador](https://help.tableau.com/current/server-linux/es-es/startup.htm) y complete la instalación.

## ¿Quién puede hacer esto?

Los administradores de Tableau Server pueden instalar y configurar Tableau Server.