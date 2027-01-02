---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a7cd0c30df3fd4c633e3d19d0e45ca43c8a95b89b58949d28b594505ada9a5b
title: Establecer los roles de sitio de los usuarios
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/users_site_roles.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4b1d2165980af8e6ca6169ec984c03145594b7b74b50cab2c965c43e90eacfa
description: Set users' site roles to determine their level of access on a site.
---
[Saltar al contenido principal](#main-content)

# Establecer los roles de sitio de los usuarios

Al añadir usuarios a un sitio de Tableau Server o , independientemente del tipo de licencia que tengan, debe aplicarles un _rol en el sitio_. El rol en el sitio implica el nivel máximo de acceso que puede tener un usuario en el sitio. Junto con los permisos de contenido, el rol en el sitio determina quién puede publicar contenido, interactuar con él o solo ver el contenido publicado; o quién puede administrar los usuarios del sitio y el sitio en sí.

¿Busca Tableau Server en Windows? Consulte [Establecer los roles en el sitio de los usuarios](https://help.tableau.com/current/server/es-es/users_site_roles.htm "Abre el tema en una nueva pestaña del navegador").

## Funcionamiento conjunto de las licencias de usuario, los roles de sitio y los permisos de contenido

La intersección del tipo de licencia de un usuario, el rol en el sitio y los permisos de contenido determina el nivel de acceso que tiene un usuario en el sitio de Tableau.

**Nota:** El recuento del nivel de licencia en la parte superior del encabezado en la pestaña Usuarios del servidor puede ser diferente al recuento bajo el filtro Rol de usuario máximo debido a que algunos usuarios tienen roles diferentes en los sitios.

1. El tipo de licencia se asocia al usuario. El rol en el sitio que quiera asignar al usuario determina el tipo de licencia que necesita.
    
    En un entorno de varios sitios de Tableau Server, la licencia de un usuario se aplica a todos los sitios de los que el usuario forma parte.
2. El rol en el sitio también se define a nivel de usuario. En un entorno de varios sitios, los roles de sitio se asignan en cada sitio. Por ejemplo, un mismo usuario puede tener el rol Creator del administrador de sitio en un sitio y el rol Viewer en otro.
    
    El rol en el sitio define las capacidades máximas que puede tener el usuario.
3. Que el número máximo de funcionalidades del rol en el sitio estén disponibles para el usuario dependerá de los permisos establecidos en los recursos de contenido (proyectos, fuentes de datos, libros de trabajo…).

Por ejemplo, imagínese que un usuario tiene el siguiente acceso en un sitio:

- Licencia Creator (debido a su acceso en otro sitio)
- Rol en el sitio Explorer (en este sitio)
- Capacidad de permisos de guardado en un proyecto (en este sitio)

En este escenario, la licencia permite conectarse y crear nuevas fuentes de datos en el entorno de edición web o Tableau Desktop, y una regla de permiso les permite guardar en un proyecto. Sin embargo, su rol en el sitio les impide guardar, por lo que sus permisos efectivos no incluyen la capacidad de guardar. Por tanto, el usuario no puede publicar contenido en el sitio.

Incluso si un usuario tiene una licencia de Creador y un rol de Creador, si no tiene la capacidad de guardar al menos un proyecto, no puede publicar nada en el sitio.

Para obtener más información, consulte [Permisos](https://help.tableau.com/current/server-linux/es-es/permissions.htm).

## Cambiar el rol en el sitio de un usuario

1. Inicie sesión en un sitio como administrador de sitio o servidor, o como usuario con un perfil de administrador con capacidades suficientes, y vaya al área Usuarios.
    
    Si es un administrador de sitio y no ve el área Usuarios, póngase en contacto con el administrador del servidor para comprobar si ha denegado las funcionalidades de administración de usuarios a los administradores de sitio.
2. Seleccione los usuarios y, a continuación, Acciones > Rol en el sitio.
    
    ![Una tabla de usuarios del sitio con un menú desplegable abierto que muestra la opción para eliminar usuarios.](/tableau/current/es-es/server-linux/es-es/Img/users_siterole_change.png)
3. Seleccione el nuevo rol en el sitio y haga clic en Cambiar el rol en el sitio.
    
    ![Seleccione el nuevo rol en el sitio.](/tableau/current/es-es/server-linux/es-es/Img/users_siterole_change_select_new.png)
    
    Puede situar el puntero sobre el icono de información para mostrar una matriz que indica el nivel máximo de capacidades generales que permite cada rol en el sitio. Para obtener más información, continúe con [Capacidades generales permitidas con cada rol en el sitio](#site-role-capabilities-summary).

## Capacidades generales permitidas con cada rol en el sitio

En la siguiente tabla figuran los tipos de licencia, el nivel máximo de rol en el sitio permitido con cada uno y un resumen de las funcionalidades máximas que permite cada rol en el sitio.

### Temas tratados en este artículo y dónde buscar otros temas

- Esta información se centra en los roles en el _sitio_ y es más general. Para obtener una lista de tareas comunes específicas disponibles por cada rol de _licencia_, consulte la matriz de la pestaña [Equipos y organizaciones](https://www.tableau.com/es-es/pricing/teams-orgs "Abra la página de precios de Tableau para licencias basadas en suscripción en una nueva ventana del navegador.") en la página de precios de Tableau.
- Para obtener más información sobre cómo se relacionan las licencias basadas en núcleos con las licencias basadas en usuarios, cómo se transfieren las licencias o cualquier otra situación específica de transición de licencias, empiece con los siguientes temas:
    
    [Migrar de licencias basadas en núcleos a licencias basadas en roles](https://help.tableau.com/current/server-linux/es-es/licensing_migrate_from_core.htm)
    
    [Solucionar problemas relacionados con las licencias](https://help.tableau.com/current/server-linux/es-es/unlicensed.htm)
    
    [Modelo de licencia basado en núcleos](https://help.tableau.com/current/server-linux/es-es/license_product_keys.htm#Core-bas) (comprender los modelos de licencia y las claves de producto)

### Roles en el sitio de Tableau

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:20%"><col style="width:60%"></colgroup><thead><tr><th style="background-color:#ccc;">Nombre del rol en el sitio</th><th style="background-color:#ccc;">Funcionalidades máximas que admite este rol en el sitio</th></tr></thead><tbody><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>Roles en el sitio que utilizan una licencia <span class="mc-variable Variables.sku-creator variable">Creator</span></strong></p></th></tr><tr><td colspan="2"><p>Los usuarios que tengan estos roles en el sitio tienen acceso a los clientes de Tableau, como Tableau Prep, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Bridge y Tableau&nbsp;Mobile.</p></td></tr><tr><td><p>Administrador de servidor</p></td><td><p>Solo disponible en Tableau Server; no se puede aplicar a Tableau Cloud.</p><p>Este rol en el sitio siempre ocupa la licencia de mayor nivel activada en el servidor entre Creator y Explorer. Permite el acceso sin restricciones a las opciones de configuración para el entorno de navegador de Tableau Server, todos los sitios del servidor, los usuarios y grupos, y todos los recursos de contenido, como flujos, proyectos, fuentes de datos (incluida la información de conexión) y libros de trabajo.</p><p>Conectarse a las fuentes de datos publicadas o a los datos externos de Tableau desde el navegador, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> o Tableau Prep, crear y publicar fuentes de datos nuevas, y crear y publicar libros de trabajo.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">Creator del administrador de sitio</span></p></td><td><p>Este es el máximo nivel de acceso para Tableau Cloud.</p><p>Acceso sin restricciones al contenido, como se ha descrito antes, pero a nivel del sitio. Conectarse a los datos externos de Tableau desde el navegador, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> o Tableau Prep, crear fuentes de datos, y crear y publicar contenido.</p><p>En Tableau Server, los administradores de servidor pueden elegir si los administradores de sitio tienen permiso o no para administrar usuarios y para asignar roles de sitio y la pertenencia a un sitio. De forma predeterminada en Tableau Server (y siempre en Tableau Cloud), los administradores de sitio tienen permiso para usar estas funcionalidades.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>Se parece al antiguo rol en el sitio Publicador, aunque ahora admite nuevas funcionalidades. Este rol en el sitio ofrece a los usuarios que no son administradores el máximo nivel del acceso al <em>contenido</em>.</p><p>Permite conectarse a datos de Tableau o a datos externos desde el navegador, crear y publicar flujos, fuentes de datos y libros de trabajo, acceder a plantillas de inicio para dashboards y utilizar funcionalidades de interacción en las vistas publicadas. También permite conectarse a datos desde Tableau Prep o <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, publicar (cargar/guardar) y descargar flujos, libros de trabajo y fuentes de datos.</p><p>A este rol en el sitio se le puede asignar un perfil de administrador, que concede capacidades administrativas específicas sin acceso a todo el contenido.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Roles en el sitio que utilizan una licencia <span class="mc-variable Variables.sku-explorer variable">Explorer</span></p></th></tr><tr><td colspan="2"><p>Los usuarios que tengan estos roles en el sitio pueden acceder al servidor desde el navegador o desde Tableau Mobile.</p></td></tr><tr><td><p>Administrador de servidor</p></td><td><p>Solo en Tableau Server; no se puede aplicar a Tableau Cloud.</p><p>Si Explorer es el tipo de licencia más alto que se activa en el servidor cuando se crea un nuevo usuario administrador del servidor, el rol en el sitio del usuario es Administrador del servidor. Sin embargo, el usuario no tendrá las capacidades completas de conexión y publicación que solo vienen con la licencia de Creator.</p><p>Con la licencia Explorer, un administrador de servidor tiene acceso sin restricciones a las opciones de configuración para el entorno de navegador de Tableau Server, todos los sitios del servidor, los usuarios y grupos, y todos los activos de contenido, como proyectos, flujos, fuentes de datos (incluida la información de conexión) y libros de trabajo.</p><p>Sin embargo, con la licencia Explorer, un administrador de servidor no puede conectarse a datos externos desde el navegador para crear una nueva fuente de datos. Pueden crear o publicar libros de trabajo y fuentes de datos desde <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. Con respecto a la publicación, tienen las mismas capacidades que el rol en el sitio Explorer (puede publicar). No pueden publicar flujos de Tableau Prep.</p></td></tr><tr><td><p>Explorer del administrador de sitio</p></td><td><p>El mismo acceso a la configuración de los sitios y usuarios que Creator del administrador de sitio, pero no puede conectarse a datos externos ni a conexiones virtuales desde el entorno de edición web.</p><p>Se puede conectar a las fuentes de datos publicadas de Tableau para crear libros de trabajo, y editar y guardar los libros de trabajo existentes. No se pueden editar y guardar los flujos existentes. No pueden publicar flujos de Tableau Prep.</p></td></tr><tr><td><p>Explorer (puede publicar)</p></td><td><p>Puede publicar libros desde trabajo desde la web con fuentes de datos existentes, navegar por las vistas publicadas e interactuar con ellas y utilizar todas las funcionalidades de interacción.</p><p>En el entorno de edición web, puede editar y guardar los libros de trabajo existentes. No puede guardar nuevas fuentes de datos independientes desde conexiones de datos insertadas en libros de trabajo y no puede conectarse a datos externos o conexiones virtuales ni crear nuevas fuentes de datos. Puede ejecutar flujos si se le conceden los permisos de <span class="uicontrol">ejecución de flujos</span>. No se pueden editar y guardar los flujos existentes.</p><p>A este rol en el sitio se le puede asignar un perfil de administrador, que concede capacidades administrativas específicas sin acceso a todo el contenido.</p></td></tr><tr><td><p>Explorer</p></td><td><p>Puede navegar por las vistas publicadas e interactuar con ellas. Se puede suscribir a contenido, crear alertas basadas en datos, conectarse a fuentes de datos publicadas de Tableau y abrir libros de trabajo en el entorno de creación web para consultas ad hoc, pero no puede guardar el trabajo. No puede conectarse a una conexión virtual. No se pueden publicar ni ejecutar flujos de Tableau Prep, aunque se hayan concedido los permisos de <span class="uicontrol">ejecución de flujos</span>. No se pueden editar y guardar los flujos existentes.</p><p>A este rol en el sitio se le puede asignar un perfil de administrador, que concede capacidades administrativas específicas sin acceso a todo el contenido.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Roles en el sitio que utilizan una licencia Viewer</p></th></tr><tr><td><p>Viewer</p></td><td><p>Puede ver las vistas publicadas creadas por otros usuarios y utilizar la mayoría de las funcionalidades de interacción. Puede suscribirse a las vistas y descargarlas como imágenes o datos resumidos. No se puede conectar a los datos; crear, editar o publicar contenido. Establecer alertas de datos o que se le asigne un perfil de administrador.</p><p>Para obtener una lista de funcionalidades específicas, consulte la columna <strong>Observador</strong> en la matriz de la <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/es-es/pricing/teams-orgs" target="_blank" title="El enlace abre la página de precios de licencias de Tableau en una nueva pestaña del navegador">página de precios de Tableau</a>.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Otros roles en el sitio</p></th></tr><tr><td><p>Sin licencia</p></td><td><p>Los usuarios que no tienen licencia no pueden iniciar sesión en <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> ni en <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>. A los usuarios se les asigna el rol Sin licencia cuando se dan las siguientes circunstancias:</p><ul><li><p>Importa usuarios usando un archivo&nbsp;CSV y su nivel de licencia está definido como Sin licencia.</p></li><li><p>Se ha alcanzado el número de licencias disponibles en el momento de añadir o importar usuarios.</p></li><li><p>Se elimina un usuario que posee el contenido del sitio. El usuario seguirá siendo propietario del contenido, pero no podrá hacer nada con él.</p></li><li><p>Ha expirado una clave de producto. Consulte <a href="https://help.tableau.com/current/server-linux/es-es/license_refresh.htm" class="xref">Actualizar la fecha de expiración y los atributos de la clave de producto</a>.</p></li></ul><p></p></td></tr></tbody></table>

## Quién puede publicar contenido

Los siguientes roles de sitio permiten el nivel de acceso de publicación especificado.

- Administrador de servidor (solo en Tableau Server), Creator del administrador de sitio y Creator permiten el acceso completo para conexión y publicación.
    
    Incluye la conexión a datos y la publicación de nuevos flujos, nuevos libros de trabajo y nuevas fuentes de datos desde Tableau Desktop y en el entorno de edición web. Los roles de sitio también permiten editar y guardar los libros de trabajo publicados existentes, así como publicar actualizaciones en las fuentes de datos existentes.
- Explorer (puede publicar) y Explorer del administrador de sitio tienen funcionalidades de publicación limitadas, como se describe en [Capacidades generales permitidas con cada rol en el sitio](#site-role-capabilities-summary).
- Explorer, Viewer, Solo lectura y Sin licencia no permiten la publicación.

## Roles de sitio e importación y sincronización de Active Directory

Al importar usuarios desde un directorio externo como Active Directory, puede especificar el rol en el sitio. Si un usuario todavía no es miembro de ningún sitio del servidor, este se agregará al sitio con el rol asignado. Al sincronizar grupos desde un directorio externo, el rol en el sitio se aplica mediante el valor rol en el sitio mínimo de la página Grupos - Detalles.

**Nota:** En el contexto de la sincronización de usuarios y grupos, Tableau Server configurado con el almacén de identidades de LDAP equivale a Active Directory. Las características de sincronización de Active Directory funcionan perfectamente en Tableau Server con las soluciones de directorio de LDAP debidamente configuradas.

Si un usuario ya existe en un sitio de Tableau Server, el rol en el sitio asignado durante el proceso de importación o de sincronización se aplicará si proporciona al usuario más acceso a un sitio. Al importar o sincronizar usuarios y grupos de AD, se puede subir de categoría el rol en el sitio de un usuario, pero no bajarlo de categoría.

Si un usuario ya tiene la capacidad de publicar, dicha capacidad se conserva.

En la siguiente matriz se muestran las reglas que se aplican a los roles de sitio durante la importación.

**Nota:** los encabezados abreviados de fila **Rol en el sitio de importación** indican el rol en el sitio especificado para la importación. Los encabezados de columna **Rol en el sitio actual** representan el rol en el sitio actual del usuario. Los valores de la tabla representan el rol en el sitio abreviada resultante.

- Administrador de sitio:SA
- Creator del administrador de sitio: SC
- Explorer del administrador de sitio: SE
- Creator: C
- Explorer: E
- Explorer (puede publicar): EP
- Viewer: V
- Sin licencia: U

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 10%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"></colgroup><thead><tr><th style="background-color: #ffffff;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">&nbsp;</th><th colspan="7" style="text-align: center;background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">Rol en el sitio actual</th></tr></thead><thead><tr><th style="background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">Rol en el sitio de importación</th><th style="background-color: #dcdcdc;"><p>SC</p></th><th style="background-color: #dcdcdc;"><p>C</p></th><th style="background-color: #dcdcdc;"><p>SE</p></th><th style="background-color: #dcdcdc;"><p>EP</p></th><th style="background-color: #dcdcdc;"><p>E</p></th><th style="background-color: #dcdcdc;"><p>V</p></th><th style="background-color: #dcdcdc;"><p>U</p></th></tr></thead><tbody><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Creator del administrador de sitio</p><p>(SC)</p></td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer del administrador de sitio</p><p>(SE)</p></td><td>SC</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Creator</p><p>(C)</p></td><td>SC</td><td>C</td><td>SE</td><td>C</td><td>C</td><td>C</td><td>C</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer (puede publicar)</p><p>(EP)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>EP</td><td>EP</td><td>EP</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer</p><p>(E)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>E</td><td>E</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Viewer</p><p>(V)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>V</td><td>V</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Sin licencia</p><p>(U)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>V</td><td>U</td></tr></tbody></table>