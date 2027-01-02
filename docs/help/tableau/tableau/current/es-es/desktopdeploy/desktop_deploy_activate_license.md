---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0174a869da69d38b56c61f67f0b17a027d5c747ca578b7f60dee763012ae76d4
title: Registrar y activar desde la interfaz de usuario
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/desktopdeploy/desktop_deploy_activate_license.md
canonical_url: https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_activate_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac9a06b9eacac73c26605de938665ae5ccb2b7c4a77425b337d95fc7d2364dde
description: Register and activate Tableau Desktop from the UI, including offline activation.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Registrar y activar desde la interfaz de usuario

Una vez concluido el proceso de instalación, el siguiente paso consiste en registrar y activar el producto.

**Nota:** Tableau Desktop Free Edition no necesita activación, pero se le pedirá que inicie sesión en Tableau.com para registrarse.

Puede activar su licencia usando una de las siguientes opciones:

- **Desde la interfaz de usuario**: siga las instrucciones de este tema. Necesitará la clave de producto que ha guardado antes. Si el equipo donde va a instalar el producto tiene acceso a Internet, el proceso de instalación le indicará los pasos necesarios para activar el producto.
- **Con** Administración de licencias basadas en inicio de sesión: si utiliza Tableau Server con una clave de producto habilitada para la gestión de licencias basada en credenciales de inicio de sesión, puede activar Tableau Desktop y Tableau Prep Builder con un solo clic. Para obtener más información, consulte [Administración de licencias basadas en inicio de sesión](https://help.tableau.com/current/server/es-es/license_lblm.htm).
- **Instalación sin conexión**: si va a instalar el producto en un equipo que no tiene acceso a Internet o si el firewall o el proxy de su empresa restringen el acceso al sitio `licensing.tableau.com`, deberá seguir unos pasos adicionales para poder [Activar el producto sin conexión](#offline). Para activar Tableau Prep Builder sin conexión, debe usar Tableau Desktop.
- **Desde la línea de comandos**: para obtener instrucciones, consulte [Activar Tableau Desktop y Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_automate.htm#license) y [Registrar Tableau Desktop y Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_automate.htm#register).
- **Activar en línea**: si tiene Tableau Cloud, inicie sesión en enTableau Cloud para activar y usar Tableau Desktop o Tableau Prep Builder. Para obtener más información, consulte [Activar su sitio de Tableau Cloud](https://www.tableau.com/es-es/support/online-admin/license-based-management).

**Nota**: Para mover o desactivar su clave de producto, consulte [Mover o desactivar las claves de producto](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_move_or_deactivate.htm)

Si es un cliente o LBLM (administración de licencias basada en inicio de sesión) de Tableau Cloud habilitado como cliente de Tableau Server, o si compró una licencia de Creator, siga estos pasos.

1. Una vez concluido el proceso de instalación, abra Tableau Desktop. Se abrirá el formulario de registro de Tableau, en el que puede registrar y activar el producto.
2. Cumplimente los campos del formulario de registro y haga clic en Activar Tableau.
    
    ![Formulario de registro para la versión de prueba de Tableau Prep Builder.](/tableau/current/es-es/desktopdeploy/es-es/Img/OfflineActivation_ActivateDialogRegTab.png)
3. Seleccione una de las siguientes opciones:
    
    - Use Tableau gratis: Use Tableau Desktop Free Edition en el momento que quiera. Active una licencia de pago en cualquier momento para disfrutar de todas las funcionalidades, como compartir y publicar contenido.
    - Activar con una clave de producto: utilice esta opción si va a realizar la activación usando la interfaz de usuario y tiene una clave de producto.
    - Activar mediante el inicio de sesión en un servidor: Utilice esta opción si va a usar Administración de licencias basadas en inicio de sesión para activar su producto.
    
    ![Pantalla de activación de Tableau con opciones para usar una clave de producto o iniciar sesión en un servidor](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_deploy_offline_act.png)

- **Use Tableau gratis**: inicie sesión o cree una cuenta de Tableau para instalar Tableau Desktop Free Edition.
- **Activación con una clave de producto**: si está activando con una clave de producto, elimine cualquier texto existente en el campo Introducir clave de producto. Copie su clave de producto (de la ubicación en la que la guardó en el proceso [Encontrar su clave de producto](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_product_key.htm)), péguela en el cuadro de texto y haga clic en Activar.
    
    ![Una página de activación de Tableau que solicita una clave de producto.](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_activation_product_key.png)
    
    Aparecerá una segunda pantalla para finalizar el proceso de activación. Haga clic en Continuar para concluir el proceso.
    
    ![Una marca de verificación verde que confirma la activación exitosa de Tableau.](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_activation_success.png)
    
    Si Tableau no se puede conectar al sitio que autentica la clave de producto, no podrá llevar a cabo la activación y deberá activar el producto sin conexión. Siga las instrucciones de [Activar el producto sin conexión](#offline) para completar el proceso de activación.

- **Activar iniciando sesión en un servidor**: Si va a realizar la activación usando Administración de licencias basadas en inicio de sesión, introduzca la URL de su servidor y haga clic en Conectar.
    
    ![La ventana de inicio de sesión de servidor Tableau con campos para escribir la dirección del servidor y botones para conectarse o cancelar.](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_deploy_activate_reg.png)
    
    Inicie sesión en su servidor, luego complete la página de registro si es necesario y haga clic en Registrar.
    
    ![Una página de inicio de sesión de Tableau con campos para nombre de usuario, contraseña y un botón de inicio de sesión.](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_activate_lblm2.png)

- **Activación iniciando sesión en un servidor de Tableau Cloud**: si está activando mediante Tableau Cloud, haga clic en Tableau Cloud.
    
    ![La ventana de inicio de sesión de servidor Tableau con campos para escribir la dirección del servidor y botones para conectarse o cancelar.](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_deploy_activate_reg.png)
    
    Inicie sesión en su cuenta de Tableau Cloud.
    
    ![Una pantalla de inicio de sesión de Tableau Cloud que muestra un formulario para que los usuarios escriban su dirección de correo electrónico e inicien sesión.](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_deploy_activate_cloud.png)

1. Inicie Tableau Prep Builder.
2. En la página Activación, seleccione una de estas opciones:
    
    - Iniciar una versión de prueba: seleccione esta opción si no tiene una clave de producto pero quiere probar Tableau Prep Builder.
    - Activar con una clave de producto: utilice esta opción si va a realizar la activación usando la interfaz de usuario y tiene una clave de producto.
    - Activar iniciando sesión en un servidor: use esta opción si va a usar Administración de licencias basadas en inicio de sesión para activar el producto.
    - Comprar una licencia: seleccione esta opción para ir al sitio web de Tableau para adquirir una licencia.
    
    ![La ventana de activación de Tableau Prep Builder explica cómo activar el software.](/tableau/current/es-es/desktopdeploy/es-es/Img/prep_activate.png)

- **Activar mediante una clave de producto**: Si va a realizar la activación con una clave de producto, elimine cualquier texto que haya en el campo Introducir clave de producto, copie la clave de producto (desde la ubicación en la que la ha guardado en el procedimiento [Encontrar su clave de producto](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_product_key.htm)), péguela en el cuadro de texto y haga clic en Activar.

> ![Cuadro de diálogo de activación de clave de producto de Tableau Prep Builder.](/tableau/current/es-es/desktopdeploy/es-es/Img/prep_productkey.png)

> Cumplimente el formulario de registro y haga clic en Registro.
> 
> ![Formulario de registro para la versión de prueba de Tableau Prep Builder.](/tableau/current/es-es/desktopdeploy/es-es/Img/OfflineActivation_ActivateDialogRegPrep.png)

- **Activar usando Administración de licencias basadas en inicio de sesión**: Si va a realizar la activación usando Administración de licencias basadas en inicio de sesión, introduzca la URL de su Tableau Server o Tableau Cloud y haga clic en Conectar.

> ![Pantalla de activación de Tableau Prep Builder con una solicitud para la URL del servidor para activar el producto.](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_deploy_prep_activate.png)

> Inicie sesión en su servidor.

> ![Una página de inicio de sesión de Tableau con campos para nombre de usuario, contraseña y un botón de inicio de sesión.](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_activate_lblm2.png)
> 
> Los clientes de Tableau Cloud serán redirigidos para iniciar sesión en el servidor de Cloud.
> 
> ![Una pantalla de inicio de sesión de Tableau Cloud que muestra un formulario para que los usuarios escriban su dirección de correo electrónico e inicien sesión.](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_deploy_activate_cloud.png)

> Complete la página de registro si es necesario y haga clic en Registrar. Cuando finalice su registro, se abrirá Tableau Prep Builder y podrá comenzar a preparar sus datos.

> ¿Es nuevo en Tableau Prep Builder? Siga el [tutorial de primeros pasos](https://help.tableau.com/current/prep/es-es/help.htm#prep_get_started.htm) para aprender a crear su primer flujo.

## Activar el producto sin conexión

**Nota:** Los instaladores de Apple Silicon para Tableau Desktop y Tableau Prep Builder actualmente no admiten la activación sin conexión. Esta funcionalidad está prevista para una versión futura. Si necesita realizar la activación sin conexión, utilice los instaladores basados en Intel.

Si va a instalar el producto en un equipo que no tiene acceso a Internet, o si el firewall o el proxy de su empresa restringen el acceso al sitio `licensing.tableau.com`, debe seguir los pasos siguientes para poder finalizar la activación del producto. Necesitará acceso a otro equipo que tenga acceso a Internet para completar todos los pasos de este procedimiento.

Si va a actualizar versiones y ha pagado por el mantenimiento desde la última vez que se llevó a cabo la activación sin conexión (solo en Tableau Desktop), póngase en contacto por correo electrónico con el [servicio de atención al cliente de Tableau](mailto:customerservice@tableau.com) para recibir una clave de producto actualizada antes de continuar con la activación sin conexión.

Para activar Tableau Prep Builder sin conexión, necesitará su clave de producto y deberá tener instalada la versión 2018.1 o una versión posterior de Tableau Desktop en el mismo equipo que no tiene conexión.

1. En el cuadro de diálogo Activar Tableau, haga clic en Activar con una clave de producto.
    
    ![Pantalla de activación de Tableau con opciones para usar una clave de producto o iniciar sesión en un servidor](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_deploy_offline_act.png)
2. Introduzca su clave de producto y haga clic en Activar.
    
    ![Una ventana de activación de Tableau. Introducir una clave de producto para activar el software. Se proporciona un enlace al sitio de soporte de Tableau.](/tableau/current/es-es/desktopdeploy/es-es/Img/Offline_activate_prod_key.png)
3. Tableau le solicitará que guarde un archivo para que pueda usarlo para la activación sin conexión. Haga clic en Guardar.
    
    ![Un mensaje de error de activación de Tableau.](/tableau/current/es-es/desktopdeploy/es-es/Img/OfflineActivation_SaveDialog.png)
    
    **Nota:** si realiza el proceso de activación sin conexión debido a restricciones de firewall o proxy, es posible que no se le solicite que guarde el archivo de activación. En ese caso, desconecte de forma manual el equipo de la red y, a continuación, vuelva a iniciar este procedimiento para que se le solicite que guarde el archivo de activación.
4. Guarde el archivo en una ubicación a la que pueda acceder desde un equipo sin acceso a Internet. Use el nombre de archivo predeterminado (`offline.tlq`).
5. Haga clic en **Salir**.
6. En un equipo que disponga de acceso a Internet, abra un navegador web y vaya a la página [Activación](http://www.tableau.com/es-es/support/activation) en el sitio web de Tableau.
7. Siga las instrucciones de la activación sin conexión para enviar el archivo `offline.tlq` y crear un archivo `activation.tlf`.
8. Guarde el archivo `activation.tlf` y cópielo en el equipo en el que ha instalado Tableau Desktop.
9. En el equipo sin conexión, haga doble clic en el archivo `activation.tlf` para ejecutar la activación sin conexión.

1. Inicie Tableau Desktop.
2. En el menú superior, seleccione Ayuda > Administrar claves de productos.
3. En el cuadro de diálogo Administrar claves de productos, haga clic en Activar.
    
    ![Cuadro de diálogo Administrar claves de producto con el botón Activar resaltado.](/tableau/current/es-es/desktopdeploy/es-es/Img/prep_offlineactivate.png)
4. Haga clic en Activar con una clave de producto, escriba la clave de producto de Tableau Prep Builder y haga clic en **Activar**.
    
    ![Pantalla de activación de Tableau con opciones para usar una clave de producto o iniciar sesión en un servidor](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_deploy_offline_act.png)
5. Tableau Desktop detectará que no tiene conexión y mostrará el siguiente mensaje. Haga clic en Guardar para crear un archivo de activación.
    
    ![Ventana de activación de Tableau Prep sin conexión que indica que no se pudo activar el producto.](/tableau/current/es-es/desktopdeploy/es-es/Img/prep_offline_activation2.png)
6. Guarde el archivo en una ubicación a la que pueda acceder desde el equipo que no tiene conexión. Use el nombre de archivo predeterminado (`offline.tlq`).
7. En un equipo que disponga de acceso a Internet, abra un navegador web y vaya a la página [Activación](http://www.tableau.com/es-es/support/activation) en el sitio web de Tableau.
8. Siga las instrucciones y seleccione el archivo (`offline.tlq`) que acaba de crear. Luego, cárguelo para crear un archivo `activation.tlf`. Lo necesitará para activar Tableau Prep Builder.
    
    ![Pasos para la solución de problemas de activación de Tableau Prep sin conexión.](/tableau/current/es-es/desktopdeploy/es-es/Img/prep_offline_activation3.png)
9. Haga clic en Cargar archivo de activación. Debería ver un cuadro de diálogo de confirmación que indique que la carga se ha efectuado correctamente.
    
    ![Mensaje de confirmación de activación exitosa de Tableau Prep sin conexión.](/tableau/current/es-es/desktopdeploy/es-es/Img/prep_offline_activation4.png)
10. En el cuadro de diálogo de confirmación, haga clic en el enlace para descargar el archivo de activación para finalizar el proceso de activación.
11. Copie el archivo activation.tlf en el equipo donde instaló Tableau Prep Builder.
12. En el equipo sin conexión, haga doble clic en el archivo activation.tlf para ejecutar la activación sin conexión.
13. Cierre Tableau Desktop.
14. Inicie Tableau Prep Builder. Se le pedirá que rellene el formulario del proceso de registro para registrar el producto. Si ya ha registrado un producto de Tableau, puede que los campos se rellenen automáticamente.