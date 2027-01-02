---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9fae4a642027138181241eb94f6db0698d84ae6134c9fcce411524512c773fe3
title: Permita que los usuarios soliciten acceso a contenidos y proyectos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/Request_access.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/Request_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8b6ac389948943adde7e96fb5ade25b914ede04061bc325922c0735d64f2090
description: Let site users request access to content and projects they don't have permission for.
---
[Saltar al contenido principal](#main-content)

# Permita a los usuarios del sitio solicitar el acceso al contenido

Los permisos determinan si un usuario puede acceder a un libro de trabajo, fuente de datos o contenido de un proyecto. Si un usuario hace clic en un contenido o en un proyecto al que no tiene acceso, puede enviar una solicitud de acceso al propietario que controla los permisos para ese contenido.

![Cuadro de diálogo Solicitar acceso](/tableau/current/es-es/server-linux/es-es/Img/request_access.png)

Cuando alguien solicita acceso, el propietario que controla los permisos de ese contenido (ya sea a nivel de proyecto o de cuaderno de trabajo) recibe un correo electrónico con el nombre y el correo electrónico del solicitante, el contenido o el proyecto solicitado, y un enlace para conceder acceso al contenido. En Tableau Server versión 2022.3 y anteriores, el propietario recibe un enlace al contenido para administrar los permisos en lugar de un enlace para otorgar acceso directamente.

1. En la notificación por correo electrónico, seleccione Autorizar el acceso.
2. En el cuadro de diálogo que aparece, para otorgar la plantilla de permisos de visualización, seleccione Autorizar el acceso. Para otorgar permisos que no sean la plantilla de vista, seleccione Administrar permisos.
    
    ![Cuadro de diálogo Autorizar el acceso](/tableau/current/es-es/server-linux/es-es/Img/grant_access.png)

Si un usuario solicita acceso a un libro de trabajo y los permisos de contenido están bloqueados en el proyecto, entonces el propietario del proyecto recibe la solicitud. Asimismo, si un usuario solicita acceso a un libro de trabajo y el propietario del libro de trabajo administra los permisos del proyecto, entonces es el propietario del libro de trabajo el que recibe la solicitud.

Una vez concedido el permiso, el propietario puede enviar un correo electrónico al solicitante para hacerle saber que tiene permisos de visualización sobre el proyecto o el libro de trabajo.

## Configuración predeterminada

La configuración de Solicitud de acceso está activada de forma predeterminada en sitios nuevos. Para activar la configuración si se ha desactivado:

1. Vaya a la pestaña General de la página Configuración de su sitio.
    - Si tiene un solo sitio, en el panel de navegación lateral, haga clic en Configuración y General.
    - Si tiene varios sitios, seleccione el sitio que desea configurar y haga clic en Configuración y General.
2. En la pestaña General, vaya hasta Solicitar acceso y seleccione Dejar que los usuarios soliciten acceso a proyectos, libros de trabajo y vistas.
3. Haga clic en Guardar.

## Configurar los permisos de proyecto

Puede controlar quién recibirá la solicitud de acceso ajustando los permisos de contenido del proyecto. Si los permisos de contenido:

- Están bloqueados en el proyecto, el propietario del proyecto recibe la solicitud.
- Personalizable: El libro de trabajo recibe la solicitud.

Para gestionar el acceso a los contenidos usando proyectos, consulte [Utilizar los proyectos para administrar el acceso a contenido](https://help.tableau.com/current/server-linux/es-es/projects.htm) y [Permisos](https://help.tableau.com/current/server-linux/es-es/permissions.htm#lock-project-permissions).

Para obtener más información sobre cómo se evalúan las normas de autorización, consulte [Permisos](https://help.tableau.com/current/server-linux/es-es/permissions.htm#evaluate-permission-rules): Evaluar las reglas de permiso.

## Cambiar los permisos de proyecto

_Para administradores y líderes de proyectos_

Los permisos pueden establecerse a nivel de proyecto tanto para el proyecto en sí como para cualquier contenido del proyecto. Por ejemplo, si los permisos de los libros de trabajo se configuran a nivel de proyecto, todos los libros de trabajo publicados en ese proyecto heredan esos permisos predeterminados. Sin embargo, el Creator puede cambiar los permisos durante la publicación o ciertos usuarios pueden cambiar los permisos en el contenido publicado. Para hacer cumplir los permisos establecidos a nivel de proyecto, los **Permisos de contenido** se pueden fijar al proyecto. Para obtener más información consulte [Bloquear los permisos de recursos](https://help.tableau.com/current/server-linux/es-es/permissions_projects.htm#LockProject).

Para establecer los permisos a nivel de proyecto:

1. Vaya al proyecto
2. Abra el menú Acciones (...) y haga clic en **Permisos**. Se abre el cuadro de diálogo de permisos.

Este cuadro de diálogo tiene dos áreas principales: las reglas de permiso en la parte superior y la cuadrícula de permisos efectivos en la parte inferior. Utilice las pestañas para navegar entre los tipos de contenido.

![Ventana de permisos del proyecto con la fila Grupo resaltada.](/tableau/current/es-es/server-linux/es-es/Img/perms_projectwrkbkperms.png)

Con una fila seleccionada en la parte superior, se llena la cuadrícula de permisos efectivos. Use esto para verificar los permisos. Al colocar el cursor sobre un indicador de función, aparece información sobre por qué se permite o se niega el uso de la función para un determinado usuario.

6. Para modificar una regla de permisos existente, seleccione la regla y haga clic en los cuadros de capacidad para alternar entre permitido, denegado y no especificado.
7. Para crear una nueva regla:
    1. Seleccione \+ Añadir regla de grupo/usuario.
    2. Seleccione un grupo o usuario del cuadro desplegable. Esto crea una fila donde se puede configurar la regla de permiso.
8. En la fila de la regla de permisos
    1. elija una plantilla de función de permisos existente en el cuadro desplegable para cada pestaña de tipo de contenido.
    
    ![Ventana de reglas de permisos con la opción Explorar seleccionada en el menú Plantilla personalizada.](/tableau/current/es-es/server-linux/es-es/Img/perms_projwkbk_templates.png)
    
    3. O cree una regla personalizada navegando a una pestaña de tipo de contenido y haciendo clic en las capacidades. Un clic establece la función como **Permitida**, dos clics la establecen como **Denegada**, y un tercer clic borra la selección**(Sin especificar)**.
9. Cuando acabe, haga clic en **Guardar**.

## Cambiar los permisos de contenido

_Para administradores, líderes de proyectos y propietarios de contenidos_

Si los permisos son personalizables, se podrán modificar los permisos de cada elemento del contenido.

> [!WARNING]
> 
> **Advertencia**: Tableau recomienda bloquear los permisos para el proyecto. Estos pasos solo son relevantes para el contenido de los proyectos en los que los permisos son personalizables.

### Establecer permisos para el contenido

1. Navegar al contenido (libro de trabajo, fuente de datos, flujo, función de datos)
2. Abra el menú Acciones (...) y haga clic en **Permisos**. Se abre el cuadro de diálogo de permisos.

Este cuadro de diálogo tiene dos áreas principales: las reglas de permiso en la parte superior y la cuadrícula de permisos efectivos en la parte inferior.

![Tabla de permisos de usuario y roles en el sitio.](/tableau/current/es-es/server-linux/es-es/Img/perms_workbook_siteroles.png)

Con una fila seleccionada en la parte superior, se llena la cuadrícula de permisos efectivos. Use esto para verificar los permisos. Al colocar el cursor sobre un cuadrado de función, aparece información sobre por qué se permite o se niega el uso de la función para un determinado usuario.

6. Para modificar una regla de permiso existente, abra el menú Acciones (...) de esa fila y haga clic en **Editar**.
7. Para crear una nueva regla:
    1. Seleccione \+ Añadir una regla de usuario o de grupo.
    2. Si es necesario, utilice el cuadro desplegable de la derecha para cambiar entre grupos y usuarios.
    3. Seleccione un grupo o usuario del cuadro desplegable. Esto crea una fila donde se puede configurar la regla de permiso.
8. En la fila correspondiente a la regla de permisos, elija una plantilla de función de permisos existente en el cuadro desplegable o cree una regla personalizada haciendo clic en las funciones.

Un clic establece la función como **Permitida**, dos clics la establecen como **Denegada**, y un tercer clic borra la selección**(Sin especificar)**.

10. Cuando acabe, haga clic en **Guardar**.

### Establecer los permisos de una vista

En algunas situaciones, puede ser valioso especificar los permisos de una vista independientemente del libro de trabajo que la contiene. Para establecer permisos en una vista publicada, vaya a la vista dentro de un libro de trabajo publicado y siga los pasos anteriores.

> [!WARNING]
> 
> **Advertencia**: si bien es posible establecer permisos a nivel de vista dentro de un libro de trabajo, se recomienda gestionar los permisos a nivel de proyecto (o libro de trabajo) en la medida de lo posible. Para que las vistas hereden los permisos, el proyecto se debe bloquear o el libro de trabajo se debe publicar con la opción **Mostrar hojas como pestañas**. Consulte [Permita a los usuarios del sitio solicitar el acceso al contenido](#sheettabs) para obtener más información.