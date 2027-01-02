---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 856ea1cdb5b3ee3913e42d643cd407afbae33f4331531566a3e9c9ef82b4965f
title: Añadir usuarios a un sitio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/sites_addusers.md
canonical_url: https://help.tableau.com/current/online/es-es/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89117807b6bfcbd65ac8687031db13628a2a43869c501d48b87f565661f20680
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[Saltar al contenido principal](#main-content)

# Añadir usuarios a un sitio

Debe añadir todos los usuarios que necesiten obtener acceso a Tableau Cloud (para explorar, publicar o editar contenido, o para administrar el sitio). Los administradores disponen de las siguientes opciones para añadir usuarios:

- Escribir los nombres de usuario de los usuarios (direcciones de correo electrónico) de manera individual.
- [Importar usuarios](https://help.tableau.com/current/online/es-es/users_import.htm) con un archivo CSV creado siguiendo las [Pautas de archivos de importación CSV](https://help.tableau.com/current/online/es-es/csvguidelines.htm).

Este tema está dirigido a administradores de sitios y analiza cómo agregar usuarios a nivel de sitio. Para administradores de la nube que agregan usuarios a Tableau Cloud Manager, consulte [Administrar usuarios con Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm).

### Añadir usuarios

1. Cuando inicie sesión en el sitio de Tableau Cloud, seleccione **Usuarios**.
2. En la página Usuarios, haga clic en Añadir usuarios y, después, haga clic en Añadir usuarios por nombre de usuario.
    
    ![](/tableau/current/es-es/online/es-es/Img/users_add_online.png)
3. Seleccione el método de autenticación con el que desea que los usuarios importados inicien sesión en Tableau Cloud. Si no se configura ninguna autenticación en el sitio, a los usuarios importados se les asignará Tableau con el método de autenticación MFA.
    
    **Nota:** Puede ir a la página Usuarios para cambiar el tipo de autenticación de los usuarios en cualquier momento después de agregarlos.
4. En el cuadro **Introducir nombres de usuario**, escriba los nombres de usuario de los usuarios (en formato de dirección de correo electrónico). Si añade más de un usuario, separe cada nombre de usuario con un punto y coma.
    
    Por ejemplo, _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. Seleccione un rol en el sitio en la lista desplegable para asignar dicho rol en el sitio a todos los usuarios que añada.
    
    Para ver las definiciones de rol en el sitio, consulte [Establecer los roles de sitio de los usuarios](https://help.tableau.com/current/online/es-es/users_site_roles.htm).
6. Haga clic en Agregar usuarios.

Si el nombre de usuario de un usuario nuevo ya está asociado con una cuenta en tableau.com, es necesario que el usuario inicie sesión con la dirección de correo electrónico y contraseña para dicha cuenta.

Si el nombre de usuario de un usuario nuevo no está asociado aún con una cuenta en tableau.com, es necesario que el usuario proporcione un nombre, un apellido y una contraseña.

Hasta que el usuario proporcione estos valores, su entrada en la lista de usuarios de Tableau Cloud mostrará las direcciones de correo electrónico precedidas por un punto. Por ejemplo:

`.snguyen@example.com`

Después de que el usuario inicie sesión, la entrada se actualizará para mostrar el nombre completo. Por ejemplo:

`Susan Nguyen`