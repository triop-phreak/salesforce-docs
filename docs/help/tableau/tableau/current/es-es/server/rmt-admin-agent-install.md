---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d688bc0801ad4b8c77128966f864d1e61e9f8692f355b8e03f80a5a0b918703
title: Instalar el agente usando la interfaz web
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/rmt-admin-agent-install.md
canonical_url: https://help.tableau.com/current/server/es-es/rmt-admin-agent-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f60fc77a69afbdd51c21f0330278588e978d6d0e7e5352a2ff881ed61e3203e
description: Install the Resource Monitoring Tool Agent using the web interface.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Instalar el agente usando la interfaz web

El agente es un proceso ligero que consume un mínimo de recursos del servidor y envía datos al servidor Resource Monitoring Tool (servidor de RMT). Instale el agente de Resource Monitoring Tool en cada uno de los nodos de Tableau Server. Para instalar y registrar un agente, descargue el archivo de configuración de arranque del agente y guárdelo en una ubicación accesible desde los nodos agente de Resource Monitoring Tool.

Actualmente, la instalación a través de la interfaz web solo se admite para instalaciones de Windows. Si desea instalar en Linux, consulte [Instalar el agente usando la línea de comandos](https://help.tableau.com/current/server/es-es/rmt-admin-agent-install-cli.htm).

**Nota**: A partir de la versión 2026.3.4, una actualización del instalador de Windows ha cambiado ligeramente el flujo de trabajo de instalación.

## Antes de instalar

- Descargue el archivo de arranque. **Los archivos de arranque solo son válidos durante 24 horas después de la descarga. Deberá volver a generar el archivo de arranque si el que está utilizando tiene más de 24 horas.**
- El registro del agente deberá comunicarse tanto a través de un extremo https y RabbitMQ para completarse. Asegúrese de que ambos puertos 443 y 5672 estén abiertos para estas comunicaciones.

## Pasos para descargar el archivo de arranque del agente

Siga estos pasos si aún no ha descargado el archivo de arranque desde el servidor de RMT.

1. Desde la interfaz web (_https://<hostname>_) del servidor de RMT, desde el menú Admin, seleccione Environments.
2. El archivo de arranque se puede descargar directamente desde la pestaña de información general del entorno en la página de inicio.
    
    **Nota:** Si no ha creado un entorno como parte de la configuración del servidor de RMT, siga los pasos 12 a 15 descritos en el tema [Instalar el servidor de RMT usando la interfaz web](https://help.tableau.com/current/server/es-es/rmt-admin-master-install.htm).
3. Guarde el archivo de configuración de arranque en una ubicación accesible desde los nodos de Tableau Server donde va a instalar el agente Resource Monitoring Tool.

## Pasos para instalar el agente

Actualmente, la instalación a través de la interfaz web solo se admite para instalaciones de Windows. Si desea instalar en Linux, consulte [Instalar el agente usando la línea de comandos](https://help.tableau.com/current/server/es-es/rmt-admin-agent-install-cli.htm).

**Para instalar el agente en cada uno de los nodos de Tableau Server:**

1. Ejecute el programa de instalación del agente.
2. Tras leer el EULA, seleccione I agree to the license terms and conditions y haga clic en Install.
    
    **Nota:** Si planea realizar la instalación en una ubicación no predeterminada, utilice las pautas que se proporcionan en la sección [Instalación en una ubicación no predeterminada](#Installi). La ubicación predeterminada es: **C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\**.
3. En el siguiente cuadro de diálogo, debe confirmar la cuenta Ejecutar como usuario para el agente.
    
    Haga clic en Yes para confirmar la cuenta predeterminada o en No para especificar una cuenta de usuario personalizada.
    
    **Importante:** Si la información de la cuenta que proporciona no es la misma que la de Tableau Server, el agente no podrá recopilar los datos de supervisión en ese nodo.
4. Si se abre el cuadro de diálogo Control de cuentas de usuario, haga clic en Yes para permitir que el instalador realice cambios.
5. Cuando el instalador finaliza, se abre una página web Agent Registration.
    
    > [!TIP]
    > 
    > **¡Sugerencia!** La página web puede tardar cierto tiempo en abrirse. Si la página web no se abre por alguna razón, utilice la siguiente URL en el equipo en que está realizando la instalación:
    
    http://localhost:9002/setup/register
6. Consulte la información en esta página sobre el tamaño del archivo de registro de Tableau Server, los datos históricos y las implicaciones. Una vez que pase al siguiente paso, ya no verá esta información.
    
    Una vez instalado y registrado el agente, Resource Monitoring Tool procesa los datos históricos relevantes de los registros de Tableau Server antes de mostrarlos. Si hay una gran cantidad de datos de registro históricos, puede llevar un tiempo procesar la información, lo que a su vez puede provocar un retraso en el procesamiento de los eventos más recientes en el servidor.
    
    Si le preocupa el retraso y no le importa carecer de información histórica, puede hacer lo siguiente para limpiar los archivos de registro de Tableau existentes:
    
    [Eliminar archivos innecesarios](https://help.tableau.com/current/server/es-es/maintenance_cleanup.htm) y considere el uso de [Instantáneas de archivos de registro (Archivar registros)](https://help.tableau.com/current/server/es-es/logs_archive.htm) antes de eliminar los archivos de registro.
    
    **Nota:** Datos de rendimiento como el uso de la CPU y el uso de la memoria no se recopilan utilizando datos de registro históricos y se recaban después de instalar y configurar el agente, de modo que la limpieza de los datos históricos no afecte a los datos de rendimiento.
7. Busque la ubicación del archivo de arranque que descargó del servidor de RMT. Haga clic en Import Bootstrap File. **Los archivos de arranque solo son válidos durante 24 horas después de la descarga. Deberá volver a generar el archivo de arranque si el que está utilizando tiene más de 24 horas.**
8. Una vez que la importación se haya completado correctamente, se muestra una página web para introducir la información del servidor. En el campo Tableau Server gateway URL, introduzca la URL que utiliza para acceder a Tableau Server.
    
    Estos son algunos ejemplos de aspecto de la URL:
    
    - https://MarketingServer/ (si conoce el nombre del servidor)
    - https://10.0.0.2/ (si conoce la dirección IP del servidor)
    - http://10.0.0.4/ (si su Tableau Server no está habilitado para usar SSL)
9. Escriba el nombre de usuario y la contraseña. Puede utilizar las credenciales de usuario administrador que creó cuando instaló el servidor de RMT. Este nombre de usuario y contraseña se utilizan para las comunicaciones entre el servidor RMT y el agente.
10. Haga clic en Test Tableau Server Connection para verificar que el agente es capaz de contactar con Tableau Server.
    
    Aparece un mensaje Success para confirmar que el agente puede conectarse a Tableau.
11. El campo RMT Server URL ya debería estar rellenado con la información del archivo de arranque. Esta es la URL de la página web utilizada para realizar tareas de administración, supervisar el rendimiento y completar otras tareas.
    
    Este es un ejemplo de la apariencia de la URL:
    
    - _https://<hostname>_)
12. Haga clic en Test RMT Server Connection para verificar que el agente es capaz de llegar al servidor de RMT de Resource Monitoring Tool.
    
    Aparece un mensaje Success para confirmar que la conexión con el servidor de RMT funciona.
13. El campo **RMT Server certificate thumbprint** ya debería estar rellenado con la información del archivo de arranque. El archivo de arranque que guardó debe contener esta información, así como la URL del servidor de RMT. Escriba el nombre de usuario y la contraseña del servidor de RMT. Este usuario debe tener el rol **Administración del servidor/entorno**.
    
    Haga clic en Get Registration Options.
    
    Se abre la página **Agent Registration - Message Queue**.
14. Haga clic en Test Message Queue Connection para verificar que la conexión con la cola de mensajes funciona.
    
    Aparece un mensaje Success si la conexión funciona.
    
    **Nota:** La opción Habilitar TLS de la sección Cola de mensajes le permite habilitar el cifrado cuando se transmiten datos entre el servidor de RMT y los agentes. Requiere una configuración adicional de RabbitMQ. Para obtener más información, consulte [Obtención de datos cifrados](https://help.tableau.com/current/server/es-es/rmt-admin-encrypted-data-collection.htm).
15. En la página final Registro del agente, la sección de entorno ya debería estar completa. Compruebe la información y agregue los detalles del nodo de Tableau Server.
16. Haga clic en Connect to Message Queue.
17. Haga clic en Register Agent para completar la instalación y la configuración del agente.
    
    Verá una opción para deshabilitar la interfaz web. Después del registro, la interfaz web ya no es necesaria para el agente y puede deshabilitarse si así lo desea. Si necesita volver a habilitar la interfaz web, utilice el siguiente comando:
    
    `rmtadmin set server.web.run true`
    
    Para obtener más información sobre los comandos de Resource Monitoring Tool, consulte [Utilidad de línea de comandos rmtadmin](https://help.tableau.com/current/server/es-es/rmt-admin-cmdline.htm).
18. Puede comprobar que el agente está conectado navegando a la interfaz web del servidor de RMT. En el menú Admin, seleccione **Environments** y, en detalles del entorno, puede ver el número de agentes que están conectados actualmente.

### Instalación del agente en una versión distribuida de Tableau Server

1. Siga los pasos descritos anteriormente para instalar el agente en el nodo inicial de Tableau Server para conectarse al servidor Resource Monitoring Tool.
2. En la sección **Server** de la página de registro final, marque la opción Primary Server.
3. En los nodos adicionales de Tableau Server, instale el agente utilizando el mismo archivo de arranque que utilizó para instalar el agente en el nodo inicial y siga los pasos descritos anteriormente.
4. En la sección **Entorno** de la página de registro final, seleccione el entorno que haya creado al instalar el agente en el nodo inicial.
5. En la sección **Server**, seleccione la opción **New Environment Server**. La opción Primary Server debe permanecer sin seleccionar.
6. El proceso de registro de agentes añade automáticamente este nodo a su entorno existente.

## Instalación en una ubicación no predeterminada

Tableau recomienda usar _\\Tableau\\Tableau Resource Monitoring Tool\\agent_ como la ubicación de los prerrequisitos. Ejemplo de ubicación no predeterminada: **D:\\Tableau\\Tableau Resource Monitoring Tool\\agent**.

**Para elegir una ubicación no predeterminada durante la instalación de la versión 2025.3.4 o posteriores, siga estos pasos:**

1. Ejecute el instalador del agente.
2. En la página de bienvenida, seleccione **Opciones**.
3. En **Opciones de configuración**, en el campo **Instalar ubicación**, introduzca la ubicación.
4. Continúe con el paso 2 de la instalación tal y como se describe en [Instalar el agente usando la interfaz web](#InstallAgent).

**Para elegir una ubicación no predeterminada durante la instalación de la versión 2025.3.3 o anteriores, siga estos pasos:**

1. Ejecute el instalador del agente.
2. En la página del EULA, seleccione **Personalizar**.
3. En **Opciones de configuración**, en el campo **Instalar ubicación**, introduzca la ubicación.
4. Continúe con el paso 2 de la instalación tal y como se describe en [Instalar el agente usando la interfaz web](#InstallAgent).

## ¿Quién puede hacer esto?

Para instalar Resource Monitoring Tool, debe tener todo lo siguiente:

- Permisos de administrador en el equipo en el que está instalando Resource Monitoring Tool.
- Rol en el sitio Administrador de Tableau Server.

## Siguientes pasos

[Configuración del servidor Resource Monitoring Tool](https://help.tableau.com/current/server/es-es/rmt-config-configGui.htm#post-install-config)