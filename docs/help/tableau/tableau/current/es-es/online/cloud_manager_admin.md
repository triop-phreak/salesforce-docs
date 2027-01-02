---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cdb7cb44ec5475e29ea6e867bcc49382d9887b1420da1efeb94afbf7e0b9e276
title: Rol y tareas del administrador de nube
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/cloud_manager_admin.md
canonical_url: https://help.tableau.com/current/online/es-es/cloud_manager_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8df5190e80d0f53c2cc045f90f0b1abf87bac277a34bf3d69feb39043ad7a196
description: Understand the Tableau Cloud Manager cloud administrator role and how it differs from site admin.
---
[Saltar al contenido principal](#main-content)

# Rol y tareas del administrador de nube

Este tema describe el rol de un administrador de la nube, resalta en qué se diferencia del rol de administrador del sitio y define las responsabilidades principales de Tableau Cloud Manager (TCM).

## Definición del rol del administrador de nube

El administrador de la nube es responsable de supervisar los sitios de Tableau Cloud en su organización. A diferencia del administrador del sitio, que administra la configuración específica del sitio y los permisos de contenido, el administrador de la nube opera a nivel de inquilino y maneja responsabilidades más amplias, como la administración de usuarios en múltiples sitios, la supervisión de licencias y la creación de sitios. Para obtener más información sobre la administración de inquilinos y sitios en Tableau Cloud, consulte [Comprender la administración de inquilinos y sitios en Tableau Cloud](https://help.tableau.com/current/online/es-es/cloud_manager_intro.htm#tenant-site-info).

### Licencias y acceso

El rol de un administrador de la nube es única en comparación con los roles en el sitio tradicionales. Los administradores de la nube solo tienen acceso a Tableau Cloud Manager y, como no tienen acceso al sitio, no consumen una licencia de Tableau Cloud. Si se requieren acceso al sitio, se les puede asignar un rol en el sitio a través de TCM, de forma que puedan acceder a cualquier sitio dentro del inquilino.

## Responsabilidades clave de un administrador de la nube

Las siguientes son las responsabilidades principales de los administradores de la nube en Tableau Cloud Manager:

- **Administrar usuarios en todos los sitios:** los administradores de la nube supervisan a los usuarios en todos los sitios dentro de Tableau Cloud, como agregar o eliminar usuarios y ajustar los roles en el sitio a nivel de inquilino.
- **Carga masiva de usuarios en todos los sitios:** los administradores de la nube pueden importar una gran cantidad de usuarios y configurar el acceso al sitio mediante archivos CSV. La carga masiva es beneficiosa para administrar el acceso de los usuarios en múltiples sitios en implementaciones a gran escala.
- **Supervisión de licencias generales:** los administradores de la nube supervisan y administran activamente las licencias de Tableau Cloud estableciendo límites de roles en el sitio, lo que les permite agregar usuarios hasta un número específico.
- **Crear sitios:** los administradores de la nube son responsables de la creación y eliminación de sitios dentro de Tableau Cloud. Establecen el marco inicial de los sitios asignando el nombre, la región y el administrador inicial del sitio. Después de configurar un sitio, la responsabilidad administrativa se transfiere a los administradores del sitio que administran las operaciones a nivel del sitio.

### Tareas fuera del alcance del administrador de la nube

Los administradores de la nube se centran en la gestión a nivel de inquilinos y no se encargan directamente de la gestión diaria de sitios específicos. Para obtener acceso al sitio y realizar tareas como configurar permisos específicos del sitio, administrar contenido y personalizar sitios en detalle, también se les debe asignar el rol de administrador del sitio. Para obtener más información sobre cómo modificar la pertenencia al sitio de un usuario, consulte [Administrar la pertenencia de los usuarios a un sitio](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm#manage-site-membership).

En este tema, revisamos las diferencias entre los roles de administrador de la nube y administrador del sitio. Sin embargo, ambas funciones podrían estar cubiertas por la misma persona en su organización. En la práctica, puede dividir estas responsabilidades de la forma que sea más adecuada para su entorno.