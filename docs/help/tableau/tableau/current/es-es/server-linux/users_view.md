---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4cbb5f2540f5dabbca83a86ea93af12ee1a2114eba9b78a141fe31909aada519
title: Ver, administrar o eliminar usuarios
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/users_view.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fec1cae885a82ee1ea562b420ba38dd3eb0a5cd2d629b102bc52e026fe3ef6d4
description: View, manage, or remove users on a Tableau Cloud site.
---
[Saltar al contenido principal](#main-content)

# Ver, administrar o eliminar usuarios

Los administradores de servidores pueden administrar los usuarios de un sitio, por ejemplo, añadiendo y eliminando usuarios, definiendo los grupos de los que son miembros, estableciendo sus roles de sitio, etc. Los administradores de servidor pueden administrar los usuarios de varios sitios a la vez desde la página Todos los sitios.

> [!TIP]
> 
> **Consejo**: Los [Perfiles de administrador](https://help.tableau.com/current/server-linux/es-es/admin_profiles.htm) conceden a los usuarios que no son administradores capacidades específicas en torno a la gestión de usuarios y grupos sin aumentar su acceso al contenido.

Ver y administrar usuarios en un sitio

Inicie sesión en un sitio como administradordel sitio, o como usuario con un perfil de administrador con capacidades suficientes y, después, seleccione Usuarios. En esta página puede hacer lo siguiente para administrar usuarios:

- Establecer la pertenencia a un grupo, establecer un rol en el sitio o eliminar el usuario del sitio. En el caso de que haya configurado el sitio para el inicio de sesión único SAML, puede establecer el tipo de autenticación de los usuarios seleccionados. Si el servidor está configurado para las directivas de contraseña y el bloqueo de acceso a la cuenta, puede desbloquear el acceso a la cuenta bloqueada de un usuario. Si su servidor está configurado para uno o más [grupos de identidad](https://help.tableau.com/current/server-linux/es-es/identity_pools.htm), puede agregar o eliminar usuarios.
    
    ![La lista de usuarios del sitio con el menú de acciones.](/tableau/current/es-es/server-linux/es-es/Img/user_site_remove_server.png)
- Seleccionar un nombre de usuario para consultar sus datos (por ejemplo, el contenido que tiene, las vistas a las que está suscrito y la configuración de su cuenta).
    
    La página Configuración del usuario está disponible si se cumplen las siguientes condiciones:
    
    - El usuario es miembro únicamente de los sitios que controla el administrador de sitio.
    - Los administradores del sitio pueden administrar usuarios de forma predeterminada. Los administradores de Tableau Server pueden cambiar este acceso para los administradores del sitio.
    
    ![El perfil de usuario con acciones resaltadas.](/tableau/current/es-es/server-linux/es-es/Img/user_site_view_settings2.png)
    
    Si el servidor está configurado para usar el sistema de administración de usuarios internos (autenticación local), puede editar el **Nombre de visualización**, el Correo electrónico y la **Contraseña** de los usuarios después de agregarlos. Si realiza muchos cambios, es más fácil importar los cambios desde un archivo CSV. Para ver más detalles, consulte [Importar usuarios](https://help.tableau.com/current/server-linux/es-es/users_import.htm) y [Pautas de archivos de importación CSV](https://help.tableau.com/current/server-linux/es-es/csvguidelines.htm).

Ver y editar usuarios del servidor

Inicie sesión en Tableau Server como administrador de servidor. En el menú Sitio, seleccione Administrar todos los sitios y, después, seleccione Usuarios.

Administrar la pertenencia de los usuarios a un sitio

De forma predeterminada, los administradores de sitio y servidor, o un usuario con un perfil de administrador con capacidades suficientes, pueden administrar usuarios a nivel de sitio específico. Los administradores de servidor también pueden administrar usuarios y sus roles de sitio en varios sitios, lo cual se hace en el nivel Todos los sitios (a nivel de servidor).

1. En el menú Sitio, seleccione **Administrar todos los sitios** y, después, seleccione Usuarios.
2. En la página Usuarios del servidor, seleccione las casillas de verificación situadas al lado de los usuarios y, después, seleccione Acciones > Pertenencia al sitio.
3. Seleccione uno o varios sitios y un rol en el sitio para cada sitio. Después, haga clic en Guardar.

Buscar usuarios (o grupos o sitios)

Para buscar un usuario concreto (o un grupo o un sitio), utilice el alternador de filtro situado en la esquina superior derecha para que aparezca el cuadro de búsqueda y el filtro de roles de sitio. Después, utilice el cuadro de búsqueda o los filtros para buscar los usuarios (grupos o sitio) que quiera. La operación de búsqueda comprueba los atributos Nombre visible y Nombre de usuario.

El cuadro de búsqueda admite el carácter comodín (\*). Por ejemplo, al buscar `John*`, se mostrarán todos los nombres que comiencen por _John_.

Asimismo:

- A partir de Tableau Server 2021.4.1, puede usar el carácter comodín (\*) con un carácter especial para buscar nombres que contengan caracteres especiales. Por ejemplo, `sync-*` o `*sync-*`.
- A partir de Tableau Server 2022.1.13, cuando busca nombres con signos diacríticos, los nombres deben escribirse con signos diacríticos exactos para obtener resultados relevantes. Por ejemplo, para buscar _José_, se debe escribir `José`. Buscar `Jose` no devolverá resultados.
- A partir de Tableau Server 2022.3.5, puede usar el carácter comodín (\*) con las condiciones AND u OR al filtrar nombres de usuarios. Por ejemplo, buscar `*aw* AND John*` devuelve todos los usuarios cuyos nombres de usuario contienen _aw_ y cuyos nombres comienzan con _John_.
    - Tenga en cuenta que el comodín con AND u OR solo está disponible al filtrar nombres de usuario, no nombres para mostrar.

![Una barra de búsqueda y menús desplegables para filtrar por rol en el sitio.](/tableau/current/es-es/server-linux/es-es/Img/user_view_search.png)

Quitar usuarios de un sitio

Puede eliminar un usuario solo si este no tiene ningún contenido (proyectos, libros de trabajo, vistas, fuentes de datos, colecciones o alertas de datos, por ejemplo). Si intenta eliminar un usuario que tiene contenido, el rol en el sitio del usuario se establecerá en **Sin licencia**, pero no se eliminará.

Si el grupo predeterminado Todos los usuarios ha habilitado la opción Conceder roles en el sitio al iniciar sesión, el contenido de ese usuario debe reasignarse a otro usuario o quitarse antes de que no se puedan quitar o anular las licencias. Para obtener más información sobre Otorgar rol al iniciar sesión, consulte [Eliminar usuarios afectados por Conceder roles al iniciar sesión](https://help.tableau.com/current/server-linux/es-es/grant_role.htm#remove). Para obtener más información sobre cómo cambiar la propiedad del contenido, consulte [Administrar la propiedad del contenido](https://help.tableau.com/current/server-linux/es-es/owner.htm)

**Nota:** en Tableau Server, cuando un administrador elimina un usuario de un sitio (y el usuario solo forma parte de ese sitio en concreto), el usuario también se elimina del servidor.

1. Inicie sesión en un sitio como administrador, o como usuario con un perfil de administrador con capacidades suficientes, y vaya a la página Usuarios. Seleccione uno o varios usuarios que quiera eliminar y, después, seleccione Acciones > Eliminar del sitio.
    
    ![La lista de usuarios del sitio con el menú de acciones.](/tableau/current/es-es/server-linux/es-es/Img/user_site_remove_server.png)
2. Haga clic en **Eliminar usuarios** en el cuadro de diálogo de confirmación.

Eliminar usuarios del servidor

Puede eliminar un usuario solo si este no tiene ningún contenido (proyectos, libros de trabajo, vistas o fuentes de datos). Si intenta eliminar un usuario que tiene contenido, el rol en el sitio del usuario se establecerá en Sin licencia, pero no se eliminará.

Si un usuario es miembro de varios sitios y tiene contenido en cualquiera de estos sitios, se eliminará de los sitios en los que no tenga contenido. El usuario seguirá siendo miembro de los sitios en los que tenga contenido, pero su rol en el sitio pasará a ser "Sin licencia".

1. En el menú del sitio, haga clic en Administrar todos los sitios y, a continuación, en Usuarios. En un entorno de un único sitio, haga clic en Usuarios.
    
    Seleccione uno o más usuarios para eliminarlos y, a continuación, haga clic en Acciones > Eliminar.
    
    ![Formulario para eliminar usuarios en Tableau Server.](/tableau/current/es-es/server-linux/es-es/Img/user_srvr_delete.png)
2. En el cuadro de diálogo de confirmación, haga clic en **Eliminar**.

Cambiar las contraseñas de los usuarios de un sitio único

Para cambiar la contraseña de un usuario con pertenencia en un sitio único, inicie sesión en Tableau Server como administrador de sitio o administrador de servidor, o un usuario con perfil de administrador y capacidades suficientes.

1. Asegúrese de que esté seleccionado en el menú el sitio correcto.
2. Haga clic en Usuarios.
3. Haga clic en el nombre visible de un usuario.
4. Haga clic en Configuración.
5. Haga clic en el vínculo Cambiar contraseña, edite la contraseña y, a continuación, haga clic en Guardar contraseña.
    
    ![Haga clic en el enlace Cambiar contraseña en la Configuración de usuario.](/tableau/current/es-es/server-linux/es-es/Img/users_change_password.png)

Cambiar contraseñas de usuarios de varios sitios

Para cambiar la contraseña de un usuario con pertenencia en varios sitios, inicie sesión en Tableau Server como administrador de servidor.

1. En el menú del sitio, haga clic en Administrar todos los sitios.
2. Haga clic en Usuarios.
3. Haga clic en el nombre visible de un usuario.
4. Haga clic en el vínculo Cambiar contraseña, edite la contraseña y, a continuación, haga clic en Guardar contraseña.
    
    ![Un formulario para cambiar su contraseña.](/tableau/current/es-es/server-linux/es-es/Img/users_change_password2.png)