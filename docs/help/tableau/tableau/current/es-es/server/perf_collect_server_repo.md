---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c4bef63ec420e513b7df27991faaf3f6dc96f49badabee3c276ea5a0bf10301
title: Recopilar datos con el repositorio de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/perf_collect_server_repo.md
canonical_url: https://help.tableau.com/current/server/es-es/perf_collect_server_repo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 667e01d2ac481f817461ff1557556b3d90bfac118ef8f3b26b79f958f3d9e27c
description: Collect performance data from the Tableau Server PostgreSQL repository.
---
[Saltar al contenido principal](#main-content)

# Recopilar datos con el repositorio de Tableau Server

El repositorio de Tableau Server es una base de datos de PostgreSQL que almacena datos de todas las interacciones de usuario, actualizaciones de extracciones, etc. Puede habilitar el acceso al repositorio y utilizar los datos para ayudarle a analizar y entender el rendimiento de Tableau Server.

**Importante:** No modifique directamente el repositorio. Si lo hace, podría dañar Tableau Server. Cualquier modificación del repositorio por parte del cliente hará que Tableau no pueda admitir su instalación.

¿Busca Tableau Server en Linux? Consulte [Recopilar datos con el repositorio de Tableau Server](https://help.tableau.com/current/server-linux/es-es/perf_collect_server_repo.htm)

Una vez habilitado el acceso al repositorio de Tableau Server, puede crear vistas con datos del repositorio. Las vistas que cree con estos datos suelen denominarse “vistas administrativas personalizadas”. Además de utilizarse para llevar a cabo la supervisión del rendimiento, estas vistas se pueden utilizar para efectuar un seguimiento de la actividad del usuario, de la actividad de un libro de trabajo, etc. Para obtener más información sobre el tipo de datos que puede utilizar para estas vistas, consulte [Creación de vistas administrativas personalizadas](https://help.tableau.com/current/server/es-es/adminview_postgres.htm) y [Acerca del Diccionario de datos de Tableau Server](https://help.tableau.com/current/server/es-es/data_dictionary.htm). Por otro lado, si solo le interesan los datos de rendimiento, puede utilizar las tablas de base de datos preseleccionadas en el libro de trabajo de rendimiento de muestra.

## Habilitar acceso al repositorio de Tableau Server

Puede usar Tableau Desktop para conectarse y consultar el repositorio de Tableau Server con dos usuarios predefinidos. El usuario `tableau` tiene acceso a varias vistas de base de datos que se pueden usar como parte de la creación de sus propios análisis de actividad de Tableau Server. El usuario denominado `readonly` tiene acceso a tablas de bases de datos adicionales que puede usar para crear vistas y realizar un análisis más detallado. Este es el usuario que recomendamos que utilice.

Antes de poder conectar con el repositorio, debe habilitar el acceso a la base de datos para el usuario `readonly`. Utilice el comando `tsm data-access repository-access enable` para habilitar el acceso al repositorio. Cuando habilita el acceso al repositorio, también crea una contraseña para el usuario `readonly`. Utilizará esta contraseña para acceder al repositorio. Es posible que también necesite abrir el puerto 8060 en el nodo del repositorio para poder conectarse a la base de datos.

1. Compruebe que el puerto 8060 está abierto en el equipo donde está instalado el repositorio. Esto es un requisito si se está conectando a distancia.
2. Habilite el acceso al repositorio y cree una contraseña para el usuario readonly:
    
    `tsm data-access repository-access enable --repository-username readonly --repository-password <PASSWORD>`
    
    Si su contraseña contiene caracteres especiales, deberá escribirla entre comillas dobles.
    
    Este comando reiniciará Tableau Server:
    
    **Nota:** Si más tarde decide que quiere deshabilitar el acceso remoto al repositorio de Tableau Server, utilice el comando `tsm data-access repository-access disable`. El comando deshabilita el acceso externo al repositorio, pero no deshabilita el acceso desde el host local. Para obtener más información, consulte [tsm data-access repository-access disable](https://help.tableau.com/current/server/es-es/cli_data-access.htm#repository-access-disable).

## Conectarse al repositorio de Tableau Server

En esta sección se describe cómo conectarse a un conjunto personalizado de tablas desde el repositorio de Tableau Server. Para obtener más información sobre las tablas a las que puede conectarse, consulte [Acerca del Diccionario de datos de Tableau Server](https://help.tableau.com/current/server/es-es/data_dictionary.htm).

1. En Tableau Desktop, seleccione Datos > Conectar a datos y seleccione PostgreSQL como la base de datos a la que va a conectarse.
    
    **Nota**: Es posible que deba instalar los controladores de bases de datos PostgreSQL. Puede descargar los controladores en [www.tableau.com/es-es/support/drivers](http://www.tableau.com/es-es/support/drivers).
2. En el cuadro de diálogo Conexión PostgreSQL, introduzca el nombre o URL para Tableau Server en el cuadro Servidor. Si tiene una instalación de servidor distribuida, escriba el nombre o la dirección IP del nodo en el que está hospedado el repositorio.
    
    Conéctese mediante el puerto que ha configurado para pgsql.port, el cual es 8060 de forma predeterminada.
3. Especifique `workgroup` como la base de datos a la que desea conectarse.
4. Conéctese mediante el usuario y la contraseña que ha especificado.
5. Haga clic en la opción **Requerir SSL** si ha configurado Tableau Server para que use SSL al conectarse al repositorio. Para obtener más información, consulte [Configurar la SSL de Postgres para permitir las conexiones directas desde los clientes](https://help.tableau.com/current/server/es-es/ssl_config_direct_cx.htm).
6. Haga clic en Conectar.
    
    ![Una pantalla de inicio de sesión de PostgreSQL con campos para servidor, puerto, base de datos, nombre de usuario y contraseña.](/tableau/current/es-es/server/es-es/Img/postgres_connection.png)
7. Seleccione una o más tablas a las que conectarse.
    
    El usuario `tableau` tiene acceso a todas las tablas que comienzan con un guion bajo o con `hist_`. Por ejemplo, puede conectarse a `_background_tasks` y `_datasources`. Las tablas `hist_` incluyen información acerca de los usuarios de servidores que no está presente actualmente en la vista [Acciones de un usuario concreto](https://help.tableau.com/current/server/es-es/adminview_user.htm). El usuario `readonly` tiene acceso a tablas adicionales que se pueden usar para consultar otra información acerca del uso del servidor.
    
    ![Una unión de fuentes de datos de dos fuentes de datos: tipos de eventos históricos y eventos históricos.](/tableau/current/es-es/server/es-es/Img/adminview_custom2.png)
8. Haga clic en Ir a la hoja de trabajo.

## Versión de PostgreSQL

Siga estos pasos para encontrar la versión de PostgreSQL utilizada por Tableau Server:

1. Inicie sesión en Tableau Server directamente o a través de una conexión remota.
2. Inicie el **Administrador de tareas**.
3. Haga clic en la pestaña **Detalles**.
4. Haga clic con el botón derecho en uno de los procesos postgres.exe y seleccione **Propiedades** para ver la versión de PostgreSQL instalada.

También puede conectarse a la base de datos del grupo de trabajo y emitir la siguiente consulta para obtener la versión: `select version()`

## Otros artículos de esta sección