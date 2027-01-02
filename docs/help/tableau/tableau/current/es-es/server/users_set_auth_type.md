---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16b6996e2fee0428397e36be695f8143ca443c91f4b3208d9328919b5d2f5bcf
title: Definir el tipo de autenticación de usuario para SAML
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/server/es-es/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 314fb20e1eef70c2a3350c8905fbf32973d9f02705074ff3921e8ebbae9229d3
description: Set the authentication method for users on a Tableau Cloud site.
---
[Saltar al contenido principal](#main-content)

# Definir el tipo de autenticación de usuario para SAML

En un sitio configurado para SAML específico del sitio, los administradores pueden especificar el tipo de autenticación de los usuarios. Por ejemplo, si Tableau Server se configuró para SAML específico del sitio y SAML en todo el servidor, los administradores pueden especificar qué usuarios realizan la autenticación con SAML específico del sitio y cuáles con SAML en todo el servidor.

Puede asignar el método de autenticación en el momento en que agrega usuarios a Tableau Server, así como en cualquier momento después.

1. Cuando inicie sesión en el sitio de Tableau Server, seleccione **Usuarios**.
2. En la página Usuarios del sitio, active las casillas junto a los usuarios para los que desea asignar o modificar un tipo de autenticación.
3. En el menú Acciones, seleccione Autenticación.
    
    ![Un menú de acciones con la opción de autenticación.](/tableau/current/es-es/server/es-es/Img/users_set_authentication.png)
4. En el cuadro de diálogo Autenticación, seleccione SAML de sitio o Valor predeterminado del servidor.

## Notas

- Los usuarios que se autentican con el SAML específico de sitio solo pueden pertenecer a un sitio. Si un usuario debe pertenecer a varios sitios, establezca el tipo de autenticación en el valor predeterminado del servidor. En función de la configuración del SAML específico de sitio aplicada por el administrador del servidor, el valor predeterminado del servidor puede ser la autenticación local o el SAML de todo el servidor.
- Si cambia la autenticación de los usuarios a SAML específico del sitio, la próxima vez que inicien sesión, se les dirigirá al sitio del proveedor de identidades para que proporcionen sus credenciales.