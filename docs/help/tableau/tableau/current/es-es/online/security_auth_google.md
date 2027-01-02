---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00c88fc12b417a8bba33442effd6593beb8c618636d96a50e292a1c83670c0ba
title: Autenticación de Google
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/security_auth_google.md
canonical_url: https://help.tableau.com/current/online/es-es/security_auth_google.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af19a5333569da7e15347ef485b5528c735250d546df74a31018411b9b731e72
description: Enable Google accounts for single sign-on to Tableau Cloud using OpenID Connect.
---
[Saltar al contenido principal](#main-content)

# Autenticación de Google

Si su organización utiliza Google, puede habilitar Tableau Cloud o TCM de modo que pueda usar cuentas de Google para el inicio de sesión único (SSO) con autenticación multifactor (MFA) usando OpenID Connect. Tableau admite la autenticación de Google como tipo de autenticación. Cuando habilita la autenticación de Google, se dirige a los usuarios a la página de inicio de sesión de Google para que introduzcan sus credenciales, almacenadas y administradas por Google.

## Configurar el tipo de autenticación

Si su organización ya usa Google, entonces establezca el tipo de autenticación en Google en Tableau Cloud o TCM.

**Para Tableau Cloud**

1. Inicie sesión en Tableau Cloud como administrador del sitio.
2. Seleccione Ajustes > Autenticación, haga clic en el Nueva configuración y seleccione Google desde el menú desplegable Autenticación.
    
    **Nota:** Si Google no está en la lista de opciones disponibles, entonces la autenticación de Google ya está habilitada para su sitio.
3. Escriba un nombre para la configuración y haga clic en Guardar cambios.
    
    ![](/tableau/current/es-es/online/es-es/Img/to_site_auth_google.png)
    
    **Nota:** Las configuraciones creadas antes de enero de 2025 (Tableau 2024.3) no se pueden cambiar de nombre.
4. Agregue nuevos usuarios (o actualice cualquier usuario anterior) para usar Google como su tipo de autenticación configurado.
    
    - Para agregar usuarios, consulte [Añadir usuarios a un sitio](https://help.tableau.com/current/online/es-es/sites_addusers.htm).
    - Para actualizar el método de autenticación de un usuario, consulte [Definir el tipo de autenticación de usuario](https://help.tableau.com/current/online/es-es/users_set_auth_type.htm).

**Para TCM**

1. Inicie sesión en TCM como administrador de nube.
2. Seleccione Configuración > Autenticación y seleccione la casilla de verificación Habilitar un método de autenticación adicional.
3. En el menú desplegable Autenticación, seleccione Google.
4. Agregue nuevos usuarios (o actualice cualquier usuario anterior) para usar Google como su tipo de autenticación configurado.
    
    - Para agregar usuarios, consulte [Administrar usuarios con Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm).
    - Para actualizar el método de autenticación de un usuario, consulte [Definir el tipo de autenticación de usuario](https://help.tableau.com/current/online/es-es/users_set_auth_type.htm).