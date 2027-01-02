---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4a17638a43a693cad6d429339ecfd9fcd47e833c9053fc85420f79f1c0c969d
title: Definir el tipo de autenticación de usuario para SAML
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6269b89a1589bc806614c813654af83fe36573f4963516201b801465a6dcc04
description: Set the authentication method for users on a Tableau Cloud site.
---
[Saltar al contenido principal](#main-content)

# Definir el tipo de autenticación de usuario para SAML

En un sitio configurado para SAML específico del sitio, los administradores pueden especificar el tipo de autenticación de los usuarios. Por ejemplo, si Tableau Server se configuró para SAML específico del sitio y SAML en todo el servidor, los administradores pueden especificar qué usuarios realizan la autenticación con SAML específico del sitio y cuáles con SAML en todo el servidor.

Puede asignar el método de autenticación en el momento en que agrega usuarios a Tableau Server, así como en cualquier momento después.

1. Cuando inicie sesión en el sitio de Tableau Server, seleccione **Usuarios**.
2. En la página Usuarios del sitio, active las casillas junto a los usuarios para los que desea asignar o modificar un tipo de autenticación.
3. En el menú Acciones, seleccione Autenticación.
    
    ![Un menú de acciones con la opción de autenticación.](/tableau/current/es-es/server-linux/es-es/Img/users_set_authentication.png)
4. En el cuadro de diálogo Autenticación, seleccione SAML de sitio o Valor predeterminado del servidor.

## Notas

- Los usuarios que se autentican con el SAML específico de sitio solo pueden pertenecer a un sitio. Si un usuario debe pertenecer a varios sitios, establezca el tipo de autenticación en el valor predeterminado del servidor. En función de la configuración del SAML específico de sitio aplicada por el administrador del servidor, el valor predeterminado del servidor puede ser la autenticación local o el SAML de todo el servidor.
- Si cambia la autenticación de los usuarios a SAML específico del sitio, la próxima vez que inicien sesión, se les dirigirá al sitio del proveedor de identidades para que proporcionen sus credenciales.