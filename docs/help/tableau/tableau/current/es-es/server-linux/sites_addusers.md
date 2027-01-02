---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f11dd50264bd844c5f962c6f9472c238408884ef866d7492e2e5abff190ffe9e
title: Añadir usuarios a un sitio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/sites_addusers.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2f3e177837ce02d764c1ac99695592ee44893bd78104dcd806e0991bcee4584
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[Saltar al contenido principal](#main-content)

# Añadir usuarios a un sitio

Debe añadir todos los usuarios que necesiten obtener acceso a Tableau Server (para explorar, publicar o editar contenido, o para administrar el sitio). Los administradores disponen de las siguientes opciones para añadir usuarios:

- Añadir una cuenta de usuario local o una cuenta de usuario desde Active Directory, como se describe más adelante en este artículo.
    
    También puede agregar usuarios importando un grupo de Active Directory. Consulte [Crear grupos mediante Active Directory](https://help.tableau.com/current/server-linux/es-es/groups_create_ad.htm).
    
    En el caso de Tableau Server en Linux, todas las comunicaciones de directorio externas se configuran y administran con un almacén de identidades de LDAP. En el contexto de la sincronización de usuarios y grupos, Tableau Server configurado con el almacén de identidades de LDAP equivale a Active Directory. Las características de sincronización de Active Directory funcionan perfectamente en Tableau Server con las soluciones de directorio de LDAP debidamente configuradas.
- [Importar usuarios](https://help.tableau.com/current/server-linux/es-es/users_import.htm) con un archivo CSV creado siguiendo las [Pautas de archivos de importación CSV](https://help.tableau.com/current/server-linux/es-es/csvguidelines.htm).

## Acceso de administrador de sitio a la administración de usuarios

De forma predeterminada, los administradores de sitio pueden añadir y eliminar usuarios de un sitio. En la página Configuración del sitio, los administradores de servidor pueden revocar esa funcionalidad, de modo que solo los administradores de servidor puedan administrar los usuarios del sitio.

> [!TIP]
> 
> **Consejo**: Los perfiles de administrador conceden a los usuarios que no son administradores capacidades específicas en torno a la gestión de usuarios y grupos sin aumentar su acceso al contenido.

El administrador de sitio solo puede editar una cuenta de usuario local existente si el administrador tiene acceso a todos los sitios a los que pertenece el usuario. Por ejemplo, si el Usuario1 pertenece a los sitios A y B, un administrador del sitio B únicamente no puede editar el nombre completo del Usuario1 ni restablecer la contraseña.

**Nota:** Al utilizar la autenticación local, si un administrador del sitio puede agregar y eliminar usuarios, podrá saber si un nombre de usuario está configurado como usuario en cualquier sitio de Tableau Server.

## Añadir usuarios locales a un sitio

1. Inicie sesión en Tableau Server como administrador y, si procede, seleccione el sitio.
2. Seleccione Usuarios. En la página Usuarios, haga clic en Añadir usuarios y, después, haga clic en Crear nuevo usuario.
    
    ![Un cuadro de diálogo con opciones para agregar nuevos usuarios o importar usuarios desde un archivo CSV.](/tableau/current/es-es/server-linux/es-es/Img/users1_local.png)
3. Escriba un nombre de usuario. Con la autenticación local, usar una dirección de correo electrónico como el nombre de usuario es la mejor forma de evitar conflictos de nombres de usuario (por ejemplo, _lrodriguez@example.com_ en lugar de _lrodriguez_).
    
    ![Un nuevo formulario de creación de cuenta de usuario.](/tableau/current/es-es/server-linux/es-es/Img/users2_local.png)
    
    Los nombres de usuario no distinguen entre mayúsculas y minúsculas. Los caracteres no permitidos en los nombres de usuario son el carácter de punto y coma (;) y dos puntos (:).
    
    Escriba información también en los campos siguientes:
    
    - Nombre para mostrar: escriba el nombre para mostrar del usuario (por ejemplo, _Laura Rodriguez_).
    - Contraseña: escriba una contraseña para el usuario.
    - Confirmar contraseña: vuelva a escribir la contraseña.
    - Correo electrónico: es opcional y se puede agregar posteriormente en la configuración del perfil del usuario.
4. Seleccione un rol de sitio.
    
    Para ver las definiciones de rol en el sitio, consulte [Establecer los roles de sitio de los usuarios](https://help.tableau.com/current/server-linux/es-es/users_site_roles.htm).
5. Haga clic en Crear usuario.

## Añadir usuarios de Active Directory a un sitio

Antes de añadir usuarios a un sitio, no olvide consultar [Administración de usuarios en implementaciones con almacenes de identidades externos](https://help.tableau.com/current/server-linux/es-es/users_manage_ad.htm) para comprender cómo múltiples dominios, los nombres de los dominios, NetBIOS y el formato del nombre de usuario de Active Directory influyen en la administración de usuarios de Tableau.

1. En un sitio, haga clic en Usuarios, Agregar usuarios y en Usuarios de Active Directory.
    
    ![Un cuadro de diálogo para elegir cómo agregar usuarios al sitio.](/tableau/current/es-es/server-linux/es-es/Img/users_site_add_AD.png)
2. Escriba uno o varios nombres de usuario (separados por punto y coma).
    
    Por ejemplo, _tdavis; jjohnson; hwilson_
    
    Si va a agregar un usuario que proviene del dominio de Active Directory donde se ejecuta el servidor, puede escribir el nombre de usuario de AD sin el dominio. Se presupone el dominio del servidor.
    
    **Nota:** No escriba el nombre completo del usuario en este campo, ya que puede provocar errores en el proceso de importación.
3. Seleccione un rol de sitio.
    
    Para ver las definiciones de rol en el sitio, consulte [Establecer los roles de sitio de los usuarios](https://help.tableau.com/current/server-linux/es-es/users_site_roles.htm).
4. Haga clic en Importar usuarios.

## Eliminar usuarios locales

1. Inicie sesión en Tableau Server como administrador, seleccione el sitio y abra la página Usuarios.
2. Seleccione las casillas de verificación situadas junto a los nombres de los usuarios y, en el menú Acciones, seleccione Eliminar.
    
    Si un usuario es miembro únicamente del sitio actual y no tiene ningún contenido, se eliminará del servidor.
    
    Si un usuario eliminado del sitio actual es miembro de otros sitios del servidor, su estado no se modificará en dichos sitios.

## Información relacionada

- También puede [Añadir usuarios a Tableau Server](https://help.tableau.com/current/server-linux/es-es/users_add.htm) sin tener afiliación a un sitio.
- Si actualiza Tableau Server a la versión 2018.1 o a una versión posterior desde una versión anterior a la 2018.1, sin activar las licencias basadas en usuarios, se verán afectados los usuarios a los que se haya asignado el rol en el sitio Viewer (Observador) en la versión anterior a la 2018.1 del servidor.
    
    Para obtener más información, consulte la sección "Licencias basadas en usuarios" de [Información general sobre licencias](https://help.tableau.com/current/server-linux/es-es/license_server_overview.htm#User-based) y [Establecer los roles de sitio de los usuarios](https://help.tableau.com/current/server-linux/es-es/users_site_roles.htm).