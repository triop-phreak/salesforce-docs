---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: abcc0568771c71d421c5f550e9432633bd63d4d25ffdb24eafcc220bb4d26542
title: Ver, administrar o eliminar usuarios
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/users_view.md
canonical_url: https://help.tableau.com/current/online/es-es/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 98dc29aafd5714373701741e7e0d32da4770f7f9e0bad1214f8605022bd5d53e
description: View, manage, or remove users on a Tableau Cloud site.
---
[Saltar al contenido principal](#main-content)

# Ver, administrar o eliminar usuarios

Los administradores de sitios pueden administrar los usuarios de un sitio, por ejemplo, añadiendo y eliminando usuarios, definiendo los grupos de los que son miembros, estableciendo sus roles de sitio, etc.

Ver y administrar usuarios en un sitio

Inicie sesión en un sitio como administradordel servidor y, después, seleccione Usuarios. En esta página puede hacer lo siguiente para administrar usuarios:

- Establecer la pertenencia a un grupo, establecer un rol en el sitio o eliminar el usuario del sitio. En el caso de que haya configurado el sitio para el inicio de sesión único (SSO), puede establecer el método de autenticación de los usuarios seleccionados.
    
    ![La lista de usuarios del sitio con el rol en el sitio resaltado en el menú de acciones.](/tableau/current/es-es/online/es-es/Img/user_site_view_settings_cloud.png)
- Seleccionar un nombre de usuario para consultar sus datos (por ejemplo, el contenido que tiene, las vistas a las que está suscrito y la configuración de su cuenta).
    
    La página Configuración de un usuario está disponible para usted cuando un usuario es miembro únicamente de los sitios de los cuales usted es administrador. En Cuenta, puede actualizar la dirección de correo electrónico donde el usuario recibe notificaciones. La dirección de correo electrónico se utiliza únicamente para fines de notificación y no para iniciar sesión. Por motivos de seguridad, solo puede actualizar la dirección de correo electrónico de un usuario que sea miembro de un solo sitio.

Buscar usuarios (o grupos)

Para buscar un usuario concreto (o un grupo ), utilice el alternador de filtro situado en la esquina superior derecha para que aparezca el cuadro de búsqueda y el filtro de roles de sitio. Después, utilice el cuadro de búsqueda o los filtros para buscar los usuarios (grupos) que quiera. La operación de búsqueda comprueba los atributos Nombre visible y Nombre de usuario.

El cuadro de búsqueda admite el carácter comodín (\*). Por ejemplo, al buscar `John*`, se mostrarán todos los nombres que comiencen por _John_.

Además, puede hacer lo siguiente:

- Utilice el carácter comodín (\*) con un carácter especial para buscar nombres que contengan caracteres especiales. Por ejemplo, `sync-*` o `*sync-*`.
- Utilice el carácter comodín (\*) con las condiciones AND u OR al filtrar nombres de usuarios. Por ejemplo, buscar `*aw* AND John*` devuelve todos los usuarios cuyos nombres de usuario contienen _aw_ y cuyos nombres comienzan con _John_.
    - Tenga en cuenta que el comodín con AND u OR solo está disponible al filtrar nombres de usuario, no nombres para mostrar.
- Al buscar nombres con signos diacríticos, los nombres deben escribirse con signos diacríticos exactos para obtener resultados relevantes. Por ejemplo, para buscar _José_, se debe escribir `José`. Buscar `Jose` no devolverá resultados.

![Una barra de búsqueda y menús desplegables para filtrar por rol en el sitio.](/tableau/current/es-es/online/es-es/Img/user_view_search.png)

Quitar usuarios de un sitio

Puede eliminar un usuario solo si este no tiene ningún contenido (proyectos, libros de trabajo, vistas, fuentes de datos, colecciones o alertas de datos, por ejemplo). Si intenta eliminar un usuario que tiene contenido, el rol en el sitio del usuario se establecerá en **Sin licencia**, pero no se eliminará.

Si el grupo predeterminado Todos los usuarios ha habilitado la opción Conceder roles en el sitio al iniciar sesión, el contenido de ese usuario debe reasignarse a otro usuario o quitarse antes de que no se puedan quitar o anular las licencias. Para obtener más información sobre Otorgar rol al iniciar sesión, consulte [Eliminar usuarios afectados por Conceder roles al iniciar sesión](https://help.tableau.com/current/online/es-es/grant_role.htm#remove). Para obtener más información sobre cómo cambiar la propiedad del contenido, consulte [Administrar la propiedad del contenido](https://help.tableau.com/current/online/es-es/owner.htm)

**Nota:** en Tableau Server, cuando un administrador elimina un usuario de un sitio (y el usuario solo forma parte de ese sitio en concreto), el usuario también se elimina del servidor.

1. Inicie sesión en un sitio como administrador y vaya a la página Usuarios. Seleccione uno o varios usuarios que quiera eliminar y, después, seleccione Acciones > Eliminar del sitio.
    
    ![La lista de usuarios del sitio con el menú de acciones.](/tableau/current/es-es/online/es-es/Img/user_site_remove_server.png)
2. Haga clic en **Eliminar usuarios** en el cuadro de diálogo de confirmación.