---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 685ed248c8ff673c63fe35fdff2444f7b97875e42890a3f7850322c1c9809323
title: Instalar TSM
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/setup.md
canonical_url: https://help.tableau.com/current/server/es-es/setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f79055323895fb8be700eac6d1d4b83e8adb74c394e599a44f1f02b919c8cf50
description: Install Tableau Services Manager (TSM) and Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Instalar TSM

En este tema se le guía por el proceso de instalación de Tableau Server Tableau Services Manager (TSM).

**Importante:** no instale una versión beta de Tableau Server en el entorno de producción. Tampoco debe restaurar una instalación de Tableau Server de producción con una copia de seguridad de una versión beta.

## Requisitos previos

Antes de continuar, revise el tema [Antes de instalar…](https://help.tableau.com/current/server/es-es/requ.htm).

## Ejecutar la configuración

Después de instalar el archivo de instalación de Tableau Server, siga las instrucciones a continuación para instalar el servidor.

**Importante:** no instale una versión beta de Tableau Server en el entorno de producción. Tampoco debe restaurar una instalación de Tableau Server de producción con una copia de seguridad de una versión beta.

1. Inicie sesión con un usuario que tenga acceso de administrador en el equipo donde desee instalar Tableau Server y haga doble clic en el archivo de instalación.
2. Siga las instrucciones en pantalla para finalizar la configuración e instalar la aplicación.
    
    ![Imagen de la configuración que le permite cambiar la ruta del archivo](/tableau/current/es-es/server/es-es/Img/tsm-install-path.png)
    
    La ruta de instalación predeterminada es `C:\Program Files\Tableau\Tableau Server\<version>`. El programa de instalación muestra la ruta de instalación sin la versión, así: `C:\Program Files\Tableau\Tableau Server`. Puede seleccionar otra ubicación, incluso otra unidad, ya sea navegando a una ruta nueva o escribiéndola. Tenga en cuenta que si navega a una ubicación, el programa de instalación adjunta `\Tableau Server` al final de la ruta. Puede quitar esto si no es el directorio que quiere usar.
    
    Si va a actualizar desde la versión 2018.1 o una anterior de Tableau Server y Tableau se ha instalado en una ubicación no predeterminada, debe especificar la ubicación de la versión actual. Los pasos para la actualización varían en función de la versión de destino y la ubicación de la instalación. Consulte [Descripción general de la actualización de Tableau Server](https://help.tableau.com/current/server/es-es/upgrade.htm) para obtener información sobre cómo elegir los pasos de actualización.
    
    **Nota:** Si se lo solicita Firewall de Windows Defender, haga clic en Permitir acceso. Es posible que tenga que realizar esta acción varias veces para completar la instalación.
3. Haga clic en Siguiente.
    
    ![Imagen de la configuración que le permite cambiar el tipo de instalación](/tableau/current/es-es/server/es-es/Img/tsm-install-type.png)
    
    En la página Tipo de instalación de Server, puede especificar si se está instalando el primer nodo de una instalación de Server o nodos adicionales en una instalación distribuida. No necesita cambiar esto desde el valor predeterminado (Crear nueva instalación de Tableau Server.) a menos que esté instalando un Tableau Server de varios nodos. Si está instalando un Tableau Server de varios nodos, consulte [Instalar y configurar nodos adicionales](https://help.tableau.com/current/server/es-es/install_additional_nodes.htm).
4. Haga clic en Siguiente.
    
    **Importante:** A partir de la versión 2025.1.0, esta pantalla ya no se muestra. El servicio ATR se utiliza de forma predeterminada. Si desea utilizar el servicio de licencias heredado, debe instalar Tableau Server desde la línea de comandos utilizando el alternador `ACTIVATIONSERVICE` para especificar la opción no predeterminada. Para obtener más información, consulte [Instalar modificadores y propiedades para Tableau Server](https://help.tableau.com/current/server/es-es/silent_installer_flags.htm)
    
    ![Imagen de la configuración que le permite cambiar el tipo de instalación](/tableau/current/es-es/server/es-es/Img/tsm-install-activation-type.png)
    
    En la página Tipo de activación del producto, seleccione si desea utilizar el servicio de autorización para ejecutar (ATR) de Tableau para activar Tableau Server (opción predeterminada) y, a continuación, haga clic en Instalar. Para obtener más información acerca del servicio de autorización para ejecutar (ATR) de Tableau, consulte [Activar Tableau Server mediante el servicio de autorización para ejecutar (ATR)](https://help.tableau.com/current/server/es-es/atr_service.htm).
5. Cuando finalice la instalación, haga clic en Terminar. La configuración abrirá la página web de configuración de TSM en el equipo en el que esté instalando Tableau Server.
    
    Si necesita compatibilidad de caracteres que no están en el conjunto Latin-1, instale los paquetes de idiomas de Windows mediante Panel de control > Configuración regional y de idioma. Los paquetes de idiomas se deben instalar en el servidor inicial y en todos los nodos adicionales.

### Instalar Tableau Server

1. Abra un símbolo del sistema como usuario con acceso de administrador en el equipo donde quiere instalar Tableau Server.
2. Descargue el programa de instalación desde la página [Descargas de Tableau Server](https://www.tableau.com/es-es/support/releases/server/).
3. Vaya al directorio donde copió el programa de instalación.
4. Ejecute el programa de instalación desde la línea de comandos usando las propiedades `/silent flag` (ejecutar sin supervisión y en silencio sin avisos de IU), `ACCEPTEULA` (aceptar el Acuerdo de licencia de usuario final), y `ACTIVATIONSERVICE` (usar el servidor ATR para activar Tableau Server ):
    
    TableauServer-64bit-<version>.exe /silent ACCEPTEULA=1 ACTIVATIONSERVICE="1"
    
    **Nota:** Hay varias opciones de instalación diferentes que puede especificar durante la instalación mediante la interfaz de línea de comandos, por ejemplo, puede cambiar las rutas de instalación y registro, o especificar el puerto del controlador de TSM. Para obtener una lista completa de los modificadores que puede especificar durante la instalación mediante la interfaz de línea de comandos, consulte [Instalar modificadores y propiedades para Tableau Server](https://help.tableau.com/current/server/es-es/silent_installer_flags.htm).
5. Cierre la ventana de comandos y abra una nueva. A continuación, confirme que TSM está instalado y en ejecución:
    
    tsm status -v
    
    El estado será `STOPPED` , pero los procesos específicos de TSM estarán en ejecución:
    
    node1: localhost
    Status: STOPPED
    'Tableau Server Coordination Service 0' is running.
    'Tableau Server Administration Agent 0' is running.
    'Tableau Server Administration Controller 0' is running.
    'Tableau Server License Manager 0' is running.
    'Tableau Server Client File Service 0' is running.

### Configurar Tableau Server para un proxy de reenvío

Si su organización utiliza una solución de proxy de reenvío para acceder a Internet, deberá configurar Tableau Server para poder utilizar el servidor proxy. Tableau Server debe tener acceso a Internet para poder utilizar las funcionalidades de asignación de datos y de asignación de licencias predeterminadas.

Se recomienda configurar Tableau Server para una solución de proxy de reenvío en este punto del proceso de instalación. Consulte [Configurar Tableau Server en Windows para que funcione con un proxy de reenvío](https://help.tableau.com/current/server/es-es/proxy.htm#Configure4-win-forward-proxy).

## Siguiente paso

- [Activar y registrar Tableau Server](https://help.tableau.com/current/server/es-es/activate.htm)