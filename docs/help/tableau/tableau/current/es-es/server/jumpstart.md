---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 90c206f6b4ebeea49329825415991ca037b7fdc3cb66090a31a467ef483d70d1
title: Instalación inicial
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/jumpstart.md
canonical_url: https://help.tableau.com/current/server/es-es/jumpstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36be6d64b692f9dc24cd1a054fd9f1d5ff3a87315ea48e9b8f34f756bf0c64ac
description: Perform a basic, quick-start installation of Tableau Server.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Instalación inicial

En este tema se indican todos los pasos necesarios para realizar una instalación básica que permita comenzar a usar Tableau Server rápidamente. El objetivo de la configuración que aquí se describe es instalar Tableau Server de la forma más rápida y sencilla. Utilice este procedimiento a modo de práctica, para probar la instalación, la administración y la experiencia de usuario de Tableau Server antes de la implementación real del servidor.

**Importante:** No utilice este procedimiento como un recurso independiente para implementar Tableau Server en un entorno de producción. Para implementar Tableau Server en un entorno de producción, consulte el contenido de [Instalar y configurar Tableau Server](https://help.tableau.com/current/server/es-es/install_config_top.htm).

Los procedimientos de este tema sirven para instalar una instancia de Tableau Server para Windows usando un almacén de identidades locales.

## Antes de empezar

Revise el tema, [Antes de instalar…](https://help.tableau.com/current/server/es-es/requ.htm). En este procedimiento se presupone que se ha instalado Windows en un hardware compatible y de acuerdo con los requisitos de entorno que se especifican en el tema correspondiente.

Tenga en cuenta que el equipo en el que se realice la instalación debe cumplir los requisitos mínimos de hardware que se indican en [Recomendaciones y requisitos de hardware mínimos para Tableau Server](https://help.tableau.com/current/server/es-es/server_hardware_min.htm). El programa de configuración no instalará Tableau Server en sistemas que no cumplan los requisitos mínimos de hardware.

## Paso 1: instalar Tableau Server e iniciar Tableau Services Manager

1. Haga doble clic en el archivo de instalación.
2. Siga las instrucciones en pantalla para finalizar la configuración e instalar la aplicación.
    
    ![Imagen de la configuración que le permite cambiar la ruta del archivo](/tableau/current/es-es/server/es-es/Img/tsm-install-path.png)
    
    La ruta de instalación predeterminada es `C:\Program Files\Tableau\Tableau Server`. Puede seleccionar otra ubicación, incluso otra unidad, ya sea navegando a una ruta nueva o escribiéndola.
    
    Si se lo solicita Firewall de Windows Defender, haga clic en Permitir acceso. Es posible que tenga que realizar esta acción varias veces para completar la instalación.
3. Haga clic en Siguiente.
    
    ![Imagen de la configuración que le permite cambiar el tipo de instalación](/tableau/current/es-es/server/es-es/Img/tsm-install-type.png)
    
    En la página Tipo de instalación de Server, puede especificar si se está instalando el primer nodo de una instalación de Server o nodos adicionales en una instalación distribuida. No necesita cambiar esto desde el valor predeterminado (Crear nueva instalación de Tableau Server.) a menos que esté instalando un Tableau Server de varios nodos. Si está instalando un Tableau Server de varios nodos, consulte [Instalar y configurar nodos adicionales](https://help.tableau.com/current/server/es-es/install_additional_nodes.htm).
4. Haga clic en Siguiente.
    
    ![Imagen de la configuración que le permite cambiar el tipo de instalación](/tableau/current/es-es/server/es-es/Img/tsm-install-activation-type.png)
    
    En la página Tipo de activación del producto, seleccione si desea utilizar el servicio de autorización para ejecutar (ATR) para activar Tableau Server y, a continuación, haga clic en Instalar.
5. Cuando finalice la instalación, haga clic en Terminar. La configuración abrirá la página web de configuración de TSM en el equipo en el que esté instalando Tableau Server.

## Paso 2: activar y registrar Tableau Server

Antes de que pueda configurar Tableau Server, debe activar una licencia y un registro. Para obtener más información, consulte [Activar y registrar Tableau Server](https://help.tableau.com/current/server/es-es/activate.htm).

1. [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server/es-es/sign_in_tsm.htm).
2. En la página **Activar**, escriba o pegue la clave de producto y haga clic en **Activar clave de producto**.
    
    Después de activar la clave de producto, aparece en **Claves de producto activadas**.
    
    ![Una pantalla de activación de Tableau Server, que incluye un campo para escribir la clave de licencia del producto de 20 caracteres.](/tableau/current/es-es/server/es-es/Img/install_01_activate.png)
3. Para activar otra clave de producto, introduzca la nueva clave de producto y, a continuación, haga clic en Activar clave de producto. Después de activar la clave de producto, aparece en Claves de producto activadas.
4. Cuando haya terminado de activar las claves de producto, haga clic en Siguiente.
    
    **Nota:** Si las claves de producto que ha activado no tienen la capacidad necesaria, como no tener suficientes núcleos o solo una clave de producto de rol Viewer, Tableau Services Manager muestra el cuadro de diálogo Licencias insuficientes aplicadas. Haga clic en Activar otra clave de producto para agregar otra clave de producto y aumentar la capacidad en la instalación de Tableau Server.
    
    ![Una notificación de que la activación de claves de producto para la implementación de Tableau Server es insuficiente.](/tableau/current/es-es/server/es-es/Img/install_01_insufficient_product_keys.png)
5. En la página Registro, escriba la información en los campos y haga clic en Registrarse.
    
    ![Paso de registro del asistente de activación de Tableau Server, con campos obligatorios para completar información de contacto, información de la empresa y detalles regionales.](/tableau/current/es-es/server/es-es/Img/install_02_register.png)

## Paso 3: configurar el almacén de identidades local

Debe configurar los ajustes de almacén de identidades. Este procedimiento simplifica la instalación configurando el almacén de identidades en autenticación local. Para más información sobre la personalización de estos valores predeterminados, consulte [Configurar los ajustes de nodo iniciales](https://help.tableau.com/current/server/es-es/config_general.htm).

![Un formulario de configuración con configuraciones de instalación personalizables.](/tableau/current/es-es/server/es-es/Img/config_setup_default_win.png)

Cuando haya configurado las opciones de esta página, haga clic en Inicializar.

El proceso de inicialización puede llevar bastante tiempo. Una vez que se haya completado la inicialización, se muestra esta página:

![Diálogo de inicialización exitosa completada.](/tableau/current/es-es/server/es-es/Img/config_setup_initialize_complete.png)

## Paso 4: añadir una cuenta de administrador

El paso final en la activación de Tableau Server es la adición de la cuenta de administrador inicial. El administrador tendrá todo el acceso al servidor incluida la capacidad de administrar usuarios, grupos y proyectos. Encontrará más detalles en [Añadir una cuenta de administrador](https://help.tableau.com/current/server/es-es/startup.htm).

Cuando Tableau Server haya terminado de inicializarse, el programa de instalación mostrará una página para crear el administrador de Tableau Server.

Especifique un nombre y una contraseña que desee usar para la cuenta de administración.

Si está realizando la instalación de forma remota, debe iniciar sesión en TSM en el equipo físico en el que se está instalando Tableau Server, o bien conectarse de forma remota al equipo y ejecutar el comando tabcmd [initialuser](https://help.tableau.com/current/server/es-es/tabcmd_cmd.htm#initialu) desde un shell.

Utilice la cuenta de administrador que ha creado en este paso para acceder a las páginas web de administración de Tableau Server. Consulte [Iniciar sesión en el área de administración de Tableau Server](https://help.tableau.com/current/server/es-es/sign_in_server_admin.htm).

## Paso 5: validar la instalación

Este paso es opcional, pero una buena forma de comprobar si Tableau Server está instalado y funciona correctamente es fijarse en las [Vistas administrativas](https://help.tableau.com/current/server/es-es/adminview.htm) incorporadas en Tableau Server.