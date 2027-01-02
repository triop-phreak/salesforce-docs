---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23ed19fe09ad0a649286260a5f1fb673a1fa0bf2aec52c24e1741d080966b1d8
title: Actualizar Tableau Server con repositorio externo para utilizar una nueva versión principal de PostgreSQL
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_external_repo_upgrade_postgres.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_external_repo_upgrade_postgres.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac281ec2baea3ab825a7124296767a1b37afdcf2fbdc6a7ff3994d31e02ae175
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Actualizar Tableau Server con repositorio externo para utilizar una nueva versión principal de PostgreSQL

**Importante:** A partir de la versión 2026.3, Tableau Server instala servicios que requieren la extensión pgvector en la base de datos PostgreSQL (repositorio).Esto ya está instalado a partir de Tableau Server la versión 2026.2, pero si utiliza un repositorio externo, es posible que deba instalar y configurar la extensión pgvector por separado.Para obtener más información, consulte [Acerca de Tableau Server y la extensión pgvector en PostgreSQL](https://help.tableau.com/current/server-linux/es-es/server_repository_pgvector.htm).

Cuando se produce un cambio en el requisito de la versión principal de PostgreSQL para Tableau Server, hay algunas instrucciones específicas que debe seguir para asegurarse de que la actualización de Tableau Server se realiza correctamente. Por ejemplo, Tableau Server 2020.4 requiere que el repositorio utilice PostgreSQL versión 12. Se trata de un cambio de versión importante con respecto a PostgreSQL versión 9.x utilizado en versiones de Tableau Server anteriores a la 2020.4. Por lo tanto, si va a actualizar desde una versión anterior de Tableau Server a la versión 2020.4 o posterior, deberá seguir los pasos descritos en las secciones siguientes para completar la actualización.

Este tema también incluye la compatibilidad del producto entre PostgreSQL y Tableau Server.

## Antes de efectuar la actualización

No puede realizar una actualización in situ para actualizar la versión de PostgreSQL en la instancia de base de datos de PostgreSQL existente en la base de datos de Amazon RDS o Azure Database for PostgreSQL. En su lugar, debe crear una nueva instancia e indicar a Tableau Server la nueva instancia durante la actualización. Utilice la siguiente información para crear una nueva instancia y prepararse para la actualización:

1. Cree una nueva instancia de la instancia de base de datos PostgreSQL:
    1. [Crear una instancia de base de datos PostgreSQL en AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/es-es/server_external_repo_configure_RDS.htm)
    2. [Crear una instancia de PostgreSQL de Azure Database en Azure.](https://help.tableau.com/current/server-linux/es-es/server_external_repo_configure_Azure.htm).
    3. [Crear una instancia de PostgreSQL en Google Cloud](https://help.tableau.com/current/server-linux/es-es/server_external_repo_configure_gcp.htm)
    4. [Crear una base de datos de PostgreSQL como instalación independiente](https://help.tableau.com/current/server-linux/es-es/server_external_repo_configure_standalone.htm)
2. **No** se requieren conexiones SSL, pero se recomiendan. Si desea configurar conexiones SSL para las comunicaciones entre Tableau Server y el repositorio externo, haga lo siguiente:
    - **Amazon RDS:** consulte [Uso de SSL para cifrar una conexión a una instancia de la base de datos](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL).
    - **Azure Database:** consulte [Configurar la conectividad TLS para Azure Database for PostgreSQL](https://docs.microsoft.com/es-es/azure/postgresql/concepts-ssl-connection-security).
    - **Instancia de la nube de Google:** consulte [Configuración de certificados SSL/TLS](https://www.google.com/url?q=https://cloud.google.com/sql/docs/postgres/configure-ssl-instance&sa=D&source=docs&ust=1635271250769000&usg=AOvVaw3YRZJ0JQdXSkhNjdOxhuww)
    - **Instancia de PostgreSQL independiente:** consulte [Configurar SSL](https://help.tableau.com/current/server-linux/es-es/server_external_repo_configure_standalone.htm#configure-ssl).
3. Cree un archivo de configuración para la nueva instancia que creó en el paso 1.
    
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
        
        - **Amazon RDS:** use "rails" como nombre de usuario. Este es el usuario que especificó al crear la instancia de RDS.
            
            > [!IMPORTANT]
            > 
            > Debe utilizar "rails" como nombre de usuario maestro. Es necesario para que el repositorio externo funcione correctamente con Tableau Server.
        - **Azure Database, instancia de nube de Google e instancia independiente de PostgreSQL:** elija un nombre de usuario que cumpla sus requisitos. Se recomienda usar **postgres** como nombre de usuario administrador. Si elige utilizar un nombre de usuario diferente, asegúrese de que el nombre de usuario no comience por **pg** o **azure**. El nombre de usuario tampoco puede ser **rails**, **tblwgadmin**, **tableau**, **readonly** o **tbladminviews**.
    - **masterPassword:** esta es la misma contraseña que especificó al crear la instancia de la base de datos PostgreSQL.
    - **host:** este es el extremo de su instancia de base de datos PostgreSQL.
    - **port:** el puerto de la base de datos que especificó al crear la instancia de base de datos PostgreSQL. El puerto predeterminado para PostgreSQL es 5432.

## Actualización de Tableau Server

**Nota:** Si utiliza el repositorio externo de Tableau Server, debe actualizar Tableau Server mediante la opción de línea de comandos.

A continuación se muestran los pasos especializados sobre cómo especificar los parámetros del repositorio externo al ejecutar el script de actualización.

En [Actualización desde versiones anteriores](https://help.tableau.com/current/server-linux/es-es/sug_plan.htm) puede encontrar un tutorial completo sobre el proceso de actualización de Tableau Server

1. En Tableau Server, abra un símbolo del sistema como administrador.
    
    **Nota:** Debe abrir una nueva ventana de comandos porque el programa de instalación actualiza la ruta de acceso para la nueva instalación.
2. Navegue hasta la carpeta de scripts en la nueva instalación.
    
    El directorio predeterminado es:
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/`
3. Ejecute el script de actualización y especifique el archivo de configuración y el certificado SSL:
    
    `upgrade-tsm --external-repository-config-file=<json config file> --external-repository-cert-file=<SSL certificate file>`

## Compatibilidad de productos

En la tabla siguiente se muestra la versión de PostgreSQL compatible con Tableau Server. Utilice esta tabla para determinar la versión de PostgreSQL que se va a instalar para su repositorio externo.

  
**Compatibilidad con Amazon RDS:** el repositorio externo con Amazon RDS es compatible con Tableau Server 2019.3 y versiones posteriores.  
**Compatibilidad con Azure Database:** el repositorio externo con la instancia de Azure Database se admite con Tableau Server 2020.4 y versiones posteriores.

**Compatibilidad con la nube de Google:** el repositorio externo con instancia SQL de la nube de Google es compatible con Tableau Server 2021.4 y versiones posteriores.  
**Compatibilidad con instancias de PostgreSQL independientes:** el repositorio externo que utiliza una instalación independiente de la base de datos PostgreSQL es compatible con Tableau Server 2021.2 y versiones posteriores.

Compatibilidad con Google Cloud Platform: el repositorio externo que utiliza una instancia de PostgreSQL para Google Cloud Platform es compatible con Tableau Server 2021.4 y versiones posteriores.

**Nota:** La versión de compatibilidad máxima para cualquier versión de Tableau Server es la versión principal mínima o cualquier actualización secundaria.Por ejemplo, si la versión compatible mínima de PostgreSQL es 17.7, la versión compatible máxima es 17.x donde <x> es igual o superior a 7.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Versiones de Tableau Server</th><th>Versiones mínimas compatibles con PostgreSQL</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16<p>2025.1.7 - 2025.1.9</p></td><td>15.13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15.14</td></tr><tr><td>2025.3.6</td><td>15,16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17,7</td></tr></tbody></table>

Compatibilidad heredada

La siguiente tabla incluye dos columnas:

1. Versión de PostgreSQL incluida con Tableau Server, que es la versión que se instala con Tableau Server para repositorios locales.
2. Todas las versiones de PostgreSQL compatibles con el repositorio externo.

**Notas:**  
\- Para las versiones de PostgreSQL anteriores a la versión 10, los dos primeros dígitos indican la versión principal y la versión secundaria está representada por el último dígito. Por ejemplo, en la versión 9.4.1, 9.4 indica la versión principal y el .1 indica la versión secundaria.  
\- Para las versiones 10 o posteriores de PostgreSQL, el primer dígito indica la versión principal y la versión secundaria es la representada por el último dígito. Por ejemplo, en la versión 11.1, 11 es la versión principal y .1 es la versión secundaria.  
\- Una versión de PostgreSQL con una versión principal igual a la versión de Postgres (y una versión secundaria superior) incluida con Tableau Server siempre se puede usar con el repositorio externo, junto con cualquier versión anterior permitida.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr style="height: 35px;"><td>Versión de Tableau Server</td><td>Versión de PostgreSQL (incluida con Tableau Server)</td><td>Versiones de PostgreSQL alternativas compatibles con el repositorio externo</td></tr><tr><td>2019.3 - 2019.3.3</td><td>9.6.11</td><td><p>9.6.x, donde x es mayor que 11</p></td></tr><tr><td>2019.3.4 - 2019.3.10</td><td>9.6.15</td><td>9.6.x, donde x es mayor que 15</td></tr><tr><td>2019.3.11 - 2019.3.14</td><td>9.6.17</td><td>9.6.15, o 9.6.x, donde x es mayor que 17</td></tr><tr><td>2019.4 - 2019.4.1</td><td>9.6.14</td><td>9.6.x, donde x es mayor que 14</td></tr><tr><td>2019.4.2 - 2019.4.6</td><td>9.6.15</td><td>9.6.x, donde x es mayor que 15</td></tr><tr><td>2019.4.7 - 2019.4.13</td><td>9.6.17</td><td>9.6.15, o 9.6.x, donde x es mayor que 17</td></tr><tr><td>2020.1 - 2020.1.6</td><td>9.6.15</td><td>9.6.x, donde x es mayor que 15</td></tr><tr><td>2020.1.7 - 2020.3.2</td><td>9.6.17</td><td>9.6.15, o 9.6.x, donde x es mayor que 17</td></tr><tr><td>2020.4 - 2021.4</td><td>12.8</td><td><p>12.8, o 12.x, donde x es mayor que 8</p></td></tr><tr><td>2022.1 y posteriores</td><td>13.3</td><td>13.3 o 13.x, donde x es mayor que 3</td></tr></tbody></table>

## ¿Quién puede hacer esto?

Los administradores de Tableau Server pueden actualizar y configurar Tableau Server.