---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 763d966fa58cae51aa5308bb3b197e611307ba3fee3c17ac865fd46cc0df846a
title: Capacidades y plantillas de permisos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/permissions_capabilities.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/permissions_capabilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 983253d6dd360136b6b8e407c83259aeb1e7a18814a2885f5a9db918f4eff56a
description: Understand permission capabilities and templates for assigning content access.
---
[Saltar al contenido principal](#main-content)

# Capacidades y plantillas de permisos

Los permisos se componen de capacidades o la capacidad de realizar una acción determinada en un contenido, como ver, filtrar, descargar o eliminar. Cada fila en el área de Reglas de permiso del diálogo es una _regla de permiso_. Las reglas de permiso son la configuración de cada capacidad (Permitida, Denegada o Sin especificar) para el grupo o usuario en esa fila. Las reglas de permiso tienen _plantillas_ disponibles que facilitan la asignación de capacidades. Las reglas de permiso también se pueden copiar y pegar.

**Nota**: En el cuadro de diálogo de permisos para proyectos, hay pestañas para cada tipo de contenido: Proyectos, Libros de trabajo, Fuentes de datos, etc. Cuando se agrega una regla de permiso, el valor predeterminado para todas las capacidades en todos los tipos de contenido es Sin especificar. Para permitir o denegar las capacidades de cada tipo de contenido, debe ir a cada pestaña correspondiente del cuadro de diálogo de permisos. Esto establece el patrón para todo el contenido de ese tipo en el proyecto (como todos los libros de trabajo). En el cuadro de diálogo de permisos para un contenido específico, no hay pestañas y las reglas de permiso solo se aplican a ese contenido.

## Plantillas

Las plantillas agrupan conjuntos de capacidades que a menudo se asignan juntas basándose en escenarios de usuario comunes, Ver, Explorar, Publicar y Administrar. Cuando se asigna una plantilla, sus capacidades incluidas se establecen como Permitidas y el resto como Sin especificar. Las plantillas son acumulativas, por lo que la plantilla de Explorar incluye toda la información de la plantilla Ver y otras capacidades adicionales. Todo el contenido también tiene una plantilla para **Ninguno** (que establece todas las capacidades como Sin especificar) y **Denegada** (que establece todas las capacidades como denegadas).

Las plantillas están pensadas como un punto de partida y se pueden ajustar después de aplicarlas. Las capacidades también se pueden conceder o denegar sin usar una plantilla. En ambos casos, la columna de la plantilla aparece como Personalizada.

## Copiar y pegar permisos

Si debe asignar una regla de permisos a varios grupos o usuarios, puede copiar y pegar de una regla a otra. No puede copiar o pegar en una regla que involucre el estatus de Líder de proyecto.

1. Abra el menú de acción (...) para la regla existente de la que desea copiar y seleccione Copiar permisos. Esto solo estará disponible cuando la regla no esté en modo de edición.
2. Seleccione una regla existente sobre la que quiera pegar. También puede crear una nueva regla haciendo clic en \+ Añadir regla de grupo/usuario y seleccionando un grupo o usuario.
3. Abra el menú Acciones (…) y haga clic en Pegar permisos.

## Permisos vigentes

Recuerde que el hecho de que a un usuario se le haya concedido una capacidad en una regla determinada no significa que tendrá la capacidad de realizar esa acción. Hay límites de roles en el sitio sobre lo que un usuario puede hacer (consulte [Permisos, roles en el sitio y licencias](https://help.tableau.com/current/server-linux/es-es/permission_license_siterole.htm)) y es posible que sea necesario comparar varias reglas de permisos para evaluar las capacidades finales para un usuario determinado (consulte [Permisos vigentes](https://help.tableau.com/current/server-linux/es-es/permission_effective.htm)).

## Capacidades

Cada tipo de contenido tiene capacidades específicas:

### Proyectos

Los proyectos solo tienen dos capacidades y dos plantillas. Para más información sobre los Líderes de proyecto y cómo asignarlos, consulte [Administración de proyectos](https://help.tableau.com/current/server-linux/es-es/permissions_projects.htm#projectpermissions).

#### Plantilla Ver

![Icono Vista.](/tableau/current/es-es/server-linux/es-es/Img/perms_view_icon.png)**Ver** permite al usuario ver el proyecto. Si a un usuario no se le ha concedido la capacidad de visualización, no podrá ver el proyecto. Conceder la capacidad de visualización de un proyecto no significa que el usuario pueda ver cualquier contenido del proyecto, sino solo su existencia.

#### Plantilla Publicar

![Icono Guardar.](/tableau/current/es-es/server-linux/es-es/Img/perms_save_icon.png)**Publicar** permite al usuario publicar contenido en el proyecto de Tableau Desktop o Tableau Prep Builder. La capacidad de publicación también es necesaria para guardar contenido en el proyecto al llevar a cabo la creación web.

### Libros de trabajo

#### Plantilla Ver

![Icono Vista.](/tableau/current/es-es/server-linux/es-es/Img/perms_view_icon.png)**Ver** permite al usuario ver el libro de trabajo o la vista. Si a un usuario no se le ha concedido la capacidad de visualización, no podrá ver el libro de trabajo.

![Icono Filtro.](/tableau/current/es-es/server-linux/es-es/Img/perms_filter_icon.png)**Filtrar** permite a un usuario interactuar con los filtros de la vista, incluidos los filtros Mantener solamente y Excluir. Los usuarios que carezcan de esta capacidad no verán los controles de filtro en la vista.

![Icono Ver comentarios.](/tableau/current/es-es/server-linux/es-es/Img/perms_viewcomments_icon.png)**Ver comentarios** permite a un usuario ver los comentarios asociados a las vistas de un libro de trabajo.

![Icono Añadir comentarios.](/tableau/current/es-es/server-linux/es-es/Img/perms_addcomments_icon.png)**Añadir comentarios** permite a un usuario agregar comentarios a las vistas de un libro de trabajo.

![Icono Descargar datos completos](/tableau/current/es-es/server-linux/es-es/Img/perms_downloadimage_icon.png)**Descargar imagen/PDF** permite al usuario descargar cada vista como PNG, PDF o PowerPoint.

![Icono descargar datos resumidos.](/tableau/current/es-es/server-linux/es-es/Img/perms_downloadsumdata_icon.png)**Descargar datos resumidos** permite al usuario ver los datos agregados de una vista o en las marcas que ha seleccionado y descargar esos datos (como CSV).

#### Plantilla Explorar

![Icono Compartir personalizado.](/tableau/current/es-es/server-linux/es-es/Img/perms_sharecustomized_icon.png)**Compartir personalizadas** permite a los usuarios agregar sus vistas personalizadas a la lista de "Otras vistas" visibles en un libro de trabajo.

- Cuando se deniega esta capacidad, los usuarios no verán la opción "Hacer visible para otros" cuando creen una vista personalizada. Para obtener más información, consulte [Uso de vista personalizada](https://help.tableau.com/current/pro/desktop/es-es/customview.htm). Esta capacidad no afecta la capacidad de compartir una vista personalizada con el cuadro de diálogo para compartir o al copiar el enlace.

![Icono Descargar datos completos](/tableau/current/es-es/server-linux/es-es/Img/perms_downloadfulldata_icon.png)**Descargar datos completos** permite a un usuario ver los datos subyacentes de una vista o de las marcas que haya seleccionado, y descargarlos (como un CSV).

- Descargar datos completos no es lo mismo que Consulta de datos completos, que es utilizado por las API en nombre del usuario.

![Icono Edición web.](/tableau/current/es-es/server-linux/es-es/Img/perms_webedit_icon.png)**Edición web** permite al usuario editar la vista en un entorno de creación basado en el navegador.

- Crear nuevo contenido en el navegador o guardar vistas desde la interfaz de edición web requiere una combinación específica de capacidades. Para obtener más información, consulte [Edición y creación web](https://help.tableau.com/current/server-linux/es-es/permissions.htm#webauthor).
- La función de edición web también debe estar habilitada para todo el sitio o para los usuarios con esta capacidad permitida no podrán realizar ediciones web. Para obtener más información, consulte [Establecer el acceso a la creación web de un sitio](https://help.tableau.com/current/server/es-es/web_author_enable.htm).

![](/tableau/current/es-es/server-linux/es-es/Img/perms_explain_data_icon.png)**Ejecutar Explique los datos** permite al usuario ejecutar Explique los datos en las marcas en el modo de edición y visualización.

- Para que Explique los datos se muestre como una opción cuando un usuario selecciona una marca en un libro de trabajo, la funcionalidad también debe estar habilitada como una configuración del sitio. Para que Explique los datos esté disponible en el modo de visualización, el autor también debe permitir la funcionalidad desde un libro de trabajo en la configuración de Explique los datos. Para obtener más información, consulte [Controlar el acceso a Explique los datos](https://help.tableau.com/current/pro/desktop/es-es/explain_data_control_access.htm).

![Consulta de datos completos](/tableau/current/es-es/server-linux/es-es/Img/perms_full_data_query.png) **Consulta de datos completos** permite que una API o un agente acceda a los datos subyacentes en una fuente de datos de un libro de trabajo.

- Consulta de datos completos (FDQ) no es lo mismo que Descargar datos completos. FDQ es una capacidad de permiso de paso que funciona junto con Acceso a la API o Acceso de IA para permitir que una API o un agente consulten los datos del libro de trabajo en nombre del usuario.
- FDQ garantiza que los filtros de usuario se aplican solo cuando son filtros de fuente de datos, no filtros a nivel de libro de trabajo u hoja. La seguridad a nivel de fila con filtros de usuario debe configurarse como filtros de fuente de datos.
- La interacción de VizQL Data Service con los datos del libro de trabajo requiere capacidades de permisos de acceso FDQ y API.
- Si FDQ no está permitido, Tableau Agent para dashboards solo tiene acceso a datos de resumen y, por lo tanto, tiene una capacidad limitada para descubrir información y análisis más profundos. FDQ es necesario para la funcionalidad completa de Tableau Agent.

#### Plantilla Publicar

![Icono Descargar libro de trabajo y guardar como.](/tableau/current/es-es/server-linux/es-es/Img/perms_downloadwkbksaveas_icon.png)**Descargar libro de trabajo/guardar como una copia** permite al usuario descargar un libro de trabajo empaquetado (como un TWBX). Permite al usuario guardar (publicar) una copia desde la interfaz de edición web como nuevo libro de trabajo.

![Icono Guardar.](/tableau/current/es-es/server-linux/es-es/Img/perms_save_icon.png)**Sobrescribir** permite al usuario sobrescribir (guardar) el recurso de contenido en el servidor.

- Cuando se le permite, el usuario puede volver a publicar un libro de trabajo, una fuente de datos o un flujo, o guardar un libro de trabajo o flujo mediante creación web. Como consecuencia, se convierte en el propietario y obtiene acceso a todos los permisos. Tras el cambio de propiedad, el acceso del propietario original al libro de trabajo se determina por sus permisos como el de cualquier otro usuario.

![Icono de acceso a la API.](/tableau/current/es-es/server-linux/es-es/Img/perms_api_access_icon.png)**Acceso a la API** permite a un usuario consultar la fuente de datos del libro de trabajo con VizQL Data Service. Para obtener más información, consulte [VizQL Data Service](https://help.tableau.com/current/api/vizql-data-service/es-es/index.html).

![](/tableau/current/es-es/server-linux/es-es/Img/perms_ai_access.png)**Acceso de IA** permite a un usuario usar Tableau Agent para dashboards, incluida la descripción general del dashboard, la información del dashboard y las Preguntas y respuestas sobre dashboards.

- También otorgue Consulta de datos completos para que la herramienta de IA pueda acceder a más datos además de los datos de resumen en las visualizaciones.

![](/tableau/current/es-es/server-linux/es-es/Img/perms_metrics_icon.png)**Crear/actualizar métricas** permite a un usuario crear métricas en las vistas en un libro de trabajo y permite que se actualicen las métricas que crea un usuario a partir de esas vistas. La funcionalidad heredada Métricas se retiró de Tableau Cloud en febrero de 2024 y Tableau Server en la versión 2024.2. Para obtener más información, consulte [Crear y solucionar problemas de métricas (Retirado)](https://help.tableau.com/current/online/es-es/metrics_create.htm).

#### Plantilla Administrar

![Icono Mover.](/tableau/current/es-es/server-linux/es-es/Img/perms_move_icon.png)**Mover** permite al usuario mover libros de trabajo de un proyecto a otro. Para obtener más información, consulte [Mover contenido](https://help.tableau.com/current/server-linux/es-es/permissions.htm#MoveContent).

![Icono Eliminar.](/tableau/current/es-es/server-linux/es-es/Img/perms_delete_icon.png)**Borrar** permite al usuario borrar el libro de trabajo.

![Icono Configurar permisos.](/tableau/current/es-es/server-linux/es-es/Img/perms_setperms_icon.png)**Configurar permisos** permite al usuario crear reglas de permisos para el libro de trabajo.

![Icono para la capacidad de permiso de actualización de extracción](/tableau/current/es-es/server-linux/es-es/Img/perms_extract_refresh.jpg)**Actualizar extracciones** permite al usuario activar una actualización de extracción para ese libro de trabajo.

### Vistas

En un libro de trabajo que no se encuentra en un proyecto bloqueado: y que está configurado para ocultar las pestañas de navegación, las vistas (hojas, dashboards, historias) heredan los permisos del libro de trabajo en el momento de la publicación, pero cualquier cambio en las reglas de permisos debe realizarse en vistas individuales. Las capacidades de visualización son las mismas que las de los libros de trabajo, excepto las de **Sobrescribir**, **Descargar libro de trabajo/guardar como una copia** y **Mover**, que solo están disponibles a nivel de libro de trabajo.

Recomendamos mostrar las pestañas de navegación de la hoja siempre que sea posible para que las vistas hereden sus permisos del libro de trabajo.

### Fuentes de datos

#### Plantilla Ver

![Icono Vista.](/tableau/current/es-es/server-linux/es-es/Img/perms_view_icon.png)**Ver** permite al usuario ver la fuente de datos del servidor.

![Icono Conectar.](/tableau/current/es-es/server-linux/es-es/Img/perms_connect_icon.png)**Conectar** permite al usuario conectarse a una fuente de datos de Tableau Desktop, Tableau Prep Builder, Pregunte a los datos (Ask Data) o realizada mediante edición web.

- si el autor de un libro de trabajo inserta sus credenciales en una fuente de datos publicada en un libro de trabajo publicado, básicamente está incrustando su capacidad de **Conectar**. Por lo tanto, los usuarios pueden ver los datos en el libro de trabajo independientemente de su propia capacidad de **Conectar** para esa fuente de datos. Si el autor del libro de trabajo no incrusta sus credenciales en la fuente de datos publicada, el usuario necesita su propia capacidad **Conectar** en la fuente de datos para poder ver el libro de trabajo. Para obtener más información, consulte [Acceso a los datos de las fuentes de datos publicadas en Tableau](https://help.tableau.com/current/server-linux/es-es/permissions.htm#PublishedData).
- Un usuario debe tener la capacidad de **Conectar** una fuente de datos para poder usar Pregunte a los datos y crear lentes de Pregunte a los datos. Para obtener más información, consulte [Habilitar Pregunte a los datos (Ask Data) para sitios y fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/ask_data_enable.htm#ensure-that-users-can-access-a-data-source).

#### Plantilla Explorar

![Icono Descargar fuente de datos.](/tableau/current/es-es/server-linux/es-es/Img/perms_downloaddatasource_icon.png)**Descargar fuente de datos** permite al usuario descargar la fuente de datos desde el servidor (como un TDSX).

- Las fuentes de datos de Cube, al igual que las de conexiones de Microsoft Analysis Services u Oracle Essbase, deben utilizarse de forma local. Para descargar la fuente de datos publicada en Tableau Desktop, el usuario necesita la capacidad Descargar. Para obtener más información, consulte la sección de [Fuentes de datos de cubo](https://help.tableau.com/current/server-linux/es-es/datasource_cube.htm).

#### Plantilla Publicar

![Icono Guardar.](/tableau/current/es-es/server-linux/es-es/Img/perms_save_icon.png)**Sobrescribir** permite al usuario publicar fuentes de datos en el servidor y sobrescribir fuentes de datos en él.

![](/tableau/current/es-es/server-linux/es-es/Img/perms_api_access_icon.png)**Acceso a API** permite a un usuario consultar la fuente de datos con el servicio de datos VizQL. Para obtener más información, consulte [VizQL Data Service](https://help.tableau.com/current/api/vizql-data-service/es-es/index.html).

![Icono para crear definiciones de métricas](/tableau/current/es-es/server-linux/es-es/Img/perms_pulse_metric_icon.png) **Crear definiciones de métricas** permite a un usuario conectarse a una fuente de datos para crear definiciones de métricas de Tableau Pulse. Para obtener más información, consulte [Crear métricas con Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm).

#### Plantilla Administrar

![Icono Eliminar.](/tableau/current/es-es/server-linux/es-es/Img/perms_delete_icon.png)**Borrar** permite al usuario borrar la fuente de datos.

![Icono Configurar permisos.](/tableau/current/es-es/server-linux/es-es/Img/perms_setperms_icon.png)**Configurar permisos** permite al usuario crear y editar reglas de permisos para la fuente de datos.

![Icono para la capacidad de permiso de actualización de extracción](/tableau/current/es-es/server-linux/es-es/Img/perms_extract_refresh.jpg)**Actualizar extracciones** permite al usuario activar una actualización de extracción de la fuente de datos.

### Otros tipos de recursos

<table class="table--plain" style="width: 100%;"><colgroup><col><col style="width: 22%;"><col style="width: 22%;"><col style="width: 22%;"><col style="width: 22%;"></colgroup><tbody><tr><td>&nbsp;</td><td>Plantilla Ver</td><td>Plantilla Explorar</td><td>Plantilla Publicar</td><td>Plantilla Administrar</td></tr><tr><td>Flujos</td><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_view_icon.png" alt="Icono Vista."><b>Ver</b> permite al usuario ver el flujo.</td><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_downloaddatasource_icon.png" alt="Icono Descargar fuente de datos."><b>Descargar flujo</b> permite al usuario descargar el flujo (como un TFLX).</td><td><p><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_connect_icon.png" alt="Icono Conectar."><b>Ejecutar</b> permite al usuario ejecutar el flujo.</p><p><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_save_icon.png" alt="Icono Guardar."><b>Sobrescribir</b> permite al usuario publicar flujos y sobrescribir los flujos publicados.</p></td><td rowspan="7"><p><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_move_icon.png" alt="Icono Mover."><b>Mover</b> permite al usuario mover recursos de un proyecto a otro. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/permissions.htm#MoveContent" class="xref">Mover contenido</a>.</p><p><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_delete_icon.png" alt="Icono Eliminar."><b>Borrar</b> permite al usuario borrar el recurso.</p><p><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_setperms_icon.png" alt="Icono Configurar permisos."><b>Configurar permisos</b> permite al usuario crear reglas de permisos para el recurso.</p><p>&nbsp;</p></td></tr><tr><td>Funciones de datos</td><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_view_icon.png" alt="Icono Vista."><b>Ver</b> permite al usuario ver las funciones de datos.</td><td>n/d</td><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_save_icon.png" alt="Icono Guardar."><b>Sobrescribir</b> permite al usuario publicar funciones de datos, sobrescribir funciones de datos publicadas y editar los sinónimos de funciones de datos publicadas.</td></tr><tr><td>Métricas (retirado)</td><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_view_icon.png" alt="Icono Vista."><b>Ver</b> permite al usuario ver las métricas.</td><td>n/d</td><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_save_icon.png" alt="Icono Guardar."><b>Sobrescribir</b> permite al usuario <span>sobrescribir una métrica y editar sus detalles. </span></td></tr><tr><td>Lentes de Pregunte a los datos</td><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_view_icon.png" alt="Icono Vista."><b>Ver</b> permite al usuario ver la lente.</td><td>n/d</td><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_save_icon.png" alt="Icono Guardar."><b>Sobrescribir</b> permite al usuario editar la lente.</td></tr><tr><td>Conexiones virtuales</td><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_view_icon.png" alt="Icono Vista."><b>Ver</b> permite al usuario ver la conexión virtual. <p><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_connect_icon.png" alt="Icono Conectar."><b>Conectar</b>* permite que un usuario se conecte a los datos mediante una conexión virtual.</p></td><td>n/d</td><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_save_icon.png" alt="Icono Guardar."><b>Sobrescribir</b> permite que un usuario edite la conexión virtual.</td></tr><tr><td>Bases de datos</td><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_view_icon.png" alt="Icono Vista."><b>Ver</b> permite al usuario ver la base de datos.</td><td>n/d</td><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_save_icon.png" alt="Icono Guardar."><b>Sobrescribir</b> permite que un usuario edite los metadatos de la base de datos.</td></tr><tr><td>Tablas</td><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_view_icon.png" alt="Icono Vista."><b>Ver</b> permite al usuario ver la tabla.</td><td>n/d</td><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_save_icon.png" alt="Icono Guardar."><b>Sobrescribir</b> permite que un usuario edite los metadatos de la tabla.</td></tr><tr><td>Colecciones</td><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/perms_view_icon.png" alt="Icono Vista."><b>Ver</b> permite al usuario ver las colecciones.</td><td>n/d</td><td>n/d</td><td>n/d</td></tr></tbody></table>

\* De forma predeterminada, las conexiones virtuales tienen una plantilla personalizada que establece la capacidad Ver en Permitido pero no la capacidad Conectar. Asegúrese de establecer la capacidad Conectar en Permitido para que los usuarios puedan conectarse mediante la conexión virtual.