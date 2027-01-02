---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e29cb00905c1e709843d2833d459c3f4b6825b8157f9aeb32d06dafb7d0cae35
title: Añadir usuarios a Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/users_add.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/users_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a15858ec54c7bddff01a90516761c87f1b8a99bffd528d35a5d79031a4e8b5c
description: Add users to Tableau Server one at a time or in batches.
---
[Saltar al contenido principal](#main-content)

# Añadir usuarios a Tableau Server

Puede añadir usuarios a Tableau Server uno a uno o por lotes. Puede añadirlos al servidor como usuarios sin licencia para después añadirlos a los sitios y asignarles roles en el sitio cuando los incorpore en Tableau Server. También puede añadir usuarios a sitios y especificar sus roles en el sitio simultáneamente. Tras esta operación, ya podrán iniciar sesión.

## Antes de empezar

- Si su Tableau Server está configurado con un almacén de identidades externo de Active Directory, consulte [Administración de usuarios en implementaciones con almacenes de identidades externos](https://help.tableau.com/current/server-linux/es-es/users_manage_ad.htm) para saber cómo afectan a la administración de usuarios de Tableau los distintos dominios, la nomenclatura de los dominios, NetBIOS y el formato de los nombres de usuario de Active Directory.
    
    **Nota:** En el contexto de la sincronización de usuarios y grupos, Tableau Server configurado con el almacén de identidades de LDAP equivale a Active Directory. Las características de sincronización de Active Directory funcionan perfectamente en Tableau Server con las soluciones de directorio de LDAP debidamente configuradas.
- Verifique que tiene suficientes licencias de usuario y de rol para su base de usuarios. Si intenta añadir un usuario a un rol en el sitio para el que no tiene licencias, recibirá un mensaje un error.
- Para añadir licencias de usuario a la implementación de Tableau Server, visite el [Portal del cliente](http://customer.tableausoftware.com/) de Tableau para adquirir licencias y las claves de producto correspondientes. Una vez que haya adquirido las licencias, consulte [Añadir capacidad a Tableau Server](https://help.tableau.com/current/server-linux/es-es/capacity_add.htm) para actualizar el servidor con las nuevas claves.
- Los pasos de este tema describen cómo añadir un usuario individual y asignarle su rol en el sitio. Para añadir usuarios en lotes, consulte [Importar usuarios](https://help.tableau.com/current/server-linux/es-es/users_import.htm).

## Cuando se añaden usuarios a nivel de servidor o a nivel de sitio

En los entornos de un solo sitio, los administradores de servidor pueden agregar usuarios en la página Usuarios.

![Opción para agregar usuarios en Tableau Cloud.](/tableau/current/es-es/server-linux/es-es/Img/sites_add_user_ss_list.png)

Una vez que agregue un sitio a Tableau Server, se convertirá en un servidor de múltiples sitios con las páginas Usuarios del servidor (donde aparecen todos los usuarios del servidor de todos los sitios) y Usuarios del sitio. Solo los administradores del servidor pueden obtener acceso a la página Usuarios del servidor y, además, tanto los administradores de sitio como los administradores del servidor pueden obtener acceso a la página Usuarios de sitio.

![Usuarios del sitio en Tableau Cloud.](/tableau/current/es-es/server-linux/es-es/Img/sites_add_user_siteusers.png)

La página Usuarios de servidor es el único lugar donde puede asignar usuarios a varios sitios, eliminar usuarios del servidor y, si el servidor utiliza autenticación local, restablecer las contraseñas de los usuarios.

![Una lista de usuarios de Tableau Server con la opción de Agregar usuarios.](/tableau/current/es-es/server-linux/es-es/Img/sites_addusers1.png)

## Añadir un usuario al servidor

Al agregar un usuario, el flujo de trabajo cambia dependiendo de si al menos un [grupo de identidades](https://help.tableau.com/current/server-linux/es-es/identity_pools.htm) está configurado para Tableau Server.

### No hay grupos de identidades configurados

Si no se configuran grupos de identidades, es decir, Tableau Server solo usa el aprovisionamiento y la autenticación de usuarios configurados durante la configuración de Tableau Server (también conocido como el grupo inicial (TSM configurado)), siga los pasos que se describen a continuación para agregar un usuario.

1. En el menú del sitio, seleccione Administrar todos los sitios > Usuarios y haga clic en Añadir usuarios.
    
    Para añadir un usuario a un sitio, seleccione el sitio y vaya a la página Usuarios.
    
    ![Opción para agregar usuarios en Tableau Server.](/tableau/current/es-es/server-linux/es-es/Img/sites_adduser_srv.png)
2. Aplique una de las siguientes opciones:
    
    - Si el servidor está configurado para la **autenticación local**, haga clic en Nuevo usuario y escriba un nombre de usuario. Con la autenticación local, la mejor manera de evitar conflictos de nombres de usuario es proporcionar una dirección de correo electrónico para el nombre de usuario. Por ejemplo, _jperez@ejemplo.com_ en lugar de _jperez_.
        
        Los nombres de usuario no distinguen entre mayúsculas y minúsculas. Los caracteres no permitidos en los nombres de usuario son el carácter de punto y coma (;) y dos puntos (:).
    - Si el servidor está configurado para la **Autenticación con Active Directory**, haga clic en Usuario de Active Directory. Si va a añadir un usuario del mismo dominio de Active Directory donde se ejecuta Tableau Server, el dominio del servidor se dará por supuesto y puede escribir el nombre de usuario de AD sin el dominio.
        
        **Nota:** No escriba el nombre completo del usuario, ya que esto podría causar errores durante el proceso de importación.
3. Si el servidor está usando la autenticación local, proporcione lo siguiente:
    
    - Nombre para mostrar: escriba el nombre para mostrar del usuario (por ejemplo, _John Smith_).
    - Contraseña: escriba una contraseña para el usuario.
    - Confirmar contraseña: vuelva a escribir la contraseña.
    - Correo electrónico: es opcional y se puede agregar posteriormente en la configuración del perfil del usuario.
    - Los usuarios seleccionados son administradores del servidor: Especifique si el usuario debe ser administrador del servidor.
    - Nombre (membresía de sitio) / rol en el sitio: Si el usuario no es administrador de servidor, puede asignarle uno o más sitios (o ninguno), así como un rol en el sitio para cada sitio. No tiene por qué elegir la pertenencia al sitio ni el rol en el sitio en este momento. Si no especifica la pertenencia al sitio ni el rol en el sitio de un nuevo usuario del servidor, el usuario se añadirá únicamente como usuario del servidor con el rol en el sitio Sin licencia. Para obtener más información, consulte [Establecer los roles de sitio de los usuarios](https://help.tableau.com/current/server-linux/es-es/users_site_roles.htm).
4. Haga clic en Crear.
    
    ![Formulario para agregar un nuevo usuario en Tableau Server.](/tableau/current/es-es/server-linux/es-es/Img/sites_adduser_srv2.png)

### Uno o más grupos de identidades configurados

Al agregar un usuario, si se configuran uno o más grupos de identidades, primero debe seleccionar un grupo de identidades o el grupo inicial (TSM configurado), que es el aprovisionamiento y la autenticación de usuarios configurados en TSM durante la instalación de Tableau Server.

1. En el menú del sitio, seleccione Administrar todos los sitios > Usuarios y haga clic en Añadir usuarios > Crear nuevo usuario.
    
    Para añadir un usuario a un sitio, seleccione el sitio y vaya a la página Usuarios.
    
    ![Opción para agregar usuarios en Tableau Server.](/tableau/current/es-es/server-linux/es-es/Img/sites_adduser_srv_create_new_user.png)
2. En el cuadro de diálogo Añadir nuevos usuarios, seleccione el grupo de identidades al que desea agregar el usuario.
    
    ![Agregar nuevos usuarios desde una agrupación inicial.](/tableau/current/es-es/server-linux/es-es/Img/sites_adduser_idpool_select.png)
3. Aplique una de las siguientes opciones:
    
    - Si el grupo de identidades que seleccionó en el paso 2 está configurado para el almacén de identidades LOCAL y la autenticación LOCAL:
        
        1. En el cuadro de diálogo Nuevo usuario, en el cuadro de texto Nombre de usuario, escriba un nombre de usuario. Con la autenticación local, la mejor manera de evitar conflictos de nombres de usuario es proporcionar una dirección de correo electrónico para el nombre de usuario. Por ejemplo, _jperez@ejemplo.com_ en lugar de _jperez_.
            
            Los nombres de usuario no distinguen entre mayúsculas y minúsculas. Los caracteres no permitidos en los nombres de usuario son el carácter de punto y coma (;) y dos puntos (:).
            
            ![Cuadro de diálogo Agregar nuevo usuario.](/tableau/current/es-es/server-linux/es-es/Img/sites_adduser_idpool_local_newuser.png)
        2. Escriba la siguiente información:
            
            - Nombre para mostrar: escriba el nombre para mostrar del usuario (por ejemplo, _John Smith_).
            - Contraseña: escriba una contraseña para el usuario.
            - Confirmar contraseña: vuelva a escribir la contraseña.
            - Correo electrónico (opcional): es opcional y se puede agregar posteriormente en la configuración del perfil del usuario.
            - Los usuarios seleccionados son administradores del servidor: Especifique si el usuario debe ser administrador del servidor.
            - Rol en el sitio: si el usuario no es un administrador del servidor, puede asignarle un rol en el sitio. No tiene por qué elegir el rol en el sitio en este momento. Si no especifica el rol en el sitio de un nuevo usuario, el usuario se añadirá únicamente como usuario del servidor con el rol en el sitio Sin licencia. Para obtener más información, consulte [Establecer los roles de sitio de los usuarios](https://help.tableau.com/current/server-linux/es-es/users_site_roles.htm).
        3. Cuando haya terminado, haga clic en Crear usuario.
    - Si el grupo de identidades que seleccionó en el paso 2 está configurado para un almacén de identidades LOCAL con autenticación OIDC:
        
        1. En el cuadro de diálogo Nuevo usuario, en el cuadro de texto Nombre de usuario, escriba un nombre de usuario. Con la autenticación local, la mejor manera de evitar conflictos de nombres de usuario es proporcionar una dirección de correo electrónico para el nombre de usuario. Por ejemplo, _jperez@ejemplo.com_ en lugar de _jperez_.
            
            Los nombres de usuario no distinguen entre mayúsculas y minúsculas. Los caracteres no permitidos en los nombres de usuario son el carácter de punto y coma (;) y dos puntos (:).
            
            ![Cuadro de diálogo Agregar nuevo usuario.](/tableau/current/es-es/server-linux/es-es/Img/sites_adduser_idpool_local_newuser_ad.png)
        2. Escriba la siguiente información:
            
            - Nombre para mostrar: escriba el nombre para mostrar del usuario (por ejemplo, _John Smith_).
            - Contraseña: escriba una contraseña para el usuario.
            - Identificador (opcional): escriba el identificador que desea asociar con el usuario. Los identificadores son para propósitos de coincidencia de identidad. Para obtener más información, consulte [Nombres de usuario e identificadores en Tableau](https://help.tableau.com/current/server-linux/es-es/identity_pools.htm#usernames_identifiers).
            - Correo electrónico (opcional): es opcional y se puede agregar posteriormente en la configuración del perfil del usuario.
            - Sitio y Rol en el sitio: si el usuario no es administrador de servidor, puede asignarle uno o más sitios (o ninguno), así como un rol en el sitio para cada sitio. No tiene por qué elegir la pertenencia al sitio ni el rol en el sitio en este momento. Si no especifica la pertenencia al sitio ni el rol en el sitio de un nuevo usuario del servidor, el usuario se añadirá únicamente como usuario del servidor con el rol en el sitio Sin licencia. Para obtener más información, consulte [Establecer los roles de sitio de los usuarios](https://help.tableau.com/current/server-linux/es-es/users_site_roles.htm).
            - Convertir a los usuarios seleccionados en administradores del servidor: especifique si el usuario debe ser administrador del servidor.
        3. Cuando haya terminado, haga clic en Crear usuario.
    - Si el grupo de identidades que seleccionó en el paso 2 está configurado para un almacén de identidades ACTIVE\_DIRECTORY o LDAP:
        
        1. Escriba el nombre de usuario de AD o LDAP sin el dominio. En este flujo de trabajo, está agregando un usuario del mismo dominio de Active Directory con el que se configuró Tableau Server se en TSM durante la instalación de Tableau Server. Por lo tanto, se asumirá el dominio del servidor y podrá escribir el nombre de usuario de AD o LDAP sin el dominio.
            
            **Nota:** No escriba el nombre completo del usuario, ya que esto podría causar errores durante el proceso de importación.
            
            ![Importar usuarios desde Active Directory.](/tableau/current/es-es/server-linux/es-es/Img/sites_adduser_idpool_ad.png)
        2. Cuando haya terminado, haga clic en Importar usuarios.