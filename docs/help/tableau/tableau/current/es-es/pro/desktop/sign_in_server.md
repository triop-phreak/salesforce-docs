---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53d8775600227bf0d5c4a91e69a6fad56db87b10ced820a4c6e37616a2875e97
title: Iniciar sesión en Tableau Server u Online
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/sign_in_server.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/sign_in_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4249ef64e85a083fc6c5363ff0919b8cb10f5cbe724091beb734c1053c5d0c2c
description: Sign in to Tableau Server or Tableau Cloud from Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Iniciar sesión en Tableau Server o Tableau Cloud desde Tableau Desktop

Para acceder al contenido de Tableau Server o Tableau Cloud, debe iniciar sesión.

**Nota:** No puede utilizar Tableau Desktop Free Edition para iniciar sesión en Tableau Server o Tableau Cloud.Para obtener más información sobre Free Edition, consulte [Comparación de funcionalidades de Tableau Desktop Public Edition, Free Edition y Professional Edition](https://help.tableau.com/current/pro/desktop/es-es/desktop_comparison.htm "Enlace al tema de ayuda sobre las ediciones de escritorio").

## Iniciar sesión desde Tableau Desktop

> [!TIP]
> 
> **Consejo**: El menú **Servidor** se aplica tanto a Tableau Cloud como a Tableau Server.

### Iniciar sesión en Tableau Cloud desde Tableau Desktop

1. En Tableau Desktop, seleccione **Servidor** > **Iniciar sesión**.Haga clic en **Tableau Cloud** en la esquina inferior izquierda.
    
    ![Una ventana de inicio de sesión de Tableau Server con campos para la dirección del servidor, el nombre de usuario y la contraseña.El menú desplegable Conexión rápida está abierto y la dirección del servidor está resaltada.](/tableau/current/es-es/pro/desktop/es-es/Img/online_quickconnect.png)
2. Si el sitio está configurado para usar la autenticación de Tableau, escriba el nombre de usuario (la dirección de correo electrónico) y la contraseña que usa para Tableau Cloud y haga clic en Iniciar sesión.
    
    Si la autenticación de factor múltiple (MFA) está habilitada con la autenticación de Tableau, se le solicitará que verifique su identidad mediante la verificación que seleccionó durante el proceso de registro de MFA.Después de verificar su identidad, se le redirige a su sitio.
    
    **Notas:** 
    
    - Si inicia sesión en Tableau Cloud o se registra en MFA por primera vez, consulte [Registrarse para la autenticación multifactor](https://help.tableau.com/current/online/es-es/to_signin.htm#mfa_register_user) .
    - Debe ejecutar Tableau Desktop 2021.1 o una versión posterior para usar MFA con la autenticación de Tableau.
    - No se puede iniciar sesión en Tableau Cloud Manager (TCM) desde Tableau Desktop.
3. Si tiene acceso a varios sitios, seleccione el que desee usar.
    
    ![Una página de inicio de sesión de Tableau Cloud con un nombre de usuario, un menú desplegable para la selección del sitio y un botón de inicio de sesión.](/tableau/current/es-es/pro/desktop/es-es/Img/online_signin.png)

### Iniciar sesión en Tableau Server desde Tableau Desktop

1. En Tableau Desktop, seleccione Servidor > Iniciar sesión.Escriba el nombre o la dirección de su Tableau Server y, a continuación, haga clic en Conectar.
    
    ![Ventana de inicio de sesión de Tableau Server con un campo de dirección de servidor, un botón de conexión y un botón de cancelación](/tableau/current/es-es/pro/desktop/es-es/Img/desktopserversignin.png)
2. Realice una de las siguientes acciones, que depende de si Tableau Server está configurado para [grupos de identidad](https://help.tableau.com/current/server-linux/es-es/identity_pools.htm):
    
    - Escriba su nombre de usuario y contraseña, y haga clic en Iniciar sesión.Si tiene acceso a varios sitios, seleccione el que desee usar.También puede escribir el nombre del sitio y buscarlo.
        
        ![La pantalla de inicio de sesión de Tableau con campos para nombre de usuario y contraseña.](/tableau/current/es-es/pro/desktop/es-es/Img/idpools_no_landing_page.png)
    - En la página de inicio de Tableau Server, seleccione la opción de inicio de sesión que corresponda, indique su nombre de usuario y contraseña, y luego haga clic en Iniciar sesión.
        
        ![La página de inicio de sesión de Tableau con opciones separadas para que los contratistas generales y consultores inicien sesión.](/tableau/current/es-es/pro/desktop/es-es/Img/idpools_landing_page.png)

## Mantener Tableau Desktop automáticamente conectado a Tableau Cloud o Tableau Server

Cuando se conecta a Tableau Cloud o Tableau Server, Tableau Desktop mantiene la sesión iniciada entre sesiones si no cierra la sesión.La próxima vez que inicie Tableau Desktop, iniciará sesión automáticamente en la conexión más reciente.Puede cambiar fácilmente a otras conexiones de sitio y servidor disponibles.

Puede ver el servidor y el sitio en los que ha iniciado sesión, así como su función en dos lugares:

- En el menú **Servidor** se muestra el servidor y el sitio en los que ha iniciado sesión.Cerrar sesión (nombre de usuario) muestra la identidad con la que ha iniciado sesión.
    
    ![Un menú de Tableau Server que muestra opciones para abrir un libro de trabajo, publicar datos, cerrar sesión y más.El menú también muestra el estado de inicio de sesión actual del usuario.](/tableau/current/es-es/pro/desktop/es-es/Img/qs_connecteddesktop_2.png)
- La barra de estado también ofrece esta información.Sitúe el cursor sobre el nombre de usuario para ver el servidor y el sitio actuales.

### Cambiar de servidores y de sitios

Para cambiar de servidor, en el menú Servidor, haga clic en Iniciar sesión en otro servidor y escriba el nombre de servidor y las credenciales de inicio de sesión.

Si tiene acceso a varios sitios, en el menú Servidor, haga clic en Iniciar sesión en otro sitio.Esta opción solo está disponible para sitios de Tableau Server.

![Una ventana muestra un usuario que inició sesión en un servidor de Tableau y ofrece las opciones de iniciar sesión en otro servidor o cerrar sesión.](/tableau/current/es-es/pro/desktop/es-es/Img/qs_connecteddesktop_3.png)

### Cerrar sesión o borrar todas las conexiones guardadas

Cuando inicia sesión en un servidor y un sitio, Tableau Desktop almacena sus credenciales en un token seguro que recuerda su conexión.Cuando este token está implementado, se puede acceder directamente al servidor sin tener que iniciar sesión.

Haga clic en Servidor > Cerrar sesión para borrar las credenciales de inicio de sesión de la conexión actual.Para eliminar todas sus conexiones de servidor existentes, haga clic en Ayuda > Configuración y rendimiento > Borrar inicios de sesión en servidor guardados.

![Un menú que muestra opciones para borrar los inicios de sesión del servidor guardados y deshabilitar las actualizaciones automáticas del producto.](/tableau/current/es-es/pro/desktop/es-es/Img/qs_connecteddesktop_4.png)

Si quiere que nunca se guarden los inicios de sesión de servidor, un administrador de Tableau Server puede cambiar los ajustes del servidor para impedir el acceso de los clientes conectados.Tenga en cuenta que esta configuración también afecta a otros clientes de Tableau, como Tableau Mobile.Para obtener más información, consulte [Autenticación para dispositivos conectados](https://help.tableau.com/current/server/es-es/help.htm#devices_connected_credentials.htm) en la ayuda de Tableau Server.

### Solución de problemas

#### Error El certificado del servidor no es de confianza

Al iniciar sesión en Tableau Cloud desde Tableau Desktop con las credenciales de Tableau (TableauID), puede producirse el siguiente error:

“_El certificado del servidor no es de confianza”._

Este problema puede ocurrir cuando la red local no está configurada para permitir el acceso a los dominios de Tableau Cloud necesarios.Para resolver este problema, póngase en contacto con el administrador de su sitio para configurar la red de manera que permita los dominios necesarios para el acceso al navegador de Tableau Cloud.Para ver una lista completa de los dominios, consulte [Direcciones, proxies y puertos necesarios](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_proxy.htm) en la Guía de implementación de Tableau Desktop y Tableau Prep.

## Cambiar cuentas de usuario desde Tableau Desktop (solo autenticación Kerberos)

Si su organización utiliza Tableau Desktop con autenticación Kerberos y no funciona, se le pedirá que proporcione un nombre de usuario y una contraseña.Para iniciar sesión como un usuario distinto para realizar pruebas, siga estos pasos:

1. En el menú Servidor, seleccione Cambiar usuario.
    
    ![Menú de Tableau Server con la opción Cambiar usuario resaltada.](/tableau/current/es-es/pro/desktop/es-es/Img/examples_tableauserver5.png)
2. En el cuadro de diálogo Iniciar sesión de Tableau Server, facilite el nuevo nombre de usuario y la contraseña.

Para iniciar sesión luego usando sus credenciales normales, seleccione Servidor > **Cambiar a propio**.

![Menú de Tableau Server con la opción Cambiar a propio resaltada.](/tableau/current/es-es/pro/desktop/es-es/Img/examples_tableauserver4.png)

## Iniciar sesión en Tableau Cloud o Tableau Server directamente

La forma de acceder a su sitio de Tableau Cloud o Tableau Server desde un navegador puede variar según la configuración de su organización.Es posible que deba ir a la URL de su sitio o servidor (como online.tableau.com o https://mytableauserver) o que tenga un servicio de inicio de sesión único.

### Iniciar sesión con otra cuenta de usuario en un navegador

Si ha iniciado sesión en una cuenta equivocada, puede cambiar a otra.

1. Haga clic en Cerrar sesión en el menú de usuario, en la esquina superior derecha de la página.
    
    ![Opción Cerrar sesión](/tableau/current/es-es/pro/desktop/es-es/Img/useracct_menus.png)
    
    **Nota:** Si no ve el comando Cerrar sesión en el menú de usuario de Tableau Server, debe usar la interfaz de cierre de sesión que proporciona el proveedor de identidad (IdP) externo de su organización.Para obtener más información, póngase en contacto con su administrador.
2. Escriba su nombre de usuario y su contraseña y haga clic en Iniciar sesión.
    
    ![La pantalla de inicio de sesión de Tableau.](/tableau/current/es-es/pro/desktop/es-es/Img/sign_in.png)

### Iniciar sesión en un sitio específico en un navegador (solo Tableau Server)

Si es miembro de varios sitios, al iniciar sesión en el servidor se le pedirá que elija uno.Haga clic en un nombre de sitio visible o busque uno para seleccionarlo en una lista de sitios coincidentes.

![Búsqueda del sitio de Tableau](/tableau/current/es-es/pro/desktop/es-es/Img/site_login_1.png)

El nombre del sitio actual se muestra en el selector de sitio.

![Nombre de sitio que se muestra en el menú Sitio](/tableau/current/es-es/pro/desktop/es-es/Img/site_menu_user_ex.png)