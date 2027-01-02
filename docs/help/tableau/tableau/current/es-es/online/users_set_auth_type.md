---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e02ab7cecaf84c79315fd92c3d8884eb9783f175241afde104f376e15f803d1
title: Definir el tipo de autenticación de usuario
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/online/es-es/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31852634818d374067e0be61ef6b205f71491aaa5446550e76ac6dc704ff6298
description: Set the authentication method for users on a Tableau Cloud site.
---
[Saltar al contenido principal](#main-content)

# Definir el tipo de autenticación de usuario

En un sitio habilitado para Google, OIDC, Salesforce o SAMLo inquilino de Tableau Cloud Manager (TCM), los administradores de sitio o nube pueden especificar el método de autenticación de los usuarios. Por ejemplo, qué usuarios pueden acceder a Tableau Cloud o TCM con sus credenciales de inicio de sesión único (SSO).

Puede asignar el método de autenticación en el momento en que agrega usuarios a Tableau Cloud, así como en cualquier momento después.

**Para Tableau Cloud**

1. Cuando inicie sesión en el sitio de Tableau Cloud, seleccione **Usuarios**.
2. En la página Usuarios, active las casillas junto a los usuarios para los que desea asignar o modificar un tipo de autenticación.
3. En el menú Acciones, seleccione Autenticación.
    
    ![Un menú de acciones con la opción de autenticación.](/tableau/current/es-es/online/es-es/Img/users_set_authentication.png)
4. En el cuadro de diálogo Autenticación, seleccione el método de autenticación o la opción Tableau con autenticación multifactor.

**Para TCM**

1. Cuando inicie sesión en TCM, seleccione **Usuarios**.
2. En la página Usuarios, seleccione el icono de filtro en el lado izquierdo de la página y seleccione la casilla de verificación Mostrar solo administradores de nube.
3. Seleccione las casillas de verificación junto a los usuarios cuyo tipo de autenticación desea asignar o cambiar.
4. En el menú Acciones, seleccione Pertenencia al sitio.
5. En el cuadro de diálogo Pertenencia al sitio, en el menú desplegable Autenticación para Tableau Cloud Manager, seleccione el método de autenticación o Tableau con MFA.

## Notas

- En Tableau Cloud, si cambia la autenticación del sitio, verá un símbolo de advertencia en la columna Autenticación de la página Usuarios cuando a un usuario se le asigne ese método de autenticación. A partir de enero de 2025 (Tableau 2024.3), si a un usuario se le asigna un método de autenticación cuya configuración se elimina, aparecerá “Sin definir” en la columna Autenticación de ese usuario.
    
    **Nota:** También podría ver “Sin definir” si se usó el atributo `authSetting` en lugar del atributo `idpConfigurationId` al asignar un método de autenticación a un usuario mediante la API de REST de Tableau. Para obtener más información, consulte los métodos [Añadir usuario al sitio](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) y [Actualizar un usuario](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_users_and_groups.htm#update_user) en la ayuda de la API de REST de Tableau.
- Si cambia la autenticación de los usuarios de Tableau con MFA a la de Google, la próxima vez que inicien sesión, serán redirigidos al sitio del proveedor de identidad para que proporcionen sus credenciales.
- Si los usuarios iniciaban sesión con sus credenciales de proveedor de identidad externo y usted cambia su tipo de autenticación a Tableau con MFA, en el caso de que no tengan credenciales existentes de Tableau, recibirán un mensaje de correo electrónico de Tableau con instrucciones para crear unas nuevas credenciales de Tableau.
- Tableau recomienda que dedique una cuenta de administrador de sitio o nube que esté siempre configurada para la autenticación de Tableau con MFA. Si se produce un error con el proveedor de identidad, una cuenta dedicada de Tableau garantizará que siempre tenga acceso al sitio o inquilino.
- Consulte [Autenticación multifactor y Tableau Cloud](https://help.tableau.com/current/online/es-es/to_security_mfa.htm) para obtener más información sobre Tableau con la opción de autenticación MFA.