---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2a49e596e008c7855a3cb270c678e36a149d68bb3b4d998bcf872169f37b700
title: Instalar el agente usando la línea de comandos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/rmt-admin-agent-install-cli.md
canonical_url: https://help.tableau.com/current/server/es-es/rmt-admin-agent-install-cli.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96ae0f7179292f152a52ac0ccb216c28284b952a7afeb0707d74b63a4ca5cb30
description: Install the Resource Monitoring Tool Agent using the command line.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Instalar el agente usando la línea de comandos

El agente es un proceso ligero que consume un mínimo de recursos del servidor y envía datos al servidor Resource Monitoring Tool (servidor de RMT). Instale el agente de Resource Monitoring Tool en cada uno de los nodos de Tableau Server. Para instalar y registrar un agente, descargue el archivo de configuración de arranque del agente y guárdelo en una ubicación accesible desde los nodos agente de Resource Monitoring Tool.

En este tema se describen los pasos que puede usar para instalar el agente de Resource Monitoring Tool usando la línea de comandos. La instalación con la línea de comandos es compatible con los sistemas operativos Windows y Linux.

En un esfuerzo por alinearnos con los valores de igualdad de nuestra empresa, hemos cambiado la terminología no inclusiva siempre que sea posible. Debido a que el cambio de términos en ciertos lugares puede causar un cambio radical, mantenemos la terminología existente. Por lo tanto, puede seguir viendo los términos en los comandos y opciones de la CLI, las carpetas de instalación y los archivos de configuración y otras instancias. Para obtener más información, consulte [Acerca de la ayuda de Tableau](https://help.tableau.com/current/tableau/es-es/about-tableau-help.htm).

## Antes de instalar

- Descargue el archivo de arranque y guárdelo en una ubicación a la que puedan acceder los nodos en los que va a instalar el agente de RMT. **Los archivos de arranque solo son válidos durante 24 horas después de la descarga. Deberá volver a generar el archivo de arranque si el que está utilizando tiene más de 24 horas.**
- El registro del agente deberá comunicarse tanto a través de un extremo https y RabbitMQ para completarse. Asegúrese de que ambos puertos 443 y 5672 estén abiertos para estas comunicaciones.

**Para instalar y configurar el agente:**

1. Descargue el archivo de arranque en una ubicación a la que se pueda acceder desde los nodos de Tableau Server.
    
    `rmtadmin bootstrap-file --env=<myenvironment> --filename<The absolute or relative path including the file name>`
2. Ejecute el programa de instalación del agente:
    1. Descargue el instalador del agente y guárdelo en una ubicación a la que pueda acceder desde los equipos de Tableau Server.
    2. Abra el símbolo del sistema como administrador.
    3. Vaya a la ubicación del instalador del agente y ejecute el archivo **.exe** con el siguiente comando:
        
        `Tabrmt-Agent-64bit-<version>.exe /silent ACCEPTEULA=1 RUN_AS_USER_CUSTOM=1 RUN_AS_USERNAME=<username> RUN_AS_PASSWORD=<password>`
        
        A partir de 2021.4, debe especificar una cuenta Ejecutar como usuario para el agente. Esta cuenta se usa para acceder a Tableau Server para recopilar información de supervisión.
        
        Para la cuenta Ejecutar como usuario, debe especificar la misma que usa actualmente como cuenta de usuario de Tableau Server. Si la información de la cuenta que proporciona no es la misma que la de Tableau Server, el agente no podrá recopilar los datos de supervisión en ese nodo.
        
        - Use RUN\_AS\_NETWORK\_SERVICE=1 si Tableau Server está configurado para usar la cuenta de servicio de red como Ejecutar como usuario.
        - Use RUN\_AS\_USER\_CUSTOM=1 si Tableau Server está configurado para usar un usuario personalizado. Use las mismas credenciales que indica para la cuenta de Tableau Server.
        
        La ubicación de la carpeta de instalación suele ser: _C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\agent_. Para proporcionar una ubicación de instalación diferente, ejecute el siguiente comando:
        
        `Tabrmt-Agent-64bit-<version>.exe/silent ACCEPTEULA=1 RUN_AS_USER_CUSTOM=1 RUN_AS_USERNAME=<username> RUN_AS_PASSWORD=<password> InstallFolder="D:\Tableau Resource Monitoring Tool\agent"`
        
        > [!TIP]
        > 
        > **Nota:** Utilice el modificador /silent o /quiet para ejecutar la instalación desatendida y sin mostrar ninguna interfaz de usuario ni mensajes.
3. Registre el agente:
    1. Ejecute el siguiente comando para registrar el agente:
        
        `rmtadmin register <bootstrap file path\file> --server-name=<Friendly name of machine> --server-description=<server description> --username <name of the RMT admin user> --password <password for the user account>`
        
        En la tabla siguiente se enumeran las opciones de configuración utilizadas para registrar el agente:
        
        <table style="width: 100%;" class="TableStyle-Basic-Border"><colgroup><col><col><col><col></colgroup><thead><tr><th>Opción</th><th>¿Obligatorio?</th><th><p>Predeterminado</p></th><th>Descripción</th></tr></thead><tbody><tr><td>--bootstrap file</td><td>Sí</td><td>&lt;none&gt;</td><td>La ubicación del archivo de arranque.</td></tr><tr><td>--username</td><td>Sí</td><td>&lt;none&gt;</td><td>Este suele ser el usuario administrador que creó durante la instalación del servidor de RMT.</td></tr><tr><td>--password</td><td>Sí</td><td>&lt;none&gt;</td><td>Esta es la contraseña de la cuenta de usuario.</td></tr><tr><td>--password-file</td><td><p>No</p><p>La contraseña se puede proporcionar en la línea de comandos o en un archivo que contenga la contraseña. Si no se proporciona ninguna, se le pedirá que lo haga.</p></td><td>&lt;none&gt;</td><td>Ruta que incluye el nombre del archivo donde se almacena la contraseña.</td></tr><tr><td>--server-name</td><td>No</td><td>Nombre de host del equipo</td><td>Nombre del equipo que tiene el agente instalado. Si no se proporciona ninguna opción, este campo se establecerá de forma predeterminada en el nombre de host del equipo.</td></tr><tr><td>--server-description</td><td>No</td><td>&lt;none&gt;</td><td>Descripción del equipo que tiene instalado el agente. Si no se proporciona ninguna opción, este campo permanecerá en blanco.</td></tr></tbody></table>
        
        ### Propiedades y conmutadores de instalación de Windows
        
        **Conmutadores:**
        
        | Modificador | Descripción | Comentarios |
        | --- | --- | --- |
        | `/passive` | Ejecute la configuración con una interfaz de usuario mínima y sin indicaciones. |   |
        | `/quiet | /silent` | El archivo Setup se ejecuta en el modo desatendido y totalmente silencioso. No se muestran ni la interfaz web ni las indicaciones. | Utilice /quiet o /silent, no ambos. |
        
        Propiedades:
        
        <table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Propiedad</th><th>Descripción</th><th>Comentarios</th></tr></thead><tbody><tr><td><code>InstallFolder=&lt;path\to\installation\directory&gt;</code></td><td>Instalar en la ubicación de instalación no predeterminada especificada.</td><td><p>Especifica la ubicación para instalar RMT. Si no se usa, RMT se instala en esta ruta: <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>.</p><p>Ejemplo: <code>&lt;Setup file&gt; /silent InstallFolder="D:\Tableau\Tableau Resource Monitoring Tool\agent"</code></p></td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Acepta el Acuerdo de licencia de usuario final (EULA). Se requiere para instalaciones silenciosas y pasivas en el nodo inicial y en los adicionales. 1 = "true", aceptar el EULA, 0 = "false", no aceptar el EULA.</td><td>Si no se incluye al utilizar /passive, /silent o /quiet, la configuración no se completa y no se avisa de ello. Si se incluye pero se establece en 0, la instalación se detendrá.</td></tr></tbody></table>

**Para instalar y configurar el agente:**

1. **Instalación:**
    1. Descargue el instalador .rpm o .deb del agente y guárdelo en una ubicación a la que pueda acceder desde el equipo donde va a instalar el agente.
    2. Ejecute el siguiente comando para instalar el agente, donde <versión> debe tener el formato versión principal-secundaria-mantenimiento:
        
        Para distribuciones similares a RHEL incluyendo CentOS:
        
        `sudo yum install Tabrmt-Agent-x86_64-<version>.rpm`
        
        Para Ubuntu:
        
        `sudo apt install Tabrmt-Agent-amd64-<version>.deb`
2. **Inicializar el agente RMT:**
    
    Debe aceptar explícitamente el Acuerdo de licencia de usuario final (EULA) cuando inicialice el agente RMT. También tiene la opción de especificar configuraciones no predeterminadas. Para inicializar el agente RMT con una configuración predeterminada, ejecute este comando:
    
    sudo /opt/tableau/tabrmt/agent/install-scripts/initialize-rmt-agent --accepteula
    
    El EULA se puede encontrar en la carpeta `/opt/tableau/tabrmt/agent/docs`.
    
    A partir de la versión 2023.1, puede especificar una cuenta de ejecución personalizada para que la utilice RMT, así como otras opciones de configuración. De forma predeterminada, RMT crea y usa una cuenta llamada `rmt-agent` para ejecutarse. Para especificar una cuenta de ejecución personalizada para que la utilice el agente RMT, incluya la opción `--unprivileged-user` cuando ejecuta el script de inicialización. Para obtener información sobre todos los switches disponibles para el script `initialize-rmt-agent`, consulte [Opciones del script de inicialización del agente RMT](https://help.tableau.com/current/server/es-es/rmt-install-init-agent-opts.htm#RMTServerInitOpts).
3. **Registro:**
    1. Cierre la sesión e inicie sesión como usuario _tabrmt-agent_ para que pueda ejecutar comandos rtmadmin, que siempre requieren que se ejecuten como usuario _tabrmt-agent._ Además, cuando vuelva a iniciar sesión, creará una nueva sesión en la que se hayan aplicado los cambios en los miembros del grupo.
        
        `sudo su --login tabrmt-agent`
    2. Ejecute el siguiente comando y proporcione la ruta de acceso donde se encuentra el archivo de arranque. Proporcione un nombre descriptivo y la descripción del nodo donde se está instalando el agente.
        
        `rmtadmin register <bootstrap file path\file> --server-name=<Friendly name of machine> --agent-description=<server description> --username=<name of the RMT admin user>`
        
        Se le pedirá la contraseña del usuario con permisos de administración en RTM.
        
        **Nota:** El usuario ejecuta los comandos `tabrmt-agent` de forma predeterminada desde el directorio de trabajo base: `/var/opt/tableau/tabrmt/agent`, por lo que debe especificar la ruta de archivo completa. Por ejemplo, si coloca el archivo de arranque en la carpeta `/var/opt/tableau/tabrmt/agent/bootstrap/`, tal y como se recomienda, la ruta del archivo sería `/var/opt/tableau/tabrmt/agent/bootstrap/<bootstrap_file_name>.json`
        
        En la tabla siguiente se enumeran las opciones de configuración utilizadas para registrar el agente:
        
        <table style="width: 100%;" class="TableStyle-Basic-Border"><colgroup><col><col><col><col></colgroup><thead><tr><th>Opción</th><th>¿Obligatorio?</th><th>Predeterminado</th><th>Descripción</th></tr></thead><tbody><tr><td>--bootstrap file</td><td>Sí</td><td>&lt;none&gt;</td><td>La ubicación del archivo de arranque.</td></tr><tr><td>--username</td><td>Sí</td><td>&lt;none&gt;</td><td>Este suele ser el usuario administrador que creó durante la instalación del servidor de RMT.</td></tr><tr><td>--password</td><td>Sí</td><td>&lt;none&gt;</td><td>Esta es la contraseña de la cuenta de usuario.</td></tr><tr><td>&nbsp;</td><td><p>No</p><p>La contraseña se puede proporcionar en la línea de comandos o en un archivo que contenga la contraseña. Si no se proporciona ninguna, se le pedirá que lo haga.</p></td><td>&lt;none&gt;</td><td>Ruta que incluye el nombre del archivo donde se almacena la contraseña.</td></tr><tr><td>--server-name</td><td>No</td><td>Nombre de host del equipo</td><td>Nombre del equipo que tiene el agente instalado. Si no se proporciona ninguna opción, este campo se establecerá de forma predeterminada en el nombre de host del equipo.</td></tr><tr><td>--server-description</td><td>No</td><td>&lt;none&gt;</td><td>Descripción del equipo que tiene instalado el agente. Si no se proporciona ninguna opción, este campo permanecerá en blanco.</td></tr></tbody></table>

### Instalación del agente en una versión de Tableau Server de varios nodos

Ejecute los pasos descritos anteriormente en cada uno de los nodos de Tableau Server. En la interfaz web del servidor de RMT debería poder ver todos los nodos donde está instalado el agente.

## ¿Quién puede hacer esto?

Para instalar Resource Monitoring Tool, debe tener todo lo siguiente:

**Windows:**

- Permisos de administrador en el equipo en el que está instalando Resource Monitoring Tool.
- Rol en el sitio Administrador de Tableau Server.

**Linux:**

- Acceso sudo completo para la cuenta de usuario que se utiliza para instalar el agente.

## Paso siguiente

[Configure Resource Monitoring Tool de Tableau](https://help.tableau.com/current/server/es-es/rmt-config-index-config.htm)