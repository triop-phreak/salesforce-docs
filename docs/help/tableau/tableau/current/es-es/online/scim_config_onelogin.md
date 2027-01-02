---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73c66227fadf671b2a87bd198459061f4426f4d5bc9e29ee6ae8f33c80d45e87
title: Configurar SCIM con OneLogin
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/scim_config_onelogin.md
canonical_url: https://help.tableau.com/current/online/es-es/scim_config_onelogin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f56b2022061b96baa4284d45a4bf7e00c435198e25b547a9af7e2572f379986a
description: Configure SCIM user and group provisioning with OneLogin.
---
[Saltar al contenido principal](#main-content)

# Configurar SCIM con OneLogin

Puede configurar la administración de usuarios mediante OneLogin, aprovisionar grupos y asignar roles en el sitio de Tableau Cloud. Si aún no está familiarizado con los roles de sitio de Tableau y las capacidades que cada uno permite, consulte [Establecer los roles de sitio de los usuarios](https://help.tableau.com/current/online/es-es/users_site_roles.htm).

A medida que vaya completando estos pasos, también puede ayudar tener la documentación de OneLogin a la mano. Comience con [Introducción al aprovisionamiento de usuarios](https://onelogin.service-now.com/support?id=kb_article&sys_id=92999903db109700d5505eea4b961934 "La ayuda de aprovisionamiento de usuarios de OneLogin se abre en otra pestaña del navegador") en la documentación de OneLogin.

**Notas:**

- Estos pasos se refieren a una aplicación de terceros y están sujetos a cambios sin nuestro conocimiento. Si los pasos descritos aquí no coinciden con las pantallas que ve en la cuenta del IdP, puede usar el tema general [SCIM](https://help.tableau.com/current/online/es-es/scim_config_online.htm) junto con la documentación del IdP.
- Los pasos de configuración en el IdP pueden estar en un orden diferente al que ve en Tableau.

## Paso 1: Cumplir con los requisitos previos

Para poder utilizar la funcionalidad de SCIM, es necesario configurar el sitio para que admita el inicio de sesión único de SAML, OIDC o inicio de sesión único (SSO) de Google.

1. Si usa la autenticación SAML, complete las siguientes secciones de [Configurar SAML con OneLogin](https://help.tableau.com/current/online/es-es/saml_config_onelogin.htm):
    
    - [Paso 1: Comenzar](https://help.tableau.com/current/online/es-es/saml_config_onelogin.htm#tol-get-metadata)
    - [Configurar SAML con OneLogin](https://help.tableau.com/current/online/es-es/saml_config_onelogin.htm#add-connector-onelogin)
2. Si usa la autenticación OIDC, complete [Configurar Tableau Cloud o TCM para OpenID Connect](https://help.tableau.com/current/online/es-es/openid_auth_server_config.htm).
3. Una vez que haya seguido los pasos de estas dos secciones, siga con la sesión iniciada del portal de OneLogin y de Tableau Cloud, mostrando las siguientes páginas:
    
    - En Tableau Cloud, la página Configuración > Autenticación.
    - En el portal de OneLogin, la página Configuración.

## Paso 2: Habilitar soporte de SCIM

Siga estos pasos para habilitar la compatibilidad de SCIM con OneLogin. Consulte también la sección [Notas y limitaciones de la compatibilidad de SCIM con OneLogin](#onelogin-support-notes) a continuación.

**Nota:** Recuerde hacer clic en Guardar en la esquina superior derecha del portal de OneLogin después de realizar cambios en la configuración.

### En Tableau Cloud

1. Inicie sesión en Tableau Cloud como administrador de sitio y seleccione Configuración > Autenticación.
2. Haga lo siguiente:
    
    1. En la página Autenticación, en Sistema para la administración de identidades entre dominios (SCIM), haga clic en el botón **Nueva configuración**.
    2. En el cuadro de diálogo Nueva configuración de SCIM, haga lo siguiente:
        
        1. Escriba un nombre para la configuración de SCIM.
        2. Copie la URL base que utilizará en la configuración SCIM de su IdP.
        3. En el menú desplegable Autenticación, seleccione la configuración de autenticación de para asociarla con SCIM.
        4. Haga clic en **Guardar**.
            
            **Nota:** Se rellena la sección Token de SCIM.
            
            ![Una nueva configuración de SCIM](/tableau/current/es-es/online/es-es/Img/scim_config_new.png)
    3. En Token de SCIM, haga lo siguiente:
        
        1. Haga clic en el botón Nuevo secreto.
        2. En el cuadro de diálogo Nuevo secreto, haga clic de nuevo en el botón Nuevo secreto. Aparecerá un secreto recién generado.
            
            ![](/tableau/current/es-es/online/es-es/Img/scim_config_newsecret_newsecret.png)
        3. Pegue el secreto y guárdelo en un lugar seguro.
            
            **Importante:**
            
            - Si cierra la configuración de SCIM de antes de añadir el secreto a la configuración de SCIM de su IdP, puede editar la configuración de SCIM, pero se le pedirá que vuelva a hacer clic en Nuevo secreto para generar un secreto nuevo.
            - El secreto está vinculado al usuario administrador del sitio de Tableau que creó la configuración SCIM. Si el rol en el sitio de ese usuario cambia o el usuario ya no es miembro del sitio, el secreto quedará invalidado. En este caso, otro administrador de sitio puede generar un nuevo secreto para la configuración de SCIM existente y agregarlo a la configuración de SCIM del IdP, o crear una nueva configuración de SCIM asegurándose de que la URL base y el secreto se agregan a la configuración SCIM del IdP.
            
            ![](/tableau/current/es-es/online/es-es/Img/scim_config_secret.png)
        4. Haga clic en **Cerrar**.

### En OneLogin

1. En el portal de OneLogin, la página Configuración, haga lo siguiente:
    
    - En Estado de API, haga clic en Habilitar.
    - En el token de SCIM Bearer, pegue el token secreto de SCIM de Tableau Cloud que ha copiado anteriormente.
    - En Base URL de SCIM, copie y pegue la Base URL que se muestra en la configuración de SCIM de Tableau Cloud.
        
        ![Imagen de la página Configuración del portal OneLogin](/tableau/current/es-es/online/es-es/Img/scim-onelogin-portal-configure.png)
2. En la página Aprovisionamiento, haga lo siguiente:
    
    - Seleccione Habilitar aprovisionamiento.
    - Seleccione Suspender para Cuando los usuarios se eliminen en OneLogin, o se elimine el acceso a la aplicación del usuario, realizar la siguiente acción.
        
        ![Imagen del conjunto de páginas de aprovisionamiento del portal OneLogin para Tableau Cloud](/tableau/current/es-es/online/es-es/Img/scim-onelogin-portal-provisioning.png)
3. Haga clic en Guardar.
4. (Opcional) En la página Parámetros, asigne el Nombre de usuario de SCIM al atributo Correo electrónico. Si no asigna el nombre de usuario de SCIM a un atributo en formato de dirección de correo electrónico, deberá completar manualmente este campo para cada usuario como parte del proceso de aprovisionamiento.
    
    Se muestra un error al aprovisionar usuarios si el valor asignado no contiene la dirección de correo electrónico del usuario.

Si quiere completar los pasos para grupos de aprovisionamiento de usuarios y grupos, continúe conectado en el portal de OneLogin y proceda con la siguiente sección.

## Paso 3: Aprovisionar usuarios y grupos

OneLogin ofrece distintas formas de asignar los atributos de usuario, como grupos o roles en el sitio. Puede implementarlos en el nivel de aplicación Tableau Cloud, crear reglas de asignaciones o aplicarlos manualmente a usuarios individuales.

Antes de comenzar, es importante tener en cuenta que el concepto de grupos de OneLogin funciona de manera diferente al concepto de grupos de Tableau. En OneLogin, los grupos funcionan como límites de seguridad para aplicar políticas de seguridad específicas a los usuarios. Debido a esto, los usuarios solo pueden pertenecer a un grupo a la vez.

Además, OneLogin usa roles como un contenedor para aplicaciones a las que pueden acceder diferentes cohortes de usuarios. Una vez que asigna un rol a los usuarios, les otorga acceso a todas las aplicaciones incluidas en el rol. Esto es similar al concepto de grupos de Tableau. Los usuarios pueden tener varios roles en OneLogin, que se pueden asignar a un grupo de aplicaciones de destino, como Tableau Cloud.

**Nota:** Los siguientes pasos asumen que ha iniciado sesión en el portal OneLogin y la aplicación Tableau Cloud. Estos pasos proporcionan información específica de Tableau que puede usar con la documentación de OneLogin para asignar grupos y atributos de rol de sitio a usuarios.

### Aprovisionar un usuario

Use los siguientes pasos para aprovisionar usuarios individuales para Tableau Cloud a través del portal OneLogin.

1. Vaya a la pestaña Usuarios y seleccione el usuario que desea aprovisionar. Esto abre la página de configuración del usuario.
2. En el menú de navegación izquierdo, seleccione Aplicaciones.
3. En la página Aplicaciones, haga clic en el icono más (+) para proporcionar al usuario su aplicacion de Tableau Cloud y luego haga clic en Continuar.
4. Especifique el rol en el sitio apropiado de Tableau Cloud para el usuario en el campo Rol en el sitio. Para obtener más información sobre los roles de sitio, consulte [Establecer los roles de sitio de los usuarios](https://help.tableau.com/current/online/es-es/users_site_roles.htm).
5. Haga clic en Guardar.

### Aprovisionar múltiples usuarios con roles de OneLogin

Puede aprovisionar múltiples usuarios para Tableau Cloud asignando roles en OneLogin. Los usuarios se pueden agregar a roles de forma manual o automática mediante asignaciones.

Para agregar usuarios a un rol:

1. Vaya a Usuarios > Funciones y seleccione una función existente o cree una función nueva. Para obtener más información, el artículo de OneLogin [Roles](https://onelogin.service-now.com/support?id=kb_article&sys_id=ea03f767db889c54d5505eea4b961950&kb_category=fdf52dfcdbd45340d5505eea4b96192b).
    
    El siguiente ejemplo muestra el rol "Ventas" que usaremos como grupo en Tableau Cloud más tarde.
    
    ![Asignar condiciones de inicio de sesión por usuario.](/tableau/current/es-es/online/es-es/Img/scim-onelogin-role-example.png)
2. En la página Aplicaciones, asigne el acceso de rol a la aplicación Tableau Cloud. Esto debería aprovisionar a los usuarios asociados a la aplicación automáticamente.
3. En la página Usuarios, puede agregar usuarios a una función manualmente indicando su nombre y apellido, o agregar un mapeo para agregar automáticamente usuarios a una función de acuerdo con atributos específicos, como su grupo de Active Directory, por ejemplo.
    
    ![Asignar condiciones de inicio de sesión por rol y departamento.](/tableau/current/es-es/online/es-es/Img/scim-onelogin-mapping-example.png)
4. Después de agregar usuarios a roles, le recomendamos que cree reglas dentro de la aplicación para asignar los roles apropiados. Rol en el sitio de Tableau Cloud basado en el rol de OneLogin. Para obtener más información, consulte el artículo de OneLogin [Configurar aplicaciones](https://onelogin.service-now.com/support?id=kb_article&sys_id=9a6708241b7b38106a0b40c8cc4bcb4f&kb_category=e9866930db185340d5505eea4b9619b7).
    
    En la imagen a continuación, a los usuarios con el rol “Ventas” se les asignará el rol en el sitio Creator en Tableau Cloud. Asimismo, a los usuarios con el rol de “Marketing” se les asignará el rol en el sitio Viewer.
    
    ![Configuración de reglas de SSO para Tableau Cloud.](/tableau/current/es-es/online/es-es/Img/scim-onelogin-rules-example.png)

### Añadir usuarios a grupos de Tableau Cloud existentes

Importe grupos de Tableau Cloud en OneLogin y especifique los grupos que desea seleccionar de forma predeterminada en el diálogo de aprovisionamiento de usuarios.

1. En la página Parámetros, haga clic en Grupos y seleccione la casilla de selección Incluir en aprovisionamiento de usuarios.
2. Vaya a la página Aprovisionamiento y en la sección Atributos, haga clic en Actualizar.
    
    Esto importa los grupos de Tableau Cloud.
3. Regrese a la página Parámetros y seleccione los grupos que quiere mostrar como valores seleccionados en el diálogo de aprovisionamiento de usuarios.
    
    ![Un formulario para editar grupos de campos.](/tableau/current/es-es/online/es-es/Img/scim-onelogin-group-provision.png)
4. Para cambiar la suscripción del grupo, vaya a la página Usuarios, seleccione un usuario y en la sección Grupos modifique los valores seleccionados y disponibles.

También puede crear asignaciones que coloquen a los usuarios en grupos automáticamente en función de las condiciones que defina. Para obtener más información, el artículo de OneLogin [Asignaciones](https://onelogin.service-now.com/support?id=kb_article&sys_id=95f649acdb285890d5505eea4b961904 "El vínculo abre el artículo en el centro de ayuda de OneLogin en una nueva pestaña de navegador.").

### Crear grupos en Tableau Cloud desde OneLogin

Utilice los siguientes pasos para crear grupos de Tableau Cloud basados en atributos en las asignaciones de OneLogin. Por ejemplo, cree un grupo en Tableau Cloud en función de los roles de los usuarios.

1. Vaya a Aplicaciones, seleccione la aplicación Tableau Cloud y luego Reglas.
2. En la página Reglas, haga clic en Agregar regla para abrir la ventana de edición de asignación.
3. En Acciones, seleccione Establecer grupos en el menú desplegable y luego seleccione Asignar desde OneLogin.
    
    El campo de condiciones con un valor que coincide utiliza expresiones regulares. Si desea crear un grupo en Tableau Cloud que coincida con el nombre del rol en OneLogin, escriba `.*` en el campo de texto.
    
    ![Un formulario para editar el mapeo de una aplicación.](/tableau/current/es-es/online/es-es/Img/scim-onelogin-editmapping.png)

### Roles de sitio en Tableau

De forma predeterminada, a los usuarios se les asigna el rol en el sitio Observador, que necesita el tipo de licencia de **Observador**.

Independientemente del método que use en OneLogin para asignar roles en el sitio, en algún momento necesita indicar el nombre del rol en el sitio en una casilla de texto. Para los valores permitidos que se pueden escribir, consulte [Valores válidos de rol en el sitio de Tableau](#site-role-values-onelogin-provision).

Aquí presentamos algunas de las formas en las que puede asignar roles:

Para usuarios individuales:

1. En la página Usuarios, seleccione el usuario y luego vaya a la pestaña Aplicaciones. Seleccione la aplicación correspondiente de Tableau Cloud.
2. En la configuración del usuario, escriba el nombre del rol en el sitio en el cuadro de texto Rol en el sitio.

Para un conjunto de usuarios:

1. En la página Parámetros, haga clic en Rol en el sitio y, a continuación, en Valor seleccione una de las opciones para asignar el atributo de rol en el sitio.
    
    Por ejemplo:
    
    - Si todos los usuarios tienen el mismo rol en el sitio, seleccione Macro e ingrese el nombre del rol en el sitio.
    - Si el directorio de usuario de OneLogin contiene el siguiente rol, seleccione el atributo correspondiente.
2. En la página Reglas, cree una regla que asigne un rol a un rol particular en Tableau Cloud.

Una vez haya asignado el rol en el sitio, haga clic en Guardar.

### Valores válidos de rol en el sitio de Tableau

En la página Aprovisionamiento en el portal de OneLogin, los valores de Rol en el sitio que puede introducir dependen de los roles de licencia actuales o heredados.

- Los **roles de licencia actuales** incluye los siguientes valores de rol en el sitio:
    
    Creador, Explorador, Explorador (puede publicar), Solo lectura, Administrador del servidor, Administrador de sitio Explorador, Administrador de sitio Creador, Sin licencia u Observador.
- Los **tipos de licencia heredadas (anteriores a la versión v2018.1)** vienen con los siguientes roles en el sitio:
    
    Interaccionador, Publicador, Administrador del servidor, Administrador de sitio, Sin licencia (puede publicar), Observador u Observador (puede publicar).

Para conocer los efectos de cambiar los atributos de usuario o sobre cómo restablecer los atributos individuales del usuario que se cambió de forma manual, consulte el artículo de OneLogin [Atributos de aprovisionamiento: el Efecto de valores predeterminados, reglas y entrada manual](https://onelogin.service-now.com/support?id=kb_article&sys_id=6ea91d03db109700d5505eea4b96199a "El artículo de ayuda de OneLogin se abre en una nueva ventana de navegador").

## Notas y limitaciones conocidas de la compatibilidad de SCIM con OneLogin

- Deberá añadir otra aplicación de Tableau Cloud por cada sitio que quiera administrar con SCIM.
- Al desaprovisionar o eliminar usuarios existentes de la aplicación Tableau Cloud en OneLogin, el usuario se convierte en un rol en el sitio Sin licencia en Tableau Cloud en caso de que posean algún recurso de contenido. En el caso de que tenga, deberá reasignar la propiedad de dichos recursos de contenido antes de eliminar manualmente al usuario en Tableau Cloud.
- El uso de SCIM con [Conceder licencias al iniciar sesión](https://help.tableau.com/current/online/es-es/grant_role.htm) no es compatible y puede resultar en roles de sitio aprovisionados incorrectamente para usuarios o grupos.