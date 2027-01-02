---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a859d9acbf055c5903444911db74a0cabc43de2f97de9f3b254ab207a4626f1
title: Añadir usuarios restantes a Tableau Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/guides/migration/cloud_migration_part6.md
canonical_url: https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part6.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1056d12eb63dec3bddc643ba40201adf4cb5826bca2ff547fe46e245f3037ec1
description: Está en la Guía de migración manual de Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Añadir usuarios restantes a Tableau Cloud

Está en la [Guía de migración manual de Tableau Cloud.](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm) Esta guía describe cómo migrar manualmente las implementaciones de Tableau Server con menos de 100 usuarios a Tableau Cloud.

Ahora que migró todo el contenido y configuró sus proyectos, grupos y permisos, puede agregar el resto de sus usuarios (o todos).

Este tema describe cómo añadir usuarios en un sitio. Para agregar o eliminar usuarios y modificar sus roles en varios sitios, los administradores de la nube pueden usar Tableau Cloud Manager. Para obtener más información, consulte [Administrar usuarios con Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm).

## Añadir usuarios

Tan pronto como agregue usuarios, podrán acceder al contenido. Asegúrese de seguir los procedimientos en [Configurar permisos y acceso al contenido para usuarios migrados](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part5.htm) antes de agregar usuarios.

También recomendamos obtener información sobre los roles en el sitio del usuario antes de migrar a Tableau Cloud. Consulte [Establecer los roles en el sitio de los usuarios](https://help.tableau.com/current/online/es-es/users_site_roles.htm).

Puede agregar usuarios manualmente como se muestra a continuación. Si tiene muchos usuarios y desea importarlos por lotes con un archivo CSV, consulte [Importar usuarios](https://help.tableau.com/current/online/es-es/users_import.htm).

### Añadir usuarios manualmente

1. Cuando inicie sesión en el sitio de Tableau Server, seleccione **Usuarios**.
2. En la página Usuarios, haga clic en Añadir usuarios y, después, haga clic en Añadir usuarios por nombre de usuario.
    
    ![](/tableau/current/es-es/guides/migration/es-es/Img/users_add_online.png)
3. Seleccione el método de autenticación con el que desea que los usuarios importados inicien sesión en Tableau Cloud. Si no se configura ninguna autenticación en el sitio, a los usuarios importados se les asignará Tableau con el método de autenticación MFA.
    
    **Nota:** Puede ir a la página Usuarios para cambiar el tipo de autenticación de los usuarios en cualquier momento después de agregarlos.
4. En el cuadro **Introducir nombres de usuario**, escriba los nombres de usuario de los usuarios (en formato de dirección de correo electrónico). Si añade más de un usuario, separe cada nombre de usuario con un punto y coma.
    
    Por ejemplo, _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. Seleccione un rol en el sitio en la lista desplegable para asignar dicho rol en el sitio a todos los usuarios que añada.
    
    Para ver las definiciones de rol en el sitio, consulte [Establecer los roles de sitio de los usuarios](https://help.tableau.com/current/online/es-es/users_site_roles.htm).
6. Haga clic en Agregar usuarios.

Si el nombre de usuario de un usuario nuevo ya está asociado con una cuenta en tableau.com, es necesario que el usuario inicie sesión con la dirección de correo electrónico y contraseña para dicha cuenta.

Si el nombre de usuario de un usuario nuevo no está asociado aún con una cuenta en tableau.com, es necesario que el usuario proporcione un nombre, un apellido y una contraseña.

Hasta que el usuario proporcione estos valores, su entrada en la lista de usuarios de Tableau Server mostrará las direcciones de correo electrónico precedidas por un punto. Por ejemplo:

`.snguyen@example.com`

Después de que el usuario inicie sesión, la entrada se actualizará para mostrar el nombre completo. Por ejemplo:

`Susan Nguyen`

## Flujo de trabajo de migración

Esta guía está organizada según un proceso detallado para migrar a Tableau Cloud:

1. [Planificar su migración](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part1.htm)
2. [Crear y configurar un sitio de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part2.htm)
3. [Migrar conexiones virtuales](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part2-5.htm)
4. [Migrar fuentes de datos, libros de trabajo y flujos de Prep a Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part3.htm)
5. [Volver a crear programas de actualización para Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part4.htm)
6. [Configurar permisos y acceso al contenido para usuarios migrados](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part5.htm)
7. **Usted está aquí**: agregar usuarios a Tableau Cloud
8. [Lista de verificación de migración de usuarios finales](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part7.htm)