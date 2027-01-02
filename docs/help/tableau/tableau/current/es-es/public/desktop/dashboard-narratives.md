---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e057237e5fc091d382676fb8bcb07aea905bf1ec6f02b3a936f7edf22a39d76
title: Explorar los dashboard con Tableau Agent
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/dashboard-narratives.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/dashboard-narratives.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8811f2fa0b63ba2e95f6c620a2eacad5aa1cf81ed1beb9d9c365ccdfbe139a23
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Explorar los dashboard con Tableau Agent

Tableau Agent para dashboards es un asistente de IA que puede ayudar a los usuarios corporativos a:

- Obtener un resumen de lo que trata el dashboard
- Obtener información sobre las visualizaciones en el dashboard
- Hacer preguntas profundas usando lenguaje natural

Como autor del dashboard, puede activar o desactivar cada capacidad en el nivel del dashboard.También puede configurar Información del dashboard para incluir o excluir ciertas hojas de trabajo, o centrarse solo en ciertos tipos de información.

En este momento, Tableau Agent para dashboards no puede ayudarlo a crear un dashboard

## Introducción

Antes de que pueda comenzar a usar Tableau Agent para dashboards, hay algunas cosas que debe configurar.

### Requisitos generales

- Asegúrese de que sus fuentes de datos y libros de trabajo estén optimizados para el consumo de inteligencia artificial.Para obtener más información consulte [Prácticas recomendadas de Tableau Agent](https://help.tableau.com/current/online/es-es/web_author_einstein_best_practice.htm).
- Active Tableau Agent para dashboards para su sitio.
    
    - **Tableau Cloud**: requiere Tableau Cloud+, Tableau+ o un sitio de prueba de Tableau Cloud.Para obtener más información, consulte [Activar IA para Tableau en su sitio en la nube](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm).
    - **Tableau Server** (versión 2026.3 y posteriores): actualmente en versión beta.Requiere que opte por participar y tenga Tableau Server+.Si usa una puerta de enlace personalizada con autenticación OAuth, Tableau Agent para dashboards no está disponible.Para obtener más información, consulte [Activar la IA en su sitio de Tableau Server](https://help.tableau.com/current/server/es-es/sites_gai_server.htm).
- Otorgue los permisos de libro de trabajo de Acceso de IA y Consulta de datos completos para los usuarios de su dashboard.Para obtener más información, consulte [Requisitos previos](https://help.tableau.com/current/pro/desktop/es-es/dashboard_narratives_overview.htm#prerequisites).

### Requisitos del consumidor del dashboard

Para acceder a Tableau Agent para dashboards como usuario que consume un dashboard, debe cumplirse lo siguiente:

- Debe usar un dashboard.Las capacidades de Tableau Agent para dashboards no están disponibles en hojas de trabajo ni en historias.
- Debe iniciar sesión en un sitio de Tableau Cloud con Tableau Cloud+, Tableau+, un sitio de prueba de Tableau Cloud o un sitio de Tableau Server (versión 2026.3 o posterior) con Tableau Server+.Tableau Agent para dashboards debe estar activado.
- Debe tener los permisos Acceso de IA y Consulta de datos completos en cada libro de trabajo en el que desee utilizar Tableau Agent para dashboards.En Tableau Cloud, a partir de la versión 2026.3.1, si abre un dashboard y no tiene acceso, puede solicitarlo (si su administrador lo ha habilitado).Se enviará un correo electrónico directamente al autor del libro de trabajo para que le conceda acceso.
- El dashboard debe incluir al menos una visualización y esa visualización no puede estar vacía.

**Nota**: El autor del dashboard puede activar o desactivar cada capacidad (Descripción general del dashboard, Información del dashboardy Preguntas y respuestas del dashboard).Las capacidades que están activadas determinan a qué tiene acceso en su dashboard.

## Consumidores de dashboards

Como consumidor de dashboards, utilice estas capacidades para obtener un resumen sobre sus dashboards, obtener información y profundizar en los datos haciendo sus propias preguntas.

### Descripción general del dashboard

La capacidad Descripción general del dashboard ayuda a comprender de qué se trata el dashboard.En esencia, esta funcionalidad responde a la pregunta “¿es este dashboard lo que necesito para mi consulta analítica?”.

En general, esta funcionalidad es más útil para los nuevos usuarios de un dashboard o para aquellos que buscan un resumen general sobre lo que contiene.El resumen puede cambiar cada vez que se actualizan los datos subyacentes.

![Un dashboard de Tableau con Tableau Agent abierto y que muestra un resumen del dashboard](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_overview_264.1.png)

#### Obtener descripción general del dashboard

1. En un dashboard, haga clic en el Tableau Agent ![Icono de Tableau Agent.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_desktop_agent_icon.png) para abrir el panel de Tableau Agent y, a continuación, haga clic en Entendido.
2. En ese panel de Tableau Agent, seleccione Obtener descripción general del dashboard.A partir de la versión 2026.3.1, también puede solicitar una descripción general escribiendo en el cuadro de texto.
    
    ![Pantalla de bienvenida de Tableau Agent para consumidores de dashboards.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. Para actualizar la descripción general del dashboard, en el cuadro de texto, haga clic en el botón + y seleccione Obtener descripción general del dashboard en el menú Acciones o solicite una nueva descripción general escribiendo en el cuadro de texto.
    
    ![Panel de Tableau Agent que muestra el menú Acciones.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Información del dashboard

Información del dashboard le ayuda a comprender el análisis en un dashboard.Esta funcionalidad analiza las visualizaciones específicas en el dashboard y proporciona información en lenguaje natural a partir de los datos, visualización por visualización. Información de dashboard es útil para aquellos que buscan una comprensión más profunda de la historia analítica en el dashboard.La información puede cambiar cuando se actualizan los datos subyacentes.

**Nota**: Información del dashboard solo tiene acceso a los datos que se utilizan en el dashboard (lo que está disponible cuando descarga el dashboard).Tableau Agent no puede acceder a los campos no utilizados de su fuente de datos y no se incluyen en la información que crea

![Un dashboard con Tableau Agent abierto que muestra una lista de información.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_insights_264.1.png)

#### Obtener información del dashboard

1. Si abre el panel Tableau Agent por primera vez, en un dashboard, haga clic en el icono de Tableau Agent ![Icono de Tableau Agent.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_desktop_agent_icon.png).A continuación, haga clic en Entendido.
2. Seleccione Obtener información del dashboard.A partir de la versión 2026.3.1, también puede solicitar información escribiendo en el cuadro de texto.
    
    ![Pantalla de bienvenida de Tableau Agent para consumidores de dashboards.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. Si está en un dashboard existente y ya solicitó una descripción general del dashboard, realice una de las siguientes acciones:
    
    - Haga clic en el botón + y luego seleccione Obtener información del dashboard en el menú Acciones.
    - Solicite información del dashboard escribiendo en el cuadro de texto.
        
        ![Panel de Tableau Agent que muestra el menú Acciones.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Preguntas y respuestas del dashboard

Preguntas y respuestas del dashboard le permite profundizar en los datos de su dashboard, así como en la fuente de datos subyacente.Con el cuadro de texto puede hacer preguntas sobre sus datos utilizando lenguaje natural.

#### Tipos de pregunta compatibles

Hay varias acciones principales disponibles para Tableau Agent para respaldar las solicitudes y preguntas de los usuarios, que incluyen:

- **Segmentar y dividir con dimensiones**: “Muéstrame el desglose de las admisiones al departamento de emergencias por especialidad y gravedad del triaje”.
- **Filtrar por dimensiones o medidas**: “¿Cuántas de esas visitas fueron para pacientes menores de 18 años que terminaron ingresados?”
- **Trabajar con fechas**: “¿Cuál fue el tiempo de espera promedio durante la primera semana de junio de 2025?”
- **Comparar varias medidas y dimensiones**: “Por ubicación, ¿cómo se comparan nuestras puntuaciones CSAT con nuestros tiempos de espera para mayo, junio y julio de este año en comparación con el año pasado?”
- **Obtener hipótesis respaldadas por datos de por qué sucedió algo**: “¿Qué afectó a la mejora de las puntuaciones CSAT en Meadowbrook en mayo?”
- **Profundizar en los detalles**: “¿Cuántas de las puntuaciones CSAT más altas se debieron a turnos en los que había un perro de terapia presente?”

Evite preguntar sobre conocimientos generales o factores fuera del dashboard.Por ejemplo, Tableau Agent no podría responder con precisión “¿Mis ganancias se ven afectadas por el mercado de valores?” a menos que tenga datos de cotizaciones en la fuente de datos.

![Un dashboard de Tableau con Tableau Agent abierto y que muestra el texto y los resultados de la tabla en respuesta a una pregunta sobre los datos.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_Q_A_264.1.png)

#### Muestreo de valores de datos

Para mejorar las respuestas, Tableau Agent necesita comprender no solo los nombres de campo de su conjunto de datos, sino también los valores de texto específicos contenidos en esos campos.A partir de la versión 2026.3.1, cuando inicie Tableau Agent, este muestreará automáticamente sus datos.

**Funcionamiento del muestreo**

1. **Análisis automático en segundo plano**: cuando abre Tableau Agent en una sesión de dashboard, Tableau Agent comienza a muestrear campos de texto en segundo plano.Una vez muestreados, los valores de datos se ponen en caché y se reutilizan en sesiones posteriores para optimizar el rendimiento, y se vuelven a escanear automáticamente después de 24 horas (o cuando cambia la estructura de la fuente de datos).
2. **Notificaciones de estado**: Tableau Agent muestra un indicador en línea mientras el análisis está en curso.Una vez completado, este indicador se cierra automáticamente.
3. **Interacción inmediata**: No necesita esperar a que finalice el muestreo antes de hacer una pregunta.Sin embargo, si espera hasta que se complete el análisis, es posible que mejoren las respuestas.

**¿Qué datos se muestrean?**

- **Dimensiones de texto**: hasta 50 dimensiones categóricas/de texto por fuente de datos.
- **Límite de valor**: hasta 100 valores de muestra distintos por campo de texto.
- **Campos excluidos**: se excluyen los campos ocultos, las columnas de ID/clave (por ejemplo, campos que terminan en \_id o \_uuid), las medidas numéricas y las fechas.
- **Seguridad y seguridad a nivel de fila (RLS)**: el muestreo se ejecuta estrictamente con sus credenciales de usuario activo, lo que garantiza que se conserve la RLS.Nunca se muestrean ni se exponen los valores no autorizados.

#### Filtros

A partir de la versión 2026.3, Tableau Agent puede sugerir filtros de dashboard relevantes, en forma de chip de filtro, como contexto adicional al hacer una pregunta en el cuadro de texto.

**Qué se incluye en un chip de filtro**:

- **Incluido**: filtros con un control visible en el dashboard (incluidos los controles de parámetro que afectan o controlan un filtro de visualización) o filtros compartidos entre hojas de dashboard.
- **Excluido**: filtros locales de la vista sin un control de interfaz de usuario visible ni uso compartido entre hojas.Sin embargo, los filtros locales de la visualización se siguen pasando en segundo plano como contexto al motor de inteligencia artificial.

**Nota**: Tableau Agent utiliza todos los filtros incluidos en el dashboard al crear descripciones generales o información del dashboard.

![Panel de Tableau Agent que muestra el chip de filtro en el cuadro de texto.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_qa_filter_chip.png)

- En el cuadro de texto, haga clic en el Chip de filtro para ver la lista de filtros incluidos.
- Puede anular los filtros de contexto del dashboard si su pregunta hace referencia a un campo de esa visualización específica.
- El contexto del filtro se captura a partir de una instantánea del estado del libro de trabajo cuando se envía su pregunta, no se actualiza en directo.Si cambia un filtro después de hacer una pregunta, pero antes de obtener una respuesta, la respuesta refleja el estado del filtro en el momento del envío, y el chip debería indicarlo.
- Haga clic en la X del chip de filtro si no desea incluir estos filtros como contexto para su solicitud.

#### Realizar preguntas sobre sus datos

1. Si abre el panel Tableau Agent por primera vez, en un dashboard, haga clic en el icono de Tableau Agent ![Icono de Tableau Agent.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_desktop_agent_icon.png).A continuación, haga clic en Entendido.
2. En el cuadro de texto, escriba su pregunta usando lenguaje natural.
    
    **Nota**: Preguntas y respuestas del dashboard requiere que tenga los permisos Acceso de IA y Consulta de datos completos para usar esta capacidad.A partir de la versión 2026.3.1, si su administrador lo habilita, puede solicitar acceso directamente en el panel de Tableau Agent.Se enviará automáticamente un correo electrónico al autor de su libro de trabajo para concederle acceso.Para obtener más información, consulte [Permisos](https://help.tableau.com/current/online/es-es/permissions.htm#DashboardAgent).

Tableau Agent devolverá una respuesta en formato de tabla o incluso una visualización (versión 2026.3 y posteriores) sobre la que puede situar el ratón para ver las descripciones emergentes de las marcas.

![Panel de Tableau Agent que muestra una visualización en la ventana de respuesta.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_qa_viz_response_264.1.png)

- Use la opción de desacoplar ![Icono emergente del panel de Tableau Agent.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_qa_popout_icon.png) (versión 2026.3 y posteriores) en la parte superior del panel de Tableau Agent para abrir el panel en una ventana flotante.
    
    ![Panel de Tableau Agent mostrado desacoplado del panel en una ventana flotante.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_qa_popout.png)
- Si la respuesta tarda demasiado, puede hacer clic en la opción Detener solicitud (versión 2026.3 y posteriores) en el cuadro de texto y volver a formular su pregunta.
    
    ![Panel de Tableau Agent que muestra la opción Detener solicitud en el cuadro de texto.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_qa_stop_request.png)
- Si la respuesta es incorrecta y desea solucionar problemas con ella, puede copiar los detalles técnicos para enviárselos a su administrador.Para obtener más información, consulte [Solucionar problemas con los resultados de Tableau Agent](#Troubleshoot-results).

## Autores de dashboards

**Consejo**: Para obtener los mejores resultados con Tableau Agent, asegúrese de que sus datos estén optimizados para el consumo de LLM.Consulte [Mejorar la calidad de las respuestas para preguntas y respuestas sobre dashboards](#improve_response) y [Prácticas recomendadas de Tableau Agent](https://help.tableau.com/current/online/es-es/web_author_einstein_best_practice.htm).

Como autor de un dashboard, Tableau Agent se debe usar en un dashboard existente, no puede ayudarle a crear un dashboard.Para acceder a Tableau Agent para dashboards, vaya a una pestaña del dashboard en el entorno de creación de un libro de trabajo y haga clic en el icono de Tableau Agent ![Icono de Tableau Agent.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_desktop_agent_icon.png) en la barra de herramientas.De este modo se abre el panel.Acepte el descargo de responsabilidad para continuar.

Con el panel Tableau Agent abierto en un dashboard, tiene varias opciones.Puede:

- Haga clic en un botón para ver la descripción general o la información del dashboard
- Solicite una descripción general o información (versión 2026.3.1 y posteriores) o haga preguntas sobre sus datos usando el cuadro de texto
- Configure los ajustes de Tableau Agent

### Activar Tableau Agent para dashboards para consumidores

Para permitir que los usuarios de su dashboard accedan a las capacidades de Descripción general del dashboard, Información del dashboard y Preguntas y respuestas del dashboard, debe otorgarles los permisos Acceso de IA y Consulta de datos completos.Al conceder estos permisos a los usuarios, todas las funcionalidades se activan de forma predeterminada y están disponibles en el dashboard.

En Tableau Cloud, a partir de la versión 2026.3.1, si el administrador lo habilita, los usuarios también pueden solicitar acceso directamente en el panel de Tableau Agent.Cuando hacen clic en el botón Solicitar acceso, se envía automáticamente un correo electrónico al autor del dashboard si esta opción está configurada para su sitio.Para obtener más información, consulte [Configurar IA en Tableau](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Puede personalizar las capacidades de Tableau Agent por dashboard, activándolas y desactivándolas según sea necesario.

1. En un dashboard, en el modo de creación, haga clic en el icono de Tableau Agent ![Icono de Tableau Agent.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_desktop_agent_icon.png) para abrir Tableau Agent.Si es la primera vez que abre el panel, haga clic en Entendido.
2. En la parte inferior del panel de Tableau Agent, haga clic en Configurar ajustes.
    
    ![Panel de Tableau Agent que muestra el mensaje de bienvenida y dos botones para Obtener descripción general del dashboard y Obtener información de dashboard.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_welcome_screen_auth_264.1.png)
3. Para cada capacidad, seleccione el botón de alternancia junto a Mostrar en este dashboard.
    
    ![Panel Configurar ajustes de Tableau Agent cuando se abre desde un dashboard.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_configure_settings_264.1.png)

### Mejorar la calidad de las respuestas para preguntas y respuestas sobre dashboards

_Compatible con Tableau Cloud (Tableau Cloud+ o Tableau+) versión 2026.2.6 y posteriores_

Para ayudar a Tableau Agent a proporcionar respuestas más precisas y específicas de la organización durante las preguntas y respuestas del dashboard, puede configurar las preferencias empresariales para depurar los metadatos de la fuente de datos disponibles para el agente.

Las preferencias de negocio le permiten proporcionar reglas, instrucciones o comportamientos predeterminados para ayudar a Tableau Agent a responder preguntas específicas del negocio sobre sus fuentes de datos (como “los productos están en stock cuando quantity\_on\_hand es positivo” o “usar el año fiscal como año predeterminado”).Las preferencias empresariales explican cómo una empresa utiliza los datos.

Las preferencias empresariales se aplican a nivel de libro de trabajo.Cuando cargue preferencias empresariales en un libro de trabajo, Tableau Agent consultará el documento de preferencias empresariales para cualquier dashboard asociado a ese libro de trabajo.

**Nota**: A partir de la versión 2026.3.1, puede cargar, ver errores y editar preferencias empresariales a nivel de libro de trabajo directamente en su libro de trabajo.

#### Niveles de preferencia empresarial

A partir de la versión 2026.3, Tableau Agent para dashboards puede integrarse con Tableau Knowledge para ingerir preferencias empresariales globales.Tableau Knowledge es una solución de gestión del conocimiento empresarial que ayuda a los agentes de inteligencia artificial a comprender los datos y el contexto empresarial de su organización al conectar el contenido de Tableau Cloud y el conocimiento empresarial en gráficos de información en directo.Para obtener más información, consulte [Acerca de Tableau Knowledge](https://help.tableau.com/current/online/es-es/tableau_knowledge_about.htm).

**Nota**: Para permitir que Tableau Agent para dashboards ingiera las preferencias empresariales globales definidas en Tableau Knowledge, Tableau Knowledge debe estar activado en la configuración del sitio.Tableau Knowledge solo está disponible en Tableau Cloud.Para obtener más información, consulte [Activar la inteligencia artificial en su sitio de Tableau Cloud](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm).

Las preferencias empresariales se pueden aplicar a nivel global (a través de Tableau Knowledge) o a nivel de libro de trabajo:

**Preferencias empresariales globales** (Tableau Knowledge):

- Se crea y administra directamente en Tableau Knowledge para aplicarse a todo un gráfico de información.
- Tableau Agent utiliza las preferencias empresariales globales al procesar y responder a las solicitudes de los usuarios si el libro de trabajo está incluido como un nodo en el gráfico de información y ese gráfico es el gráfico predeterminado.
    
    Tableau Agent utiliza las preferencias globales definidas en Tableau Knowledge durante el enrutamiento y la ejecución de consultas, pero no se muestran al recuperar o ver la lista de preferencias empresariales a nivel de libro de trabajo en Tableau.

**Preferencias empresariales a nivel de libro de trabajo**:

- Cargado directamente en un libro de trabajo específico desde Tableau Agent en los Ajustes de configuración de dashboards.
- Tableau Agent utiliza estas preferencias al responder a consultas en los dashboards de ese libro de trabajo.
- Las preferencias empresariales del libro de trabajo son visibles y accesibles al solicitar o administrar la lista de preferencias en la configuración del libro de trabajo.
- Cuando cargue preferencias empresariales en un libro de trabajo, Tableau Agent consultará el documento de preferencias empresariales para cualquier dashboard asociado a ese libro de trabajo.
- Si su sitio utiliza Tableau Knowledge, Tableau Knowledge ingiere automáticamente las preferencias empresariales a nivel de libro de trabajo cuando se publica el libro de trabajo y las incluye en el nodo del libro de trabajo si este está incluido en el gráfico de información.

#### Requisitos del archivo de preferencias empresariales

**Nota**: Para cargar un archivo de preferencias empresariales, debe tener permisos de acceso a la inteligencia artificial en el libro de trabajo y disponer de permisos de escritura/edición en el libro de trabajo subyacente o la fuente de datos publicada (PDS).

Al crear un archivo de preferencias empresariales, asegúrese de que cumpla los requisitos siguientes:

- **Formatos de archivo**: Los tipos de archivo admitidos son archivos de texto (.txt) y archivos Markdown (.md).
    
    **Nota**: Las cargas de documentos globales de Tableau Knowledge también admiten archivos .pdf, .docx y .csv.
- **Estructura**: Inicie cada elemento de preferencia en una nueva línea que empiece por #.Tableau Agent lee este elemento de línea como el encabezado.Todo el texto que sigue al encabezado hasta el siguiente # se considera parte de esa preferencia y cuenta como una preferencia.
- **Límite de elementos**: Admite hasta 50 preferencias (o hasta 8000 caracteres).
    
    **Nota**: El límite de 8000 caracteres comienza a partir del primer encabezado de preferencia válido e incluye espacios en blanco (se excluyen los datos preliminares).Si un archivo supera los 8000 caracteres, las preferencias se cargan en orden hasta ese límite.Además, el tamaño total del archivo (incluido el material preliminar) no puede superar los 500 KB.
- **Encabezado de metadatos** (opcional): Puede incluir un bloque de front matter de YAML entre guiones triples (---) en la parte superior del archivo para describir el uso.Este bloque se guarda como parte del archivo, pero Tableau Agent lo ignora.

Para ayudarle a crear un archivo de preferencias empresariales, puede descargar un archivo de ejemplo y utilizarlo como plantilla, sustituyendo el contenido sugerido por el suyo propio.

![Ejemplo de archivo Markdown que muestra preferencias empresariales de muestra utilizadas por Tableau Agent en las preguntas y respuestas sobre dashboards.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_business_preferences_sample.png)

#### Consejos para crear preferencias empresariales

Siga estas directrices al crear el documento de preferencias empresariales:

- **Ser breve**: Escriba instrucciones concisas y sencillas para evitar confundir al agente.
- **Incluir conocimientos específicos del negocio**: Defina reglas específicas del dominio, terminología única o métricas personalizadas (por ejemplo, “año predeterminado como año fiscal”).
- **Ser explícito y específico**: Describa claramente la lógica única del dominio.Haga referencia a los nombres de campo exactos y especifique cómo se aplican los cálculos para que Tableau Agent no tenga que adivinar su esquema o modelo semántico.
- **Evitar conflictos**: Crear preferencias empresariales a nivel de libro de trabajo que entren en conflicto con las preferencias empresariales globales definidas en Tableau Knowledge puede resultar confuso para el agente.
- **Evitar la ambigüedad**: Elimine las reglas duplicadas o superpuestas.Distinga cada elemento de línea para que Tableau Agent pueda aplicarlos de manera coherente.
- **Desglosar instrucciones complejas**: Divida la lógica compleja o de varios pasos en preferencias individuales con viñetas para mejorar la precisión de la respuesta

Para obtener más consejos y prácticas recomendadas, consulte “Crear preferencias empresariales” en [Prácticas recomendadas de Tableau Agent](https://help.tableau.com/current/online/es-es/web_author_einstein_best_practice.htm#create-business-preferences).

#### Consideraciones y limitaciones

- Publique el libro de trabajo para guardar el documento de preferencias empresariales cargado como parte de sus ajustes de configuración.Si el nodo de libro de trabajo también existe en Tableau Knowledge, las preferencias empresariales a nivel de libro de trabajo se actualizan allí igualmente.Los archivos subidos no se guardan al cerrar un borrador.
- Si publica una nueva actualización en Tableau Cloud desde Tableau Desktop, se eliminará el archivo de preferencias empresariales.Descargue primero el archivo de preferencias empresariales antes de publicar cualquier actualización y, a continuación, vuelva a cargarlo.
- Deshacer y Rehacer no se admiten actualmente.Si sube el archivo incorrecto, no podrá usar Deshacer para volver al estado anterior.Deberá cancelar la sesión de edición y volver a abrirla para cargar un archivo diferente.
- Actualmente, los documentos de preferencias empresariales solo se aplican a la capacidad de preguntas y respuestas sobre dashboards.

#### Cargar o gestionar las preferencias empresariales

1. En un dashboard, en el modo de creación, haga clic en el icono de Tableau Agent ![Icono de Tableau Agent.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_desktop_agent_icon.png) para abrir Tableau Agent.Si es la primera vez que abre el panel, haga clic en Entendido.
2. En la parte inferior del panel de Tableau Agent, haga clic en Configurar ajustes.
3. En preguntas y respuestas sobre dashboards, compruebe que la opción Mostrar en este dashboard está activada.
    
    ![Panel Configurar ajustes de Tableau Agent que muestra las opciones de configuración de Preguntas y respuestas sobre dashboards para las preferencias empresariales.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_business_preferences_config_264.1.png)
4. En Configurar preferencias empresariales, haga clic en Editar.
5. En el cuadro de diálogo Preferencias empresariales del libro de trabajo, realice una de las siguientes acciones:
    
    - **Descargar un ejemplo**: Haga clic en la flecha desplegable junto a Cargar archivo y seleccione Descargar un ejemplo para obtener una plantilla que muestre cómo estructurar su archivo de preferencias.
    - **Cargar un archivo**: Seleccione Cargar archivo, seleccione su archivo .txt o .md y haga clic en Abrir.
    - **Descargar archivo**: Haga clic en la flecha desplegable junto a Cargar archivo y seleccione Descargar archivo.
    - **Reemplazar un archivo existente**: Haga clic en Cargar archivo para reemplazar el archivo existente.
    - **Eliminar las preferencias empresariales**: Haga clic en el icono de eliminación para eliminar el archivo de preferencias cargado.
        
        ![Cuadro de diálogo de preferencias empresariales del libro de trabajo que muestra las preferencias empresariales cargadas con errores.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_business_preferences_config_errors_264.1.png)
6. Publique su dashboard para guardar el archivo cargado en el libro de trabajo.

### Configurar los ajustes de información

Para modificar la configuración predeterminada de Información de dashboard, haga clic en Configurar ajustes en la parte inferior del panel para abrir el panel Configurar.

**Hojas de trabajo**

En el área Visualizaciones incluidas aparecen todas las hojas de trabajo del dashboard.Desmarque la casilla de verificación de las visualizaciones que no desee que la capacidad Información de dashboard tenga en cuenta.

![Panel de configuración del agente de dashboard de Tableau que muestra la sección de visualizaciones incluidas.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_narratives_config_included_visualizations.png)

**Tipos de información**

Tableau Agent admite varios tipos de información.Si Tableau Pulse está habilitado en el sitio de Tableau Cloud, habrá disponibles más tipos de información.No todos los tipos de información se evaluarán para todas las visualizaciones.Por ejemplo, las comparaciones de tiempo no estarán disponibles a menos que haya una dimensión de fecha continua presente.

El área Tipos de información enumera el análisis descriptivo que Tableau Agent busca en cada visualización. Si no desea que se incluya una información específica en la salida, desactive la casilla de verificación de ese tipo de información.Desmarcar una casilla de verificación evita que ese tipo de información se evalúe para todo el dashboard.No puede configurar los tipos de información para una visualización específica.

![Panel de configuración de narrativas de dashboard de Tableau Agent que muestra los tipos de información incluidos.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_narratives_config_included_insights.png)

Para obtener más detalles sobre lo que hace cada tipo de información, haga clic en el icono de información en la interfaz de usuario o consulte “Información del dashboard” en [Tableau Agent para dashboards](https://help.tableau.com/current/pro/desktop/es-es/dashboard_narratives_overview.htm).

### Probar la salida

Como autor de un dashboard, puede usar Tableau Agent para dashboards mientras se encuentra en el entorno de creación.Esto puede ser útil para verificar que un dashboard presente el análisis que espera y tenga una historia de datos clara.

También es importante probar el resultado si planea activar esta funcionalidad para sus consumidores para asegurarse de que todo se vea como debería.

## Consejos para obtener los mejores resultados

- Utilice la lista de comprobación [Prácticas recomendadas de Tableau Agent](https://help.tableau.com/current/online/es-es/web_author_einstein_best_practice.htm) para asegurarse de que su fuente de datos, libros de trabajo y dashboard estén optimizados para Tableau Agent.
- Cargue las preferencias empresariales para mejorar la calidad de las respuestas en las preguntas y respuestas sobre dashboards.
- Evite los nombres de campo duplicados.Los nombres de campo duplicados o demasiado similares pueden confundir a Tableau Agent y no sabrá qué campo consultar.Asegúrese de que los nombres de campo sean únicos, distintos y descriptivos.
- Evite los dashboards demasiado complejos.Lo mejor es un diseño de cuadrícula simple.Por ejemplo, si hay muchos objetos flotantes superpuestos, es posible que Tableau Agent no pueda comprender eficazmente el diseño de su dashboard.
- Asigne un título a todas las visualizaciones.Tableau Agent hará todo lo posible para interpretar lo que ve, pero es mejor ser explícito.
- Fechas relativas: Tableau Agent gestiona rangos de fechas específicos de forma más fiable que los términos de fechas relativas (como “último trimestre” o “este año”).Por ejemplo, al hacer una pregunta, use “Mostrar ventas del 1 de abril de 2026 al 30 de junio de 2026” o “Filtrar por el T2 de 2026”.
- Los gráficos creados con manipulaciones de los datos subyacentes pueden enviar información engañosa al LLM.Para reducir el impacto en los consumidores de dashboards, considere no incluir gráficos creados con modificaciones de los datos específicos de cada gráfico.
    - Por ejemplo, los gráficos de cascada se construyen utilizando un tipo de marca Gantt con una medida negativa para que la barra tenga la longitud correcta.El LLM recibe la medida negativa y, por lo tanto, malinterpretará la dirección de la marca.

## Sea el ser humano al timón

Como ocurre con toda la IA, es importante revisar los resultados que obtiene al utilizar Tableau Agent.Tableau Agent hace todo lo posible para comprender sus datos, pero es posible que no siempre lo haga bien.Al revisar la información, compruebe siempre la precisión de los resultados.Recuerde, usted es quien mejor conoce sus datos.

Si Tableau Agent falla, puede intentar obtener información nuevamente.También puede proporcionar comentarios en cualquier momento sobre los resultados con los botones de aprobación o desaprobación que aparecen con cada respuesta de Tableau Agent.

![Tableau Agent muestra un icono de aprobación y un icono de aprobación en el que se puede hacer clic para permitirle enviar comentarios sobre la respuesta del agente.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_feedback_264.1.png)

### Solucionar problemas con los resultados de Tableau Agent

A veces, cuando Tableau Agent se equivoca, proporcionar comentarios puede no ser suficiente.Si necesita ayuda para investigar qué ha fallado, a partir de la versión 2026.3.1, Tableau Agent le facilita recopilar todos los detalles técnicos que pueda necesitar para trabajar con su administrador o con un agente de soporte de Tableau para solucionar el problema.

1. En la parte inferior de la respuesta de la que desea solucionar problemas, haga clic en el icono Copiar detalles![Icono Copiar detalles de Tableau Agent para dashboards para copiar el ID de seguimiento de una respuesta de conversación.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_copy_details_troubleshooting_icon.png) para abrir la ventana emergente Copiar detalles.
2. Haga clic en Copiar detalles.Esto copia el identificador de seguimiento de la sesión.El ID de seguimiento puede ayudar a Tableau a solucionar el problema.
    
    **Nota**: No hay ningún mensaje de confirmación que indique que ha copiado el ID de seguimiento, pero estará ahí cuando lo pegue en su documento.
    
    ![Ventana emergente Copiar detalles de Tableau Agent para dashboards para permitirle copiar el ID de seguimiento de una conversación.](/tableau/current/es-es/public/desktop/es-es/Img/tab_gai_dashboard_copy_details_troubleshooting_popover.png)
3. Pegue el ID de seguimiento en su documento.

## Limitaciones de Tableau Agent para dashboards

Tableau Agent para dashboards tiene las siguientes limitaciones:

- **Medidas multinivel**: No se pueden comparar medidas en diferentes niveles de detalle (por ejemplo, comparar importes de préstamos locales directamente con un promedio global).
- **Uso de parámetros**: Actualmente no se admite pasar valores de parámetros a consultas.
- **Formatos de año fiscal**: No detecta automáticamente las fechas fiscales establecidas a través de las propiedades de fecha estándar.
    - _Solución alternativa_: Cree un campo calculado usando una compensación de fecha, luego oculte el campo original o agregue una descripción detallada (por ejemplo, “_Campo de fecha del calendario fiscal para el reconocimiento de ingresos_”).
- **Filtrado de nombres**: Las consultas específicas como “clientes con el apellido de \[X\]” fallarán.
    - _Solución alternativa_: Consulte utilizando “empezando por...” o separando los nombres completos en campos distintos Nombre del cliente y Apellido del cliente.
- **Conexiones virtuales**: Actualmente, Tableau Agent no entiende los nombres de campo cuando una fuente de datos utiliza una conexión virtual.En su lugar, fieldNames se devuelve como un LUID, lo que hace que Tableau Agent seleccione los campos incorrectos.
- **Filtros de usuario**: Si bien Tableau Agent respeta los filtros de usuario aplicados en la fuente de datos, si los filtros de usuario se aplican en el libro de trabajo o en el nivel de vista, para mantener la seguridad y la gobernanza a nivel de fila, Tableau Agent para dashboards no responderá ninguna pregunta.
- **Personalización (“Mis datos”)**: Tableau Agent no tiene ningún concepto de identidad de usuario actual.Preguntar “¿Cuáles son mis ventas?” no funcionará.
    
    - _Solución alternativa_: Indique explícitamente el usuario (por ejemplo, “¿Cuáles son las ventas del vendedor = John Doe?”).
- **Preferencias empresariales**: Las preferencias empresariales no se admiten en el panel Opciones de configuración de Tableau Desktop.Si publica un libro de trabajo con Desktop y el libro de trabajo publicado existente en Tableau Cloud tiene preferencias empresariales, la versión recién publicada desde Desktop sobrescribirá y eliminará las preferencias empresariales existentes.
    
    - _Solución alternativa_: utilice la edición web o, antes de publicar en Tableau Cloud, descargue las preferencias empresariales y vuelva a cargarlas.
- **Tableau Desktop**: Tableau Agent para dashboards no está disponible al conectarse a Tableau Server.Puede configurar los ajustes de Tableau Agent para dashboards cuando esté conectado a un sitio de Tableau Cloud con Tableau Cloud+, Tableau+ o a un sitio de prueba de Tableau Cloud con Tableau Agent para dashboards activado.No se admiten las capacidades de Tableau Agent para dashboards para obtener una descripción general, información o hacer preguntas mediante las preguntas y respuestas del dashboard.