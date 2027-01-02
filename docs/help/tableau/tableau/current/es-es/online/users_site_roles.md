---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cbf1ea22e1d1d7969d8a081fab42137fae5498853a9ea2b289c02d2645ba08db
title: Establecer los roles de sitio de los usuarios
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/users_site_roles.md
canonical_url: https://help.tableau.com/current/online/es-es/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1834c6f69817c187010f062992fb5b9108e893ff3cf419e4b6f9c8b8ea6e5a86
description: Set users' site roles to determine their level of access on a site.
---
[Saltar al contenido principal](#main-content)

# Establecer los roles de sitio de los usuarios

Al añadir usuarios a un sitio de o Tableau Cloud, independientemente del tipo de licencia que tengan, debe aplicarles un _rol en el sitio_. El rol en el sitio implica el nivel máximo de acceso que puede tener un usuario en el sitio. Junto con los permisos de contenido, el rol en el sitio determina quién puede publicar contenido, interactuar con él o solo ver el contenido publicado; o quién puede administrar los usuarios del sitio y el sitio en sí.

## Funcionamiento conjunto de las licencias de usuario, los roles de sitio y los permisos de contenido

La intersección del tipo de licencia de un usuario, el rol en el sitio y los permisos de contenido determina el nivel de acceso que tiene un usuario en el sitio de Tableau.

1. El tipo de licencia se asocia al usuario. El rol en el sitio que quiera asignar al usuario determina el tipo de licencia que necesita.
    
    Si un usuario es miembro de varios sitios de Tableau Cloud, debe tener una licencia para cada sitio al que pertenezca.
2. El rol en el sitio también se define a nivel de usuario. Si un usuario es miembro de varios sitios de Tableau Cloud, tendrá roles en el sitio independientes. Por ejemplo, un mismo usuario puede tener el rol Creador de administrador de sitio en un sitio y el rol Viewer en otro.
    
    El rol en el sitio define las capacidades máximas que puede tener el usuario.
3. Que el número máximo de funcionalidades del rol en el sitio estén disponibles para el usuario dependerá de los permisos establecidos en los recursos de contenido (proyectos, fuentes de datos, libros de trabajo…).

Por ejemplo, imagínese que un usuario tiene el siguiente acceso en un sitio:

- Licencia Creator
- rol en el sitio Explorer
- Capacidad de permisos de guardado en un proyecto

En este escenario, la licencia permite conectarse y crear nuevas fuentes de datos en el entorno de edición web o Tableau Desktop, y una regla de permiso les permite guardar en un proyecto. Sin embargo, su rol en el sitio les impide guardar, por lo que sus permisos efectivos no incluyen la capacidad de guardar. Por tanto, el usuario no puede publicar contenido en el sitio.

Incluso si un usuario tiene una licencia de Creador y un rol de Creador, si no tiene la capacidad de guardar al menos un proyecto, no puede publicar nada en el sitio.

Para obtener más información, consulte [Permisos](https://help.tableau.com/current/online/es-es/permissions.htm).

## Cambiar el rol en el sitio de un usuario

1. Inicie sesión en el sitio como administrador de sitio y vaya al área Usuarios.
2. Seleccione los usuarios y, a continuación, Acciones > Rol en el sitio.
    
    ![Una tabla de usuarios del sitio con un menú desplegable abierto que muestra la opción para eliminar usuarios.](/tableau/current/es-es/online/es-es/Img/users_siterole_change.png)
3. Seleccione el nuevo rol en el sitio y haga clic en Cambiar el rol en el sitio.
    
    ![Seleccione el nuevo rol en el sitio.](/tableau/current/es-es/online/es-es/Img/users_siterole_change_select_new.png)
    
    Puede situar el puntero sobre el icono de información para mostrar una matriz que indica el nivel máximo de capacidades generales que permite cada rol en el sitio. Para obtener más información, continúe con [Capacidades generales permitidas con cada rol en el sitio](#site-role-capabilities-summary).

## Capacidades generales permitidas con cada rol en el sitio

**Nota:** Esta información se centra en los roles en el _sitio_ y es más general. Para obtener una lista de tareas comunes específicas disponibles por cada rol de _licencia_, consulte la matriz de la pestaña [Equipos y organizaciones](https://www.tableau.com/es-es/pricing/teams-orgs "Abra la página de precios de Tableau para licencias basadas en suscripción en una nueva ventana del navegador.") en la página de precios de Tableau.

### Roles en el sitio de Tableau

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:35%"><col style="width:65%"></colgroup><thead><tr><th style="background-color:#ccc;">Nombre del rol en el sitio</th><th style="background-color:#ccc;">Funcionalidades máximas que admite este rol en el sitio</th></tr></thead><tbody><tr><td colspan="2" style="background-color: #eaeaea;"><p><strong>Roles de inquilino que no utilizan una licencia</strong></p></td></tr><tr><td colspan="2">: los usuarios con este rol tienen acceso a Tableau Cloud Manager.</td></tr><tr><td>Administrador de la nube</td><td><p>Disponible solo en Tableau Cloud Manager; no asignable en sitios de Tableau Cloud.</p><p>Este rol es el nivel más alto de administración dentro de Tableau Cloud y permite la creación de sitios, la administración de usuarios y la asignación de licencias en toda su organización a nivel de inquilino.</p><p>Los administradores de la nube no consumen licencias y solo tienen acceso a Tableau Cloud Manager. Para obtener acceso al sitio, los administradores de la nube pueden asignarse un rol en el sitio a través de Tableau Cloud Manager, de manera que puedan acceder a cualquier sitio dentro del inquilino. Para obtener más información, consulte <a href="https://help.tableau.com/current/online/es-es/cloud_manager_intro.htm" class="xref">Utilizar Tableau Cloud Manager</a>.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>Roles en el sitio que utilizan una licencia <span class="mc-variable Variables.sku-creator variable">Creator</span></strong></p></th></tr><tr><td colspan="2"><p>Los usuarios que tengan estos roles en el sitio tienen acceso a los clientes de Tableau, como Tableau Prep, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Bridge y Tableau&nbsp;Mobile.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">Creator del administrador de sitio</span></p></td><td><p>Este es el máximo nivel de acceso para un sitio de Tableau Cloud.</p><p>Acceso sin restricciones al contenido, como se ha descrito antes, pero a nivel del sitio. Conectarse a los datos externos de Tableau desde el navegador, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> o Tableau Prep, crear fuentes de datos, y crear y publicar contenido.</p><p>En Tableau Server, los administradores de servidor pueden elegir si los administradores de sitio tienen permiso o no para administrar usuarios y para asignar roles de sitio y la pertenencia a un sitio. De forma predeterminada en Tableau Server (y siempre en Tableau Cloud), los administradores de sitio tienen permiso para usar estas funcionalidades.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>Se parece al antiguo rol en el sitio Publicador, aunque ahora admite nuevas funcionalidades. Este rol en el sitio ofrece a los usuarios que no son administradores el máximo nivel del acceso al <em>contenido</em>.</p><p>Permite conectarse a datos de Tableau o a datos externos desde el navegador, crear y publicar flujos, fuentes de datos y libros de trabajo, acceder a plantillas de inicio para dashboards y utilizar funcionalidades de interacción en las vistas publicadas. También permite conectarse a datos desde Tableau Prep o <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, publicar (cargar/guardar) y descargar flujos, libros de trabajo y fuentes de datos.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Roles en el sitio que utilizan una licencia <span class="mc-variable Variables.sku-explorer variable">Explorer</span></p></th></tr><tr><td colspan="2"><p>Los usuarios que tengan estos roles en el sitio pueden acceder al servidor desde el navegador o desde Tableau Mobile.</p></td></tr><tr><td><p>Explorer del administrador de sitio</p></td><td><p>El mismo acceso a la configuración de los sitios y usuarios que Creator del administrador de sitio, pero no puede conectarse a datos externos ni a conexiones virtuales desde el entorno de edición web.</p><p>Se puede conectar a las fuentes de datos publicadas de Tableau para crear libros de trabajo, y editar y guardar los libros de trabajo existentes. No se pueden editar y guardar los flujos existentes. No pueden publicar flujos de Tableau Prep.</p></td></tr><tr><td><p>Explorer (puede publicar)</p></td><td><p>Puede publicar libros desde trabajo desde la web con fuentes de datos existentes, navegar por las vistas publicadas e interactuar con ellas y utilizar todas las funcionalidades de interacción.</p><p>En el entorno de edición web, puede editar y guardar los libros de trabajo existentes. Puede ejecutar flujos de Tableau Prep si se le conceden los permisos de <span class="uicontrol">ejecución de flujos</span>. No puede guardar nuevas fuentes de datos independientes desde conexiones de datos insertadas en libros de trabajo y no puede conectarse a datos externos o conexiones virtuales ni crear nuevas fuentes de datos. No se pueden editar y guardar los flujos existentes. No pueden publicar flujos de Tableau Prep.</p></td></tr><tr><td><p>Explorer</p></td><td><p>Puede navegar por las vistas publicadas e interactuar con ellas. Se puede suscribir a contenido, crear alertas basadas en datos, conectarse a fuentes de datos publicadas de Tableau y abrir libros de trabajo en el entorno de creación web para consultas ad hoc, pero no puede guardar el trabajo. No puede conectarse a una conexión virtual. No se pueden editar y guardar los flujos existentes. No pueden publicar ni ejecutar flujos de Tableau Prep.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><a name="viewer"></a>Roles en el sitio que utilizan una licencia Viewer</p></th></tr><tr><td><p>Viewer</p></td><td><p>Puede ver las vistas publicadas creadas por otros usuarios y utilizar la mayoría de las funcionalidades de interacción. Puede suscribirse a las vistas y descargarlas como imágenes o datos resumidos. No se puede conectar a datos; no puede crear, editar ni publicar contenido; tampoco puede establecer alertas de datos.</p><p>Para obtener una lista de funcionalidades específicas, consulte la columna <strong>Observador</strong> en la matriz de la <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/es-es/pricing/teams-orgs" target="_blank" title="El enlace abre la página de precios de licencias de Tableau en una nueva pestaña del navegador">página de precios de Tableau</a>.</p><p><strong>Nota:</strong> Aunque el rol en el sitio Viewer existía en versiones anteriores, el nuevo rol en el sitio Viewer</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Otros roles en el sitio</p></th></tr><tr><td><p>Sin licencia</p></td><td><p>Los usuarios que no tienen licencia no pueden iniciar sesión en Tableau Server ni en Tableau Cloud. A los usuarios se les asigna el rol Sin licencia cuando se dan las siguientes circunstancias:</p><ul><li><p>Importa usuarios usando un archivo&nbsp;CSV y su nivel de licencia está definido como Sin licencia.</p></li><li><p>Se ha alcanzado el número de licencias disponibles en el momento de añadir o importar usuarios.</p></li><li><p>Se elimina un usuario que posee el contenido del sitio. El usuario seguirá siendo propietario del contenido, pero no podrá hacer nada con él.</p></li></ul><p></p></td></tr></tbody></table>

## Quién puede publicar contenido

Los siguientes roles de sitio permiten el nivel de acceso de publicación especificado.

- Creator del administrador del sitio y Creator conceden derechos de conexión y publicación completos.
    
    Incluye la conexión a datos y la publicación de nuevos flujos, nuevos libros de trabajo y nuevas fuentes de datos desde Tableau Desktop y en el entorno de edición web. Los roles de sitio también permiten editar y guardar los libros de trabajo publicados existentes, así como publicar actualizaciones en las fuentes de datos existentes.
- Explorer (puede publicar) y Explorer del administrador de sitio tienen funcionalidades de publicación limitadas, como se describe en [Capacidades generales permitidas con cada rol en el sitio](#site-role-capabilities-summary).
- Explorer, Viewer, Solo lectura y Sin licencia no permiten la publicación.