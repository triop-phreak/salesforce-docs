---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b5547f45d5b046b4df10eb225e3a0804ba2d67bddc688e40bd84a65a1f2fefa
title: "Inicio rápido: permisos"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/qs_permissions.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/qs_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: acc5b47dcb33914b952e0539e638a55be0a8a8059dbd479fa59d09c8b46b7f8b
description: "Quick start: create group permission rules for projects."
products:
  - Tableau Server
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Inicio rápido: permisos

Una regla de permiso es un conjunto de capacidades que define qué acceso tiene un grupo o usuario a un contenido, como un libro de trabajo, un proyecto o una fuente de datos.

Para administrar los permisos de manera eficiente:

- Elimine permisos del grupo Todos los usuarios antes de crear más grupos
- Configure permisos de plantilla en el proyecto **Predeterminado** antes de crear más proyectos
- Administre permisos para grupos, no para usuarios
- Administre permisos para proyectos, no para contenido

## Crear reglas de permisos de grupo para proyectos

Para obtener detalles sobre los siguientes pasos, consulte el [artículo principal sobre permisos](https://help.tableau.com/current/server/es-es/permissions.htm). Esta guía de inicio rápido es una descripción general y no contiene muchos detalles importantes sobre los permisos y la administración de permisos.

### 1\. Añadir usuarios a grupos

Una forma común de administrar los permisos es usar grupos para usuarios que deberían tener los mismos permisos.

1. Si es necesario, agregue usuarios al sitio.
2. En un sitio, seleccione **Grupos**.
3. Si es necesario, cree un grupo usando la opción **Añadir grupo**.
4. Haga clic en el nombre de un grupo para abrirlo, luego use el botón **Agregar usuarios** para agregar usuarios existentes al grupo.

### 2\. Acceder a la configuración de permisos a nivel de proyecto

La página Explorar muestra el contenido del sitio. Use el menú desplegable para mostrar Proyectos de nivel superior o Todos los proyectos (para ver también proyectos anidados).

Vaya al proyecto que desea actualizar, abra el menú Acciones (…) y elija Permisos.

![Un menú desplegable con opciones para compartir, agregar a colecciones, cambiar el nombre, mover, cambiar permisos, cambiar el propietario y eliminar el proyecto.](/tableau/current/es-es/server-linux/es-es/Img/project_permissions_actionmenu.png)

### 3\. Crear una regla de permisos

Seleccione **Agregar regla de grupo/usuario** para crear una nueva regla de permiso.

El menú desplegable de plantilla incluye un atajo para aplicar un conjunto inicial de capacidades al grupo.

Si lo desea, personalice la regla de permisos haciendo clic en una capacidad para establecerla como **Permitida** o **Denegada**, o déjela como **Sin especificar**.

![Niveles de permisos para el proyecto.](/tableau/current/es-es/server-linux/es-es/Img/permissionrule.jpg)

El rol en el sitio del usuario, su propiedad sobre el contenido y cómo está establecida su capacidad Configurar permisos determinan si un usuario puede establecer permisos.

### 4\. Ver los permisos efectivos de un usuario

Una vez que haya guardado la regla de permisos del grupo, podrá ver los permisos vigentes del usuario para cada usuario. Haga clic en un nombre de grupo para ver los usuarios incluidos y sus permisos. Sitúe el ratón sobre un cuadro de capacidad para ver una descripción emergente con detalles sobre si la capacidad está permitida o denegada.

#### Roles de sitio

El rol de sitio de un usuario determina los permisos máximos permitidos para dicho usuario.

- Los administradores de servidor y de sitio pueden acceder a todo el contenido del sitio y actuar sobre el contenido.
- Los propietarios siempre tienen acceso total al contenido que han publicado. Cuando los permisos del proyecto principal no están bloqueados, los propietarios pueden cambiar los permisos del contenido que han publicado.

Para obtener más información, consulte [Establecer los roles de sitio de los usuarios](https://help.tableau.com/current/server-linux/es-es/users_site_roles.htm) y [Utilizar los proyectos para administrar el acceso a contenido](https://help.tableau.com/current/server-linux/es-es/projects.htm).

#### Lógica de permisos

- **Denegado** prevalece sobre **Permitido**.
- Resultados **No especificado** en **Denegado** si no se especifican otros permisos.
- Los permisos de usuario específicos para el contenido tienen prioridad frente a los permisos de grupo para el contenido. Es decir, los permisos de usuario sustituyen a los de grupo.

Para obtener más información consulte [Permisos vigentes](https://help.tableau.com/current/server-linux/es-es/permission_effective.htm).