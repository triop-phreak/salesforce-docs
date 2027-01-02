---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75815d5202ac89b0f504a52cb723f98755b5cfd63b379bc904cc2bd94b13924e
title: Mover o desactivar las claves de producto
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/desktopdeploy/desktop_deploy_move_or_deactivate.md
canonical_url: https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_move_or_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a8f65a76ab2e5bd2f0d7c8bca744a4d56be7d650ddf50e2ffab11b59c46e401
description: Deactivate or move Tableau Desktop and Prep Builder product keys between computers.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Mover o desactivar las claves de producto

Si ya no necesita Tableau Desktop o Tableau Prep Builder en un equipo o desea moverlo a otro, desactive la clave de producto antes de desinstalar Tableau. De lo contrario, es posible que esta no esté disponible para activarla en otro equipo. Si usa Tableau Desktop o Tableau Prep Builder en un entorno con Administración de licencias basadas en inicio de sesión, no necesita desactivar ninguna clave de producto si desea mover su instalación a otro equipo.

Puede activar Tableau Desktop hasta en dos equipos diferentes si los utiliza la misma persona o en un equipo por usuario para Tableau Prep Builder.

**Nota**: Si el equipo o entorno virtual ya no está disponible para desactivar Tableau Desktop o Tableau Prep Builder (por ejemplo, si pierde o le roban el equipo), puede realizar la activación iniciando sesión en Tableau Cloud o Tableau Server usando Administración de licencias basadas en inicio de sesión, o usando la clave de producto en un nuevo equipo. Si aparece un error y no puede activar Tableau Desktop o Tableau Prep Builder con la clave de producto, póngase en contacto con el [servicio de asistencia de Tableau](https://www.tableau.com/es-es/support/case#create_case). Si Administración de licencias basadas en inicio de sesión no se está utilizando en su entorno, es posible que tenga una o más claves de producto independientes que puede utilizar para activar Tableau Desktop y Tableau Prep Builder.

Dependiendo del tipo de clave de producto que tenga, es posible que una sea para Tableau Desktop y otra distinta para Tableau Prep Builder, o bien puede que tenga una única clave para activar y desactivar ambos productos.

Por ejemplo, una clave de producto que empiece por **TD** solo puede usarse para activar o desactivar Tableau Desktop. Una clave de producto que empiece por **TC** puede usarse para activar o desactivar tanto Tableau Desktop como Tableau Prep Builder.

Si usa claves diferentes para Tableau Desktop y Tableau Prep Builder, deberá desactivar ambas claves de producto. Si usa una única clave **TC**, solo deberá desactivar la clave en un producto y esta se desactivará tanto para Tableau Desktop como Tableau Prep Builder.

Para obtener información sobre los diferentes tipos de licencia, consulte [Licencias basadas en usuarios](https://help.tableau.com/current/server/es-es/license_server_overview.htm#user-based) en la ayuda en línea de Tableau Server.

**Nota**: para obtener información sobre cómo desactivar una clave de producto de Tableau Desktop o Tableau Prep Builder desde la línea de comandos, consulte “Desactivar la clave de producto” en [Instalar desde la línea de comandos](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_automate.htm).

Existen dos formas posibles para desactivar una clave en función de si el equipo tiene acceso a Internet. Siga el procedimiento adecuado para su situación específica.

## Desactivar una clave de producto en un equipo con acceso a Internet

1. Inicie la aplicación en el equipo en el que la instaló inicialmente.
2. Seleccione Ayuda > Administrar claves de productos.
3. En el cuadro de diálogo Administrar claves de productos, seleccione la clave de producto y haga clic en Desactivar.
4. Cierre la aplicación y desinstálela.
    
    Si solo quiere desinstalar la aplicación, ya ha terminado. Si va a mover la aplicación a otro equipo, continúe con el procedimiento.
5. En el equipo nuevo, vaya a la página de [descargas de productos y notas de la versión](http://www.tableau.com/es-es/support/esdalt) y descargue la versión pertinente de Tableau Desktop o Tableau Prep Builder para su equipo (Windows de 64 bits o Mac).
6. Instale la aplicación y actívela con la clave de producto que desactivó anteriormente.

## Desactivar una clave de producto sin conexión (solo Tableau Desktop)

Antes de iniciar este procedimiento, compruebe que el equipo no esté conectado a Internet. El procedimiento no funcionará según lo descrito si hay conexión.

1. Inicie Tableau Desktop.
2. Seleccione Ayuda > Administrar claves de productos.
3. En el cuadro de diálogo Administrar claves de producto, seleccione la clave de producto que desee desactivar y haga clic en Desactivar.
    
    Se mostrará un mensaje de error y una indicación para que guarde el archivo `return.tlq` para su procesamiento.
4. Haga clic en Guardar.
5. Desde un equipo que tenga acceso a Internet, vaya a la página [Activación](http://www.tableau.com/es-es/support/activation) en el sitio web de Tableau, haga clic en **Elegir archivo**, seleccione `return.tlq` y, a continuación, haga clic en **Cargar archivo de activación**.
    
    Tableau le enviará un archivo `return.tlr`.
6. Copie el archivo `return.tlr` en el equipo donde vaya a desinstalar Tableau Desktop.
7. Haga doble clic en el archivo `return.tlr`.
    
    No se muestra nada, pero esto desactiva la clave de producto.
8. Para comprobar que la clave de producto está desactivada, inicie Tableau Desktop. Si le pide una clave de producto, significa que la clave de producto se desactivó correctamente.

## Transferir una clave de producto a otro usuario

Antes de poder asignar su clave de producto a otro usuario, debe desactivar su clave de producto y eliminar Tableau Desktop de su equipo.

1. Inicie Tableau Desktop.
2. Seleccione Ayuda > Administrar claves de productos.
3. En el cuadro de diálogo **Administrar claves de producto**, seleccione la clave de producto que desee desactivar y haga clic en **Desactivar**.
4. Cierre y desinstale Tableau Desktop.
5. Después de desactivar la clave de producto, vaya al sitio web de Tableau (https://www.tableau.com) y, en el menú de **Soporte**, haga clic en **Portal del cliente** e inicie sesión usando sus credenciales.
6. En el **Portal del cliente de Tableau**, haga clic en **Mis claves** y haga clic en la clave de producto que desea reasignar.
7. En la parte superior de la pantalla Detalles de licencia, haga clic en **Anular asignación de clave**.
8. Haga clic en **Asignar clave**. En el cuadro de diálogo **Asignar licencia**, escriba el nombre, el apellido y la dirección de correo electrónico del nuevo usuario y, a continuación, haga clic en **Asignar clave**.
    
    Tableau envía un correo electrónico al nuevo usuario con instrucciones sobre cómo iniciar sesión.