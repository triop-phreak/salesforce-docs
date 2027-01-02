---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4bb03305db1fa5b4257f524809bbf77bf361f111f199cdd523c1694dac21e5e
title: Añadir proyectos y mover contenido a proyectos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/projects_add.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/projects_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60e53ad0f66c3f4fda2024107ce7d633d2d59e2e6465033d1c25d3e827d7a741
description: Add top-level and nested projects and move content between them.
---
[Saltar al contenido principal](#main-content)

# Añadir proyectos y mover contenido a proyectos

El contenido de Tableau (como libros de trabajo o fuentes de datos) debe estar en un proyecto. A partir de Tableau Server 2022.3 y Tableau Cloud de octubre de 2022, si tiene licencia de Data Management y Catalog está habilitado, los recursos externos (como bases de datos y tablas) también pueden estar en proyectos. Los administradores de servidores y sitios pueden agregar o quitar proyectos de nivel superior de un sitio y mover el contenido publicado de un proyecto a otro. Los líderes de proyecto con roles en el sitio adecuados pueden añadir o quitar proyectos secundarios, así como mover contenido entre proyectos en los que tengan acceso de líder de proyecto.

En este artículo se indican los pasos para crear y mover proyectos. Le recomendamos que también se familiarice con el siguiente contenido relacionado:

- Para obtener más información sobre los proyectos y cuándo o por qué utilizarlos, consulte [Utilizar los proyectos para administrar el acceso a contenido](https://help.tableau.com/current/server-linux/es-es/projects.htm).
- Antes de crear jerarquías de proyecto, familiarícese con [Permisos](https://help.tableau.com/current/server-linux/es-es/permissions.htm#projectpermissions).
- Para ver los roles en el sitio específicos que permiten acceso completo de líder de proyecto, consulte [Administración a nivel de proyecto](https://help.tableau.com/current/server-linux/es-es/projects.htm#project-admin).

## Agregar un proyecto de nivel superior o secundario (anidado)

1. Cuando haya iniciado sesión en Tableau Server como administrador o líder de proyecto, seleccione Explorar y siga uno de estos procedimientos:
    
    - Seleccione Nuevo > Proyecto para crear un nuevo proyecto de nivel superior (solo los administradores pueden realizar esta operación).
    - Vaya al proyecto en el que desea crear un subproyecto, ábralo y seleccione Nuevo > Proyecto. Si no está seguro de dónde encontrar el proyecto secundario, seleccione Todos los proyectos en el menú desplegable junto a Explorar o use los filtros en la parte superior derecha.
2. Escriba el nombre y la descripción del proyecto y, a continuación, haga clic en Crear.
    
    ![Cuadro de diálogo Nuevo proyecto con campos para un nombre de proyecto y una descripción.](/tableau/current/es-es/server-linux/es-es/Img/projects_new1.png)
    
    Puede incluir formato e hipervínculos en la descripción del proyecto. Seleccione **Mostrar marcas de formato** para ver la sintaxis. También puede [Añadir una imagen de proyecto](https://help.tableau.com/current/server-linux/es-es/custom_projectimage.htm).
    
    Al especificar la descripción de un proyecto, incluya un espacio entre letras mayúsculas y paréntesis para mostrar el contenido dentro de ellas, como "PROYECTO (a)". Omitir este espacio causará problemas de visualización en la descripción del proyecto.
    
    **Nota:** para editar una descripción de proyecto más adelante, selecciónela para abrirla, seleccione el icono de información junto al nombre y haga clic en **Editar** .

## Utilizar el árbol de proyectos para navegar por los proyectos

De forma predeterminada, el panel Explorar muestra un árbol de proyectos para ayudar a navegar fácilmente por sus proyectos. Puede utilizar el árbol de proyectos para encontrar subproyectos dentro de una carpeta de proyectos. También puede utilizar el árbol de proyectos para buscar proyectos.  

![El árbol del proyecto en el panel de exploración en Tableau Cloud.](/tableau/current/es-es/server-linux/es-es/Img/Cloud_ProjectTree.png)  

Puede ocultar y mostrar el árbol del proyecto haciendo clic en el icono del árbol del proyecto ubicado en el panel Explorar.  
  
![El icono del árbol del proyecto en el panel de exploración en Tableau Cloud.](/tableau/current/es-es/server-linux/es-es/Img/Cloud_ProjectTreeIcon.png)  

> [!TIP]
> 
> **Nota:** Para asegurarse de que el árbol del proyecto sea visible, mantenga un ancho de ventana del navegador de al menos 1441 px en la página Explorar. Una ventana más estrecha (1440 px o menos) o una pantalla de menor resolución ocultarán el árbol del proyecto.

## Mover un recurso a otro proyecto

1. En la sección Explorar, busque el recurso que desea mover. Puede usar los filtros en la parte superior derecha para buscar, o puede navegar a través de la jerarquía del proyecto.
2. En el menú Acciones (…) del libro de trabajo, seleccione Mover.
3. Seleccione el nuevo proyecto para el libro de trabajo y, a continuación, haga clic en Mover contenido.
    
    ![](/tableau/current/es-es/server-linux/es-es/Img/projects_move_project.png)
    
    Mover un proyecto incluye mover todos sus contenidos, incluidos los proyectos secundarios y sus recursos.

### Cómo afecta el movimiento de proyectos a los permisos

Cuando se mueve un proyecto, los permisos de líder de proyecto se adaptan al nuevo entorno del proyecto.

- Cuando la jerarquía del proyecto de destino está **bloqueada**, los permisos del líder de proyecto anteriores se retiran y los permisos de líder de proyecto nuevos se conceden según los que se han establecido en el nivel superior de la jerarquía de destino.
- Cuando la jerarquía del proyecto de destino es **personalizable**, los permisos del líder de proyecto anteriores concedidos de forma implícita se retiran, los permisos de líder de proyecto establecidos de forma explícita se conservan y los permisos de líder de proyecto nuevos se conceden según los que se han establecido en el nivel superior de la jerarquía de destino.

Cuando mueve un proyecto y recursos, los permisos pueden verse afectados. Para obtener más información, consulte [Permisos](https://help.tableau.com/current/server-linux/es-es/permissions.htm#moveproject).

## Eliminar un proyecto

Al eliminar un proyecto, todo el contenido de Tableau del proyecto también se eliminará. Si desea eliminar un proyecto, pero no su contenido, mueva el contenido a otro proyecto y, a continuación, elimine el proyecto.

Los recursos externos, como bases de datos y tablas, no se eliminan, pero se mueven al Proyecto predeterminado de recursos externos. (En Tableau Server 2022.3 y versiones anteriores, los recursos se pueden encontrar en Recursos externos).

**Importante**

- No es posible deshacer la eliminación de un proyecto.
- Cuando se elimina un proyecto se suprime todo su contenido de Tableau, incluidos los proyectos secundarios y el contenido de los mismos, pero no los recursos externos.
- No puede eliminar el proyecto predeterminado o el proyecto predeterminado de recursos externos.

Para eliminar un proyecto:

1. En la sección Explorar, busque el proyecto que desea eliminar. Si no está seguro de dónde encontrar el proyecto, seleccione Todos los proyectos en el menú desplegable junto a Explorar o use los filtros en la parte superior derecha.
2. En el menú Acciones (…) del proyecto, seleccione Mover.
3. Confirme que desea eliminar el proyecto.

## Requisitos para mover recursos

Mover un recurso equivale, a nivel práctico, a eliminarlo de un proyecto y publicarlo en otro. Para los usuarios que no son administradores, los permisos necesarios en el proyecto de origen son distintos a los permisos necesarios en el proyecto de destino.

### Rol de sitio necesario

Para mover recursos, los usuarios deben tener uno de los siguientes roles de sitio:

- Administrador de servidor (solo Tableau Server)
- Creator del administrador de sitio o Explorer del administrador de sitio
- Creator o Explorer (puede publicar)

Los usuarios con un rol de sitio de Administrador de servidor o de Administrador de sitio no necesitan ninguna funcionalidad adicional.

### Permisos necesarios para el proyecto _al_ que los usuarios mueven contenido

Los usuarios no administradores deben tener la capacidad Publicar para el proyecto de destino.

### Permisos necesarios para el proyecto _desde_ el que los usuarios mueven contenido

Los usuarios no administradores deben:

- Ser el propietario del proyecto, el líder del proyecto o el propietario del contenido del proyecto original
    
    O
- Tener la capacidad Mover para el contenido (o, en el caso de las fuentes de datos, ser el propietario de la fuente de datos). Al mover una base de datos con sus tablas, el usuario debe tener la capacidad de mover tanto para la base de datos _como para_ sus tablas.

Para obtener más información sobre cómo mover recursos, consulte [Mover contenido](https://help.tableau.com/current/server-linux/es-es/permissions.htm#MoveContent).