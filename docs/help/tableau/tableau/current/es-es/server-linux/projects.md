---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d7867c9f3a7197887f2a5810c2b09ee669c96b37c32a2fe1edd987a371c3ad5
title: Utilizar los proyectos para administrar el acceso a contenido
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/projects.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/projects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ad91eb6241682d7c0c4a3aca705caffbeeececc2915912b9e35b08172ebaeda
description: Use projects to organize content and manage permissions on Tableau Cloud and Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Utilizar los proyectos para administrar el acceso a contenido

Cuando los usuarios de Tableau Desktop publican contenido en un sitio de Tableau Server, pueden seleccionar el _proyecto_ donde deseen publicarlo.

Los proyectos se pueden usar para la navegación, la organización y la administración de acceso a recursos como libros de trabajo, fuentes de datos, lentes y proyectos anidados. A partir de Tableau Cloud, octubre de 2022/Server 2022.3, si Data Management tiene licencia y Catalog está habilitado, un proyecto también puede contener recursos externos, como bases de datos.

La imagen siguiente muestra contenido del proyecto Operations de nivel superior en el entorno de creación web. El proyecto Operations contiene algunos proyectos anidados (resaltados) y libros de trabajo publicados. Un proyecto también puede contener otros tipos de recursos.

![](/tableau/current/es-es/server-linux/es-es/Img/project_and_content.png)

## Por qué utilizar los proyectos

Los proyectos le ayudan a crear procesos escalables para la administración del acceso a contenido publicado en Tableau Server. Sus ventajas incluyen:

- Permiten que los administradores deleguen la administración del contenido a los líderes de proyectos que trabajan con el contenido más estrechamente, sin tener que darles acceso de administrador al sitio o la configuración del servidor.
    - Los líderes de proyecto pueden crear proyectos anidados debajo de su proyecto de nivel superior, de manera que pueden mantener el contenido de su equipo dentro de una sola jerarquía.
    - **Nota:** Los propietarios de proyecto pueden eliminar los proyectos de nivel superior que les pertenezcan. Los líderes de proyecto no pueden eliminar proyectos de alto nivel.
- Pueden hacer que el sitio sea más fácil de navegar para los usuarios de autoservicio.
    - Segmentan el sitio de Tableau Server en áreas que proporcionan a los usuarios acceso en función de cómo utilizarán los datos publicados en dichas áreas o del grupo de usuario de Tableau con el que trabajan.
    - Puede ocultar los proyectos a los grupos que no necesiten utilizarlos, crear un esquema de nomenclatura de proyectos distintiva y aprovechar las descripciones de proyecto para aclarar cómo utilizar el proyecto.
- Le permiten realizar un seguimiento efectivo de los permisos.
    - Puede crear grupos en función del nivel de acceso al contenido que necesiten los usuarios del grupo y establecer permisos predeterminados en proyectos. Esto le permite saber exactamente las funcionalidades que los nuevos usuarios obtienen de forma predeterminada y las funcionalidades que todos los usuarios obtienen cuando se crea un nuevo proyecto.

### Cuándo crear jerarquías de proyecto (ejemplo)

Muchas organizaciones tienen varios o más grupos distintos de usuarios de Tableau, cada uno de los cuales tiene sus propias prioridades y líderes. Estos grupos pueden compartir cierto contenido disponible en toda la empresa (o incluso obtenido de un pool de fuentes de datos disponibles para toda la organización), pero principalmente utilizan datos e informes específicos para su equipo. En este caso o en uno similar, un ejemplo de uso de jerarquías de proyecto tendría un aspecto como el siguiente:

1. Usted, como administrador de servidor o del sitio, puede crear proyectos de máximo nivel para cada uno de los equipos de Tableau distintos.
2. En cada proyecto de máximo nivel, asigna la función de Líder de proyecto a los líderes de proyectos y cambia la propiedad del proyecto. Los líderes de proyecto son los administradores de contenido a nivel práctico, de modo que es importante que comprenda cómo funcionan los permisos en Tableau, junto con las prácticas recomendadas de administración de contenido de Tableau.
3. Cada líder de proyecto administra su proyecto y crea la estructura dentro del proyecto que funciona para su equipo. Es decir, puede crear los proyectos secundarios que necesiten en función de cómo colaboran los miembros de su equipo y cómo comparten los datos e informes.

La ventaja que tiene como administrador de sitio es que puede centrarse en el estado del sistema. La ventaja para los usuarios de Tableau es que las personas conocen las prácticas recomendadas para trabajar con Tableau y los datos que gestionan estos aspectos para sus equipos, sin tener que enviar solicitudes de TI para que cambien los permisos o añadan proyectos.

### Utilizar el árbol de proyectos para navegar por los proyectos

De forma predeterminada, el panel Explorar muestra un árbol de proyectos para ayudar a navegar fácilmente por sus proyectos. Puede utilizar el árbol de proyectos para encontrar subproyectos dentro de una carpeta de proyectos. También puede utilizar el árbol de proyectos para buscar proyectos.  

![El árbol del proyecto en el panel de exploración en Tableau Cloud.](/tableau/current/es-es/server-linux/es-es/Img/Cloud_ProjectTree.png)  

Puede ocultar y mostrar el árbol del proyecto haciendo clic en el icono del árbol del proyecto ubicado en el panel Explorar.  
  
![El icono del árbol del proyecto en el panel de exploración en Tableau Cloud.](/tableau/current/es-es/server-linux/es-es/Img/Cloud_ProjectTreeIcon.png)  

> [!TIP]
> 
> **Nota**: Para asegurarse de que el árbol del proyecto sea visible, mantenga un ancho de ventana del navegador de al menos 1441 px en la página Explorar. Una ventana más estrecha (1440 px o menos) o una pantalla de menor resolución ocultarán el árbol del proyecto.  

### ¿Por qué no utilizar sitios?

Los sitios funcionan bien cuando el contenido se mantiene completamente independiente durante todas las fases y no existe superposición entre los usuarios. Un buen ejemplo (y muy común) para el uso de múltiples sitios es crear un sitio para cada uno de los múltiples clientes externos, cuyo contenido publicado administra como consultor o proveedor.

Los proyectos ofrecen la flexibilidad que necesita para administrar los datos e informes compartidos, y los usuarios que pueden pertenecer a múltiples grupos. Los proyectos funcionan mejor que los sitios para la evolución del contenido desde el desarrollo hasta la fase de producción.

## Administración a nivel de proyecto

Para obtener más información sobre la administración de proyectos, consulte [Administrar permisos con proyectos](https://help.tableau.com/current/server-linux/es-es/permissions_projects.htm).

## Otros artículos de esta sección