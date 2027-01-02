---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35aa2764676d199704e7815aa533dd1836e31449a7ab40e0290b25f96476d218
title: Instalar el servidor de RMT mediante la línea de comandos.
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-admin-master-install-cli.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-admin-master-install-cli.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e1754ab2523210f0ee3c5c79df1848d5f64fdd2a37dc895ebaf374f3d7d5cf40
description: Install the RMT Server using the command line on Windows or Linux.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Instalar el servidor de RMT mediante la línea de comandos.

El servidor de Resource Monitoring Tool (servidor de RMT) aloja la aplicación web con la que los usuarios interactúan. También realiza gran parte del procesamiento en segundo plano para cotejar y supervisar los datos de los agentes. El servidor de RMT debe instalarse en hardware dedicado.

En este tema se describen los pasos que puede usar para instalar el servidor de RMT usando la línea de comandos. La instalación con la línea de comandos es compatible con los sistemas operativos Windows y Linux.

En un esfuerzo por alinearnos con los valores de igualdad de nuestra empresa, hemos cambiado la terminología no inclusiva siempre que sea posible. Debido a que el cambio de términos en ciertos lugares puede causar un cambio radical, mantenemos la terminología existente. Por lo tanto, puede seguir viendo los términos en los comandos y opciones de la CLI, las carpetas de instalación y los archivos de configuración y otras instancias. Para obtener más información, consulte [Acerca de la ayuda de Tableau](https://help.tableau.com/current/tableau/es-es/about-tableau-help.htm).

**Para instalar el servidor de RMT:**

1. **Instalar el servidor de RMT:**
    
    1. Descargue el instalador del servidor de RMT rpm o .deb y guárdelo en una ubicación a la que pueda acceder desde el equipo donde va a instalar el servidor de RMT.
    2. Inicie sesión en el equipo donde quiera instalar el servidor de RMT como usuario con acceso sudo.
    3. Ejecute el siguiente comando para instalar el servidor de RMT, donde <version> debe tener el formato versión principal-secundaria-mantenimiento:
        
        Para la distribución similar a RHEL incluyendo CentOS:
        
        `sudo yum install <pathtormtserverinstaller>/Tabrmt-Master-x86_64-<version>.rpm`
        
        Para distribuciones de Ubuntu:
        
        `sudo apt install ./<pathtormtserverinstaller>/Tabrmt-Master-amd_64-<version>.deb`
    
    Esto instala el paquete y los requisitos previos, incluidos RabbitMQ, Erlang y una base de datos PostgreSQL. La base de datos PostgreSQL se utiliza para almacenar datos de uso recopilados desde Tableau Server. A continuación, comenzará la instalación del servidor de RMT.
2. **Inicializar el servidor de RMT:**
    
    Debe aceptar explícitamente el Acuerdo de licencia de usuario final (EULA) al inicializar el servidor de RMT. También tiene la opción de especificar configuraciones no predeterminadas. Para inicializar el servidor de RMT con una configuración predeterminada, ejecute este comando:
    
    sudo /opt/tableau/tabrmt/master/install-scripts/initialize-rmt-master --accepteula
    
    El EULA se puede encontrar en la carpeta `/opt/tableau/tabrmt/master/docs`.
    
    A partir de la versión 2023.1, puede especificar una cuenta de ejecución personalizada para que la utilice RMT, así como otras opciones de configuración. De forma predeterminada, RMT crea y usa una cuenta llamada `rmt-master` para ejecutarse. Para especificar una cuenta de ejecución personalizada para que la utilice el servidor de RMT, incluya la opción `--unprivileged-user` cuando ejecuta el script de inicialización. Para obtener información sobre todos los switches disponibles para el script `initialize-rmt-master`, consulte [Opciones de script de inicialización del servidor de RMT](https://help.tableau.com/current/server-linux/es-es/rmt-install-init-server-opts.htm#RMTServerInitOpts).
3. **Configurar el servidor RMT:**
    1. Ejecute el comando siguiente como usuario `tabrmt-master`:
        
        `sudo su --login tabrmt-master`
        
        `rmtadmin master-setup [options]`
        
        Las opciones de configuración se pueden proporcionar a través del símbolo del sistema, un archivo de configuración. Si no proporciona las opciones, se aplicarán los valores predeterminados excepto la contraseña de administrador. El nombre de usuario del administrador se establecerá en admin y se le pedirá que proporcione la contraseña.
        
        Ejemplo de comando que incluye el parámetro de contraseña requerido:
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        En la tabla siguiente se enumeran las opciones necesarias y algunas de uso común para configurar el servidor de RMT. Para obtener una lista completa de las opciones de configuración, consulte [Utilidad de línea de comandos rmtadmin](https://help.tableau.com/current/server-linux/es-es/rmt-admin-cmdline.htm).
        
        **Nota:** La opción Require HTTPS garantiza comunicaciones seguras entre el servidor de RMT y los usuarios. Cuando necesite HTTPS para las comunicaciones, también debe seleccionar un modo para el certificado que se debe usar para estas comunicaciones. La siguiente tabla incluye las distintas opciones. Para obtener más información sobre estos modos y certificados, consulte [Requisitos y modo de certificado SSL](https://help.tableau.com/current/server-linux/es-es/rmt-admin-installation.htm#SSL-Linux)
        
        <table class="simple-table"><colgroup><col><col><col><col></colgroup><thead><tr><th>Opción</th><th>¿Obligatorio?</th><th><p>Predeterminado</p></th><th>Descripción</th></tr></thead><tbody><tr><td>admin-password</td><td><p>Sí</p><p>La contraseña se puede proporcionar en la línea de comandos o proporcionar un archivo con la contraseña que se va a utilizar. Si no se proporciona ninguna, se le pedirá que lo haga.</p></td><td>n/d</td><td>La contraseña del usuario administrador.</td></tr><tr><td>admin-password-file</td><td><p>No</p><p>La contraseña se puede proporcionar en la línea de comandos o proporcionar un archivo con la contraseña que se va a utilizar. Si no se proporciona ninguna, se le pedirá que lo haga.</p></td><td>n/d</td><td><p>El archivo donde se almacena la contraseña del usuario administrador.</p><p class="note"><b>Nota:</b> El usuario <code>tabrmt-master</code> debe tener acceso a este archivo.</p></td></tr><tr><td>admin-username</td><td>No</td><td>admin</td><td>El nombre de usuario del administrador.</td></tr><tr><td>http-port</td><td>No</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>No</td><td>Verdadero</td><td>Redirigir tráfico http a HTTPS.</td></tr><tr><td>https-certificate-mode</td><td>No</td><td><p><b>"Default"</b></p><p>Opciones disponibles:</p><p>Predeterminado</p><p>Local</p></td><td><p>El tipo de búsqueda de certificado que se va a realizar para el certificado HTTPS.</p><p><b>Predeterminado:</b> este modo utiliza el certificado autofirmado predeterminado proporcionado por el instalador.</p><p><b>Local:</b> permite especificar un certificado basado en archivos en la carpeta <i>/var/opt/tableau/tabrmt/master/config</i>.</p></td></tr><tr><td>https-certificate-local-name</td><td><p>No</p><p>Nota: Si no se especifica, <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> se instala con un certificado autofirmado y utilizará ese certificado para las comunicaciones HTTPS.</p></td><td>Nulo</td><td>El nombre del archivo de certificado HTTPS sin la extensión del archivo.</td></tr><tr><td>https-certificate-local-password</td><td>No</td><td>Nulo</td><td>La contraseña que se usará para el certificado HTTPS.</td></tr><tr><td>https-certificate-local-password-file</td><td>No</td><td>Nulo</td><td>La ruta de acceso al archivo que contiene la contraseña que se usará para el certificado HTTPS.</td></tr></tbody></table>
4. **Crear un entorno:**
    
    1. Ejecute el siguiente comando para crear un entorno:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        Configure el entorno usando las opciones disponibles para este comando. Estas son algunas opciones de configuración clave que se deben tener en cuenta:
        
        - La API de REST de Tableau Server y las configuraciones de Repositorio de Tableau Server se utilizan para comunicarse con Tableau Server. La configuración del Repositorio de Tableau Server es opcional, pero es uno de los mejores métodos para acceder a Tableau Server.
        - Tiene la opción de configurar una conexión cifrada segura cuando RMT se conecta al repositorio de Tableau Server. Para utilizar conexiones SSL entre RMT y la base de datos del repositorio de Tableau Server, Tableau Server debe configurarse para utilizar SSL. Para obtener más información, consulte [Configurar el SSL para la comunicación interna de Postgres](https://help.tableau.com/current/server-linux/es-es/ssl_config_postgres.htm).
        
        La siguiente tabla enumera algunas de las opciones comunes. Para obtener una lista completa de las opciones, consulte [Utilidad de línea de comandos rmtadmin](https://help.tableau.com/current/server-linux/es-es/rmt-admin-cmdline.htm).
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Opción</th><th>¿Obligatorio?</th><th>Predeterminado</th><th>Descripción</th></tr></thead><tbody><tr><td>--name</td><td>Sí</td><td>n/d</td><td>El nombre del entorno.</td></tr><tr><td>--gateway-url</td><td><p>Sí</p><p>&nbsp;</p></td><td>n/d</td><td><p>URL utilizada para acceder a la puerta de enlace de Tableau Server.</p></td></tr><tr><td>--version</td><td>Sí</td><td>n/d</td><td>Versión de Tableau Server que este entorno supervisará.</td></tr><tr><td>--api-username</td><td>No</td><td>Nulo</td><td>Nombre de usuario de la cuenta utilizada para conectarse a las API de Tableau Server. La cuenta de usuario debe ser un administrador de Tableau Server con acceso a todos los sitios de Tableau Server.</td></tr><tr><td>--api-password</td><td><p>No</p><p>(Si especifica el nombre de usuario de la API de Tableau, deberá proporcionar la contraseña o especificar la ruta del archivo y el archivo que tiene la contraseña).</p></td><td><p>Nulo</p></td><td><p>Contraseña de la cuenta de usuario de la API de Tableau Server utilizada para conectarse a las API de Tableau Server.</p></td></tr><tr><td>--api-password-file</td><td>No</td><td>Nulo</td><td>La ruta al archivo y el nombre del archivo que contiene la contraseña de la cuenta de usuario de la API de Tableau Server.</td></tr><tr><td>--repository-server</td><td>Sí</td><td><p>Nulo</p></td><td>Este es el nombre del servidor para la base de datos PostgreSQL que se instala con Tableau Server.</td></tr><tr><td>--repository-port</td><td>Sí</td><td>Nulo</td><td>El número de puerto de la base de datos del repositorio de Tableau Server.</td></tr><tr><td>--repository-username</td><td>Sí</td><td>Nulo</td><td><p>Nombre de usuario utilizado para conectarse a la base de datos PostgreSQL instalada con el repositorio de Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accede al repositorio de Tableau Server directamente por razones de rendimiento. Para hacerlo posible, el acceso al repositorio debe estar habilitado y debe establecerse una contraseña para el usuario <b>readonly</b> de la base de datos. Para obtener información detallada, consulte <a href="https://help.tableau.com/current/server-linux/es-es/perf_collect_server_repo.htm#Get" class="xref">Habilitar acceso al repositorio de Tableau Server</a>.</p></td></tr><tr><td>--repository-password</td><td>Sí</td><td>Nulo</td><td><p>Contraseña de la cuenta de usuario utilizada para conectarse a la base de datos PostgreSQL que se instala con Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accede al repositorio de Tableau Server directamente por razones de rendimiento. Para hacerlo posible, el acceso al repositorio debe estar habilitado y debe establecerse una contraseña para el usuario <b>readonly</b> de la base de datos. Para obtener información detallada, consulte <a href="https://help.tableau.com/current/server-linux/es-es/perf_collect_server_repo.htm#Get" class="xref">Habilitar acceso al repositorio de Tableau Server</a>.</p></td></tr><tr><td>--repository-password-file</td><td>No</td><td>Nulo</td><td>La ruta que incluye el nombre del archivo donde se usa la contraseña de la cuenta de usuario para conectarse a la base de datos PostgreSQL que está instalada con Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>No</p></td><td>Prefer</td><td><p>Modo SSL del repositorio de Tableau Server:</p><p><b>Prefer</b> SSL o <b>Require</b> SSL para configurar conexiones SSL al repositorio de Tableau.</p><p><b>Disable</b> para no utilizar nunca SSL para establecer conexiones con el repositorio de Tableau Server.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>No</p></td><td>Nulo</td><td>Puede elegir proporcionar la huella digital generada por Tableau Server o copiar el archivo <b>server.crt</b> en el equipo del servidor de Resource Monitoring Tool (servidor de RMT). Si decide copiar el archivo de certificado, no tiene que proporcionar la huella digital. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/ssl_config_direct_cx.htm" class="xref">Configurar la SSL de Postgres para permitir las conexiones directas desde los clientes</a>.</td></tr></tbody></table>
    2. Descargue el archivo de arranque en una ubicación a la que se pueda acceder desde los nodos de Tableau Server.
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`
5. **Paso opcional (solo si no se utiliza SSD):** Resource Monitoring Tool está optimizado para usar SSD de forma predeterminada. Si no está utilizando hardware SSD, ejecute el comando:
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize --no-ssd`

**Para instalar el servidor de RMT:**

1. **Ejecute el programa de instalación del servidor de RMT:**
    
    1. Descargue el instalador del servidor de RMT y guárdelo en una ubicación a la que pueda acceder desde el equipo donde va a instalar el servidor de RMT.
    2. Abra el símbolo del sistema como administrador.
    3. Vaya a la ubicación del instalador del servidor de RMT y ejecute el archivo .exe con el siguiente comando
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1`
        
        > [!TIP]
        > 
        > **Nota:** Utilice el modificador /silent o /quiet para ejecutar la instalación desatendida y sin mostrar ninguna interfaz de usuario ni mensajes.
        
        La ubicación de la carpeta de instalación suele ser: _C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\master_. Para proporcionar una ubicación de instalación diferente, ejecute el siguiente comando:
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1 InstallFolder="D:\Tableau Resource Monitoring Tool\master"`
        
        La lista completa de todas las propiedades y conmutadores del comando install se puede encontrar en [esta sección](#Windows-install-switches).
    
    Esto instala el paquete y los requisitos previos, incluidos RabbitMQ, Erlang y una base de datos PostgreSQL. La base de datos PostgreSQL se utiliza para almacenar datos de uso recopilados desde Tableau Server. A continuación, comenzará la instalación del servidor de RMT.
2. **Configurar el servidor RMT:**
    1. Ejecute el siguiente comando y proporcione las opciones:
        
        `rmtadmin master-setup [options]`
        
        Las opciones de configuración se pueden proporcionar a través del símbolo del sistema, un archivo de configuración. Si no proporciona las opciones, se aplicarán los valores predeterminados excepto la contraseña de administrador. El nombre de usuario del administrador se establecerá en admin y se le pedirá que proporcione la contraseña.
        
        Ejemplo de comando que incluye el parámetro de contraseña requerido:
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        En la tabla siguiente se enumeran las opciones necesarias y algunas de uso común para configurar el servidor de RMT. Para obtener una lista completa de las opciones de configuración, consulte [Utilidad de línea de comandos rmtadmin](https://help.tableau.com/current/server-linux/es-es/rmt-admin-cmdline.htm).
        
        **Nota:** La opción Require HTTPS garantiza comunicaciones seguras entre el servidor de RMT y los usuarios. Cuando necesite HTTPS para las comunicaciones, también debe seleccionar un modo para el certificado que se debe usar para estas comunicaciones. La siguiente tabla incluye las distintas opciones. Para obtener más información acerca de estos modos y certificados, consulte [Instalar Resource Monitoring Tool de Tableau](https://help.tableau.com/current/server-linux/es-es/rmt-admin-installation.htm#ssl-win).
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col></colgroup><thead><tr><th>Opción</th><th>¿Obligatorio?</th><th>Predeterminado</th><th>Descripción</th></tr></thead><tbody><tr><td>admin-password</td><td><p>Sí</p><p>La contraseña se puede proporcionar en la línea de comandos o proporcionar un archivo con la contraseña que se va a utilizar. Si no se proporciona ninguna, se le pedirá que lo haga.</p></td><td>n/d</td><td>La contraseña del usuario administrador.</td></tr><tr><td>admin-password-file</td><td><p>No</p><p>La contraseña se puede proporcionar en la línea de comandos o proporcionar un archivo con la contraseña que se va a utilizar. Si no se proporciona ninguna, se le pedirá que lo haga.</p></td><td>n/d</td><td>El archivo donde se almacena la contraseña del usuario administrador.</td></tr><tr><td>admin-username</td><td>No</td><td>admin</td><td>El nombre de usuario del administrador.</td></tr><tr><td>http-port</td><td>No</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>No</td><td>Verdadero</td><td>Redirigir tráfico http a HTTPS.</td></tr><tr><td>https-certificate-mode</td><td>No</td><td><p><b>Predeterminado </b></p><p>Opciones disponibles:</p><ul><li>Predeterminado</li><li>identidades</li><li>Local</li></ul></td><td><p>El tipo de búsqueda de certificado que se va a realizar para el certificado HTTPS.</p><p><b>Predeterminado:</b> este modo utiliza el certificado autofirmado predeterminado proporcionado por el instalador.</p><p><b>Almacenar:</b> permite introducir la huella digital de un certificado en el almacén de certificados de Windows.</p><p><b>Local:</b> permite especificar una carpeta de certificado basado en archivos <i>&lt;directorio de instalación&gt;\config</i>. La ubicación predeterminada del directorio de datos es: <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config</i>.</p></td></tr><tr><td>https-certificate-store-thumbprint</td><td>No</td><td>Nulo</td><td>El certificado HTTPS hash/thumbprint que se va a buscar en el modo de certificado 'store'.</td></tr><tr><td>https-certificate-local-name</td><td>No</td><td><p>Nulo</p><p>Nota: Si no se especifica, <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> se instala con un certificado autofirmado y utilizará ese certificado para las comunicaciones HTTPS.</p></td><td>El nombre del archivo de certificado HTTPS sin la extensión del archivo.</td></tr><tr><td>https-certificate-local-password</td><td>No</td><td>Nulo</td><td>La contraseña que se usará para el certificado HTTPS.</td></tr><tr><td>https-certificate-local-password-file</td><td>No</td><td>Nulo</td><td>La ruta de acceso al archivo que contiene la contraseña que se usará para el certificado HTTPS.</td></tr></tbody></table>
3. **Crear un entorno:**
    
    1. Ejecute el siguiente comando para crear un entorno:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        Configure el entorno usando las opciones disponibles para este comando. Estas son algunas opciones de configuración clave que se deben tener en cuenta:
        
        - La API de REST de Tableau Server y las configuraciones de Repositorio de Tableau Server se utilizan para comunicarse con Tableau Server. La configuración del Repositorio de Tableau Server es opcional, pero es uno de los mejores métodos para acceder a Tableau Server.
        - Tiene la opción de configurar una conexión cifrada segura cuando RMT se conecta al repositorio de Tableau Server. Para utilizar conexiones SSL entre RMT y la base de datos del repositorio de Tableau Server, Tableau Server debe configurarse para utilizar SSL. Para obtener más información, consulte [Configurar el SSL para la comunicación interna de Postgres](https://help.tableau.com/current/server-linux/es-es/ssl_config_postgres.htm).
        
        La siguiente tabla enumera algunas de las opciones comunes. Para obtener una lista completa de las opciones, consulte [Utilidad de línea de comandos rmtadmin](https://help.tableau.com/current/server-linux/es-es/rmt-admin-cmdline.htm).
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Opción</th><th>¿Obligatorio?</th><th>Predeterminado</th><th>Descripción</th></tr></thead><tbody><tr><td>--name</td><td>Sí</td><td>n/d</td><td>El nombre del entorno.</td></tr><tr><td>--gateway-url</td><td><p>Sí</p><p>&nbsp;</p></td><td>n/d</td><td><p>URL utilizada para acceder a la puerta de enlace de Tableau Server.</p></td></tr><tr><td>--version</td><td>Sí</td><td>n/d</td><td>Versión de Tableau Server que este entorno supervisará.</td></tr><tr><td>--api-username</td><td>No</td><td>Nulo</td><td>Nombre de usuario de la cuenta utilizada para conectarse a las API de Tableau Server. La cuenta de usuario debe ser un administrador de Tableau Server con acceso a todos los sitios de Tableau Server.</td></tr><tr><td>--api-password</td><td><p>No</p><p>(Si especifica el nombre de usuario de la API de Tableau, deberá proporcionar la contraseña o especificar la ruta del archivo y el archivo que tiene la contraseña).</p></td><td><p>Nulo</p></td><td><p>Contraseña de la cuenta de usuario de la API de Tableau Server utilizada para conectarse a las API de Tableau Server.</p></td></tr><tr><td>--api-password-file</td><td>No</td><td>Nulo</td><td>La ruta al archivo y el nombre del archivo que contiene la contraseña de la cuenta de usuario de la API de Tableau Server.</td></tr><tr><td>--repository-server</td><td>Sí</td><td><p>Nulo</p></td><td>Este es el nombre del servidor para la base de datos PostgreSQL que se instala con Tableau Server.</td></tr><tr><td>--repository-port</td><td>Sí</td><td>Nulo</td><td>El número de puerto de la base de datos del repositorio de Tableau Server.</td></tr><tr><td>--repository-username</td><td>Sí</td><td>Nulo</td><td><p>Nombre de usuario utilizado para conectarse a la base de datos PostgreSQL instalada con el repositorio de Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accede al repositorio de Tableau Server directamente por razones de rendimiento. Para hacerlo posible, el acceso al repositorio debe estar habilitado y debe establecerse una contraseña para el usuario <b>readonly</b> de la base de datos. Para obtener información detallada, consulte <a href="https://help.tableau.com/current/server-linux/es-es/perf_collect_server_repo.htm#Get" class="xref">Habilitar acceso al repositorio de Tableau Server</a>.</p></td></tr><tr><td>--repository-password</td><td>Sí</td><td>Nulo</td><td><p>Contraseña de la cuenta de usuario utilizada para conectarse a la base de datos PostgreSQL que se instala con Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accede al repositorio de Tableau Server directamente por razones de rendimiento. Para hacerlo posible, el acceso al repositorio debe estar habilitado y debe establecerse una contraseña para el usuario <b>readonly</b> de la base de datos. Para obtener información detallada, consulte <a href="https://help.tableau.com/current/server-linux/es-es/perf_collect_server_repo.htm#Get" class="xref">Habilitar acceso al repositorio de Tableau Server</a>.</p></td></tr><tr><td>--repository-password-file</td><td>No</td><td>Nulo</td><td>La ruta que incluye el nombre del archivo donde se usa la contraseña de la cuenta de usuario para conectarse a la base de datos PostgreSQL que está instalada con Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>No</p></td><td>Prefer</td><td><p>Modo SSL del repositorio de Tableau Server:</p><p><b>Prefer</b> SSL o <b>Require</b> SSL para configurar conexiones SSL al repositorio de Tableau.</p><p><b>Disable</b> para no utilizar nunca SSL para establecer conexiones con el repositorio de Tableau Server.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>No</p></td><td>Nulo</td><td>Puede elegir proporcionar la huella digital generada por Tableau Server o copiar el archivo <b>server.crt</b> en el equipo del servidor de Resource Monitoring Tool (servidor de RMT). Si decide copiar el archivo de certificado, no tiene que proporcionar la huella digital. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/ssl_config_direct_cx.htm" class="xref">Configurar la SSL de Postgres para permitir las conexiones directas desde los clientes</a>.</td></tr></tbody></table>
    2. Descargue el archivo de arranque en una ubicación a la que se pueda acceder desde los nodos de Tableau Server.
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`

### Propiedades y conmutadores de instalación de Windows

Conmutadores:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Modificador</th><th>Descripción</th><th>Comentarios</th></tr></thead><tbody><tr><td><code>/install | /uninstall</code></td><td>Ejecute el programa de instalación para instalar o desinstalar <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</td><td><p>La opción por defecto es instalar, que muestra la interfaz de usuario y todas las indicaciones. Si no se especifica ningún directorio mediante la propiedad InstallFolder en una instalación nueva, se utiliza la ruta predeterminada C<i>:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i> Si <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> ya está instalado, el programa de instalación usará la misma ubicación que la instalación actual.</p><p>Para eliminar por completo <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>, incluido el directorio de datos, use <code>/uninstall DELTEDATADIR=1</code></p></td></tr><tr><td><code>/passive</code></td><td>Ejecute la configuración con una interfaz de usuario mínima y sin indicaciones.</td><td>&nbsp;</td></tr><tr><td><code>/quiet | /silent</code></td><td>El archivo Setup se ejecuta en el modo desatendido y totalmente silencioso. No se muestran ni la interfaz web ni las indicaciones.</td><td>Utilice /quiet o /silent, no ambos.</td></tr><tr><td><code>/norestart</code></td><td>Se ejecuta el archivo Setup sin reiniciar Windows, incluso si es necesario reiniciar.</td><td>En algunos casos aislados, no se puede suprimir un reinicio, incluso cuando se utiliza esta opción. Esto es más probable cuando se omitió un reinicio del sistema anterior. Por ejemplo, si se omitió el reinicio durante la instalación de otro software.</td></tr><tr><td><code>/log &lt;log-file&gt;</code></td><td>Registra la información al archivo y la ruta especificados. De forma predeterminada, los archivos de registro se crean en una carpeta %TEMP% con un nombre similar a Tableau_Resource_Monitoring_Tool_&lt;código_de_versión&gt;.</td><td><p>Si no se especifica ninguna ubicación para el archivo, el archivo de registro se guarda en la carpeta TEMP: <i>C:\Users\&lt;nombre_de_usuario&gt;\AppData\Local\Temp</i>. Busque errores en este archivo de registro después de la instalación.</p><p>Por ejemplo: <code>&lt;Setup file&gt; /quiet /log="C:\Tableau\Logs\RmtInstall</code></p></td></tr></tbody></table>

Propiedades:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Propiedad</th><th>Descripción</th><th>Comentarios</th></tr></thead><tbody><tr><td><code>InstallFolder=&lt;path\to\installation\directory&gt;</code></td><td>Instalar en la ubicación de instalación no predeterminada especificada.</td><td><p>Especifica la ubicación para instalar RMT. Si no se usa, RMT se instala en esta ruta: <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>.</p><p>Ejemplo: <code>&lt;Setup file&gt; /silent InstallFolder="D:\Tableau\Tableau Resource Monitoring Tool\master"</code></p></td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Acepta el Acuerdo de licencia de usuario final (EULA). Se requiere para instalaciones silenciosas y pasivas en el nodo inicial y en los adicionales. 1 = "true", aceptar el EULA, 0 = "false", no aceptar el EULA.</td><td>Si no se incluye al utilizar /passive, /silent o /quiet, la configuración no se completa y no se avisa de ello. Si se incluye pero se establece en 0, la instalación se detendrá.</td></tr></tbody></table>

## ¿Quién puede hacer esto?

Para instalar Resource Monitoring Tool, debe tener todo lo siguiente:

**Windows**

- Permisos de administrador en el equipo en el que está instalando Resource Monitoring Tool.
- Rol en el sitio Administrador de Tableau Server.
- Cuenta de administrador en Resource Monitoring Tool.

Linux

- Acceso sudo completo para la cuenta de usuario que se utiliza para instalar el agente.
- Cuenta de administrador de la Resource Monitoring Tool

## Paso siguiente

[Instalar el agente usando la línea de comandos](https://help.tableau.com/current/server-linux/es-es/rmt-admin-agent-install-cli.htm)