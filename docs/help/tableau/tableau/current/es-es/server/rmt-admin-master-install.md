---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ad65e86f8431823859937272ad3c8d50bddd61f9d5a8c3077bbfdc90c07e03f
title: Instalar el servidor de RMT usando la interfaz web
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/rmt-admin-master-install.md
canonical_url: https://help.tableau.com/current/server/es-es/rmt-admin-master-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dcfca22939e640492955343b4bcb97955bd1b0eb51abec65fca1eec3ec39653d
description: Install the RMT Server using the web interface on Windows.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Instalar el servidor de RMT usando la interfaz web

El servidor de Resource Monitoring Tool (servidor RMT) aloja la aplicación web con la que los usuarios interactúan. También realiza gran parte del procesamiento en segundo plano para cotejar y supervisar los datos de los agentes. El servidor de RMT debe instalarse en hardware dedicado.

Actualmente, la instalación a través de la interfaz web solo se admite para instalaciones de Windows. Si desea instalar en Linux, consulte [Instalar el servidor de RMT mediante la línea de comandos.](https://help.tableau.com/current/server/es-es/rmt-admin-master-install-cli.htm).

**Nota**: A partir de la versión 2025.3.4, una actualización del instalador de Windows ha cambiado ligeramente el flujo de trabajo de instalación.

**Para instalar el servidor de RMT:**

Hay tres pasos principales para instalar el servidor RMT:

- Instalar el software del servidor
- Configurar el servidor RMT
- Crear un nuevo entorno

El proceso detallado se describe a continuación:

1. **Instalar el software del servidor:**
    1. Ejecute el programa de instalación del servidor de RMT.
    2. Tras leer el EULA, seleccione I agree to the license terms and conditions y haga clic en Install.
        
        **Nota:** Si planea realizar la instalación en una ubicación no predeterminada, utilice las pautas que se proporcionan en la sección [Instalación en una ubicación no predeterminada](#Installi). La ubicación predeterminada es: **C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\**.
    3. Si se abre el cuadro de diálogo Control de cuentas de usuario, haga clic en Yes para permitir que el instalador realice cambios.
    4. El instalador del servidor de RMT instalará, como primer paso, ciertos requisitos previos. Los requisitos previos incluyen RabbitMQ, Erlang y una base de datos PostgreSQL específica. La base de datos PostgreSQL se utiliza para almacenar datos de uso recopilados desde Tableau Server. A continuación, comenzará la instalación del servidor de RMT.
    5. Al final de la instalación, se abre una página web de **Server Configuration**.
2. **Configurar el servidor RMT:**
    1. La página ya debería rellenarse. Realice cualquier actualización de los valores si es necesario.
        
        **Nota:** Anote el **nombre del host**. La interfaz web utilizada para acceder al servidor de RMT utiliza este formato: _https://<hostname>_.
    2. De forma predeterminada, Resource Monitoring Tool usa un certificado autofirmado para las comunicaciones HTTPS con el servidor de RMT. Para aprovechar su propio certificado, reemplace el valor de la huella digital por el del certificado que desea usar. Marque la opción Require HTTPS si desea exigir comunicaciones HTTPS seguras.
        
        Marcar la opción Require HTTPS también requiere que elija un modo de certificado y que proporcione detalles adicionales si es necesario. Principalmente hay tres opciones:
        
        1. **Predeterminado:** este modo utiliza el certificado autofirmado predeterminado proporcionado por el instalador.
        2. **Local:** este modo le permite especificar un certificado basado en archivos en la carpeta Resource Monitoring Tool **/config**. Cuando se selecciona el modo **local**, el campo **Nombre del certificado** estará disponible. Las opciones enumeradas se corresponderán con los grupos de archivos de certificado ubicados en la carpeta **/config**.
        3. **Almacenar:** este modo le permite introducir la huella digital de un certificado en el almacén de certificados de Windows.
            
            El campo **Contraseña** solo se utilizará si el certificado seleccionado requiere una contraseña.
    3. Pruebe la configuración del servidor haciendo clic en **Test Server Configuration**.
        
        **Nota:** Si aparece el siguiente error, utilice las instrucciones que se proporcionan en el tema [Solucionar los errores de los certificados SSL](https://help.tableau.com/current/server/es-es/rmt-troubleshoot-ssl-certificate.htm):  
        _El certificado no incluye la clave privada accesible_
    4. La sección **Contraseña** le permite configurar los requisitos de contraseña que se aplicarán a las cuentas de usuario y a la cuenta de usuario administrativo que creará un poco más tarde.
    5. En la sección **Autenticación**, puede configurar el período de tiempo de espera para las sesiones. Si el usuario no accede a la sesión durante el período de tiempo de espera establecido, la sesión expirará y deberá volver a iniciar sesión. El valor predeterminado es de 240 minutos. También puede habilitar la opción **Expiración deslizante** para restablecer el período de tiempo de espera cuando se accede a una sesión dentro del período de tiempo de espera.
    6. Haga clic en Save and Restart Server.
        
        **Nota:** Si aparece el siguiente error, utilice las instrucciones que se proporcionan en el tema [Solucionar los errores de los certificados SSL](https://help.tableau.com/current/server/es-es/rmt-troubleshoot-ssl-certificate.htm):  
        _El certificado no incluye la clave privada accesible_
    7. Cuando el servidor se haya reiniciado, se le pedirá que cree un usuario y una contraseña administrativos.
    8. Después de iniciar sesión con las credenciales administrativas que acaba de crear en el paso anterior, en Resource Monitoring Tool verá un mensaje que indica que no se ha creado ningún entorno. Haga clic en **Add an environment** para configurar un nuevo entorno.
3. **Crear un nuevo entorno:**
    1. Crear un nuevo entorno: rellene los detalles del entorno, como el nombre de un identificador. La API de REST de Tableau Server y las configuraciones de Repositorio de Tableau Server se utilizan para comunicarse con Tableau Server. La configuración del Repositorio de Tableau Server es opcional, pero es uno de los mejores métodos para acceder a Tableau Server.
        
        Tiene la opción de configurar una conexión cifrada segura cuando RMT se conecta al repositorio de Tableau Server. Para utilizar conexiones SSL entre RMT y la base de datos del repositorio de Tableau Server, Tableau Server debe configurarse para utilizar SSL. Para obtener más información, consulte [Configurar el SSL para la comunicación interna de Postgres](https://help.tableau.com/current/server/es-es/ssl_config_postgres.htm).
    2. Configuración del repositorio de Tableau:
        
        En la sección Tableau Repository Configuration:
        
        1. En el cuadro desplegable SSL Mode, seleccione Prefer SSL o Require SSL para configurar las conexiones SSL al Repositorio de Tableau. Si selecciona Disable, SSL nunca se utilizará para realizar conexiones con el Repositorio de Tableau Server.
            
            En el modo Prefer SSL, el Resource Monitoring Tool usará SSL en el primer intento y, si se produce un error, posteriormente intenta una conexión no cifrada.
            
            En el modo Require SSL, si se produce un error en la conexión SSL, se producirá un error total en las conexiones al Repositorio de Tableau Server. En este caso, las conexiones de la API de REST de Tableau Server se utilizarán para comunicarse con Tableau Server.
        2. Puede elegir proporcionar la huella digital generada por Tableau Server o copiar el archivo **server.crt** en el equipo del servidor principal de Resource Monitoring Tool. Si decide copiar el archivo de certificado, no tiene que proporcionar la huella digital. Para obtener más información, consulte [Configurar la SSL de Postgres para permitir las conexiones directas desde los clientes](https://help.tableau.com/current/server/es-es/ssl_config_direct_cx.htm).
4. Haga clic en **Save**. Verá una nueva sección agregada a la página - **Agent Configuration**. Esta sección le permite descargar el archivo de arranque necesario para instalar y configurar agentes.
    
    > [!IMPORTANT]
    > 
    > **Nota:** Si realiza actualizaciones en las configuraciones de entorno, debe hacer clic en **Guardar** antes de descargar el archivo de arranque.
    
    ![Un formulario con campos para escribir la configuración del agente y del servidor de Tableau.](/tableau/current/es-es/server/es-es/Img/rmt-new-envrionment-agent-bootstrap.png)

## Instalación en una ubicación no predeterminada

### Servidor de RMT

Tableau recomienda usar _\\Tableau\\Tableau Resource Monitoring Tool_ como la ubicación para instalar el servidor de RMT. Ejemplo de ubicación no predeterminada: **D:\\Tableau\\Tableau Resource Monitoring Tool**.

**Para elegir una ubicación no predeterminada durante la instalación de la versión 2025.3.4 o posteriores, siga estos pasos:**

1. Ejecute el instalador del servidor de RMT.
2. En la página de bienvenida, seleccione **Opciones**.
3. En **Opciones de configuración**, en el campo **Instalar ubicación**, introduzca la ubicación.
4. Continúe con el paso 2 de la instalación como se describe en [Instalar el servidor de RMT usando la interfaz web](#InstallMaster).

**Para elegir una ubicación no predeterminada durante la instalación de versiones anteriores a 2025.3.4, siga estos pasos:**

1. Ejecute el instalador del servidor de RMT.
2. En la página del EULA, seleccione **Personalizar**.
3. En **Opciones de configuración**, en el campo **Instalar ubicación**, introduzca la ubicación.
4. Continúe con el paso 2 de la instalación como se describe en [Instalar el servidor de RMT usando la interfaz web](#InstallMaster).

## ¿Quién puede hacer esto?

Para instalar Resource Monitoring Tool, debe tener todo lo siguiente:

- Permisos de administrador en el equipo en el que está instalando Resource Monitoring Tool.
- Rol en el sitio Administrador de Tableau Server.
- Cuenta de administrador en Resource Monitoring Tool.

## Paso siguiente

[Instalar el agente usando la interfaz web](https://help.tableau.com/current/server/es-es/rmt-admin-agent-install.htm)