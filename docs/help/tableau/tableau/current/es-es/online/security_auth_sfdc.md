---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a86089905be0ed8c6f8bffc5e769c9fc38e79f6023b7198a1b461f9e43da5e2
title: Autenticación de Salesforce
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/security_auth_sfdc.md
canonical_url: https://help.tableau.com/current/online/es-es/security_auth_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7731381bf4c0f46bca863f2d7cbcbba720f19c82527c1e7d7b56970b9f91181c
description: Enable Salesforce accounts for single sign-on to Tableau Cloud using OpenID Connect.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Autenticación de Salesforce

Si su organización utiliza Salesforce, puede habilitar Tableau Cloud o Tableau Cloud Manager (TCM) de modo que pueda usar cuentas de Salesforce para el inicio de sesión único (SSO) con autenticación multifactor (MFA) usando OpenID Connect. A partir de la primavera de 2021, Tableau admite la autenticación de Salesforce como un nuevo tipo de autenticación. A partir de octubre de 2024, TCM admitirá la autenticación de Salesforce.

Cuando habilita la autenticación de Salesforce, se dirige a los usuarios a la página de inicio de sesión de Salesforce para que introduzcan sus credenciales, almacenadas por Salesforce. Este escenario también admite escenarios en los que Salesforce federa la autenticación con otro IdP.

## Requisito de nombre de usuario

El nombre de usuario que se utiliza en su organización de Salesforce debe coincidir con el campo de nombre de usuario en Tableau Cloud o TCM. Ambos nombres de usuario están en formato de correo electrónico, aunque es posible que no se utilicen como direcciones de correo electrónico. Compruebe que estos atributos coincidan. Si no es así, configure el tipo de autenticación de Salesforce y luego consulte la sección a continuación: [Nombres de usuario no coincidentes](#mismatch).

## Cambiar y configurar el tipo de autenticación

Si su organización ya usa Salesforce, entonces configurar el tipo de autenticación en Salesforce en Tableau Cloud o TCM es un proceso de tres pasos.

**Para Tableau Cloud**

1. En Salesforce, instale el [paquete de la aplicación conectada de Tableau Cloud](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB). Para permitir que los usuarios inicien sesión en Tableau Cloud desde su organización, administre el acceso a su aplicación conectada asignando los perfiles o conjuntos de permisos adecuados. Además, configure la aplicación conectada como preaprobada por el administrador. Para obtener más información, consulte [Gestionar otros parámetros de acceso a una aplicación conectada](https://help.salesforce.com/articleView?id=connected_app_manage_additional_settings.htm&type=5&language=en_US).
2. En Tableau Cloud, cambie a la autenticación de Salesforce haciendo lo siguiente:
    
    1. En Tableau Cloud, inicie sesión como administrador del sitio.
    2. Seleccione Ajustes > Autenticación, haga clic en el Nueva configuración y seleccione Salesforce desde el menú desplegable Autenticación.
    3. Escriba un nombre para la configuración.  
        
        **Nota:** Las configuraciones creadas antes de enero de 2025 (Tableau 2024.3) no se pueden cambiar de nombre.
    4. (Opcional) Si ha configurado su organización de Salesforce para utilizar un dominio personalizado para el inicio de sesión de los usuarios, deberá configurar Tableau Cloud para redirigir a los usuarios a la página de inicio de sesión. Haga clic en Editar mi dominio para escribir su dominio de Salesforce. Tableau Cloud verificará el dominio y luego lo agregará como una URL de inicio de sesión.
    
    ![](/tableau/current/es-es/online/es-es/Img/to_site_auth_salesforce.png)
3. Agregue nuevos usuarios (o actualice cualquier usuario anterior) para usar Salesforce como su tipo de autenticación configurado.
    
    - Para agregar usuarios, consulte [Añadir usuarios a un sitio](https://help.tableau.com/current/online/es-es/sites_addusers.htm).
    - Para actualizar el método de autenticación de un usuario, consulte [Definir el tipo de autenticación de usuario](https://help.tableau.com/current/online/es-es/users_set_auth_type.htm).

**Para TCM**

1. En Salesforce, instale el [paquete de la aplicación conectada de Tableau Cloud](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB) en Salesforce. Para permitir que los usuarios inicien sesión en TCM desde su organización, administre el acceso a su aplicación conectada asignando los perfiles o conjuntos de permisos adecuados. Además, configure la aplicación conectada como preaprobada por el administrador. Para obtener más información, consulte [Gestionar otros parámetros de acceso a una aplicación conectada](https://help.salesforce.com/articleView?id=connected_app_manage_additional_settings.htm&type=5&language=en_US).
2. En TCM, cambie a la autenticación de Salesforce haciendo lo siguiente:
    
    1. En TCM, inicie sesión como administrador de nube.
    2. Seleccione Configuración > Autenticación y seleccione la casilla de verificación Habilitar un método de autenticación adicional.
    3. En el menú desplegable Autenticación, seleccione Salesforce.
    4. (Opcional) Si ha configurado su organización de Salesforce para utilizar un dominio personalizado para el inicio de sesión de los usuarios, deberá configurar TCM para redirigir a los usuarios a la página de inicio de sesión. Haga clic en Editar mi dominio para escribir su dominio de Salesforce. TCM verificará el dominio y luego lo agregará como una URL de inicio de sesión.
3. Agregue nuevos usuarios (o actualice cualquier usuario anterior) para usar Salesforce como su tipo de autenticación configurado.
    
    - Para agregar usuarios, consulte [Administrar usuarios con Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm).
    - Para actualizar el método de autenticación de un usuario, consulte [Definir el tipo de autenticación de usuario](https://help.tableau.com/current/online/es-es/users_set_auth_type.htm).

## Solución de problemas

### Nombres de usuario no coincidentes

Si los usuarios existentes en Tableau Cloud están usando nombres de usuario que no coinciden con sus nombres de usuario correspondientes en Salesforce, siga este procedimiento:

1. Cambie el usuario existente de Tableau Cloud a un rol en el sitio sin licencia para evitar el consumo de licencias.
2. Agregue el nuevo usuario de Tableau Cloud para la autenticación de Salesforce, asegurándose de que el nombre de usuario coincida con el nombre de usuario en su organización de Salesforce.
3. Si es necesario, migre el contenido anterior perteneciente al antiguo nombre de usuario en Tableau Cloud al nuevo usuario.

### Error al iniciar sesión con OAUTH\_APP\_BLOCKED en la URL de retorno

Este problema surge cuando un usuario configurado con la autenticación de Salesforce intenta iniciar sesión y no se le redirige. Tableau Cloud mostrará un mensaje:

No se pudo iniciar sesión. Inténtelo otra vez.

Si continúa recibiendo este mensaje, recopile la información de estado a continuación y envíela a Atención al cliente.

Además, la URL de retorno en el navegador del usuario incluye la siguiente cadena:

/public/oidc/login?error=OAUTH\_APP\_BLOCKED&error\_description=this+app+is+blocked+by+admin&state=...

Esto indica que su organización está bloqueando la aplicación conectada dentro de Salesforce. Algunos clientes de Salesforce preocupados por la seguridad bloquean todas las aplicaciones conectadas e implementan la funcionalidad de lista de permisos API que evitará que la aplicación conectada funcione.

Para solucionar este problema, asegúrese de que la aplicación conectada [Tableau Cloud: inicio de sesión de usuario de Salesforce a través de OIDC](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB) esté instalada y tenga aplicados los perfiles de usuario y los conjuntos de permisos adecuados.  
Para obtener más información, consulte:

- [Gestionar acceso a una aplicación conectada](https://help.salesforce.com/articleView?id=sf.connected_app_manage.htm&type=5)
- [Gestionar otros parámetros de acceso a una aplicación conectada](https://help.salesforce.com/articleView?id=sf.connected_app_manage_additional_settings.htm&type=5)

### No se puede editar el nombre de la configuración

Las configuraciones creadas antes de enero de 2025 (Tableau 2024.3) no se pueden cambiar de nombre..