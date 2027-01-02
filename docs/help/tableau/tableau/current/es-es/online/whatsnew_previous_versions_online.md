---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57de0d3791dc7a5d5800e00df6008629792f4c01e0c0bbd7de874a2dc6da9407
title: Funcionalidades incluidas en versiones anteriores de Tableau Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/whatsnew_previous_versions_online.md
canonical_url: https://help.tableau.com/current/online/es-es/whatsnew_previous_versions_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92e1924216b36347852ee5a2eaf8510c69435fd7f7db8a1812222874eba22f96
description: Browse features introduced in previous versions of Tableau Cloud.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Funcionalidades incluidas en versiones anteriores de Tableau Cloud

> [!TIP]
> 
> Para ver las últimas novedades de Tableau Cloud desde junio de 2022, utilice Tableau Release Navigator en [Notas de la versión de Tableau Cloud](https://help.tableau.com/current/online/es-es/whatsnew_online.htm).

Consulte los resúmenes de las funcionalidades de las versiones lanzadas anteriormente.

[Todas las notas de la versión de Tableau Cloud](https://www.tableau.com/es-es/support/releases/online "Todas las notas de la versión de Tableau Cloud") | [Todos los problemas conocidos](https://issues.salesforce.com/ "Todos los problemas conocidos")

## Añadido en versiones anteriores

Agregado en junio de 2022

### Aprovisionar usuarios y grupos con Azure Active Directory

Los administradores del sitio ahora pueden automatizar la administración de usuarios, aprovisionar grupos y asignar roles en el sitio de Tableau Cloud a través de Azure Active Directory. Para obtener más información, consulte [Configurar SCIM con Microsoft Entra ID](https://help.tableau.com/current/online/es-es/scim_config_azure_ad.htm).

### Autorizar el acceso a la API de REST de Tableau mediante aplicaciones conectadas de Tableau

Al usar aplicaciones conectadas, puede autorizar mediante programación el acceso a la API de REST en nombre de los usuarios mediante tokens web JSON (JWT).

Para obtener más información, consulte [Alcances del acceso para aplicaciones conectadas](https://help.tableau.com/current/online/es-es/connected_apps_scopes.htm).

### Habilitar Explique los datos de forma predeterminada por sitio

Los administradores del sitio pueden habilitar Explique los datos de forma predeterminada mediante la configuración del sitio y el permiso Explique los datos. Los autores ya no necesitan configurar la opción del libro de trabajo Permitir que se use Explique los datos en este libro de trabajo cuando se visualiza en línea en el cuadro de diálogo Configuración de Explique los datos (la configuración del libro de trabajo se ha eliminado). El acceso a Explique los datos en el modo de visualización se basa en la configuración del sitio, el rol en el sitio y el permiso de Explique los datos.

Para obtener más información, consulte [Controlar el acceso a Explique los datos](https://help.tableau.com/current/online/es-es/explain_data_control_access.htm).

### Ajustar la comparación y el rango de fechas para las métricas

Ahora puede editar la configuración de una métrica para cambiar la comparación, el intervalo de fechas y el indicador de estado. Anteriormente, solo podía configurar estas opciones cuando creaba una métrica. Para obtener más información, consulte [Editar la configuración de una métrica](https://help.tableau.com/current/online/es-es/metrics_create.htm#config).

### Agregar una historia con datos de Tableau a su dashboard

Ahora puede crear una historia con datos en Tableau Cloud y solo en inglés. Historias con datos genera automáticamente información narrativa dentro de su dashboard, lo que ahorra tiempo y revela información relevante. A medida que interactúa con su dashboard, las historias escritas por Historias con datos se ajustan, lo que le permite profundizar en los datos e identificar información clave más rápido. Para obtener más información, consulte [Crear una historia con datos de Tableau (solo en inglés)](https://help.tableau.com/current/online/es-es/data_stories.htm).

### Editar fuentes de datos publicadas

A partir de junio, ahora puede editar más tipos de conexiones, incluidas las listas de Amazon Athena, OData, Databricks y SharePoint. Para obtener más información, consulte [Editar una fuente de datos publicada](https://help.tableau.com/current/online/es-es/edit_datasources.htm).

### Suspender vistas aceleradas automáticamente

Ahora puede suspender automáticamente la aceleración de las vistas que consumen recursos innecesarios. Establezca un umbral para la cantidad de veces que una tarea de aceleración puede fallar por día, semana o mes antes de que la aceleración se suspenda automáticamente. Para obtener más información, consulte [Aceleración de vistas](https://help.tableau.com/current/server/es-es/data_acceleration.htm).

### Comprender la actualización de ICU 68.2

Para mejorar la seguridad y el soporte de idiomas, estamos actualizando a la biblioteca actual de Componentes Internacionales para Unicode (ICU), 68.2. Esta actualización resuelve problemas con los pedidos y maneja mejor los nuevos caracteres Unicode. Esta actualización puede afectar la clasificación, el filtrado y los cálculos del dashboard. Si usa comparaciones de cadenas en campos calculados, confirme que sus cálculos aún funcionan como se esperaba. Para obtener más información, consulte [Funciones de cadena](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_string.htm).

### Tableau Catalog: parte del complemento Data Management Add-on

**Las lentes de Pregunte a los datos aparecen en el linaje**: el panel de linaje ahora contiene información de la lente. Para obtener más información, consulte [Usar el linaje para análisis de impacto](https://help.tableau.com/current/online/es-es/dm_lineage.htm).

### Conexiones virtuales: parte del complemento Data Management Add-on

**Las conexiones virtuales admiten el historial de revisión:** el historial de revisión le permite ver los cambios en la conexión, eliminar una revisión o restaurar la conexión a una versión anterior.

**Funciones de filtro mejoradas para la prueba de directivas de datos**: en el editor de conexiones virtuales, cuando obtiene una vista previa de los datos con su directiva de datos aplicada, ahora puede ver los valores permitidos por la directiva y los valores que se filtran.

### Compatibilidad de Tableau Bridge con OAuth

Tableau Bridge ahora admite OAuth como método de autenticación para conexiones a: Snowflake, Google BigQuery, Google Drive, Salesforce y OneDrive. El uso de OAuth proporciona una mejor seguridad que la autenticación básica de nombre de usuario y contraseña y es más fácil de administrar. Para obtener más información, consulte [Publicar fuentes de datos privadas basadas en la nube habilitadas para OAuth](https://help.tableau.com/current/online/es-es/to_bridge_vpc.htm#oauth_bridge).

Añadido en mayo de 2022

### Fuente de datos de rendimiento de trabajo de Información de administración

Obtenga más visibilidad sobre su sitio con Información de administración. Ahora puede conectarse a la fuente de datos de rendimiento del trabajo para ver eventos e información de tiempo de ejecución para trabajos en segundo plano en el sitio. Los trabajos incluyen actualizaciones de extracciones, actualizaciones de Bridge y ejecuciones de flujo. Para obtener más información, consulte [Utilizar Información de administración para crear vistas personalizadas](https://help.tableau.com/current/online/es-es/adminview_insights.htm).

Agregado en marzo de 2022

### Compatibilidad con direcciones IPv4 para agrupaciones de Bridge

Al asignar dominios a agrupaciones de Bridge, los administradores del sitio pueden especificar direcciones IPv4 en la lista de admisión de la red privada para actualizar fuentes de datos y conexiones virtuales que usan direcciones IPv4 en sus conexiones. Para obtener más información, consulte [Configurar agrupaciones](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm#ip).

### Acelerar el tiempo de carga de su vista

Los propietarios de libros de trabajo, los administradores de sitios y los administradores de servidores ahora pueden acelerar el tiempo de carga de sus vistas. Aceleración de vistas precalcula consultas de ejecución prolongada, por lo que los libros de trabajo acelerados se cargan más rápido. Para obtener más información, consulte [Aceleración de vistas](https://help.tableau.com/current/server/es-es/data_acceleration.htm).

![Ventana Ver aceleración](/tableau/current/es-es/online/es-es/Img/view_acceleration.png)

### Personalizar la ventana de visualización de datos

En una hoja de trabajo, puede personalizar la visualización tabular de sus datos en la ventana Ver datos. Elimine columnas de la vista predeterminada, cambie el orden de las columnas, ordene las columnas o agregue columnas para proporcionar un contexto más detallado. Luego puede descargar la vista personalizada de los datos subyacentes como un archivo CSV para compartir con su equipo.

**Nota**: Cuando personaliza la ventana de visualización de datos, los cambios permanecen solo mientras la ventana Ver datos está abierta.

La nueva ventana de visualización de datos y las opciones de personalización están disponibles en Tableau Cloud, Tableau Server y Tableau Desktop. Para obtener más información, consulte [Ver datos subyacentes](https://help.tableau.com/current/pro/desktop/es-es/inspectdata_viewdata.htm).

La ventana de visualización de datos y sus opciones son accesibles mediante la navegación con teclado y los lectores de pantalla en Tableau Cloud, Tableau Server y Tableau Desktop. Para obtener más información, consulte [Ventana de visualización de datos](https://help.tableau.com/current/pro/desktop/es-es/access_keyboard_navigation.htm#view-data-window) en "Accesibilidad de teclado para Tableau".

### Abrir la descripción de la hoja para un libro de trabajo en la web

La descripción de hojas ahora está disponible en Tableau Cloud y Tableau Server. Mientras edita un libro de trabajo en la web, en el menú Hoja de trabajo, seleccione Descripción de la hoja. Las descripciones de los campos también están disponibles en la web. Para obtener más información, consulte [Obtener detalles sobre campos y hojas en un libro de trabajo](https://help.tableau.com/current/pro/desktop/es-es/inspectdata_describe.htm).

### Cambiar el comportamiento de búsqueda en Tableau

A partir de la versión de primavera de 2022, la funcionalidad de búsqueda en la página de resultados de búsqueda en Tableau ha cambiado. Antes de este lanzamiento, el contenido se indexaba para permitir la "coincidencia parcial de tokens". Esto significaba que podía buscar una cadena parcial. Por ejemplo, si buscó "super", los resultados podrían incluir contenido que contenía la palabra "Superstore" en el título, descripción o columnas, incluso si la palabra "super" no estaba presente por sí misma.

A partir de la primavera de 2022, la indexación se realiza de una manera nueva que admite tanto la "coincidencia de tokens completa" como la "coincidencia de tokens aproximada". Esto significa que los resultados que ve se basarán en cadenas completas y no harán coincidencias parciales. La coincidencia aproximada proporciona coincidencias parciales en cadenas completas. Para encontrar "Superstore", necesita buscar "superstore" o alguna variación de toda esa cadena, por ejemplo "supertor", "sperstore", o "superstores". Si busca solo "super" no se devolverá esa coincidencia. El objetivo y el beneficio de este enfoque es reducir el ruido, limitando los resultados al contenido que se acerque más a su cadena de búsqueda.

Recomendaciones para aprovechar este cambio:

- Use palabras completas en su consulta
- Busque palabras que estén presentes en el título o descripción del contenido

#### Búsqueda rápida

El comportamiento de la Búsqueda rápida no ha cambiado, por lo que aún se admite la coincidencia parcial de tokens, pero esto significa que es probable que los resultados de la Búsqueda rápida no sean los mismos que los de la página Resultados de la búsqueda.

### Tableau Catalog: parte del complemento Data Management Add-on

**Certificaciones y advertencias de calidad de los datos para conexiones virtuales**: ahora puede certificar y establecer advertencias de calidad de datos en conexiones virtuales.

**Las conexiones virtuales aparecen en el linaje**: el panel Linaje ahora contiene información sobre la conexión virtual y la tabla de conexiones virtuales. Para obtener más información, consulte [Usar el linaje para análisis de impacto](https://help.tableau.com/current/online/es-es/dm_lineage.htm).

#### Recursos para desarrolladores

**Conexiones virtuales en la API de metadatos**: las conexiones virtuales y las tablas de conexiones virtuales ahora son direccionables mediante la API de metadatos y pueden aparecer en la salida cuando se usa. Para obtener más información, consulte [Comprender el modelo de metadatos](https://help.tableau.com/current/api/metadata_api/es-es/docs/meta_api_model.html) en la referencia de la API de metadatos de Tableau.

### Conexiones virtuales: parte del complemento Data Management Add-on

**El conector de Salesforce admite conexiones virtuales**: puede conectar Tableau a sus datos de Salesforce y crear conexiones virtuales y directivas de datos que implementen seguridad a nivel de fila. Consulte [Acerca de las conexiones virtuales y las directivas de datos](https://help.tableau.com/current/online/es-es/dm_vconn_overview.htm)para obtener detalles sobre las conexiones virtuales.

**Conexiones virtuales agregadas a la vista de uso de espacio**: las conexiones virtuales se agregan como un tipo de objeto en la vista Estadísticas de uso de espacio para que los administradores puedan ver cuánto espacio en disco usan las conexiones virtuales.

Agregado en enero de 2022

### Configurar OAuth para Salesforce CDP

Como administrador del sitio de Tableau Cloud, puede configurar OAuth para Salesforce CDP. Para obtener más información, consulte [Conectar la creación web de Tableau Cloud a Salesforce Data Cloud](https://help.tableau.com/current/online/es-es/config_oauth_sfdc_cdp_online.htm).

### Actualizar fuentes de datos de Información de administración

Como un administrador de sitio de Tableau Cloud, ahora puede especificar con qué frecuencia se actualizan las fuentes de datos de Información de administración en su sitio. Para obtener más información, consulte [Administrar Información de administración](https://help.tableau.com/current/online/es-es/adminview_insights_manage.htm).

### Actualizaciones de inicio de sesión de Tableau Cloud

Para usuarios agregados a múltiples sitios de Tableau Cloud, el proceso de inicio de sesión ahora solicitará a los usuarios que indiquen la URI del sitio al que intentan acceder. Para obtener más información, consulte [Iniciar sesión en Tableau Cloud](https://help.tableau.com/current/online/es-es/to_signin.htm).

### Obtener los tiempos de carga de las vistas con Información de administración

Obtenga más visibilidad sobre su sitio de Tableau Cloud con una nueva fuente de datos de Información de administración. Ahora puede conectarse a Viz Load Times para ver la información del tiempo de carga de las vistas publicadas en su sitio. Para obtener más información, consulte [Utilizar Información de administración para crear vistas personalizadas](https://help.tableau.com/current/online/es-es/adminview_insights.htm).

Añadido en diciembre de 2021

### Restablecer los métodos de verificación de MFA

Los administradores del sitio ahora pueden restablecer MFA para los usuarios que pierden todos sus métodos habituales de verificación de MFA y no pueden acceder al sitio. Para obtener más información, consulte [Autenticación multifactor y Tableau Cloud](https://help.tableau.com/current/online/es-es/to_security_mfa.htm#mfa_locked_out).

### Compatibilidad con SLO iniciado por IdP

Además de admitir el cierre de sesión único (SLO) iniciado por el proveedor de servicios (SP), Tableau Cloud admite el SLO iniciado por el proveedor de identidades (IdP). Para obtener más información sobre la configuración y los requisitos de SAML, consulte [Requisitos de SAML para Tableau Cloud](https://help.tableau.com/current/online/es-es/saml_online_requ.htm).

### Usar aplicaciones conectadas de Tableau para habilitar SSO para contenido insertado

A comienzos de enero de 2022, Como administrador de un sitio, puede usar las aplicaciones conectadas de Tableau para crear y administrar relaciones de confianza explícitas entre el sitio de Tableau Cloud y las aplicaciones personalizadas donde el contenido de Tableau está insertado. Con las aplicaciones conectadas, puede restringir qué contenido se puede insertar y dónde, y proporcionar a los usuarios la capacidad de acceder a contenido insertado mediante el inicio de sesión único (SSO) sin tener que integrarse con un proveedor de identidades (IdP). Para obtener más información, consulte [Usar aplicaciones conectadas de Tableau para la integración de aplicaciones](https://help.tableau.com/current/online/es-es/connected_apps.htm).

### Mantener más datos actualizados en varias redes privadas

Los administradores del sitio ahora pueden configurar varios grupos de Bridge para equilibrar la carga de las tareas de actualización de datos. Los grupos se pueden asignar a dominios, lo que proporciona la capacidad de dedicar grupos para mantener actualizados datos específicos y mantener la seguridad al restringir el acceso a dominios protegidos en su red privada. Para obtener más información, consulte [Configurar agrupaciones](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm).

### Programar y administrar actualizaciones para fuentes de datos basadas en archivos directamente en Tableau Cloud

A partir de la versión 2021.4.3 de Bridge, las actualizaciones para las fuentes de datos basadas en archivos que usan Bridge se integrarán con los programas en línea. Los editores pueden programar y administrar programas de actualización para fuentes de datos basadas en archivos directamente desde Tableau Cloud. Para obtener más información, consulte [Configurar un programa de actualización de red privada](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm).

**Nota:** El administrador de su sitio debe tener al menos un cliente Bridge 2021.4.3 en un grupo asignado al dominio donde se encuentran sus fuentes de datos basadas en archivos.

### Compatibilidad con la actualización de datos para conexiones virtuales

Mantenga actualizadas las nuevas conexiones virtuales que se conectan a los datos de la red privada utilizando Bridge. Data Management debe estar habilitado para que su sitio cree y use conexiones virtuales. Para obtener más información sobre las conexiones virtuales, consulte [Acerca de las conexiones virtuales y las directivas de datos](https://help.tableau.com/current/online/es-es/dm_vconn_overview.htm).

### Editar fuentes de datos publicadas

En Tableau Cloud, ahora puede editar las fuentes de datos publicadas. Anteriormente, solo se podían editar las fuentes de datos insertadas en los libros de trabajo.

Ya sea que esté creando una nueva fuente de datos publicada o editando una fuente de datos publicada existente, puede crear uniones y editar el esquema desde la página Fuente de datos. Luego, use el Bloc de notas para probar los cambios, crear carpetas, organizar jerarquías y cambiar el nombre de campos y alias antes de publicar la fuente de datos, todo sin tener que salir de Tableau. Para obtener más información, consulte [Editar una fuente de datos publicada](https://help.tableau.com/current/online/es-es/edit_datasources.htm).

![Botón Editar fuente de datos](/tableau/current/es-es/online/es-es/Img/edit_published_data_source.png)

### Copiar y pegar objetos de dashboard

Ahora puede copiar y pegar objetos dentro del dashboard actual o desde dashboards en otras hojas y archivos. Sin embargo, tenga en cuenta que no puede copiar hojas en un dashboard, elementos que dependen de una hoja específica (como filtros) ni objetos en un diseño de dispositivo. Para obtener la lista completa de elementos no admitidos e instrucciones detalladas, consulte [Copiar objetos](https://help.tableau.com/current/pro/desktop/es-es/dashboards_create.htm#Copy).

![Menú contextual del objeto del dashboard expandido con la opción Copiar elemento del dashboard seleccionada.](/tableau/current/es-es/online/es-es/Img/dashboard_copy_object.png)

### Reproducir animaciones en dashboards, historias y hojas de trabajo

Ahora puede reproducir animaciones en dashboards, historias y hojas de trabajo dondequiera que use Tableau. Haga clic en el botón Reproducir para rebobinar y reproducir la animación más reciente. También puede elegir la velocidad a la que desea reproducir la animación: velocidad real, velocidad x2 o media velocidad. Las animaciones permiten ver cómo los datos cambian en contexto para que pueda sacar mejores conclusiones sobre ellos. Para obtener más información, consulte [Formato de las animaciones](https://help.tableau.com/current/online/es-es/formatting_animations.htm).

![Animación de hacer clic en el botón Reproducir y cambiar la velocidad de reproducción](/tableau/current/es-es/online/es-es/Img/replay_animations.gif)

### Compartir visualizaciones de Pregunte a los datos con Slack

S su administrador de Tableau ha configurado la integración de Slack, puede compartir rápidamente visualizaciones de Pregunte a los datos con cualquier persona que tenga acceso a una lente. En la esquina superior derecha del navegador, haga clic en Compartir, luego indique nombres de usuario específicos en el cuadro de texto.

![Icono Compartir](/tableau/current/es-es/online/es-es/Img/ask_data_link.png)

Para obtener más información, consulte [Comparta visualizaciones de Pregunte a los datos por correo electrónico, Slack o un enlace](https://help.tableau.com/current/online/es-es/ask_data.htm#Share).

### Utilice términos previamente reservados para funciones analíticas en Pregunte a los datos

Anteriormente, Pregunte a los datos ignoraba los términos analíticos que se encontraban en los nombres y valores de los campos de la fuente de datos. Pero ahora trata términos como "promedio", "grupo", "filtro", "límite", "clasificación" y "fecha" como cualquier otra forma de datos, lo que le permite analizar las fuentes de datos sin necesidad de revisar su contenido.

### Consultar campos con cálculos de tabla en Pregunte a los datos

Preguntar datos ahora le permite consultar campos con cálculos de tabla. Tenga en cuenta que no puede incluir filtros, límites o comparaciones de "diferencias de un año a otro" en sus expresiones de consulta para estos cálculos.

### Agregar lentes de Pregunte a los datos a favoritos

Ahora puede agregar lentes de Pregunte a los datos a su lista de favoritos para un sitio, lo que le ayudará a regresar fácilmente a ellos.

### Proporcione comentarios a los autores de lentes de Pregunte a los datos

Si tiene preguntas sobre la estructura de una lente o la mejor manera de usarla con Pregunte a los datos, puede enviar comentarios directamente al autor.

A la izquierda del cuadro de consulta de Pregunte a los datos, haga clic en el icono "i".

![Pasar el cursor sobre el icono de información que muestra la descripción emergente con sugerencias de Pregunte a los datos.](/tableau/current/es-es/online/es-es/Img/ask_data_tips_button.png)

En la parte inferior del cuadro de diálogo de sugerencias, haga clic en Contactar con el autor de la lente.

Esta opción está habilitada de forma predeterminada, pero los autores de lentes pueden ocultarla siguiendo los pasos en [Permitir que los usuarios le envíen preguntas sobre una lente por correo electrónico](https://help.tableau.com/current/online/es-es/ask_data_lenses.htm#Let).

### Cambiar el nombre de campos y tablas al crear lentes de Pregunte a los datos

Si los nombres de campos y tablas en una fuente de datos no reflejan los términos que sus usuarios reconocerían, los autores de lentes ahora pueden cambiar el nombre de estos elementos para cada lente.

A la izquierda, coloque el cursor sobre tablas o campos individuales y haga clic en el icono de lápiz:

![Una lista de campos con el icono de edición junto a un valor.](/tableau/current/es-es/online/es-es/Img/ask_data_synonyms.png)

Proporcione un nombre más representativo haciendo clic en el icono de lápiz a la derecha.

![Detalles del campo con un icono de edición.](/tableau/current/es-es/online/es-es/Img/ask_data_rename.png)

Para obtener más información, consulte [Crear o configurar una página de lentes en su sitio de Tableau](https://help.tableau.com/current/online/es-es/ask_data_lenses.htm#Create).

### Insertar métricas en páginas web

Incluya métricas en las páginas web y aplicaciones donde sean relevantes al insertarlas. Para insertar una métrica, copie el código para insertar proporcionado en su sitio de Tableau o escriba su propio código. Una métrica insertada sigue las mismas restricciones de inicio de sesión y permisos que el sitio desde el que está insertada la métrica en Tableau Cloud o Tableau Server, por lo que los datos de su métrica están seguros. Para obtener más información, consulte [Insertar métricas en páginas web](https://help.tableau.com/current/pro/desktop/es-es/embed_metrics.htm).

### Configurar nuevas comparaciones y estados para métricas

Cuando crea una métrica, ahora puede ajustar el intervalo de fechas, configurar la comparación histórica y establecer indicadores de estado. La comparación y el estado que establezca se muestran en la tarjeta de métricas, lo que brinda a los usuarios un indicador fácil de entender de cómo se está desempeñando la métrica en comparación con un punto anterior en el tiempo o un valor específico que haya definido. Para obtener más información consulte, [Crear y solucionar problemas de métricas (Retirado)](https://help.tableau.com/current/online/es-es/metrics_create.htm).

![Cuadrícula de métricas de ganancias con buenos y malos estados](/tableau/current/es-es/online/es-es/Img/metrics_grid.png)

### Salesforce Información de administración y Nonprofit Cloud

Después de conectarse a Salesforce, ahora puede publicar libros de trabajo y fuentes de datos adicionales para Salesforce Información de administración y Nonprofit Cloud. El contenido está personalizado para su organización y le permite explorar sus datos de Salesforce en Tableau Cloud. Para obtener más información, consulte [Crear libros de trabajo con datos de Salesforce](https://help.tableau.com/current/online/es-es/to_connect_salesforce.htm).

### Data Management

### Conexiones virtuales y directivas de datos: parte de Data Management

Las conexiones virtuales y las directivas de datos se incluyen en las capacidades de Data Management con licencia independiente para Tableau Cloud. Estas nuevas funciones de administración de datos le permiten proporcionar una conexión única y centralizada a una base de datos para sus usuarios, así como definir la seguridad a nivel de fila en las tablas de la conexión mediante una directiva de datos. Para obtener más información, consulte [Acerca de las conexiones virtuales y las directivas de datos](https://help.tableau.com/current/online/es-es/dm_vconn_overview.htm).

#### Con las conexiones virtuales se obtiene Ayuda rápida

Mientras crea y prueba su nueva conexión virtual, la ayuda está a solo un clic de distancia. Incluida en el producto, la Ayuda rápida muestra contenido de ayuda relevante según dónde se encuentre o lo qué esté haciendo en el editor de conexiones virtuales. Simplemente haga clic en el icono ? de la parte superior derecha de la pantalla para abrir la ventana de ayuda móvil.

![Aparece el panel de Ayuda rápida en el producto](/tableau/current/es-es/online/es-es/Img/dm_vconn_quick_help.png)

### Tableau Catalog: parte del complemento Data Management Add-on

**Información SQL personalizada en páginas de dependencia de contenido:** las páginas de dependencia de Catalog muestran información que ayuda a los usuarios a comprender más sobre SQL personalizado en su contenido.

- Un banner en las páginas de dependencia identifica el contenido que usa SQL personalizado.
- Puede revisar la consulta SQL personalizada.
- Se muestra una advertencia para consultas SQL personalizadas que podrían resultar en una dependencia incompleta.

Para obtener más información, consulte [Linaje compatible](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm#supported-lineage) en la ayuda de creación web y de Tableau Desktop.

**Tableau Catalog admite el dialecto T-SQL en consultas SQL personalizadas**: la compatibilidad con el dialecto T-SQL significa que Tableau Catalog puede proporcionar una dependencia más completa cuando se utiliza SQL personalizado. Para obtener más información, consulte [Consultas compatibles](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm#supported-queries) en la ayuda de creación web y de Tableau Desktop.

**Los enlaces de advertencias de calidad de datos en el correo electrónico abren automáticamente el panel Detalles de los datos**: cuando hace clic en una advertencia de calidad de datos en un correo electrónico de suscripción, la vista se abre y se muestra el panel Detalles de los datos. Además, un nuevo parámetro de inserción, showDataDetails, está disponible para abrir la vista con el panel Detalles de los datos que se muestra. Para obtener más información, consulte [Parámetros del código para insertar](https://help.tableau.com/current/pro/desktop/es-es/embed_list.htm) en la ayuda de creación web y de Tableau Desktop.

**Las descripciones heredadas aparecen en la lista de campos en páginas de dependencias**: cuando existe una descripción de un campo en sentido ascendente desde el campo, ahora aparece en la lista de campos en páginas de dependencias con información acerca de dónde se hereda la descripción. Para obtener más información, consulte [Descripciones de campo y la forma de heredarlas](https://help.tableau.com/current/pro/desktop/es-es/qs_content_page.htm#how-field-descriptions-are-inherited-if-tableau-catalog-is-enabled) en la ayuda de creación web y de Tableau Desktop.

**Crear fácilmente flujos de Prep basados en activos externos**: ahora puede usar bases de datos y tablas como puntos de partida para nuevos flujos en la creación web de Prep. Para obtener más información, consulte [Iniciar un nuevo flujo](https://help.tableau.com/current/prep/es-es/prep_startflow.htm#start-a-new-flow) en la ayuda de Tableau Prep.

Agregado en septiembre de 2021

### Comparta, colabore y no se pierda nada con sus datos en Slack

Ahora puede ver las notificaciones de Tableau en Slack con la aplicación de Tableau para Slack, que permite a los administradores del sitio de Tableau Cloud conectarse con un espacio de trabajo de Slack. Una vez conectados, los usuarios con licencia de Tableau pueden recibir notificaciones en Slack cuando se les menciona en un comentario, cuando alguien comparta contenido con ellos o cuando los datos alcancen un umbral determinado en una alerta basadas en datos. Para obtener más información, consulte [Integrar Tableau con un espacio de trabajo de Slack](https://help.tableau.com/current/online/es-es/slack_admin.htm).

### Guarde libros de trabajo en el espacio personal

Los usuarios Creator y Explorer ahora pueden editar y guardar contenido en el espacio personal, una ubicación privada para cada autor web en un sitio de Tableau. El contenido guardado en el espacio personal es privado para el usuario y está controlado por una gobernanza de recursos adicional. En Configuración, puede habilitar el espacio personal y establecer límites de almacenamiento para el usuario. Los administradores pueden seguir accediendo y gestionando todo el contenido, incluido el contenido del espacio personal. Para obtener más información, consulte [Crear y editar contenido privado en el espacio personal](https://help.tableau.com/current/online/es-es/personal_space.htm).

### Establezca la directiva de actualización de datos de su libro de trabajo

Logre un equilibrio entre el rendimiento y la actualización de los datos mediante el uso de políticas de actualización de datos de los libros de trabajo. Los datos almacenados en caché son excelentes para el rendimiento de los libros de trabajo con conexión en tiempo real, pero ver datos almacenados en caché obsoletos en una visualización puede causar confusión y frustración a los usuarios de libros de trabajo. Ahora, con las políticas de actualización de datos, los propietarios o administradores de libros de trabajo pueden elegir políticas de actualización de datos granulares, por lo que los datos más recientes aparecen cuando su empresa los necesita.

En el cuadro de diálogo Detalles del libro de trabajo en Tableau Cloud o Tableau Server, seleccione **Editar directiva de actualización de datos**. A continuación, seleccione una de estas opciones:

- **Valor predeterminado del sitio** (12 horas en Tableau Cloud)
- **Siempre en tiempo real** (Tableau siempre obtendrá los datos más recientes)
- **Datos actualizados cada**... después, establezca su intervalo, por ejemplo, cada 12 horas.
- **Datos actualizados a las**... después, configure los días y horas, como lunes, miércoles y viernes a las 09:00, hora del Pacífico.

Las políticas de actualización de datos le permiten optimizar el rendimiento del libro de trabajo en un horario que se adapte a las necesidades de su negocio. Para obtener más información, consulte [Establecer una directiva de actualización de datos para cachés de consultas](https://help.tableau.com/current/online/es-es/data_freshness_policy.htm).

![Animación de la edición de una directiva de actualización de datos](/tableau/current/es-es/online/es-es/Img/data_freshness.gif)

### Cambie el nombre de fuentes de datos publicadas

En Tableau Cloud y Tableau Server, ahora puede cambiar el nombre de una fuente de datos publicada en la que tiene permisos para **guardar**. Para cambiar el nombre de una fuente de datos publicada, haga clic en el menú **Más acciones** y seleccione **Cambiar nombre**, igual que haría para cambiar el nombre de los libros de trabajo. También puede cambiar el nombre de una fuente de datos publicada mediante la [API de REST de actualización de la fuente de datos](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source). Cuando se cambia el nombre de una fuente de datos publicada, todos los libros de trabajo que usan esa fuente de datos usarán el nuevo nombre después de que se complete la siguiente actualización de la fuente de datos. Para obtener más información, consulte [Prácticas recomendadas para fuentes de datos publicadas](https://help.tableau.com/current/pro/desktop/es-es/publish_datasources_about.htm).

### Use animaciones de ejes para ver y comprender los cambios en la escala

Ahora puede usar animaciones de ejes en Tableau Desktop, Tableau Cloud y Tableau Server. Por ejemplo, cuando filtre su visualización para incluir un nuevo grupo de datos, verá que la escala del eje cambia porque se agregó un nuevo valor. Las animaciones de ejes le permiten ver cambios de escala en contexto para que pueda sacar mejores conclusiones sobre sus datos. Para obtener más información, consulte [Administración de formato](https://help.tableau.com/current/pro/desktop/es-es/formatting_animations.htm).

![Animación de ejes que cambian cuando se filtran categorías.](/tableau/current/es-es/online/es-es/Img/axes_animations.gif)

### Use filtros avanzados

Desde cualquier lugar donde use Tableau, ahora puede usar el filtrado avanzado que anteriormente solo estaba disponible en Tableau Desktop. Utilice el filtrado de comodines para filtrar las cadenas que coincidan con sus criterios de filtrado. O bien, cree fórmulas que funcionen con condiciones o los filtros principales. Para obtener más información, consulte [Filtrar datos de categoría (dimensiones)](https://help.tableau.com/current/pro/desktop/es-es/filtering.htm#filter-categorical-data-dimensions).

### Establezca nuevos permisos para las métricas

Se ha agregado el permiso para crear/actualizar métricas de los libros de trabajo. Para obtener más información, consulte [Capacidades y plantillas de permisos](https://help.tableau.com/current/online/es-es/permissions_capabilities.htm) en el tema Permisos.

Antes de la versión 2021.3, el permiso para crear/actualizar métricas estaba controlado por la capacidad de descargar datos completos. En los libros de trabajo creados antes de la versión 2021.3, los usuarios que tenían la capacidad de descargar datos completos podrán crear/actualizar métricas.

Esta nueva capacidad proporciona un control más detallado sobre sus datos, lo que le permite que los usuarios puedan crear métricas mientras se les niega la capacidad de ver o descargar los datos completos para la vista.

### Controle el acceso a Explique los datos con la nueva configuración del sitio y el permiso Ejecutar Explique los datos

Los administradores de Tableau ahora pueden controlar la disponibilidad de Explique los datos en la configuración del sitio. Antes de la versión 2021.3, la capacidad de habilitar o deshabilitar Explique los datos se controlaba a nivel del servidor solo mediante la opción de configuración de conjunto tsm ExplainDataEnabled.

Los autores ahora pueden controlar la disponibilidad de Explique los datos en cada libro de trabajo mediante el permiso Ejecutar Explique los datos. Para obtener más información, consulte [Explique los datos](https://help.tableau.com/current/online/es-es/permissions.htm#explain-data) en el tema Permisos.

**Nota**: Para que Explique los datos esté disponible en el modo de visualización, el autor de un libro de trabajo también debe seleccionar la opción **Permitir que se use Explique los datos en este libro cuando se visualiza en línea** en el cuadro de diálogo de configuración de Explique los datos. Para obtener más información, consulte [Controlar el acceso a Explique los datos](https://help.tableau.com/current/online/es-es/explain_data_control_access.htm).

### Limite el número de categorías por artículo

Una nueva configuración le permite limitar la cantidad de categorías que los usuarios pueden agregar al contenido de Tableau, como libros de trabajo y métricas, y activos externos, como bases de datos y tablas. Esta configuración garantiza que las categorías no planteen problemas de consumo de recursos. Cuando reduce el límite de categorías, evita que se agreguen nuevas categorías por encima del límite, pero no elimina las categorías existentes en los elementos que superan el límite. Para obtener información, consulte [Referencia de configuración del sitio](https://help.tableau.com/current/online/es-es/sites_add.htm).

### Asegúrese de que Bridge utilice las personalizaciones de conexión JDBC u ODBC

Si se utiliza un [archivo de personalización de la fuente de datos de Tableau (TDC)](https://help.tableau.com/current/pro/desktop/es-es/connect_customize.htm) para personalizar sus conexiones genéricas JDBC u ODBC, puede seguir los pasos descritos en [Utilice archivos .tdc para conexiones genéricas JDBC u ODBC](https://help.tableau.com/current/online/es-es/to_sync_client_settings.htm#tdc) para asegurarse de que Bridge también utilice esas personalizaciones.

### Supervisar actualizaciones de Bridge mediante registros JSON

Cree fuentes de datos y vistas para supervisar los trabajos de actualización al conectarse a los archivos de registro JSON de un cliente Bridge. Para obtener más información, consulte [Configurar agrupaciones](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm#json).

### Proporcione comentarios a los autores de lentes de Pregunte a los datos

Si tiene preguntas sobre la estructura de una lente o la mejor manera de usarla con Pregunte a los datos, puede enviar comentarios directamente al autor.

1\. A la izquierda del cuadro de consulta de Pregunte a los datos, haga clic en el icono "i".

![Pasar el cursor sobre el icono de información que muestra la descripción emergente con sugerencias de Pregunte a los datos.](/tableau/current/es-es/online/es-es/Img/ask_data_tips_button.png)

3\. En la parte inferior del cuadro de diálogo de consejos, haga clic en Contactar con el autor de la lente.

Esta opción está habilitada de forma predeterminada, pero los autores de lentes pueden ocultarla siguiendo los pasos en [Permitir que los usuarios le envíen preguntas sobre una lente por correo electrónico](https://help.tableau.com/current/online/es-es/ask_data_lenses.htm#Let).  

### Utilice términos previamente reservados para funciones analíticas en Pregunte a los datos

Anteriormente, Pregunte a los datos ignoraba los términos analíticos que se encontraban en los nombres y valores de los campos de la fuente de datos. Pero ahora trata términos como "promedio", "grupo", "filtro", "límite", "clasificación" y "fecha" como cualquier otra forma de datos, lo que le permite analizar las fuentes de datos sin necesidad de revisar su contenido.

### Acceda a los cálculos de la tabla en Pregunte a los datos

Si una fuente de datos publicada contiene campos calculados con cálculos de tabla que se agregan u ordenan, Pregunte a los datos ahora indexa y analiza esos como otros campos. (Los cálculos de tabla que filtran o limitan los datos no son compatibles).

### Utilice valores de campo más largos en Pregunte a los datos

Pregunte a los datos ahora indexa valores de campo con longitudes de hasta 200 000 caracteres, muy por encima del límite anterior de 10 000.

### Configurar Oauth personalizado para Dremio

A partir de la versión 2021.3, puede configurar OAuth personalizado para Dremio. Para obtener más información, consulte [Conexiones OAuth](https://help.tableau.com/current/online/es-es/protected_auth.htm#custom).

### Data Management

#### Tableau Catalog: parte del complemento Data Management Add-on

**Las descripciones heredadas aparecen en la Creación web**: cuando existe una descripción de un campo en sentido ascendente desde el campo, ahora aparece en la Creación web con información acerca de dónde se hereda la descripción. Para obtener más información, consulte [Describir campos en una fuente de datos publicada](https://help.tableau.com/current/pro/desktop/es-es/qs_content_page.htm) en la ayuda de Tableau Desktop y Creación web.

**Los activos de los espacios personales están indexados**: Tableau Catalog indexa los activos de los espacios personales, pero los usuarios que navegan por la herramienta de linaje ven **los permisos necesarios** en lugar de la información sobre los libros de trabajo en los espacios personales.

**Las advertencias de calidad de los datos aparecen en los correos electrónicos de suscripción**: los correos electrónicos de suscripción pueden incluir advertencias de calidad de los datos para libros de trabajo o vistas si sus activos ascendentes tienen advertencias. Para obtener más información, consulte [Advertencias de calidad de los datos en las suscripciones](https://help.tableau.com/current/online/es-es/dm_dqw.htm#subscriptions).

Añadido en agosto de 2021

### Cea tipos de datos divididos en colores y estructuras simplificadas para limitar y ordenar en Pregunte a los datos

A medida que crea consultas en Pregunte a los datos, verá útiles iconos codificados por colores que identifican tipos de datos como números, cadenas de texto, tablas, etc. La redacción para limitar los filtros y la clasificación también se ha simplificado, lo que hace que las interpretaciones de Pregunte a los datos de sus consultas sean más claras.

![Interfaz de usuario de Pregunte a los datos que muestra frases modulares con nombres de campos. ](/tableau/current/es-es/online/es-es/Img/ask_data_simple_phrasing.png)

### Identificar los elementos utilizados en las interpretaciones de Pregunte a los datos

Pregunte a los datos ha agregado comentarios visuales sobre cómo se utilizan sus entradas en las interpretaciones. Las palabras ignoradas aparecen atenuadas; al pasar el cursor sobre las palabras restantes, se destaca cómo se incorporan en la interpretación anterior.

![Mapeo de Pregunte a los datos.](/tableau/current/es-es/online/es-es/Img/ask_data_mapping.gif)

### Edite las descripciones de campo para lentes de Pregunte a los datos

Los autores de lentes ahora pueden personalizar la descripción que aparece cuando los usuarios se desplazan sobre un campo, para explicar mejor su propósito a la audiencia de las lentes. Para editar una entrada de la descripción, haga clic en el lapiz que aparece a la derecha de nombre del campo.

![Un dashboard con el valor ¿Pedido rentable? seleccionado y la siguiente descripción resaltada: una expresión de nivel de detalle que calcula la rentabilidad de cada pedido.](/tableau/current/es-es/online/es-es/Img/ask_data_description.png)

Agregado en junio de 2021

### Tableau con MFA

A medida que el panorama de la seguridad evoluciona y las amenazas que pueden comprometer las credenciales de los usuarios se vuelven más comunes, es importante implementar medidas de seguridad sólidas para proteger a su organización y a los usuarios. Si su organización no trabaja directamente con un proveedor de identidad (IdP) de inicio de sesión único (SSO), puede habilitar la autenticación multifactor (MFA) con la autenticación de Tableau y proteger mejor el proceso de inicio de sesión de los usuarios.

Para obtener más información, consulte uno de los siguientes artículos:

- Si es administrador de un sitio, consulte [Acerca de la autenticación multifactor y Tableau Cloud](https://help.tableau.com/current/online/es-es/security_auth.htm#mfa_requirement).
- Si es usuario, consulte [Registrarse para la autenticación multifactor](https://help.tableau.com/current/online/es-es/to_signin.htm#mfa_register_user).

### Configuración optimizada del sitio para Pregunte a los datos

La configuración optimizada del sitio para Pregunte a los datos ahora deshabilita o habilita la función en todo el sitio para todas las fuentes de datos. Si está habilitado en todo el sitio, la frecuencia de indexación sigue siendo personalizable para cada fuente de datos. Para obtener más información, consulte [Habilitar o deshabilitar Pregunte a los datos para un sitio](https://help.tableau.com/current/online/es-es/ask_data_enable.htm)

### Organizar elementos en una colección

Las colecciones son como listas de reproducción que permiten a los usuarios organizar el contenido de una manera significativa para ellos. Los usuarios Viewer, Explorer y Creator pueden crear y compartir colecciones. Para obtener más información, consulte [Organizar los elementos de una colección](https://help.tableau.com/current/pro/desktop/es-es/collections.htm).

Tenga en cuenta que si participó en la vista previa limitada de colecciones, la configuración del sitio para controlar las colecciones públicas ya no existe. Ahora, los permisos para las colecciones se controlan de la misma manera que otros tipos de contenido. Para obtener más información, consulte [Permisos para las colecciones](https://help.tableau.com/current/online/es-es/permissions.htm#collections).

### Cree libros de trabajo con datos de Salesforce

Ahora puede integrar datos de Salesforce en Tableau Cloud para crear contenido inicial para los usuarios de su sitio. Una vez que se conecta a Salesforce, Tableau publica libros de trabajo y fuentes de datos listos para usar para ayudar a impulsar el análisis en Sales Cloud y Service Cloud. Para obtener más información, consulte [Crear libros de trabajo con datos de Salesforce](https://help.tableau.com/current/online/es-es/to_connect_salesforce.htm).

### Configurar ajustes para extracciones en la creación web

Ahora puede configurar los ajustes para las extracciones que cree en Creación web. De manera opcional, configure opciones para indicar a Tableau cómo almacenar datos, definir filtros para datos y limitar la cantidad de datos de una extracción. Para obtener más información, consulte [Crear extracciones en la web](https://help.tableau.com/current/online/es-es/datasource_extract.htm).

### Lleve las predicciones de Einstein Discovery a sus flujos de Prep en la web

A partir de la versión 2021.2, puede incorporar modelos de predicción integrados en Einstein Discovery directamente en sus flujos de Prep en la web.

**Nota**: Debe tener una licencia de Salesforce y una cuenta de usuario configurada para acceder a Einstein Discovery para usar esta función.

Con el poder del aprendizaje automático y la inteligencia artificial, puede calificar de forma masiva sus datos de flujo y generar nuevos campos para los resultados previstos a nivel de fila, así como agregar predictores principales y campos de mejora recomendados para incluir datos sobre qué campos contribuyeron al resultado previsto. Agregue un paso de predicción a su flujo, inicie sesión en Einstein Discovery, elija entre los modelos implementados y aplíquelos a sus datos de flujo. Luego, genere su salida de flujo y use la nueva fuente de datos para analizar los resultados previstos en Tableau. Esta funcionalidad se presentó por primera vez en la versión 2021.1.3 de Tableau Prep Builder. Para obtener más información, consulte [Añadir predicciones de Einstein Discovery a los flujos](https://help.tableau.com/current/prep/es-es/prep_predictions.htm) en la ayuda de Tableau Prep y [Crear flujos e interactuar con ellos en Internet](https://help.tableau.com/current/online/es-es/web_author_flows.htm).

### Varias extensiones de análisis en un sitio

A partir de la versión 2021.2, puede crear varias conexiones de extensiones de análisis en un sitio. Esto significa que las organizaciones con diferentes idiomas o requisitos de conexión pueden usar extensiones de análisis en el mismo sitio de Tableau Server, con diferentes libros de trabajo que usan diferentes conexiones. Para obtener más información sobre cómo configurar las extensiones de análisis en su sitio, consulte [Configurar conexiones con extensiones de análisis](https://help.tableau.com/current/online/es-es/config_r_tabpy.htm). Para obtener detalles sobre el uso de extensiones de análisis, consulte [Pasar expresiones con extensiones de análisis](https://help.tableau.com/current/pro/desktop/es-es/r_connection_manage.htm) (ayuda de Tableau Desktop y creación web).  
  
**Nota:** A partir de la versión 2021.2, las extensiones de análisis de Einstein Discovery todavía están limitadas a una por sitio.

### Compartir explicaciones de Explique los datos en dashboards publicados

Explique los datos tiene una interfaz de usuario renovada y optimizada para una audiencia más amplia de usuarios comerciales. Los autores (usuarios Creator o Explorer con permisos de edición) ahora pueden habilitar Explique los datos para usuarios Viewer de dashboards y hojas en libros de trabajo publicados. Los usuarios Viewer pueden seleccionar una marca de interés en la vista y ejecutar Explique los datos para explorar sus datos con mayor profundidad que antes.

El acceso a Explique los datos en el modo de visualización no está habilitado de forma predeterminada, por lo que los autores deberán habilitar esta opción. Para obtener más información sobre cómo habilitar Explique los datos en el modo de visualización, consulte [Controlar el acceso a Explique los datos](https://help.tableau.com/current/online/es-es/explain_data_control_access.htm#EnableExplainData).

Para obtener más información sobre Explique los datos, consulte [Descubra información valiosa más rápido con Explique los datos](https://help.tableau.com/current/online/es-es/explain_data.htm), [Primeros pasos con Explique los datos](https://help.tableau.com/current/online/es-es/explain_data_basics.htm) y [Requisitos y consideraciones para Explique los datos](https://help.tableau.com/current/online/es-es/explain_data_requirements.htm#Control).

### Configurar OAuth personalizado

Como administrador del sitio, ahora puede configurar clientes de OAuth personalizados para su sitio y anular los clientes de OAuth predeterminados. Para obtener más información, consulte [Configurar OAuth personalizado](https://help.tableau.com/current/online/es-es/protected_auth.htm#custom_oauth_server).

### Mantenga más datos actualizados con Bridge

Bridge añade compatibilidad para los siguientes conectores:

- Alibaba AnalyticsDB para MySQL
- Alibaba Data Lake Analytics
- Databricks
- Denodo
- Impala
- Kyvos

Para obtener más información sobre la conectividad con Bridge, consulte [Conectividad con Bridge](https://help.tableau.com/current/online/es-es/to_sync_local_data.htm).

### Explore nuevas fuentes de datos de Información de administración

Obtenga más visibilidad para su sitio de Tableau Cloud con las nuevas fuentes de datos de Información de administración. Ahora puede conectarse a la fuente de datos de Grupos para identificar la pertenencia de los usuarios a grupos o la fuente de datos de Contenido del sitio para obtener información de gobierno sobre los elementos de contenido del sitio. Para obtener más información, consulte [Utilizar Información de administración para crear vistas personalizadas](https://help.tableau.com/current/online/es-es/adminview_insights.htm).

### Tableau Catalog: parte del complemento Data Management Add-on

**Agregar descripciones de campos**: puede agregar descripciones de campos en una fuente de datos publicada que luego se muestran en la columna Descripción, en la pestaña Linaje de la página de la fuente de datos. También puede ver la descripción en la pestaña Datos cuando crea una visualización. Para obtener más información, consulte [Describir campos en una fuente de datos publicada](https://help.tableau.com/current/pro/desktop/es-es/qs_content_page.htm#describe-fields-in-a-published-data-source) en la ayuda de Tableau Desktop y Creación web.

**Actualizaciones de advertencias de calidad de los datos**

- **Soporte de texto formateado para mensajes de advertencia**: cuando crea o edita un mensaje de advertencia sobre la calidad de los datos, puede formatear el texto con negrita, subrayado y cursiva, e incluir un enlace o una imagen. Para obtener más información, consulte [Establecer una advertencia de calidad de los datos](https://help.tableau.com/current/online/es-es/dm_dqw.htm#how-to-set-a-quality-warning).
- **Mensaje requerido para advertencias**: cuando crea una advertencia de calidad de datos, ahora debe ingresar un mensaje para mostrárselo a los usuarios. (Esto no se aplica a las advertencias generadas cuando configura Tableau para supervisar la actualización de extractos o errores de flujo). Para obtener más información, consulte [Establecer una advertencia de calidad de los datos](https://help.tableau.com/current/online/es-es/dm_dqw.htm#how-to-set-a-quality-warning).

**Las descripciones heredadas aparecen en Tableau Desktop**: cuando existe una descripción de un campo en sentido ascendente desde el campo, ahora aparece en Tableau Desktop con información acerca de dónde se hereda la descripción. Para obtener más información, consulte [Describir campos en una fuente de datos publicada](https://help.tableau.com/current/pro/desktop/es-es/qs_content_page.htm#describe-fields-in-a-published-data-source) en la ayuda de Tableau Desktop y Creación web.

**Aparece el nombre completo de la tabla**: el nombre completo de la tabla se ha añadido a la página de la tabla.

**Filtrar por categorías**: ahora puede filtrar bases de datos, archivos y tablas por categorías en el cuadro de diálogo Conectarse a.

**Filtrar por incrustado o no incrustado**: en la página Activos externos, puede filtrar bases de datos, archivos y tablas por categoría de activo: incrustado o no incrustado.

### Crear acciones de parámetro en Internet

Ahora puede crear acciones de parámetros tanto en Tableau Cloud como en Tableau Server. Cuando crea una acción de parámetro, personaliza cómo se muestran los datos en la visualización. Y los usuarios pueden cambiar el valor de un parámetro al interactuar directamente con la visualización. Para obtener más información, consulte [Acciones de parámetro](https://help.tableau.com/current/pro/desktop/es-es/actions_parameters.htm).

### Crear acciones de conjunto en Internet

Ahora puede crear acciones de conjunto tanto en Tableau Cloud como en Tableau Server. Utilice conjuntos para definir un subconjunto de datos y luego utilice acciones de conjunto para controlar cómo se comparan los miembros de un conjunto con otros datos de la vista. Para obtener más información, consulte [Acciones de conjunto](https://help.tableau.com/current/pro/desktop/es-es/actions_sets.htm).

Añadido en abril de 2021

### Autenticación de Salesforce

Si su organización utiliza Salesforce, puede habilitar Tableau Cloud de modo que pueda usar cuentas de Salesforce para el inicio de sesión único a través de OpenID Connect. Cuando habilita la autenticación de Salesforce, se dirige a los usuarios a la página de inicio de sesión de Salesforce para que introduzcan sus credenciales, que se almacenan y administran en Salesforce. Es posible que se requiera una configuración mínima. Consulte [Autenticación de Salesforce](https://help.tableau.com/current/online/es-es/security_auth_sfdc.htm).

Agregado en marzo de 2021

### Ver nuevos comentarios y compartir notificaciones en el centro de notificaciones rediseñadas

Los usuarios ahora pueden ver notificaciones de nuevos comentarios y elementos compartidos seleccionando el icono de la campana en la esquina superior derecha de su sitio de Tableau. El centro de notificaciones rediseñado también muestra actualizaciones para flujos y trabajos de extracción. Con esta actualización, las notificaciones antiguas se seguirán enviando por correo electrónico, pero no aparecerán en el centro de notificaciones. Para seguir recibiendo notificaciones antiguas por correo electrónico, vaya a la configuración del sitio. En Administrar notificaciones, seleccione Correo electrónico para cada tipo de notificación. Para obtener más información, consulte [Paseo por el sitio de Tableau](https://help.tableau.com/current/pro/desktop/es-es/navigating.htm). Para obtener información sobre la configuración, consulte [Referencia de configuración del sitio](https://help.tableau.com/current/online/es-es/sites_add.htm).

### Tableau Catalog: parte del complemento Data Management Add-on

**Advertencia automatizada de calidad de los datos**: puede configurar Tableau para que supervise los errores de actualización de extracción y los errores de ejecución de flujo. Cuando se produce un error, Tableau genera una advertencia de calidad de los datos que se muestra a los usuarios. Para obtener más información, consulte [Establecer una advertencia de calidad de los datos](https://help.tableau.com/current/online/es-es/dm_dqw.htm).

**Resultados de búsqueda rápida ampliados**: los resultados de búsqueda rápida ahora incluyen categorías en activos externos.

#### Agregue Einstein Discovery Predictions a los dashboards de Tableau

Con la nueva extensión de dashboard de Einstein Discovery, a medida que los usuarios seleccionan marcas en una vista, ven actualizaciones dinámicas de predicciones y sugerencias para mejorar los resultados predichos. Los autores solo tienen que arrastrar el objeto Extensión al lienzo del dashboard, seleccionar Einstein Discovery en la galería de extensiones y, a continuación, configurar la extensión en Tableau Cloud. Para obtener más información, consulte [Explorar predicciones en Tableau con la extensión de dashboard de Einstein Discovery](https://help.tableau.com/current/pro/desktop/es-es/einstein_discovery_dashboard_extension.htm).

Para obtener información sobre las licencias, el acceso y los permisos necesarios en Salesforce y Tableau, consulte [Requisitos de acceso](https://help.tableau.com/current/pro/desktop/es-es/einstein_discovery_predictions.htm#Requirem).

Para obtener una introducción a Einstein Discovery en Tableau, consulte la página [Einstein Discovery en Tableau](https://www.tableau.com/es-es/products/add-ons/einstein-discovery) y la [demostración](https://www.tableau.com/es-es/learn/webinars/einstein-discovery-tableau-demo) en [tableau.com](https://www.tableau.com/es-es/).

Para obtener detalles sobre los pasos de configuración necesarios para habilitar la extensión del dashboard de Einstein Discovery, consulte [Configurar la integración de Einstein Discovery](https://help.tableau.com/current/online/es-es/config_einstein_extensions.htm).

Añadido en diciembre de 2020

### Crear extracciones en la web

Ahora puede crear extracciones en la creación web, sin usar Tableau Desktop. Para obtener más información, consulte [Crear extracciones en la web](https://help.tableau.com/current/online/es-es/datasource_extract.htm). Puede extraer nuevos libros de trabajo además de los libros de trabajo existentes. Opcionalmente, la creación de extracciones se puede ejecutar en segundo plano y se le puede notificar cuando se complete. Esto le permitirá cerrar la sesión de creación mientras se crea la extracción, lo que puede ser útil con extracciones grandes que puedan tardar mucho tiempo en crearse.

### Crear flujos e interactuar con ellos en Internet

Ahora puede crear flujos para limpiar y preparar sus datos con Tableau Prep Builder, Tableau Server o Tableau Cloud. Conéctese a sus datos, cree un nuevo flujo o edite un flujo existente y su trabajo se guardará automáticamente cada pocos segundos a medida que avance. Cree flujos de borrador que solo estén disponibles para usted o publique el flujo para que esté disponible para otros usuarios. Ejecute sus flujos individuales directamente desde la web o ejecute los flujos automáticamente según un programa con Tableau Prep Conductor si tiene las capacidades de Data Management. Para obtener más información, consulte [Crear flujos e interactuar con ellos en Internet](https://help.tableau.com/current/online/es-es/web_author_flows.htm).

### Organizar elementos en una colección (vista previa limitada)

Las colecciones son como listas de reproducción que le permiten organizar el contenido de Tableau. Cree una colección privada para referencia personal o cree una colección pública que puedan ver otros usuarios de su sitio. Para obtener más información, consulte [Organizar los elementos de una colección](https://help.tableau.com/current/pro/desktop/es-es/collections.htm).

Como administrador de Tableau, puede controlar si los usuarios pueden establecer colecciones como públicas cambiando la configuración del sitio Permitir colecciones públicas.

Las colecciones están disponibles como una vista previa limitada para Tableau Cloud. No verá colecciones a menos que su sitio forme parte de la vista previa. Si es un administrador de Tableau que desea unirse a la vista previa, [regístrese aquí](https://www.surveymonkey.com/r/WPJSL6D).

### Actualizaciones de Tableau Catalog: parte de Data Management Add Actualizado-on

Tableau Catalog está incluido en las capacidades de Data Management, que tiene licencia independiente, para Tableau Server y Tableau Cloud. Para obtener más información, consulte [Acerca de Tableau Catalog](https://help.tableau.com/current/online/es-es/dm_catalog_overview.htm).

En esta versión, se incluyen las siguientes funcionalidades:

**Vista administrativa del historial de advertencias de calidad de los datos**: los administradores del sitio pueden ver cómo se usan las advertencias de calidad de datos en el sitio mediante la vista administrativa del historial de advertencias de calidad de los datos (predeterminada). Para obtener más información, consulte [Historial de advertencias de calidad de los datos](https://help.tableau.com/current/online/es-es/dm_adminview_dqw.htm).

**Consultar los detalles de las advertencias de calidad en Tableau Desktop**: los usuarios de Tableau Desktop pueden pasar el cursor sobre el icono de advertencia de la pestaña Datos para ver detalles sobre las advertencias de calidad de datos que afectan a los datos de su libro de trabajo. Para obtener más información, consulte [Establecer una advertencia de calidad de los datos](https://help.tableau.com/current/online/es-es/dm_dqw.htm).

**Las métricas aparecen en el linaje y muestran advertencias de calidad de los datos**: las advertencias de calidad de los datos ahora aparecen en las métricas afectadas por una advertencia. Las métricas también aparecen en la herramienta Linaje, lo que le permite ver cómo una métrica puede verse afectada por los cambios de datos al realizar análisis de impacto. Para obtener más información, consulte [Crear y solucionar problemas de métricas (Retirado)](https://help.tableau.com/current/online/es-es/metrics_create.htm#metrics-appear-in-tableau-catalog).

### Actualizaciones de Tableau Prep Conductor: parte de Data Management

Ahora, Data Management Add-on solo es necesario para programar y supervisar flujos con Tableau Prep Conductor. Otras tareas relacionadas con el flujo ya no requieren que tenga Data Management. Para obtener más información, consulte [Tableau Prep Conductor](https://help.tableau.com/current/online/es-es/prep_conductor_online_intro.htm).

### Extensiones de análisis

Las extensiones de análisis le permiten ampliar los cálculos dinámicos de Tableau en un libro de trabajo con lenguajes como R y Python y con otras herramientas y plataformas. Estos puntos de conexión de configuración le permiten configurar extensiones de análisis en su sitio en Tableau Cloud. Consulte [Configurar conexiones con extensiones de análisis](https://help.tableau.com/current/online/es-es/config_r_tabpy.htm).

### Uso de Pregunte a los datos y vista administrativa de adopción

Ahora puede ver cómo interactúan los usuarios con Pregunte a los datos en un sitio mediante la nueva vista administrativa Uso de Pregunte a los datos. El panel resalta los principales usuarios de Pregunte a los datos, las fuentes de datos y propietarios de fuentes de datos, junto con métricas de valor de título. Para obtener más información, consulte [Uso de Pregunte a los datos](https://help.tableau.com/current/online/es-es/adminview_ask_data_usage.htm).

Añadido en septiembre y octubre de 2020

### Los programas de Bridge (heredados) se han trasladado a una nueva ubicación

Para una fuente de datos de extracción que necesita usar un programa de Bridge (heredado) para mantener los datos actualizados, puede buscar y configurar un programa de Bridge (heredado) desde su nueva ubicación en el menú de acciones de la página de la fuente de datos. Para obtener más información, consulte [Configurar un programa de actualización de red privada](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm).

![Menú desplegable de Tableau Bridge con opción para programar con Bridge.](/tableau/current/es-es/online/es-es/Img/bridge_schedule_leg_actions_menu.png)

**Nota:** Los programas recomendados no han cambiado de ubicación y continúan integrándose con los programas de actualización en línea. Sin embargo, los programas recomendados ya no se etiquetan como "Recomendado" para reflejar mejor la integración. Todas las actualizaciones relacionadas con Bridge descritas aquí se han realizado para admitir la nueva [experiencia de creación de programas](https://help.tableau.com/current/online/es-es/schedule_add.htm#Add) en línea.

### Programas de actualización de extracción personalizados

Puede personalizar su programa de actualización de extracción totalmente y ya no es necesario seleccionarlo en una lista de programas prerrellenada. Ahora tiene la capacidad de crear y administrar programas personalizados por hora, diarios, semanales y mensuales para las actualizaciones de extracciones.

Para obtener más información, consulte [Programar actualizaciones en Tableau Cloud](https://help.tableau.com/current/online/es-es/schedule_add.htm).

### Desactivar objetos de página web

Para evitar que los objetos de página web de los dashboard muestren direcciones URL de destino, anule la selección de Habilitar objetos de página web en la configuración del sitio.

Añadido en agosto de 2020

### Establezca la zona horaria del sitio para las extracciones

La zona horaria predeterminada para las fuentes de datos basadas en extracciones en un sitio es la hora universal coordinada (UTC). Los administradores del sitio ahora pueden establecer una zona horaria diferente.

Para obtener más información, consulte [Cambiar la configuración de hora](https://help.tableau.com/current/online/es-es/tz_for_extracts.htm).

### Suspender automáticamente las actualizaciones de extracción para libros de trabajo inactivos

Para ahorrar recursos, Tableau puede suspender automáticamente las tareas de actualización de extracción para libros de trabajo inactivos. Esta función solo se aplica a las actualizaciones de extracción completas, no a las actualizaciones de extracción incrementales. Esta función solo se aplica a los programas de actualización que se ejecutan semanalmente o con más frecuencia.

Para obtener más información, vea [Suspender automáticamente las actualizaciones de extracción para libros de trabajo y fuentes de datos inactivos](https://help.tableau.com/current/online/es-es/extract_auto_suspend.htm).

### Administre licencias para grupos de usuarios con rol de concesión al iniciar sesión

Los administradores pueden establecer un rol de sitio mínimo para los grupos de usuarios y elegir Conceder rol al iniciar sesión al crear o modificar ese grupo de usuarios. Habilitar Conceder rol al iniciar sesión reduce el trabajo manual para administrar licencias, ya que los administradores pueden designar las capacidades de rol de sitio por grupo y aprovisionar licencias cuando un usuario realmente lo necesita. Al esperar a conceder licencias hasta que los usuarios inicien sesión, los administradores pueden optimizar el aprovisionamiento de licencias, y no conceder licencias a los usuarios inactivos. Para obtener más información, consulte [Conceder licencias al iniciar sesión](https://help.tableau.com/current/online/es-es/grant_role.htm).

### Categorizar contenido obsoleto para archivar

La vista Administrador de contenido obsoleto que se introdujo en 2020.2, ahora tiene una funcionalidad añadida que le permite categorizar el contenido como obsoleto. A continuación, puede elegir categorizar el contenido etiquetado. Para obtener más información, consulte Contenido obsoleto.

### Actualizaciones de Tableau Catalog: parte de Data Management Add Actualizado-on

Tableau Catalog está incluido en Data Management, que tiene licencia independiente, para Tableau Server y Tableau Cloud. Para obtener más información sobre Tableau Catalog, consulte [Acerca de Tableau Catalog](https://help.tableau.com/current/online/es-es/dm_catalog_overview.htm).

En esta versión, se incluyen las siguientes funcionalidades:

**Consulte las advertencias sobre la calidad de los datos en Tableau Desktop:** al abrir un libro de trabajo en Tableau Desktop que tiene una advertencia de calidad de datos, el icono de advertencia (un círculo azul o un triángulo amarillo con un signo de exclamación) aparece en la pestaña Datos de la página de la hoja del libro de trabajo. Para obtener más información, consulte [Establecer una advertencia de calidad de los datos](https://help.tableau.com/current/online/es-es/dm_dqw.htm).

**Se ha agregado el tipo de advertencia "Datos confidenciales":** puede usar este nuevo tipo de advertencia para establecer una advertencia de calidad de datos para los datos confidenciales de su organización. Para obtener más información, consulte [Establecer una advertencia de calidad de los datos](https://help.tableau.com/current/online/es-es/dm_dqw.htm).

**Los activos incrustados se enumeran en Activos externos**: ahora puede ver los activos incrustados enumerados en la página Activos externos. Para obtener más información, consulte [Usar el linaje para análisis de impacto](https://help.tableau.com/current/online/es-es/dm_lineage.htm#embedded-asset-appears-in-external-assets).

**Categorizar activos externos:** agregue categorías a bases de datos, tablas y columnas, lo que le permite, entre otras cosas, categorizar tablas y columnas con información de identificación personal (PII). Para obtener más información, consulte [Categorizar elementos](https://help.tableau.com/current/pro/desktop/es-es/tags.htm) en la Ayuda de Tableau Desktop y de la creación web.

### Creación web e interacción con las vistas

Las nuevas funciones y mejoras relacionadas con la creación web y la interacción con las vistas en Internet se recogen en [Novedades para los usuarios de Tableau](https://help.tableau.com/current/pro/desktop/es-es/whatsnew_previous_versions_desktop_webauthor.htm#version-20203) y en [Comparación de características de creación web y Tableau Desktop](https://help.tableau.com/current/pro/desktop/es-es/server_desktop_web_edit_differences.htm). Para ver temas relacionados con la creación web y la interacción con vistas, consulte [Usar Tableau en la Web](https://help.tableau.com/current/pro/desktop/es-es/web_author_home.htm).

Añadido en junio de 2020

### Tableau Bridge

**No se requiere actualización o instalación de Bridge para los editores**

Para los editores que trabajan exclusivamente con fuentes de datos que se conectan a datos relacionales locales, ya no es necesario mantener el cliente actual o actualizar a la versión más reciente. Siempre que migre los programas de actualización mediante los programas recomendadas (siguiente viñeta) y el administrador haya instalado y configurado al menos un cliente de Bridge 2020.2, estará todo listo. Para obtener más información, consulte [Configurar un programa de actualización de red privada](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm).

**Programas de actualización integrados**

Los programas de actualización para Bridge ahora se integran con los programas de actualización de Tableau Cloud. Para los editores, los horarios de actualización integrados, llamados Programas recomendados, implican:

- Tener más control y flexibilidad para administrar sus propias fuentes de datos.
- La dependencia de los administradores del sitio se reduce para determinadas tareas de administración de la fuente de datos, como la actualización de las credenciales de las conexiones.

![El cuadro de diálogo Programar una actualización de extracción con los programas de actualización recomendados.](/tableau/current/es-es/online/es-es/Img/bridge_schedule_rec.png)

Para obtener más información, consulte [Programas de actualización de Bridge frente a programas de Bridge heredados](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm#schedules).

**Mantenga actualizados los datos de la nube privada**

Utilice Bridge para mantener actualizados los datos en la nube, accesibles solo desde el interior de una red privada. Para obtener más información, consulte [Conectarse a los datos de la nube privada](https://help.tableau.com/current/online/es-es/to_bridge_vpc.htm).

**Agrupación habilitada para actualizaciones de extracción**

Los clientes pueden agrupar actualizaciones de extracción, además de consultas en vivo, en todos los clientes de la 2020.2 de la red. Para los administradores del sitio, la agrupación de actualizaciones de extracción significa que:

- Puede centrarse en proporcionar disponibilidad, rendimiento y latencia.
- Puede optimizar la composición del grupo de clientes para que coincida con las funciones de las cargas de trabajo de consulta en vivo y actualización de extracciones.

Para obtener más información, consulte [Configurar agrupaciones](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm).

**Página de configuración actualizada**

Para los administradores del sitio, la página de configuración de Bridge simplificada permite configurar qué clientes incluir o excluir del grupo y muestra un icono de advertencia para que sea más fácil saber qué clientes deben actualizarse a la versión más reciente. Para obtener más información, consulte [Configurar agrupaciones](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm#registered).

![Una tabla que muestra el estado de conexión de los clientes.](/tableau/current/es-es/online/es-es/Img/bridge_settings_pooling_warning.png)

**Nota:** El icono de advertencia aparece solamente cuando hay un cliente más nuevo disponible para la descarga. El icono de advertencia no indica que haya problemas con el cliente o las fuentes de datos de Bridge relacionadas.

Añadido en mayo de 2020

### Actualizaciones de la capacidad del sitio para actualizaciones de extracciones

Para mejorar el rendimiento del sitio y garantizar una experiencia de creación de programas coherente, los sitios se asignan diariamente y simultáneamente a la capacidad de actualización de extracciones. Para obtener más información, consulte [Capacidad de Tableau Cloud](https://help.tableau.com/current/online/es-es/to_site_capacity.htm).

### Utilizar relaciones para combinar datos para el análisis de varias tablas

Las relaciones son una nueva forma flexible de combinar datos para realizar análisis de varias tablas en Tableau. Las fuentes de datos ahora admiten modelos de datos de varias tablas en una nueva capa lógica. Tableau reconoce las tablas independientes de la fuente de datos y realiza agregaciones en el nivel de detalle nativo de cada tabla.

Los creadores pueden combinar tablas mediante relaciones. El uso de relaciones entre tablas lógicas facilita la exploración y el análisis de datos de varias tablas en el nivel de detalle adecuado, sin tener que escribir cálculos especializados para controlar agregaciones como promedios y totales.

No es necesario especificar los tipos de unión para las relaciones. Durante el análisis, Tableau selecciona las uniones adecuadas automáticamente según los campos y el contexto de análisis de una hoja de trabajo.

**Nota:** Su libro de trabajo debe utilizar una fuente de datos insertada para poder editar relaciones en la página de fuente de datos de la creación web en Tableau Server o Tableau Cloud. No puede editar el modelo de datos de una fuente de datos publicada.

Para poder analizar correctamente varias tablas, se han cambiado algunas partes de la interfaz de Tableau. La página de fuente de datos (lienzo, cuadrícula de datos), la ventana Ver datos y el panel Datos de la hoja de trabajo se han actualizado para admitir una experiencia de análisis de varias tablas. Para obtener más información, consulte [Cambios en diferentes partes de la interfaz](https://help.tableau.com/current/pro/desktop/es-es/datasource_datamodel_whatschanged.htm#data-source-page-changes).

**Nota:** En Tableau 2020.2 y versiones posteriores, ha cambiado el orden de las columnas de Ver datos. Este cambio es necesario para admitir relaciones y tablas lógicas. Para obtener más información, consulte [Cambia el orden de las columnas de Ver datos en Tableau 2020.2 y versiones posteriores](https://help.tableau.com/current/pro/desktop/es-es/datasource_datamodel_whatschanged.htm#ViewDataColOrderChange).

Para obtener más información acerca de las relaciones y los cambios en las fuentes de datos, consulte estos temas:

- [Cambios en las fuentes de datos y análisis en la versión 2020.2](https://help.tableau.com/current/pro/desktop/es-es/datasource_datamodel_whatschanged.htm)
- [Preguntas sobre las relaciones, el modelo de datos y las fuentes de datos en la versión 2020.2](https://help.tableau.com/current/pro/desktop/es-es/datasource_datamodel_faq.htm)
- [El modelo de datos de Tableau](https://help.tableau.com/current/pro/desktop/es-es/datasource_datamodel.htm)
- [Relacione sus datos](https://help.tableau.com/current/pro/desktop/es-es/relate_tables.htm) y [Optimice las relaciones con las opciones de rendimiento](https://help.tableau.com/current/pro/desktop/es-es/datasource_relationships_perfoptions.htm)
- [Cómo funciona el análisis para fuentes de datos de varias tablas que usan relaciones](https://help.tableau.com/current/pro/desktop/es-es/datasource_multitable_analysis_overview.htm)
- [Solución de problemas de análisis de varias tablas](https://help.tableau.com/current/pro/desktop/es-es/datasource_multitable_analysis_overview.htm#Troubles)
- [Tutorial: Que no le asusten las relaciones](https://help.tableau.com/current/pro/desktop/es-es/datasource_dont_be_scared.htm)

Eche un vistazo a esta publicación del blog de Tableau: [Relaciones, parte 1: Introducción al nuevo modelado de datos en Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)

### Crear métricas para realizar un seguimiento de los datos

Las métricas ayudan a los usuarios a hacer un seguimiento de los cambios de sus datos. Los usuarios pueden crear métricas desde una vista y usarlas para supervisar números clave como las ventas diarias. Para obtener información sobre cómo un usuario puede crear métricas, consulte [Crear y solucionar problemas de métricas (Retirado)](https://help.tableau.com/current/online/es-es/metrics_create.htm).

![Varias métricas en una cuadrícula](/tableau/current/es-es/online/es-es/Img/metrics_grid.png)

Los administradores de Tableau Cloud pueden permitir a los usuarios crear métricas o deshabilitar métricas en el sitio. Para obtener más información, consulte [Configuración para métricas](https://help.tableau.com/current/online/es-es/metrics_admin.htm).

### Agregar un control de conjuntos para permitir a los usuarios modificar rápidamente los miembros de un conjunto

Con un control de conjuntos, el público puede seleccionar los miembros de un conjunto sin necesidad de modo de edición. Los usuarios solo tienen que agregar o quitar miembros del conjunto interactuando directamente con la tarjeta de la vista. Junto con las Acciones de conjunto, encontrará dos potentes características complementarias que facilitan la visualización del conjunto que le interesa.

Para obtener más información, consulte [Crear conjuntos](https://help.tableau.com/current/pro/desktop/es-es/sortgroup_sets_create.htm) o consulte esta entrada de blog, [Análisis potente en un paquete fácil de usar con el control de conjuntos](https://www.tableau.com/about/blog/2020/4/powerful-analytics-user-friendly-package-set-control).

### Agregar o eliminar valores de un conjunto interactuando directamente con la visualización

Ahora, con Acciones de conjunto, usted y sus usuarios podrán usar la propia visualización para agregar o quitar valores de un conjunto de forma incremental. Solo tiene que interactuar con la visualización y elegir qué marcas incluir o excluir. Junto con la nueva función Control de conjuntos, tiene dos formas eficaces de obtener información más detallada sobre sus datos.

Para obtener más información, consulte [Acciones de conjunto](https://help.tableau.com/current/pro/desktop/es-es/actions_sets.htm).

### Cargar y abrir libros de trabajo en un navegador

Los usuarios ahora pueden cargar un libro de trabajo de Tableau en su sitio de Tableau sin publicar a través de Tableau Desktop, la API de REST o TabCmd. En un sitio de Tableau, los usuarios con un rol en el sitio de Creator o Explorer (puede publicar) pueden seleccionar Nuevo > Cargar libro de trabajo para cargar un archivo .twb o .twbx (hasta 50 MB) en un proyecto. Para obtener más información, consulte [Cargar libros de trabajo a un sitio de Tableau](https://help.tableau.com/current/pro/desktop/es-es/upload.htm).

![Un menú con opciones para crear un nuevo proyecto, libro de trabajo o flujo, o para cargar un libro de trabajo existente.](/tableau/current/es-es/online/es-es/Img/uploadworkbook.png)

### Acceso a los Dashboard Starters desde la página de inicio en Tableau Cloud

Los creadores de administradores de sitios ahora pueden acceder a los Dashboard Starters desde la página de inicio de Tableau Cloud. Utilice estos paneles prediseñados para visualizar rápidamente los datos de aplicaciones empresariales comunes como Salesforce o ServiceNow ITSM. Para obtener más información, consulte [Usar aceleradores para visualizar datos rápidamente](https://help.tableau.com/current/online/es-es/accelerators.htm).

### Actualizaciones de Tableau Catalog: parte de Data Management Add Actualizado-on

Tableau Catalog está incluido en las capacidades de Data Management, que tiene licencia independiente, para Tableau Server y Tableau Cloud. Para obtener más información sobre Tableau Catalog, consulte [Acerca de Tableau Catalog](https://help.tableau.com/current/online/es-es/dm_catalog_overview.htm).

En esta versión, se incluyen las siguientes funcionalidades:

**Mayor visibilidad de las advertencias importantes**: puede establecer una advertencia de calidad de datos para que sea muy visible, de modo que los usuarios de una visualización que esté afectada por una advertencia vean una notificación y la advertencia se muestre en un color amarillo más prominente en otras partes de Tableau. Para obtener más información, consulte [Establecer una advertencia de calidad de los datos](https://help.tableau.com/current/online/es-es/dm_dqw.htm) y "Utilizar los detalles de los datos para ver la información de visualización" en [Explorar y analizar datos en una vista](https://help.tableau.com/current/pro/desktop/es-es/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information) en las páginas de ayuda de Tableau Desktop y de la creación web.

**Los dashboards aparecen en el panel Linaje**: al seleccionar el elemento Dashboards en el linaje, puede ver una lista de dashboards de nivel inferior. Para obtener más información, consulte [Usar el linaje para análisis de impacto](https://help.tableau.com/current/online/es-es/dm_lineage.htm).

**Filtrar activos externos en advertencias certificadas y de calidad de datos**: además de usar la búsqueda para limitar las opciones en Activos externos, ahora puede filtrar bases de datos, archivos y tablas por advertencia certificadas y de calidad de los datos.

**Más filtros al conectarse**: al conectarse a datos, puede filtrar bases de datos y tablas en el tipo de conexión.

### Más información sobre las novedades

Otras nuevas funcionalidades y mejoras relacionadas con la creación web y la interacción con las vistas en Internet se recogen en [Novedades para los usuarios de Tableau](https://help.tableau.com/current/pro/desktop/es-es/whatsnew_previous_versions_desktop_webauthor.htm#version-20202) y en [Comparación de características de creación web y Tableau Desktop](https://help.tableau.com/current/pro/desktop/es-es/server_desktop_web_edit_differences.htm). Para ver temas relacionados con la creación web y la interacción con vistas, consulte [Usar Tableau en la Web](https://help.tableau.com/current/pro/desktop/es-es/web_author_home.htm).

Añadido en febrero de 2020

### Actualizar los parámetros automáticamente con parámetros dinámicos

Ahora puede establecer el valor actual de un parámetro como el resultado de un cálculo de un solo valor, independiente de la vista. Además, puede actualizar la lista de valores (o dominio) de un parámetro basándose en la columna de una fuente de datos. Esto significa que cada vez que se abra el libro de trabajo y Tableau se conecte a la fuente de datos a la que hace referencia el parámetro, cada lugar del libro de trabajo que haga referencia al parámetro utilizará el último valor o dominio.

Para obtener más información, consulte [Crear parámetros](https://help.tableau.com/current/pro/desktop/es-es/parameters_create.htm).

### Automatizar la sincronización de grupos y administración de usuarios mediante un proveedor de identidad externo

Puede automatizar la adición o eliminación de usuarios de Tableau Cloud o la adición o eliminación de miembros de los grupos utilizando su proveedor de identidad (IdP). La administración de usuarios del IdP de Tableau Cloud utiliza el sistema para la administración de identidades entre dominios (SCIM) estándar, que es un estándar abierto para automatizar el intercambio de información sobre la identidad de usuario. Actualmente se admite SCIM con los siguientes proveedores de identidad:

- Okta
- OneLogin

SCIM se utiliza para aprovisionar usuarios en aplicaciones en la nube, como Tableau Cloud. Los IdP en la nube administran de forma centralizada las identidades de usuario, incluida la asignación de usuarios a aplicaciones y grupos. El IdP usa el estándar SCIM para garantizar que las aplicaciones "derivadas" se mantengan sincronizadas con las asignaciones de aprovisionamiento configuradas con el IdP. Este tipo de administración de usuarios mejora la seguridad y puede reducir notablemente la cantidad de trabajo manual que los administradores de sitio de Tableau Cloud deben realizar para administrar los usuarios del sitio y los miembros del grupo.

Para obtener más información, consulte [SCIM](https://help.tableau.com/current/online/es-es/scim_config_online.htm).

### Soporte para la administración de licencias basada en el inicio de sesión

Administración de licencias basadas en inicio de sesión le ayuda a administrar las licencias de usuarios con roles de Creator en Tableau Server y Tableau Cloud. Los usuarios con funciones de Explorer o Viewer no pueden utilizar esta funcionalidad. Si usa Suscripciones basadas en roles con Tableau Server o Tableau Cloud, puede simplificar la administración de licencias mediante Administración de licencias basadas en inicio de sesión para eliminar las claves de producto independientes de Tableau Desktop y Tableau Prep Builder. Solo tendrá que gestionar una o varias claves de producto para Tableau Server en instalaciones físicas. En el caso de Tableau Cloud, no necesitará gestionar ninguna clave de producto.

Para obtener más información, consulte [Activar Tableau mediante la administración de licencias basadas en inicio de sesión](https://help.tableau.com/current/online/es-es/license_lblm.htm).

### Actualizaciones del cuadro de diálogo sobre permisos

Establezca los permisos más rápido con el nuevo cuadro de diálogo de permisos. Las nuevas [plantillas](https://help.tableau.com/current/online/es-es/permissions.htm#templates) de permisos y agrupaciones de capacidades coinciden con los casos de uso más habituales de los usuarios. Las reglas de permiso de edición son más sencillas que nunca gracias a la edición directa: haga doble clic para entrar en el modo de edición. Busque grupos y usuarios simultáneamente sin preseleccionar su elección. [Copie](https://help.tableau.com/current/online/es-es/permissions.htm#copy-and-paste-permissions) una regla de permiso personalizada y péguela para otro grupo o usuario. Entregue la gestión del proyecto a los [Líderes de proyecto](https://help.tableau.com/current/online/es-es/permissions.htm#set-a-project-leader) de forma más intuitiva gracias a la nueva configuración. Para obtener más información sobre los permisos, consulte [Permisos](https://help.tableau.com/current/online/es-es/permissions.htm).

### Bloquear proyectos anidados

Ahora, la regulación de los permisos es más flexible. Los permisos de los proyectos se pueden bloquear de forma independiente respecto a sus proyectos anidados. Los proyectos principales pueden actuar como contenedores organizativos para proyectos con diferentes modelos de permisos. Los usuarios que no sean administradores podrán crear nuevos proyectos bloqueados. Para obtener más información consulte [Bloquear los permisos de contenido](https://help.tableau.com/current/online/es-es/permissions.htm#lock-content-permissions).

### Configuración **Ejecutar ahora**

Esta nueva configuración permite a los administradores decidir si permiten o no que los usuarios realicen manualmente actualizaciones de extracción, ejecuciones de flujos y suscripciones. La configuración de Ejecutar ahora se encuentra en la página Configuración general y, de forma predeterminada, se selecciona para permitir a los usuarios ejecutar trabajos manualmente.

### Actualizaciones de Tableau Catalog: parte de Data Management Add Actualizado-on

Tableau Catalog está incluido en las capacidades de Data Management, que tiene licencia independiente, para Tableau Server y Tableau Cloud. Para obtener más información sobre Tableau Catalog, consulte [Acerca de Tableau Catalog](https://help.tableau.com/current/online/es-es/dm_catalog_overview.htm).

En esta versión, se incluyen las siguientes funcionalidades:

**Conectores añadidos**: conéctese con más datos de activos externos. Ahora se admiten los siguientes conectores: Google Big Query, Google Drive, Google Sheets, Box, Dropbox y OneDrive.

**Crear libros de trabajo**: cree un libro de trabajo desde la página de Activos externos o desde una base de datos o página de tabla para las conexiones compatibles con Catalog. Para obtener más información, consulte "Los usuarios de Tableau Catalog crean libros de trabajo a partir de activos externos" en [Creator: introducción a la creación web](https://help.tableau.com/current/pro/desktop/es-es/getstarted_web_authoring.htm#tableau-catalog-users-create-workbooks-from-external-assets) en las páginas de ayuda de Tableau Desktop y de la creación web.

**Filtrar las advertencias certificadas y de calidad de datos**: filtre fuentes de datos, bases de datos, archivos y tablas por certificadas, filtre las fuentes de datos por conexiones y las bases de datos y tablas por las advertencias de calidad de datos. Para obtener más información, consulte "Abrir la página Conectarse a datos" en [Creators: Conectarse a datos en la web](https://help.tableau.com/current/pro/desktop/es-es/creator_connect.htm#open-the-connect-to-data-page) o "Conectarse desde Tableau Desktop" en [Conectarse a datos usando Tableau Server o Tableau Cloud](https://help.tableau.com/current/pro/desktop/es-es/examples_tableauserver.htm#connect-from-tableau-desktop) en la ayuda de Tableau Desktop y de la creación web.

**Panel de detalles de datos mejorado**:

- Ahora, puede ver una línea que destaca el número de veces que se ha visto una hoja o un dashboard en las últimas 12 semanas.
- Es fácil ver que hay advertencias en una vista.
- Expanda un campo para ver sus metadatos, como una descripción o un cálculo.
- Cuando un campo de un libro de trabajo hereda su descripción, puede consultar su origen.
    
    Para obtener más información, consulte "Utilizar los detalles de los datos para ver la información de visualización" en [Explorar y analizar datos en una vista](https://help.tableau.com/current/pro/desktop/es-es/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information) en las páginas de ayuda de Tableau Desktop y de la creación web.

Añadido en octubre de 2019

### Creación web e interacción con las vistas

Para ver una lista completa de las nuevas funcionalidades y mejoras relacionadas con la creación web y la interacción con las vistas en Internet, consulte las funciones mencionadas en "Preparar, crear y ver datos en la Web" en [Novedades para los usuarios de Tableau](https://help.tableau.com/current/pro/desktop/es-es/help.htm#whatsnew_desktop.htm) y en [Comparación de funcionalidades de creación web y Tableau Desktop](https://help.tableau.com/current/pro/desktop/es-es/help.htm#server_desktop_web_edit_differences.htm). Para ver temas relacionados con la creación web y la interacción con vistas, consulte [Usar Tableau en la Web](https://help.tableau.com/current/pro/desktop/es-es/help.htm#web_author_home.htm).

### Recomendaciones para las vistas

Tableau Cloud ahora ofrece recomendaciones de vistas para ayudar a los usuarios a descubrir contenido relevante. Para obtener más información sobre estas recomendaciones, consulte [Descubrir las vistas recomendadas](https://help.tableau.com/current/pro/desktop/es-es/recommendations.htm).

Puede controlar si las recomendaciones aparecen en su sitio, o si los nombres de usuario aparecen en las sugerencias de las herramientas de recomendación, ajustando las opciones en Recomendaciones para las vistas en la página Configuración.

### Mejoras en la visualización de tablas

Ahora los autores pueden crear tablas amplias con hasta 50 columnas. Las tablas anchas con campos discretos ahora también se pueden desplazar horizontalmente. Para obtener más información, consulte [Establecer estructura de tabla](https://help.tableau.com/current/pro/desktop/es-es/formatting_tableoptions.htm). También, vea este artículo sobre las [tablas de 50 columnas](https://datavis.blog/2019/10/07/50-column-tables/) de Marc Reid, embajador de Tableau Public, en [datavis.blog](https://datavis.blog/).

### Crear extracciones en la web

Ahora puede crear extracciones en el navegador, sin usar Tableau Desktop. Para obtener más información, consulte [Crear extracciones en la web](https://help.tableau.com/current/online/es-es/datasource_extract.htm). También puede usar los nuevos comandos `createextracts` y `deleteextracts` en tabcmd para crear o eliminar extracciones de libros de trabajo o fuentes de datos publicados. Para obtener más información, consulte [Comandos de tabcmd](https://help.tableau.com/current/online/es-es/tabcmd_cmd.htm).

### Obtener los tiempos de carga de las vistas con Información de administración (beta)

El dashboard Desglose del tiempo de carga de la visualización y la fuente de datos Solicitudes de TS Web se incluyen en la última versión de Información de administración. Puede utilizar ambos recursos para ayudar a los usuarios que están creando vistas a comprender mejor la experiencia de los usuarios que están consumiendo esas vistas. Para obtener más información, consulte [Explorar el libro de trabajo predefinido](https://help.tableau.com/current/online/es-es/adminview_insights.htm#dashboards) y [Utilizar Información de administración para crear vistas personalizadas](https://help.tableau.com/current/online/es-es/adminview_insights.htm#datasources).

El dashboard y la fuente de datos están disponibles para usted como funcionalidades beta a _petición_. Para unirse a la versión beta o aportar sus ideas sobre el nuevo contenido de Información de administración, inicie sesión en el sitio de [Comentarios previos](https://prerelease.tableau.com/key/online_admin).

### Desactivar las notificaciones de correo electrónico cuando los clientes de Tableau Bridge no se están ejecutando

Si las actualizaciones programadas parecen ejecutarse fuera de lo programado o si desea detener las notificaciones que recibe sobre clientes que no se están ejecutando, puede desactivar las notificaciones por correo electrónico. Para obtener más información, consulte [Cambiar la configuración del cliente de Bridge](https://help.tableau.com/current/online/es-es/to_sync_change_computer_site.htm#notrunning).

### Solicitar acceso

Los usuarios ahora pueden solicitar acceso para ver un proyecto, un libro de trabajo o una vista cuando no tienen permiso de visualización. Cuando alguien solicita acceso al contenido, Tableau envía un correo electrónico a la persona que controla los permisos para ese contenido con información sobre la solicitud e instrucciones para realizar cambios en el acceso. Para obtener información relacionada con la administración de permisos, consulte [Permisos](https://help.tableau.com/current/online/es-es/permissions.htm).

### Limitar la visibilidad de la información del usuario

La configuración de Visibilidad del usuario permite a los administradores gestionar si los usuarios con roles de Viewer y Explorer ven a otros usuarios y grupos en el sitio, lo que puede ser importante para los sitios utilizados por varios clientes. Cuando la Visibilidad del usuario se establece en Limitada, los Explorer y los Viewer no pueden ver información sobre otros usuarios, incluido el alias, la propiedad del proyecto, comentarios, etc. Los Creator y administradores (incluidos los Explorer del administrador de sitio) todavía pueden ver la información del usuario. De forma predeterminada, la Visibilidad del usuario se establece como Completa. Para obtener más información, consulte [Gestionar la visibilidad del usuario del sitio](https://help.tableau.com/current/online/es-es/user_visibility.htm).

### Habilitar o deshabilitar Pregunte a los datos (Ask Data) para un sitio

Como administrador del sitio, puede controlar la disponibilidad de Pregunte a los datos (Ask Data) en el área General de la configuración del sitio. Para obtener más información, consulte [Habilitar o deshabilitar Pregunte a los datos para un sitio](https://help.tableau.com/current/online/es-es/ask_data_enable.htm).

### Administrar extensiones con Sandbox

Tableau ahora admite extensiones con Sandbox, que son un nuevo tipo de extensión de dashboard que se ejecutan en un entorno protegido alojado por Tableau. De igual forma que las extensiones habilitadas por red, las extensiones con Sandbox son aplicaciones web que se ejecutan en zonas de dashboard personalizadas y pueden interactuar con el resto del dashboard usando la [API de extensiones de Tableau](https://tableau.github.io/extensions-api/). Mientras que las extensiones habilitadas por red tienen acceso completo a la web, las extensiones con Sandbox no pueden compartir datos ni hacer llamadas de red fuera de Tableau. Las extensiones con Sandbox proporcionan un nuevo nivel de seguridad para los usuarios y administradores de Tableau.

Para obtener más información sobre cómo controlar las extensiones, consulte [Administrar extensiones de dashboard y visualización en Tableau Cloud](https://help.tableau.com/current/online/es-es/dashboard_extensions_server.htm). Para obtener más información sobre la seguridad de las extensiones y las estrategias de implementación, consulte [Seguridad de extensiones](https://help.tableau.com/current/server/es-es/security_extensions.htm) en la Ayuda de Tableau Server.

Añadido en septiembre de 2019

### Se ha agregado compatibilidad para el idioma italiano

Tableau ha añadido compatibilidad para el italiano. Ahora puede configurar Tableau para que muestre la interfaz de usuario en uno de los once idiomas compatibles:

- Chino (simplificado)
- Chino (tradicional)
- Inglés (Reino Unido)
- Inglés (Estados Unidos)
- Francés
- Alemán
- Italiano
- Japonés
- Coreano
- Portugués
- Español

Para obtener más información, consulte [Cambiar el idioma y la configuración regional](https://help.tableau.com/current/pro/desktop/es-es/useracct.htm#change-language-and-locale) en la Ayuda del usuario de Tableau.

Además de incluir italiano en todos los productos Tableau, la Ayuda también está disponible en estos idiomas. Para leer la ayuda en su idioma preferido, vaya hasta la parte inferior de la página de [Ayuda de Tableau](https://www.tableau.com/es-es/support/help) en el sitio web de Tableau y seleccione el idioma en el pie de página.

![Menú de opciones de idioma](/tableau/current/es-es/online/es-es/Img/language_footer_generic.png)

### Tableau Data Management

Las capacidades de Data Management están disponibles a través de una nueva licencia que ayuda a los clientes a administrar el contenido y los activos de datos de su entorno de Tableau Server o Tableau Cloud. Tableau Prep Conductor y Tableau Catalog están incluidos con Data Management. Para obtener más información, consulte [Acerca de Data Management](https://help.tableau.com/current/online/es-es/dm_overview.htm)

### Tableau Prep Conductor: parte de Data Management

Tableau Prep Conductor está incluido en las capacidades de Data Management, que tiene licencia independiente, para Tableau Server y Tableau Cloud. Tableau Prep Conductor usa la funcionalidad de creación de programas y seguimiento de Tableau Cloud para permitirle automatizar la ejecución de los flujos, de modo que se actualice el resultado del flujo sin tener que iniciar sesión en Tableau Prep para ejecutar manualmente flujos individuales cuando cambian los datos. Para obtener más información, consulte [Tableau Prep Conductor](https://help.tableau.com/current/online/es-es/prep_conductor_online_intro.htm).

### Características de Tableau Catalog - parte de Data Management

Tableau Catalog se incluye en las capacidades de Data Management (con licencia independiente) para Tableau Server y Tableau Cloud, lo que pone a su disposición diversas funciones en el espacio de administración de datos. Puede utilizar Tableau Catalog para descubrir datos, conservar activos de datos, comunicar la calidad de los datos, realizar análisis de impacto y rastrear el linaje de los datos utilizados en el contenido de Tableau. Para obtener más información, consulte [Acerca de Tableau Catalog](https://help.tableau.com/current/online/es-es/dm_catalog_overview.htm).

### API de metadatos de Tableau

Si es un desarrollador y está interesado en acceder a metadatos indexados con Tableau Catalog, consulte la [Ayuda de la API de metadatos de Tableau.](https://help.tableau.com/current/api/metadata_api/en-us/index.html)

### Explorar e inspeccionar vistas con "Explique los datos"

Inspeccione, descubra y profundice en las marcas de una visualización utilizando "Explique los datos". "Explique los datos" proporciona una nueva ventana a sus datos mediante explicaciones estadísticas para una marca seleccionada, incluidos datos potencialmente relacionados de la fuente de datos que no están en la vista actual.

Los Creators y Explorers con permisos de edición pueden utilizar "Explique los datos" cuando editan una vista en Desktop, o cuando editan una vista en la web en Tableau Cloud o Tableau Server.

Las explicaciones proporcionan información y visualizaciones sobre cómo los puntos de datos pueden estar afectando al valor de la marca. A continuación, puede abrir visualizaciones para profundizar en la exploración. Para obtener más información, consulte [Inspeccionar una vista con "Explique los datos"](https://help.tableau.com/current/pro/desktop/es-es/explain_data.htm) en la ayuda del usuario de Tableau.

![Seleccionar una marca y seleccionar Explique los datos para obtener más información sobre los datos subyacentes.](/tableau/current/es-es/online/es-es/Img/explaindata_overview.gif)

### Mejoras en Pregunte a los datos

Los usuarios ahora pueden incrustar Pregunte a los datos (Ask Data) en páginas HTML, ajustar los filtros de fecha relativos y ver los valores atípicos superiores e inferiores en contexto. Para obtener más información, consulte [Crear vistas automáticamente con Pregunte a los datos](https://help.tableau.com/current/pro/desktop/es-es/ask_data.htm) en la Ayuda del usuario de Tableau.

![Icono Insertar resaltado en una parte de un dashboard.](/tableau/current/es-es/online/es-es/Img/ask_data_embed.png)

Ahora los propietarios de las fuentes de datos y los administradores de Tableau pueden añadir sinónimos para los valores de los campos, además de los nombres de los campos. Para obtener más información, consulte [Optimizar los datos para Pregunte a los datos](https://help.tableau.com/current/pro/desktop/es-es/ask_data_optimize.htm) en la Ayuda del usuario de Tableau.

![Ventana de detalles del campo de la industria con 85 valores únicos ampliados para mostrar ejemplos de valores de la industria y sus sinónimos. Por ejemplo, los prestamistas y las cooperativas de crédito se muestran como sinónimos de la industria bancaria.](/tableau/current/es-es/online/es-es/Img/ask_data_value_synonyms_expanded.png)

### Gestión de trabajos

Los administradores del sitio ahora pueden ver, supervisar y gestionar trabajos. Para obtener más información, consulte [Gestionar trabajos del procesador en segundo plano en Tableau Cloud](https://help.tableau.com/current/online/es-es/server_backgrounder_job_management.htm).  

Agregado en mayo de 2019

### Seleccione entre diez idiomas diferentes para Tableau

Tableau ha añadido soporte para dos nuevos idiomas, chino (tradicional) e inglés (Reino Unido). Ahora puede configurar Tableau para que muestre la interfaz de usuario en uno de los diez idiomas compatibles:

- Chino (simplificado)
- Chino (tradicional)
- Inglés (Reino Unido)
- Inglés (Estados Unidos)
- Francés
- Alemán
- Japonés
- Coreano
- Portugués
- Español

Para obtener más información, consulte [Cambiar el idioma y la configuración regional](https://help.tableau.com/current/pro/desktop/es-es/useracct.htm#change-language-and-locale) en la Ayuda del usuario de Tableau.

Además de incluirse dos nuevos idiomas en todos los productos Tableau, la Ayuda también está disponible en estos idiomas. Para leer la ayuda en su idioma preferido, vaya hasta la parte inferior de la página de [Ayuda de Tableau](https://www.tableau.com/es-es/support/help) en el sitio web de Tableau y seleccione el idioma en el pie de página.

![Menú de opciones de idioma](/tableau/current/es-es/online/es-es/Img/language_footer.png)

### Diseño de la ayuda

En la esquina inferior derecha de cada página de ayuda hay un icono azul de Enviar comentarios para facilitar el envío de comentarios sobre el contenido de un tema. Haga clic en el icono para hacernos saber si un tema le es útil y también para comentar cualquier posible mejora.  

### Usar Información de administración para crear vistas administrativas personalizadas

Habilite el proyecto Información de administración en su sitio para crear vistas administrativas personalizadas sobre la adopción de Tableau Cloud, el tráfico del sitio, la asignación de licencias y mucho más. Para obtener más información, consulte [Utilizar Información de administración para crear vistas personalizadas](https://help.tableau.com/current/online/es-es/adminview_insights.htm).

### Configurar alertas por correo electrónico para actualizaciones de extracción incompletas

Como propietario de una fuente de datos de extracción cuyas actualizaciones programadas las realiza Tableau Bridge, puede configurar Tableau Cloud para que le envíe alertas por correo electrónico en caso de que haya actualizaciones incompletas. Para obtener más información, consulte [Cambiar la configuración del cliente de Bridge](https://help.tableau.com/current/online/es-es/to_sync_change_computer_site.htm#refresh-alert).

### Mejoras de Tableau Bridge

Aquí tiene algunas mejoras que se han realizado en el cliente y el flujo de trabajo de Tableau Bridge.

- Acceda a vistas administrativas relacionadas con Tableau Bridge desde el menú del cliente.
- Identifique de inmediato si el cliente admite directamente las consultas en vivo.
    
    ![Un Tableau Bridge vinculado a sus fuentes de datos con conexiones en tiempo real deshabilitadas en el sitio.](/tableau/current/es-es/online/es-es/Img/bridge_client_livequery_disabled.png)
- Recibir alertas por correo electrónico cuando no se puede iniciar una actualización programada debido a que el cliente no se está ejecutando.  
    **Nota:** Después de actualizar Tableau Cloud a la versión, 2019.2, es posible que algunos propietarios de fuentes de datos vean una afluencia de notificaciones sobre clientes de Tableau Bridge que no se están ejecutando. Para obtener más información, consulte [Las actualizaciones programadas parecen estar ejecutándose fuera de lo programado:](https://help.tableau.com/current/online/es-es/to_bridge_troubleshoot.htm#notrunning).

### Mejoras en Pregunte a los datos

Para los usuarios, Pregunte a los datos permite ahora hacer preguntas en un estilo de conversación, aplicar cálculos sencillos y crear varias hojas. Para obtener más información, consulte [Crear vistas automáticamente con Pregunte a los datos](https://help.tableau.com/current/pro/desktop/es-es/ask_data.htm) en la Ayuda del usuario de Tableau.

![Campo de búsqueda para agregar campos o filtros a una visualización.](/tableau/current/es-es/online/es-es/Img/ask_data_adjust_textbox.png)

Para administradores de datos y de sitio:

- Palabras como "year" y "date" quedan reservadas para su uso en funciones analíticas, por lo que deben evitarse en los nombres de campo.
- La capacidad de añadir sinónimos para los nombres de campo se limita ahora a los propietarios de las fuentes de datos y los administradores de Tableau, lo que proporciona una experiencia más coherente a los usuarios.
- El dashboard Análisis de uso muestra las consultas más populares, los principales usuarios y otra información útil.
    
    ![Un dashboard presenta análisis de uso de Pregunte a los datos, como usuarios únicos, consultas de usuarios, resultados sugeridos, uso a lo largo del tiempo, usuarios principales y campos principales.](/tableau/current/es-es/online/es-es/Img/ask_data_usage_viz.png)

Para obtener más información, consulte [Optimizar los datos para Pregunte a los datos](https://help.tableau.com/current/pro/desktop/es-es/ask_data_optimize.htm) en la Ayuda del usuario de Tableau.

### Mejoras en la página de inicio y la navegación

Para los usuarios y administradores, los nuevos cambios en la navegación y las páginas hacen más sencillo ponerse en marcha y localizar contenido relevante:

- Utilice la nueva página de inicio para acceder a las vistas recientes, encontrar contenido favorito y ver qué es popular en el sitio. El banner de bienvenida y las acciones se adaptan al rol en el sitio para ayudar a los usuarios a ponerse en marcha.

![Descripción general del contenido de la página de inicio](/tableau/current/es-es/online/es-es/Img/home_overview.png)

- Las páginas Favoritos y Recientes dedicadas permiten a los usuarios acceder a su contenido más importante. Utilice las opciones de clasificación y filtrado en la parte derecha de cada página para encontrar contenido relevante.
- El nuevo panel de navegación izquierdo permite a los usuarios saltar rápidamente entre las páginas importantes del sitio, incluida la página Explorar, donde se puede ver todo el contenido del sitio en un mismo lugar. El panel se adapta al tamaño de la pantalla y puede contraerse.

![Colapso del panel de navegación](/tableau/current/es-es/online/es-es/Img/Site_menu.gif)

- Cuando los usuarios están viendo o creando una visualización, el panel de navegación izquierdo desaparece con el fin de dejar más espacio para el análisis. El encabezado compacto le permite desplazarse por la jerarquía del proyecto, realizar búsquedas en el sitio y acceder a sus favoritos.

Para obtener más información, consulte [Paseo por el sitio de Tableau](https://help.tableau.com/current/pro/desktop/es-es/navigating.htm) en la Ayuda del usuario de Tableau.

### Panel lateral de alertas

Cuando los usuarios seleccionan Alertas en cualquier vista, un nuevo panel muestra las alertas que ya existen en la visualización. Si desea crear una alerta que sea visible para otros, seleccione Hacer visible para otros al crear la alerta. Las alertas creadas antes de 2019.2 no son visibles para otros, pero pueden actualizarse para que lo sean. Para obtener más información, consulte [Enviar alertas basadas en datos desde Tableau Cloud o Tableau Server](https://help.tableau.com/current/pro/desktop/es-es/data_alerts.htm) en la Ayuda del usuario de Tableau.

### Vistas personalizadas para el rol Viewer

Anteriormente, la creación de vistas personalizadas requería una licencia de Creator o Explorer, pero ahora también pueden crearse con la licencia de Viewer. Para obtener más información, consulte [Utilizar vistas personalizadas](https://help.tableau.com/current/pro/desktop/es-es/customview.htm) en la Ayuda del usuario de Tableau.

### Establecer una página de inicio de sitio predeterminada

Los administradores pueden establecer una página de inicio predeterminada para todos los usuarios de un sitio. Cuando un usuario del sitio inicia sesión en Tableau Cloud, aterriza en la página de inicio establecida por un administrador. Para obtener más información, consulte [Configurar la página de inicio predeterminada para todos los usuarios](https://help.tableau.com/current/online/es-es/maintenance_startpg.htm).

### Mejoras en la creación web

- Añada un procedimiento almacenado con parámetros cuando cree una fuente de datos.
- Consulte la barra de estado en la creación web para ver información sobre la vista, incluida la comparación de las marcas seleccionadas con las totales, filas y columnas, y agregaciones. Para obtener más información sobre la barra de estado, consulte [Información de la barra de estado](https://help.tableau.com/current/pro/desktop/es-es/environment_workspace.htm#StatusBar) en la Ayuda del usuario de Tableau.
- Cambie la agregación de un campo utilizando el menú de campo desplegable. Haga clic derecho+arrastrar (en macOS, Opción+clic+arrastrar) en un campo de cualquier tarjeta o estante y seleccione un tipo de agregación. De este modo, el campo se suelta sobre la tarjeta o estante con la agregación seleccionada.
- Cree, edite y elimine parámetros.

Agregado en febrero de 2019

### Mejoras en la exploración de contenido

Ahora dispone de una nueva forma de explorar el contenido compartido. Al abrir un proyecto, podrá ver todo su contenido (libros de trabajo, vistas, fuentes de datos, flujos y proyectos anidados) en una única cuadrícula o lista. De este modo es más sencillo localizar el contenido, dado que no tiene que desplazarse por diferentes páginas en función del tipo de contenido. Para obtener más información, consulte [Paseo por el sitio de Tableau](https://help.tableau.com/current/pro/desktop/es-es/navigating.htm).

![Proyecto que muestra una mezcla de tipos de contenido.](/tableau/current/es-es/online/es-es/Img/mycontent_project.png)

### Usar Pregunte a los datos para crear una visualización automáticamente

Pregunte a los datos es una forma totalmente nueva de interactuar con sus datos, pues le permite escribir una pregunta y recibir una respuesta al instante directamente en Tableau. Las respuestas se presentan en forma de visualizaciones de datos automáticas, sin necesidad de arrastrar y soltar campos manualmente ni comprender las particularidades de la estructura de sus datos.

Pregunte a los datos le permite realizar preguntas sofisticadas con naturalidad y admite conceptos analíticos clave (como series de tiempo) y análisis espaciales, además de comprender expresiones de conversación, como “last year” (el año pasado), “earliest” (más reciente) y “most popular” (más popular).

Pregunte a los datos está disponible para todos los roles de usuario con acceso directo a fuentes de datos: Creator, Explorer e Interactor.

Para obtener más información, consulte [Crear vistas automáticamente con Pregunte a los datos](https://help.tableau.com/current/pro/desktop/es-es/ask_data.htm) en la ayuda del usuario de Tableau.

![Un diagrama de árbol del precio total del vino por país y por variedad.](/tableau/current/es-es/online/es-es/Img/ask_data_intro.png)

### Mapas de fondo de mosaico de vectores

Los mapas creados o publicados en Tableau Cloud o Tableau Public ahora usan mosaicos de vectores para permitir una exploración de datos geográficos más rápida. Ahora los mapas se muestran más nítidos y suaves al desplazarse lateralmente y hacer zoom, y las etiquetas y los iconos cambian de tamaño o forma dinámicamente para ajustarse a la vista. Los nuevos mapas de mosaico de vectores sustituyen la tecnología subyacente en la que se basan los mapas de fondo de Tableau para proporcionar una experiencia optimizada y con detalles más nítidos. También se ha actualizado la cartografía de fondo de los mapas de Tableau.

![Ampliar un mapa.](/tableau/current/es-es/online/es-es/Img/MapZoom.gif)

### Nuevos conectores de nube para creación web

Use los conectores de Box, Dropbox, Google Drive, Google BigQuery y OneDrive para conectar Tableau Cloud o Tableau Server con sus datos. Para obtener más información, consulte [Creators: conectarse a datos en Internet](https://help.tableau.com/current/online/es-es/creator_connect.htm).

### Imágenes de la tarjeta del proyecto

Las imágenes de la tarjeta del proyecto ya no aparecerán en esta tarjeta a menos que se agreguen como el último elemento de la descripción del proyecto y se rodeen de **!** (signos de exclamación). Para obtener más información, consulte [Añadir una imagen de proyecto](https://help.tableau.com/current/online/es-es/custom_projectimage.htm).

### Notificaciones de suscripción suspendida

Cuando se suscribe a una vista o un libro de trabajo, recibe una captura de pantalla de ese contenido por correo electrónico a intervalos regulares. Ahora, recibirá una notificación por correo electrónico si algo interrumpe su suscripción, con enlaces para reanudar o eliminar la alerta con errores. Para obtener más información, consulte [Crear una suscripción a una vista o libro de trabajo](https://help.tableau.com/current/online/es-es/subscribe_user.htm).

### Ver nuevos datos demográficos en Tableau Cloud y Tableau Public

Tableau Cloud y Tableau Public tienen una fuente de datos demográficos nueva y diferente de la de Tableau Desktop. Si el mapa utiliza una capa de datos demográfica en Tableau Desktop, puede que observe ligeras diferencias cuando ese mapa se publique en Tableau Cloud o Tableau Public, incluidos el período de tiempo y los saltos de valor en una leyenda. Además, los mapas que utilizan la opción de capa de datos “Grupo de bloques” en Tableau Desktop se actualizarán automáticamente a “Zonas de censo” cuando se publiquen en Tableau Cloud o Tableau Public. Seis capas de datos demográficos que aparecen en Tableau Desktop estarán ausentes cuando se publiquen los mapas en Tableau Cloud o Tableau Public:

- Proyecciones de crecimiento de población
- Proyecciones del crecimiento del hogar
- Proyecciones de crecimiento de unidades de alojamiento
- Ingresos de compra eficaz (mediana)
- Estructura de año generada (mediana)
- Duración de residencia (promedio en años)

Los mapas de publicación de Tableau Desktop a Tableau Server no darán como resultado ninguna discrepancia.

### Mejoras en los filtros

Utilice Ctrl + clic (control + clic en un Mac) para seleccionar varios valores en un filtro de múltiples valores en la vista. Los valores seleccionados pueden ser no contiguos y se indican con un resaltado gris. Cuando se seleccionen los valores, puede hacer clic en cualquiera de sus casillas de verificación para borrar o elegir los valores al mismo tiempo.

### Mejoras en la creación web

- Nuevos conectores en nube para creación web: use los conectores de Box, Dropbox, Google Drive, Google BigQuery y OneDrive para conectar Tableau Cloud o Tableau Server con sus datos.
- Mejoras en datos: los autores que se conectan a una nueva fuente de datos en Tableau Cloud o Tableau Server pueden Ejecutar SQL inicial, conectarse a una consulta SQL personalizada y añadir un cálculo de combinación para resolver errores de coincidencia entre los campos de una unión.
- Para distinguir mejor entre los elementos del dashboard, ahora puede cambiar el nombre en el área Jerarquía de elementos del panel Disposición o el menú desplegable de cada objeto del lienzo.
- Después de publicar en la web, haga clic en Vista previa de disposiciones de dispositivos en el navegador para ver cómo quedan los diseños en los escritorios, equipos, tabletas y teléfonos.

Para obtener más información sobre nuevas funcionalidades, consulte también [Novedades](https://help.tableau.com/current/pro/desktop/es-es/whatsnew_desktop.htm) en la ayuda de Tableau Desktop y de creación web.

### Revisar y supervisar tareas de actualización de extracciones de Tableau Bridge usando vistas administrativas

Revise y supervise las tareas de actualización de extracciones que realiza Tableau Bridge usando vistas administrativas. Para obtener más información, consulte [Extracciones de Bridge](https://help.tableau.com/current/online/es-es/adminview_bridge_extract.htm).

### Configurar un límite de tiempo de espera para actualizaciones de extracciones en Tableau Bridge

Para garantizar que las tareas de actualización de ejecución prolongada no eviten que se actualicen otras extracciones, puede aplicar un límite de tiempo de espera para las tareas de actualización que realice un cliente de Tableau Bridge. Para obtener más información, consulte [Cambiar la configuración del cliente de Bridge](https://help.tableau.com/current/online/es-es/to_sync_change_computer_site.htm#timeout).

### Localizar el número de versión del cliente de Tableau Bridge en Tableau Cloud

Como administrador de sitio, puede consultar en Tableau Cloud los números de versión de los clientes de Tableau Bridge que están asociados con su sitio.

![Tabla de estado del cliente con la columna Versión resaltada. ](/tableau/current/es-es/online/es-es/Img/to_sync_admin_client_version.png)

**Nota:** Si no encuentra el número de versión de un cliente, inicie sesión en el equipo donde está instalado el cliente e inicie sesión en Tableau Cloud desde ese cliente. Si después de hacerlo sigue sin mostrarse el número de versión, puede actualizar la versión del cliente a la más reciente.

### Diseño de la ayuda

Se han realizado actualizaciones para ayudarle a explorar nuestro contenido; por ejemplo, se ha añadido un nuevo menú a la derecha para explorar los diferentes temas de una página y seleccionar el deseado rápidamente.

Agregado en octubre de 2018

### Mejoras en la creación web

- Cree gráficos y mapas de densidad. Use la marca de densidad para crear gráficos y mapas que le ayuden a identificar puntos de interés en sus datos.
- Añada objetos de imagen a sus dashboards. Ajuste su imagen, añada una dirección URL de destino e inserte texto alternativo de un modo sencillo para mejorar la accesibilidad de su dashboard.
- Añada botones de navegación a los dashboards. Los botones pueden ayudar a los usuarios a acceder a otro dashboard, hoja o historia. También puede personalizar el botón con una imagen suya o añadir un texto de descripción emergente que sirva como guía.
- Si quiere que las hojas de trabajo sean transparentes, establezca el color de fondo de las hojas de trabajo en Ninguno.
- Seleccione Duplicar como tabulación cruzada para insertar una hoja de trabajo nueva en el libro de trabajo y rellenar la hoja con una vista de tabulación cruzada de los datos a partir de la hoja de trabajo original.
- Cree, mueva y redimensione anotaciones de puntos, marcas y áreas.

Para obtener más información sobre nuevas funcionalidades, consulte también [Novedades](https://help.tableau.com/current/pro/desktop/es-es/whatsnew_desktop.htm) en la ayuda de Tableau Desktop y de creación web.

### Mejoras en la navegación, la disposición y la búsqueda en la ayuda del producto

Los resultados de búsqueda en la ayuda del producto se expandieron para incluir resultados de todos los artículos de ayuda y los productos de Tableau. La navegación y la disposición de la ayuda, como la colocación de la tabla de contenido y las rutas de navegación, se actualizaron para crear una experiencia de ayuda de varios productos más coherente.

### Proteger los datos de extracciones en el nivel de fila

Proteja sus datos de extracciones en el nivel de fila aplicando enfoques existentes para implementar una seguridad de nivel de fila en Tableau. Para obtener más información, consulte [Restringir el acceso en el nivel de fila de datos](https://help.tableau.com/current/pro/desktop/es-es/help.htm#publish_userfilters.htm) en la ayuda del usuario de Tableau.

Agregado en julio de 2018

Tableau Cloud migrado a servidores Linux. Para obtener más información, consulte [Migraciones de pods de Tableau Cloud](https://www.tableau.com/es-es/support/online-upgrade#tpVxeRf3YBvOXQLW.99) en el sitio web de Tableau.

### Cambios en la ayuda de Tableau

Los resultados de búsqueda en la ayuda del producto se expandieron para incluir resultados de todos los artículos de ayuda y los productos de Tableau. La navegación y la disposición de la ayuda, como la colocación de la tabla de contenido y las rutas de navegación, se actualizaron para crear una experiencia de ayuda de varios productos más coherente.

### Instalar Tableau Bridge de forma independiente de Tableau Desktop

Desde la versión 2018.2, puede instalar Tableau Bridge de manera independiente de Tableau Desktop. Para obtener más información sobre los requisitos de Tableau Bridge, la compatibilidad con la versión anterior de Tableau Desktop y la instalación del cliente de Tableau Bridge, consulte [Instalar Tableau Bridge](https://help.tableau.com/current/online/es-es/to_bridge_install.htm).

### Sin reinicio automático para Tableau Bridge

El cliente de Tableau Bridge independiente no usa un intervalo de reinicios automáticos para reiniciarse automáticamente. Para obtener más información sobre el intervalo de reinicios automáticos necesario por las versiones anteriores Tableau Bridge, consulte [Preguntas más frecuentes sobre Tableau Bridge](https://kb.tableau.com/articles/HowTo/tableau-online-sync-client-frequently-asked-questions?lang=es-es) en la base de conocimientos de Tableau.

**Nota:** Si actualiza desde Tableau Bridge 2018.1 y versiones anteriores a Tableau Bridge 2018.2, se omitirá el intervalo de reinicios automáticos que permanece en el archivo de configuración.

### Compatibilidad de fuentes en Tableau Cloud

Tableau Cloud incluye las siguientes fuentes "seguras para web": Arial, Courier New, Georgia, Tableau, Times New Roman, Trebuchet MS y Verdana.

Si una visualización usa una fuente que no está disponible en Tableau Cloud, Tableau Cloud muestra dicha visualización utilizando una fuente predeterminada del sistema en su lugar. Para obtener más información, consulte el artículo de base de conocimiento [Las fuentes no tienen el aspecto esperado tras publicarse](http://kb.tableau.com/articles/Issue/fonts-not-displaying-as-expected-after-publishing-to-public?lang=es-es) en el sitio web de Tableau.

### En Tableau Bridge las conexiones en tiempo real se pueden validar mediante el modo Aplicación

En Tableau Bridge puede validar rápidamente las conexiones en tiempo real mediante el modo Aplicación. Esto quiere decir que también puede elegir ejecutar consultas en tiempo real cuando tiene la sesión iniciada en Windows si el administrador de sitio ha habilitado esta opción. Para obtener más información, consulte [Funcionamiento de Tableau Bridge](https://help.tableau.com/current/online/es-es/to_sync_local_data.htm#how-sync-works).

### Administrar extensiones de dashboard en Tableau Cloud

Las extensiones de dashboard son aplicaciones web que ofrecen a los usuarios nuevas formas de interactuar con los datos de otras aplicaciones directamente en Tableau. Puede controlar las extensiones de dashboard que permite que se ejecuten en Tableau y administrar el acceso que tienen estas extensiones a los datos. Para obtener más información sobre cómo controlar las extensiones, consulte [Administrar extensiones de dashboard y visualización en Tableau Cloud](https://help.tableau.com/current/online/es-es/dashboard_extensions_server.htm).

### Incluir a colegas en las conversaciones de datos con @menciones

Para hacer que alguien se una a una conversación sobre datos interesantes que ha descubierto en una vista, utilice la @mención para mencionarle en los comentarios. A medida que comienza a escribir un nombre, aparece una lista de personas que corresponden con cuentas de Tableau en su organización de la cual puede seleccionarlas. Para obtener más información, consulte [Comentar en vistas](https://help.tableau.com/current/pro/desktop/es-es/help.htm#comment.htm?) en la ayuda del usuario de Tableau.

![Campo para agregar el nombre de una persona a mencionar en un comentario.](/tableau/current/es-es/online/es-es/Img/comment_mention.png)

Los administradores de sitio pueden deshabilitar las @menciones en la sección General de la configuración del sitio.

### Mejoras en la creación web

- Mejore la funcionalidad del dashboard mediante la conexión a aplicaciones externas con extensiones de dashboard. Consulte [Usar extensiones de dashboard](https://help.tableau.com/current/pro/desktop/es-es/dashboard_extensions.htm) en Ayuda del usuario de Tableau.
- Alinear elementos de dashboard con una cuadrícula visual. Consulte [Tamaño y disposición del dashboard](https://help.tableau.com/current/pro/desktop/es-es/dashboards_organize_floatingandtiled.htm#Grid) en Ayuda del usuario de Tableau.

- Usar atajos de teclado para crear y editar rápidamente vistas en la Web. Consulte [Atajos de teclado](https://help.tableau.com/current/pro/desktop/es-es/shortcut.htm#Shortcuts_webauth) en Ayuda del usuario de Tableau.
- Crear fuentes de datos de varias conexiones y combinar datos de distintas bases de datos (combinaciones entre bases de datos). Consulte [Unir los datos](https://help.tableau.com/current/pro/desktop/es-es/joining_tables.htm) en Ayuda del usuario de Tableau.
    
    ![Una lista de conexiones y un diagrama que muestra cómo la fuente de datos Pedidos está conectada a una fuente de datos con datos de ventas.](/tableau/current/es-es/online/es-es/Img/online_crossjoin.png)
- Unión de datos de la misma conexión de datos en la Web. Consulte [Unir los datos](https://help.tableau.com/current/pro/desktop/es-es/union.htm) en Ayuda del usuario de Tableau.
- A la hora de trabajar con fuentes de datos basadas en archivos, puede pivotar el formato de tabulación cruzada de los datos en un formato en columnas. Consulte [Pivotar datos de columnas a filas](https://help.tableau.com/current/pro/desktop/es-es/pivot.htm) en Ayuda del usuario de Tableau.
- Copie los valores seleccionados en la cuadrícula de datos presionando Ctrl+C (Windows) o (Command+C) (macOS). Si lo prefiere, para copiar valores seleccionados en la cuadrícula de metadatos, haga clic con el botón derecho y posteriormente seleccione Copiar.
- Busque campos en el panel Datos mediante un esquema de búsqueda.
    
    ![Funcionalidad de búsqueda en el panel Datos.](/tableau/current/es-es/online/es-es/Img/search_schema_web.png)
- Mejor control sobre la ordenación. Use la ordenación anidada para ordenar valores de dimensión en el contexto de cada panel. Ya no necesita crear campos calculados ni combinar dimensiones. Para obtener más información, consulte [Ordenar datos en una visualización](https://help.tableau.com/current/pro/desktop/es-es/help.htm#sortgroup_sorting_computed_howto.htm#nested) en Ayuda del usuario de Tableau.
    
    Además, ahora puede acceder al cuadro de diálogo Ordenar haciendo clic con el botón derecho en un campo de dimensión en los estantes Filas o Columnas en una vista.
- Si ha cambiado una vista (por ejemplo, ajustando filtros), ahora puede crear alertas de datos sin antes guardar una vista personalizada.
- Ahora tiene dos formas de abrir el cuadro de diálogo Editar ejes. Sitúe el cursor sobre el eje (eje vertical) o al lado derecho (eje horizontal) y haga clic en la flecha desplegable que aparece. O haga doble clic en el eje.
    
    ![Cursor sobre el icono de flecha que apunta hacia abajo en el eje de un gráfico de dispersión.](/tableau/current/es-es/online/es-es/Img/editaxis_web_arrow1.png) ![El icono de flecha que apunta hacia abajo se expandió para mostrar la opción Editar eje.](/tableau/current/es-es/online/es-es/Img/editaxis_web_arrow.png)
- Si selecciona escala Logarítmica para un eje, ahora tiene la opción de especificar Simétrico para mostrar datos que contengan valores 0 o negativos en un eje de escala logarítmica. Para obtener más detalles, consulte [Editar ejes](https://help.tableau.com/current/pro/desktop/es-es/help.htm#formatting_editaxes.htm#Scale) en Ayuda del usuario de Tableau.
    
    ![Un diagrama de dispersión que ilustra la correlación entre ventas y ganancias, acompañado por el cuadro de diálogo Editar eje en el que se resaltan las opciones de Escala.](/tableau/current/es-es/online/es-es/Img/editaxis_symlog.png)
- Cree y elimine anotaciones haciendo clic con el botón derecho en la vista (en una hoja de trabajo o en el dashboard) y, a continuación, seleccionando la anotación de punto o marca. Vuelva a hacer clic con el botón derecho en la anotación para editarla o eliminarla.
    
    ![Se muestra un mapa con marcas y puntos con las opciones para anotar marcas o anotar puntos.](/tableau/current/es-es/online/es-es/Img/annotate_web1.png) ![Un icono anotado en un mapa se resalta con la opción de eliminar o editar la anotación.](/tableau/current/es-es/online/es-es/Img/annotate_web.png)

### Materializar cálculos en extracciones ya publicadas en Tableau Cloud

Si necesita materializar retroactivamente los cálculos en extracciones que ya hayan sido publicadas en Tableau Cloud, puede usar tabcmd para actualizar la extracción publicada con la opción `--addcalculations`. Para obtener más información sobre cómo materializar cálculos en extracciones, consulte [Materializar cálculos en extracciones](https://help.tableau.com/current/pro/desktop/es-es/help.htm#extracting_optimize.htm#materialize_on_server) en la Ayuda del usuario de Tableau. Para obtener más información sobre la opción tabcmd, consulte [refreshextracts workbook-name or datasource-name](https://help.tableau.com/current/online/es-es/tabcmd_cmd.htm#id4cdb3410-1c41-4dad-b1d2-306542ac9b32).

Añadido en abril de 2018

### Nuevas licencias de duración limitada basadas en usuarios disponibles

Ahora Tableau ofrece distintos tipos de licencias de duración limitada basadas en usuarios que proporcionan una serie de funcionalidades, como de creación web, a distintos precios. De esta manera, las organizaciones tienen mayor flexibilidad a la hora de adaptar las licencias a las necesidades de visualización y análisis de datos de los distintos usuarios. Para obtener más información, consulte [Licencias basadas en usuarios](https://help.tableau.com/current/server/es-es/license_server_overview.htm#user-based) y, para ver las funcionalidades de cada licencia, consulte [Precios de Tableau](https://www.tableau.com/es-es/pricing).

### Analizar rápidamente datos basados en la nube con las plantillas de inicio para dashboards

Las plantillas de inicio para dashboards le permiten crear y analizar datos con rapidez a partir de sistemas basados en la nube como Salesforce, ServiceNow, Oracle Eloqua y Marketo. Lo único que tiene que hacer es crear un libro de trabajo y elegir uno de los numerosos diseños, atractivos y descriptivos, que están personalizados para métricas empresariales clave. Para obtener más información, consulte [Usar aceleradores para visualizar datos rápidamente](https://help.tableau.com/current/online/es-es/accelerators.htm).

### Configurar clientes adicionales de Tableau Bridge para equilibrar la carga de las conexiones en tiempo real

Los administradores de sitio pueden configurar más clientes de Tableau Bridge en distintos equipos para equilibrar la carga de las consultas en tiempo real. Para obtener más información, consulte [Permitir a los publicadores mantener conexiones en tiempo real a los datos locales](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm#set-up-more-clients).

### Cancelar una actualización de extracción programada que está en curso utilizando Tableau Bridge

Puede haber casos en los que necesite cancelar una actualización de extracción que está en curso. Puede cancelar una actualización de extracción en curso si ha configurado la extracción para que se actualice de forma programada utilizando Tableau Bridge. Para obtener más información, consulte [Crear un programa para una fuente de datos de Tableau Bridge](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm#cancel).

![Una ventana de Tableau Bridge con opciones para el sitio, pedidos y modo.](/tableau/current/es-es/online/es-es/Img/bridge_cancelrefresh.png)

### Conectarse a datos en Internet

Si dispone de una licencia de usuario Creator, puede conectarse a los datos directamente desde el navegador. Cargue fuentes de datos de Excel o basadas en texto, conéctese a datos alojados en una base de datos en la nube o en un servidor de su empresa, o conéctese a datos publicados que se han guardado en su sitio. Para obtener más información, consulte [Creators: conectarse a datos en Internet](https://help.tableau.com/current/pro/desktop/es-es/help.htm#creator_connect.htm).

### Preparar los datos en Internet

Si tiene una licencia de usuario Creator, puede utilizar la pestaña Fuentes de datos para preparar los datos para analizarlos. Cree uniones, añada fuentes de datos nuevas, limpie los datos con el intérprete de datos, etc. Para obtener más información, consulte [Creators: preparar los datos en Internet](https://help.tableau.com/current/pro/desktop/es-es/help.htm#creator_data_prep.htm).

### Añadir una barra de herramientas accesible a una vista insertada

Los autores pueden habilitar una barra de herramientas accesible de manera que todos los usuarios puedan añadir comentarios, descargar la vista o compartirla con otros usuarios. Para obtener más información, consulte [Publicar e incrustar la vista](https://help.tableau.com/current/pro/desktop/es-es/accessibility_create_view.htm#Publish) en [Crear vistas aptas para la accesibilidad](https://help.tableau.com/current/pro/desktop/es-es/accessibility_create_view.htm).

### Descargar el libro de trabajo en una versión anterior de Tableau

![Icono de descarga con opción para elegir un formato para descargar.](/tableau/current/es-es/online/es-es/Img/export1_92.png)

Puede que necesite descargar su libro de trabajo con otra versión de Tableau (por ejemplo, si necesita abrirlo en una versión anterior de Tableau Desktop). Tiene la opción de descargar el libro de trabajo en su versión actual o cambiarlo a una versión anterior. Para obtener más información sobre la compatibilidad de versiones, consulte [Hacer que los libros de trabajo sean compatibles entre versiones](https://help.tableau.com/current/pro/desktop/es-es/publish_version_compatibility.htm).

### Mejoras en la creación web

- Al editar una vista en la web, puede modificar el ancho de los encabezados de fila y la altura de los encabezados de columna.
    
    ![Icono de cambio de tamaño del encabezado de Tableau Cloud que cambia el tamaño del encabezado de izquierda a derecha.](/tableau/current/es-es/online/es-es/Img/online_resizeheader2.png) ![Icono de cambio de tamaño del encabezado de Tableau Cloud que cambia el tamaño del encabezado hacia arriba y hacia abajo.](/tableau/current/es-es/online/es-es/Img/online_resizeheader1.png)
- La vista Mostrarme ahora está disponible en los dashboards.
- Haga doble clic en una anotación para editar el texto.
- Oculte o muestre una hoja de trabajo de visualización en descripción emergente. En la hoja de trabajo de destino que forma la visualización en descripción emergente, haga clic en Ocultar. Para que vuelva a aparecer la hoja de trabajo de visualización en descripción emergente, haga clic en Mostrar todas las hojas en la hoja de trabajo de origen.
- Filtre los datos jerárquicos en las vistas utilizando la opción de filtro Todos los valores de la jerarquía.
- Cambie el tipo de marca Línea a una línea de paso o de salto haciendo clic en la propiedad Ruta de la tarjeta Marcas.
- Haga doble clic en un eje para editar la configuración del eje.

Añadido en febrero de 2018

### Simplificar los hilos de debate eliminando comentarios

Si un comentario es innecesario o inexacto, puede eliminarlo rápidamente. Solo tiene que hacer clic en la X de la esquina superior derecha. Para obtener más información, consulte [Comentar en vistas](https://help.tableau.com/current/pro/desktop/es-es/help.htm#comment.htm) en la ayuda del usuario de Tableau.

Agregado en enero de 2018

Los servidores de Tableau Cloud se actualizaron a la versión 10.5.

### Fuentes de datos recomendadas

Las fuentes de datos recomendadas muestran a los usuarios de Tableau Desktop las fuentes de datos relevantes publicadas en Tableau Server y Tableau Cloud. Estas recomendaciones se basan en las fuentes de datos publicadas utilizadas por otros usuarios en su organización con un comportamiento de uso similar al del usuario actual.

Para mantener las recomendaciones precisas y actualizadas, el servidor comprueba los siguientes elementos cada día:

- Nuevo contenido: por ejemplo, fuentes de datos nuevas o actualizadas.
- Nueva información de uso: por ejemplo, Laura Rodríguez utilizó la fuente de datos de Catering de comida y Henry Wilson utilizó la fuente de datos de Ventas mensuales.

Para obtener más información sobre las fuentes de datos recomendadas, consulte [Utilizar fuentes de datos y tablas certificadas y recomendadas](https://help.tableau.com/current/pro/desktop/es-es/help.htm#datasource_recommended.htm) en la ayuda del usuario de Tableau.

### Proyectos anidados

Ahora puede crear jerarquías de proyectos en el caso de que desee segmentar contenido en subsecciones dentro de un área mayor. Por ejemplo, podría crear un proyecto para cada departamento. En cada uno de estos proyectos de nivel superior, puede separar el contenido en función del uso que le vaya a dar el público; por ejemplo, conectándose a datos certificados frente a la colaboración en curso. Para obtener más información, consulte los siguientes artículos:

- [Utilizar los proyectos para administrar el acceso a contenido](https://help.tableau.com/current/online/es-es/projects.htm)
- **Navegar por proyectos** en el artículo [Navegar por Tableau en la Web](https://help.tableau.com/current/pro/desktop/es-es/help.htm#navigating.htm "El artículo se abre en otra pestaña del navegador")

### Las extracciones utilizan el nuevo formato .hyper

Cuando crea una extracción, utiliza el nuevo formato .hyper. Las extracciones con este formato nuevo aprovechan el motor de datos mejorado, el cual admite el mismo rendimiento analítico y de consulta que el motor de datos anterior a este, pero con extracciones aún más grandes. De forma similar, cuando realiza una tarea de extracción en una extracción .tde, la extracción se actualiza al formato de extracción .hyper. Para obtener más información, consulte [Actualización de la extracción a formato .hyper](https://help.tableau.com/current/online/es-es/extracting_upgrade.htm).

### Cambios en el método para calcular los valores

Para mejorar la eficiencia y la escalabilidad de la fuente de datos, así como para generar resultados coherentes con las bases de datos comerciales, los valores de la fuente de datos se pueden calcular de manera diferente en la versión 10.5. En algunos casos, estos cambios pueden provocar diferencias con los valores y marcas de la vista entre la versión 10.4 (y versiones anteriores) y la versión 10.5 (y versiones posteriores). Esto se aplica a las fuentes de datos de extracción y se puede aplicar a las fuentes de datos con varias conexiones, a las fuentes de datos que utilizan conexiones en tiempo real a datos basados en archivos, a las fuentes de datos que se conectan a datos de Hojas de cálculo de Google, a las fuentes de datos basadas en la nube, a las fuentes de datos de solo extracción y a las fuentes de datos del Conector de datos web. Para obtener más información, consulte [Cambios en valores y marcas de la vista](https://help.tableau.com/current/pro/desktop/es-es/help.htm#extracting_data.htm#semantics) en la ayuda de usuario de Tableau.

### Requisitos del sistema operativo de escritorio (la versión de 64 bits sustituye a la de 32 bits)

A partir de la versión 10.5, Tableau Desktop, Tableau Reader y Tableau Public (escritorio) solo funcionan en sistemas operativos de 64 bits. La versión 10.4 es la última versión de Tableau Desktop, Tableau Reader y Tableau Public compatible con sistemas operativos Windows de 32 bits.

### Novedades en la creación web

- Puede añadir objetos de texto en los dashboards y editarlos.
- Puede editar títulos de hojas de trabajo y dashboards. Si hace doble clic en el título, se abrirá el cuadro de diálogo Editar título.
- Puede editar líneas de tendencia y ver una descripción del modelo de tendencia. Para ver el modelo de tendencia, sitúese sobre cualquier parte de la línea de tendencia. Para editar la línea de tendencia en Internet, haga clic en una línea de tendencia y, manteniendo el cursor en su sitio, haga clic en el menú Editar.
- Las líneas de tendencia ahora incluyen una opción de potencia.
- Puede crear jerarquías arrastrando una dimensión hasta otra en el panel Datos.
- Puede definir la propiedad Color predeterminada de un campo.
- Las leyendas de color cuantitativas ahora disponen de una configuración avanzada (fechas no incluidas).
- Editar ejes en Internet. Para abrir el cuadro de diálogo Editar eje en Internet, haga doble clic en un eje de la vista. Las opciones disponibles del cuadro de diálogo Editar eje incluyen **Sincronizar ejes dobles**, borrar el rango de ejes (**Restablecer**) y editar marcas. También puede habilitar o deshabilitar **Ejes dobles** en un menú contextual del campo (haga clic con el botón secundario en un campo de medida del estante Filas o Columnas).

### Búsqueda filtrada oculta de forma predeterminada

Las opciones de búsqueda filtrada ahora se encuentran en el lado derecho de la página y están ocultas de manera predeterminada. El alternador es un icono oscuro (![Icono del control deslizante de tipo de filtro.](/tableau/current/es-es/online/es-es/Img/qs_content_filters_icon01.png)) cuando el panel Filtros está abierto y un icono claro (![Icono del control deslizante de tipo de filtro.](/tableau/current/es-es/online/es-es/Img/qs_content_filters_icon02.png)) cuando está cerrado. Para ver información detallada sobre la búsqueda, consulte [Buscar contenido](https://help.tableau.com/current/pro/desktop/es-es/help.htm#search.htm).

Para usar la búsqueda filtrada, haga clic en ![Icono del control deslizante de tipo de filtro.](/tableau/current/es-es/online/es-es/Img/qs_content_filters_icon02.png).

![Activar o desactivar filtros para mostrar el cuadro de búsqueda.](/tableau/current/es-es/online/es-es/Img/filtered_search_toggle.gif)

Añadido en 2017

## Agregado en septiembre de 2017

Los servidores de Tableau Cloud se actualizaron a la versión 10.4.

### Alertas basadas en datos

Cuando los datos alcanzan unos umbrales importantes para su negocio, las alertas controladas por datos envían notificaciones por correo electrónico de forma automática a las personas clave que especifiquen los usuarios. Para obtener información sobre cómo crear y administrar estas alertas, consulte [Enviar alertas basadas en datos](https://help.tableau.com/current/pro/desktop/es-es/help.htm#data_alerts.htm) en la Ayuda del usuario de Tableau.

### Certificación de las fuentes de datos

La certificación ofrece una forma de ascender las fuentes de datos mediante la conservación. Los administradores de sitios y los líderes de proyecto pueden certificar fuentes de datos que cumplan los estándares de seguridad y normatividad de su organización, u otros estándares que defina. Para obtener más información, consulte la [Certificación del usuario para permitir a los usuarios encontrar datos de confianza](https://help.tableau.com/current/online/es-es/datasource_certified.htm)

### Compatibilidad de Tableau Bridge con conexiones en tiempo real

Los administradores del sitio ahora pueden habilitar la función de consultas en tiempo real en Tableau Bridge sin necesidad de solicitar acceso desde Tableau. Use Tableau Bridge para mantener conexiones en tiempo real con los datos relacionales locales y para realizar actualizaciones de extracciones programadas. Para obtener más información, consulte [Usar Tableau Bridge para expandir las opciones de actualización de datos](https://help.tableau.com/current/online/es-es/to_sync_local_data.htm).

### Comentarios mejorados en las vistas

Los comentarios se han rediseñado completamente para suscitar conversaciones acerca de los descubrimientos de datos. El nuevo panel Comentarios aparece a la derecha de las vistas, en lugar de en la parte inferior, para que pueda ver el debate y los datos al mismo tiempo. Las imágenes de perfil aparecen automáticamente también, permitiéndole identificar rápidamente otros usuarios. Para compartir vistas compartidas con ellos, añada instantáneas interactivas junto con sus comentarios para destacar los datos que está describiendo.

Cualquier comentario que añada en un navegador de escritorio también aparecerá en Tableau Mobile y viceversa, de manera que podrá comunicarse fácilmente con compañeros sobre la marcha. Los comentarios permanecen con una vista, aunque revise el libro de trabajo que la contiene (siempre que el nombre de la vista siga siendo el mismo). Para obtener más información, consulte [Comentar en vistas](https://help.tableau.com/current/pro/desktop/es-es/help.htm#comment.htm).

### Descubra quién ha visualizado una vista

Si posee una vista, puede descubrir rápidamente quién la ha visto en su organización. En la parte superior de la página principal del sitio, haga clic en Vistas. A continuación, sitúese sobre la vista específica que le interese y seleccione ¿Quién ha visualizado esta vista? en el menú superior derecho.

### Filtros desplegables conformes a WCAG en vistas incrustadas

Los filtros de valor único (desplegable) y valores múltiples (desplegable) son ahora conformes a WCAG cuando se accede a ellos en vistas incrustadas. Para obtener más información, consulte [Crear vistas de datos aptas para la accesibilidad](https://help.tableau.com/current/pro/desktop/es-es/help.htm#accessibility_overview.htm) y [Crear vistas aptas para la accesibilidad](https://help.tableau.com/current/pro/desktop/es-es/help.htm#accessibility_create_view.htm).

### Novedades en la creación web

#### Espaciado de dashboard preciso, con controles de color de borde y de fondo

Si anteriormente utilizaba objetos en blanco para perfeccionar las disposiciones de dashboards, valorará realmente los nuevos controles de espaciado. El relleno le permite colocar de forma precisa los elementos en el dashboard, mientras que los colores de borde y de fondo le permiten destacarlos visualmente. Para obtener más información, consulte [Añadir relleno, bordes y colores fondo alrededor de los elementos](https://help.tableau.com/current/pro/desktop/es-es/help.htm#dashboards_organize_floatingandtiled.htm).

#### Activar la barra de tareas de vista en la web

En versiones anteriores, en la creación web, podía únicamente ver y utilizar la barra de herramientas de vista al trabajar con vistas de mapa. Ahora puede activar la barra de herramientas de vista para cualquier vista o dashboard en su libro de trabajo en la creación web. En el menú superior, seleccione Hoja de trabajo > Mostrar la barra de herramientas de vista y seleccione una opción.

#### Editar grupos

A partir de la versión 10.4 de Tableau, podrá editar grupos. Para editar un grupo, en el panel Datos, haga clic con el botón derecho en el campo de un grupo y seleccione Editar grupo. En el cuadro de diálogo Editar grupo que se abre, podrá añadir o eliminar miembros de un grupo existente, así como crear nuevos grupos en el campo del grupo. También puede elegir Incluir otro grupo. Para obtener más información, consulte [Agrupar los datos](https://help.tableau.com/current/pro/desktop/es-es/help.htm#sortgroup_groups_creating.htm).

#### Crear alias

A partir de la versión 10.4 de Tableau, podrá crear alias para miembros en una dimensión para que sus etiquetas aparezcan de forma diferente en la vista. Para crear alias para un campo, en el panel **Datos**, haga clic con el botón derecho en una dimensión y seleccione Alias. En el cuadro de diálogo Editar alias, en **Valor (alias)**, seleccione un miembro e introduzca un nuevo nombre. Para obtener más información, consulte [Crear alias para cambiar el nombre de los miembros en la vista](https://help.tableau.com/current/pro/desktop/es-es/datafields_fieldproperties_aliases_ex1editing.htm).

#### Dar formato a líneas

Al crear en Internet, se pueden cambiar rápidamente todas las líneas del libro de trabajo. Seleccione Formato > Libro de trabajo, expanda la sección Líneas en Formatear libro de trabajo y seleccione lo que desee. Para obtener más información, consulte [Dar formato en el nivel del libro de trabajo](https://help.tableau.com/current/pro/desktop/es-es/help.htm#formatting_workbook.htm).

## Añadido en julio de 2017

### Zonas horarias específicas del usuario para programas de suscripción

Anteriormente, las zonas horarias se limitaban a una sola zona horaria, pero, ahora, los usuarios pueden elegir cualquier zona horaria. En la parte superior de la ventana del navegador, haga clic en su nombre y, a continuación, seleccione **Configuración de mi cuenta**. A continuación, en **Zona horaria de la suscripción**, seleccione la zona horaria de los programas que cree.

## Agregado en junio de 2017

### Prioridad de tareas predeterminada para todas las actualizaciones de extracciones

Para garantizar una distribución equitativa del procesamiento para todos los clientes de Tableau Cloud, hemos eliminado la capacidad de los administradores de sitio para definir la prioridad de las tareas en las actualizaciones de extracciones programadas. Todas las prioridades definidas anteriormente volverán al valor predeterminado.

## Añadido en mayo de 2017

Los servidores de Tableau Cloud se actualizaron a la versión 10.3.

### El cliente de sincronización de Tableau Cloud es ahora Tableau Bridge

**Publicación limitada, por solicitud.** El cliente de sincronización de Tableau Online presenta algunas funciones nuevas y otro nombre. Use Tableau Bridge para mantener conexiones en tiempo real con los datos relacionales locales. Bridge incluye también todas las funciones provistas en el cliente de sincronización para programar actualizaciones de extracciones. Los programas que ya existían seguirán ejecutándose como se definieron con el cliente de sincronización. 

La función de consultas en tiempo real está actualmente disponible para los administradores del sitio solo mediante solicitud. Para obtener más información, consulte [Usar Tableau Bridge para expandir las opciones de actualización de datos](https://help.tableau.com/current/online/es-es/to_sync_local_data.htm).

### Aserciones SAML cifradas procedentes de proveedores de identidades

Ahora, Tableau Cloud admite aserciones SAML cifradas de proveedores de identidades. Para obtener más información sobre cómo configurar el inicio de sesión único de SAML, consulte [Habilitar la autenticación SAML en un sitio](https://help.tableau.com/current/online/es-es/saml_config_site.htm).

### Acceso al sitio para usuarios de soporte

Los administradores de Tableau Cloud pueden permitir que los técnicos de soporte de Tableau aprobados accedan a su sitio de Tableau Cloud para intentar solucionar un caso de soporte de cliente. Para obtener más información, consulte [Habilitar el acceso al soporte](https://help.tableau.com/current/online/es-es/enable_support_access.htm).

### Nuevo diseño de la ayuda

A partir de la versión 10.3, la ayuda de Tableau Desktop se denomina ayuda de Tableau. La ayuda de Tableau contiene todos los temas de ayuda relativos a cómo analizar y usa datos en Tableau Desktop, Tableau Server y Tableau Cloud. Esta ayuda está pensada para quienes crean libros de trabajo o fuentes de datos y los publican, así como para quienes quieren verlos, interactuar con ellos y compartir vistas en Tableau.

Agradecemos cualquier comentario sobre este cambio, así como cualquier comentario o idea que pueda tener y que sirva para mejorar el contenido. Use la barra de comentarios que hay en la parte superior de la página ("¿Le ha servido de ayuda esta página?") para abrir el campo de comentarios y enviarnos sus comentarios.

En [Usar Tableau en la Web](https://help.tableau.com/current/pro/desktop/es-es/help.htm#web_author_home.htm) encontrará vínculos a los temas que antes estaban en la ayuda de Tableau Server y Tableau Cloud.

### Novedades en la creación web

A partir de la versión 10.3, los temas sobre creación web de Tableau Server y Tableau Cloud se encuentran en la [ayuda de Tableau](https://help.tableau.com/current/pro/desktop/es-es/help.htm).

#### Almacenamiento de fuentes de datos

Ahora, una fuente de datos incrustada en un libro de trabajo publicado se puede guardar como una fuente de datos publicada independiente en Tableau Server y Tableau Cloud a la que otros usuarios pueden conectarse. Al guardar la fuente de datos, puede optar por actualizar el libro de trabajo para que se conecte a la fuente de datos recién guardada.

![Un menú desplegable con opciones para actualizar, cerrar, guardar y ver la dimensión actual.](/tableau/current/es-es/online/es-es/Img/datasource_saveonweb1.png) ![Aparece un cuadro de diálogo que le pregunta si desea guardar la fuente de datos "Objetivo de ventas" para uso compartido en el servidor.](/tableau/current/es-es/online/es-es/Img/datasource_saveonweb2.png)

#### Edición de leyendas de color cuantitativas

Ahora puede editar la paleta de colores de las leyendas de color continuo en la creación web. Para ello, puede abrir el cuadro de diálogo Editar colores de la tarjeta Marcas o hacer clic en la flecha desplegable de la leyenda.

<table><tbody><tr><td><b>Tarjeta Marcas:</b></td><td><b>Leyenda:</b></td></tr><tr><td><img src="https://help.tableau.com/current/online/es-es/Img/editquantiativecolors_markscard.png" alt="Botón Editar colores resaltado en la tarjeta Marcas y el cuadro de diálogo Editar colores que se abre cuando se hace clic en el botón."></td><td><img src="https://help.tableau.com/current/online/es-es/Img/editquantiativecolors_legend.png" alt="Cuadro de diálogo Editar colores con opciones para personalizar colores en un gráfico de ganancias, con una instantánea de la leyenda del gráfico que muestra el menú de flecha que apunta hacia abajo que abre el cuadro de diálogo."></td></tr></tbody></table>

También puede definir un color personalizado en los colores de inicio y de fin; para ello, deberá especificar el valor hexadecimal correspondiente.

![Cuadro de diálogo Editar colores con opciones para personalizar colores en un gráfico de ganancias.](/tableau/current/es-es/online/es-es/Img/editquantiativecolors_hex.png)

#### Edición de colores en leyendas separadas

Al crear leyendas de color separadas para las medidas de la vista, ya no estará limitado a usar exclusivamente la paleta de color predeterminada o la paleta de color que se asignó a cada leyenda de color cuando la vista se publicó desde Tableau Desktop.

En el modo de creación web, ahora puede seleccionar diversas paletas de color para cada leyenda. Haga clic en la flecha desplegable de la leyenda para abrir el cuadro de diálogo Editar colores y seleccione la paleta de colores. También puede definir colores de inicio y de fin personalizados mediante valores hexadecimales.

![El menú contextual de la leyenda se amplió para mostrar opciones para editar la paleta de colores de la leyenda.](/tableau/current/es-es/online/es-es/Img/LPM_separatecolor.png)

#### Personalizar cómo las personas interactúan con el mapa

En el modo de creación web, si quiere personalizar la forma en la que el público interactúa con la vista, puede implementar las siguientes opciones en el cuadro de diálogo Opciones de mapa.

- Mostrar una escala del mapa
- Ocultar búsqueda en mapa
- Ocultar la barra de herramientas de la vista
- Desactivar panorámicas y zoom

Para obtener más información, consulte [Personalizar cómo las personas interactúan con su mapa](https://help.tableau.com/current/pro/desktop/es-es/help.htm#maps_customize_interaction.htm).

#### Formato de números en Internet

Ahora se puede especificar un formato de números básico para las medidas en la vista de Tableau Server y Tableau Cloud. Para obtener más información, consulte Dar formato a números y a valores nulos en Tableau Server o Tableau Cloud.

![Un menú desplegable con opciones para formatear números como automático, número estándar, número personalizado, moneda estándar, moneda personalizada, porcentaje, científico o personalizado.](/tableau/current/es-es/online/es-es/Img/format_numbers_web2.png)

#### Creación de historias

Ahora, en la creación web se puede crear una historia para contar una narración de datos, proporcionar contexto, mostrar la relación de las decisiones con los resultados obtenidos o, simplemente, hacer un caso más atractivo. Para obtener información detallada, consulte [Crear una historia](https://help.tableau.com/current/pro/desktop/es-es/help.htm#story_create.htm).

![Una historia en Tableau Cloud.](/tableau/current/es-es/online/es-es/Img/story_web.png)

#### Creación y edición de agrupaciones

Cree agrupaciones a partir de medidas continuas y edítelas en Tableau Server y Tableau Cloud del mismo modo en que lo hace en Tableau Desktop. Para obtener información detallada, consulte [Crear agrupaciones a partir de una medida continua](https://help.tableau.com/current/pro/desktop/es-es/help.htm#calculations_bins.htm).

#### Posibilidad de arrastrar campos a Mostrarme

Seleccione y arrastre las dimensiones y medidas que sean de su interés al área de vista. Un identificador "Mostrarme" se crea automáticamente. Esto le permite hacer clic en otras opciones Mostrarme para probar distintos tipos de vista.

![Arrastrar los campos a una vista para ver el cuadro Mostrarme.](/tableau/current/es-es/online/es-es/Img/showme_drag_web.gif)

#### Examinar arriba y abajo una jerarquía continua de la vista

En una vista con una jerarquía continua, sitúe el cursor cerca de los encabezados de un eje continuo para ver los controles + y -. Haga clic para profundizar o sintetizar.

![Desglosar y profundizar en la web.](/tableau/current/es-es/online/es-es/Img/drillupdown_web1.gif)

## Agregado en marzo de 2017

### Autenticación de Google

La autenticación de Google tiene la ventaja de poder usar el ID y la contraseña de Google con Tableau Cloud, con lo que se reduce el número de solicitudes de inicio de sesión al acceder a Tableau Cloud. El administrador de sitio puede administrar estas credenciales en una ubicación centralizada para que ya no tenga que restablecer varias contraseñas. Para obtener más información sobre la autenticación de Google, consulte [Autenticación](https://help.tableau.com/current/online/es-es/security_auth.htm).

### Programas personalizados para las suscripciones

Los programas de suscripción solían estar limitados a un conjunto de opciones predeterminadas, pero ahora puede recibir correos electrónicos en el programa que mejor le vaya. Para obtener más información, consulte [Suscribirse a vistas](https://help.tableau.com/current/pro/desktop/es-es/help.htm#subscribe_user.htm).

![Un formulario para suscripción de datos, que ofrece varias opciones para la frecuencia de suscripción.](/tableau/current/es-es/online/es-es/Img/self_subscribe_whatsnew.png)

## Añadido en febrero de 2017

Los servidores de Tableau Cloud se actualizaron a la versión 10.2.

Los siguientes puntos de [Novedades en Tableau Server](https://help.tableau.com/current/server/es-es/whatsnew_server.htm) también se aplican a Tableau Cloud.

- Compatibilidad para el cumplimiento de la accesibilidad
    
    La funcionalidad a la que se hace referencia en este punto está dirigida a creadores de contenido en Tableau Desktop que quieran crear vistas accesibles para publicarlas en Tableau Cloud o Tableau Server.
- Mejoras en la creación web

Añadido en 2016

## Agregado en noviembre de 2016

Los servidores de Tableau Cloud se actualizaron a la versión 10.1.

### Mejoras en la creación web

- Mostrar u ocultar encabezados en una vista.
- Ver disposiciones de solo lectura para dashboards en dispositivos.

### Vistas de Pantalla completa

Para expandir una vista, haga clic en Pantalla completa en el extremo derecho de la barra de herramientas. Para que la vista vuelva a su tamaño anterior, pulse Esc.

![Opción para ampliar su ventana para rellenar la pantalla.](/tableau/current/es-es/online/es-es/Img/full_screen.png)

### Enviar suscripciones para alertas de alta prioridad

Si ha configurado una vista para que contenga datos solo cuando existen alertas de alta prioridad, seleccione la nueva opción de suscripción No enviar si la vista está vacía. Para obtener más información, consulte [Suscribirse a vistas](https://help.tableau.com/current/pro/desktop/es-es/help.htm#subscribe_user.htm) y [Administrar su configuración de suscripción](https://help.tableau.com/current/pro/desktop/es-es/help.htm#useracct.htm).

### Nueva ubicación para descargar tabcmd

El instalador de tabcmd ahora está disponible en la página [Versiones de Tableau Server](https://www.tableau.com/es-es/support/releases/server) en el sitio web de Tableau. En dicha ubicación, siempre encontrará la versión más reciente de tabcmd.

La descarga de tabcmd se encuentra en las notas de la versión, debajo del número de versión.

El vínculo para la Ayuda de Tableau Cloud también ha cambiado. Si guarda este enlace en marcadores, puede actualizarlo en [Instalar tabcmd](https://help.tableau.com/current/online/es-es/tabcmd.htm#tabcmd-install).