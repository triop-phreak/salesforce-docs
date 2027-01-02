---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e6bf972edd1c4ff51388bec0cd3f9ee5853ddcd478102c20191448a9f4efcc8
title: Crear vistas y explorar datos con Tableau Agent
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/desktop_einstein.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/desktop_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bee080c81cd0209270378f1e89ace2100b54921c528446e7e10401e44ca34967
description: Build views and explore data using the generative AI Tableau Agent in Tableau Desktop.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear vistas y explorar datos con Tableau Agent

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

_Compatible con Tableau Desktop versión 2025.1 y posteriores._

Tableau Agent es una funcionalidad de IA generativa disponible en Tableau Desktop, Tableau Cloud y Tableau Server (versión 2025.3 y posteriores) que puede ayudar a descubrir información con la ayuda de un asistente conversacional.

Con Tableau Agente, puede hacer lo siguiente:

- Explorar los datos
- Crear visualizaciones
- Crear y explicar cálculos
- Configure los ajustes de Tableau Agent para dashboards.

Conéctese a un libro de trabajo o fuente de datos y utilice lenguaje natural para realizar análisis visuales.Utilice Tableau Agent y la interfaz de usuario de Tableau juntos para obtener información más rápidamente.Con Tableau Agent, mirar un lienzo en blanco se convierte en cosa del pasado.

![Hoja de trabajo de Tableau Desktop que muestra la pantalla de bienvenida de Tableau Agent.](/tableau/current/es-es/pro/desktop/es-es/Img/tab_gai_desktop_welcome.png "tab")

Tableau Agent puede ayudar con tareas como:

- **Iniciar su análisis**: Tableau Agent puede sugerir preguntas analíticas basadas en sus datos.
- **Crear una visualización**: "¿Cuántas películas de acción hizo cada director?"
- **Elegir el mejor tipo de gráfico para un análisis**: "Muéstrame la distribución de las calificaciones de los estudiantes"
- **Realizar análisis de series temporales**: "¿Qué mes tuvo el mayor crecimiento en número de donantes respecto al mes anterior?"
- **Crear campos calculados**: "Crea un campo que calcule la diferencia entre las fechas de apertura y cierre del caso y redondea a semanas"
- **Explicar los cálculos.**: "Explica el cálculo de los días reales para el envío"
- **Filtrar y ordenar datos**: "Solo ten en cuenta el agua salada y muéstrame los peces con las opciones de pecera más pequeñas"

## Tableau Agent para dashboards

Tableau Agent para dashboards permite a los usuarios de dashboards obtener un resumen sobre el dashboard o encontrar información rápidamente.También pueden hacer preguntas detalladas sobre sus datos utilizando lenguaje natural.

**Nota**: A partir de la versión 2026.3, en Tableau Desktop, solo puede configurar Tableau Agent en la configuración del dashboard.Para acceder a esta capacidad, deberá estar conectado a un sitio de Tableau Cloud con Tableau Cloud+ o Tableau+ (o un sitio de prueba de Tableau Cloud) con Tableau Agent para dashboards activado.Tableau Agent para dashboards no está disponible cuando se conecta a un sitio de Tableau Server.Para usar todas las capacidades de Tableau Agent para dashboards, abra su dashboard en la web.Para obtener más información, consulte [Tableau Agent para dashboards](https://help.tableau.com/current/pro/desktop/es-es/dashboard_narratives_overview.htm).

### Configurar Tableau Agent para dashboards

Para permitir que los usuarios de su dashboard accedan a las capacidades de Descripción general del dashboard, Información del dashboard y Preguntas y respuestas del dashboard, puede activar o desactivar cada capacidad.

**Nota**: También debe otorgarles los permisos Acceso de inteligencia artificial y Consulta de datos completos.Al conceder estos permisos a los usuarios, todas las funcionalidades se activan de forma predeterminada y están disponibles en el dashboard.A partir de la versión 2026.3.1, los usuarios también pueden solicitar permisos directamente en Tableau Agent.Para obtener más información, consulte [Permisos](https://help.tableau.com/current/online/es-es/permissions.htm#DashboardAgent).

Tableau Agent para dashboards admite las siguientes capacidades:

- **Preguntas y respuestas del dashboard**: permite a los usuarios hacer preguntas de tipo “qué” y “por qué” utilizando lenguaje natural.Por ejemplo, “¿Qué centros de California clasificados como de atención urgente tienen un tiempo de espera promedio de > 90 minutos?”.“¿Por qué el Cliente A tiene una gran ganancia negativa?”.Esta capacidad permite a los usuarios profundizar en los datos del dashboard, así como en la fuente de datos subyacente si se les conceden los permisos de Consulta de datos completos.
- **Descripción general del dashboard**: analiza las visualizaciones en un dashboard y devuelve un resumen para informar al visor de qué se trata el dashboard.Esto les ayuda a obtener rápidamente contexto sobre el dashboard y saber que es para ellos.
- **Información del dashboard**: crea un conjunto de información resumida basada en las visualizaciones del dashboard.Con Información del dashboard, los consumidores de dashboards pueden centrarse rápidamente en la información más importante, visualización por visualización.
    
    ![Panel Configurar ajustes de Tableau Agent.](/tableau/current/es-es/pro/desktop/es-es/Img/tab_gai_dashboard_config_desktop_264.png)

Como autor del dashboard, también puede modificar la configuración de la información para incluir solo las visualizaciones que desee que tenga en cuenta la capacidad Información del dashboard.

![Panel Ajustes de configuración de Tableau Agent que muestra las opciones para incluir o excluir visualizaciones.](/tableau/current/es-es/pro/desktop/es-es/Img/tab_gai_dashboard_config_desktop_included_viz_264.png)

Para obtener más información, consulte Explorar nuestros dashboards con Tableau Agent (Beta).

## Tableau Agente y confianza

Tableau Agent (en Tableau Cloud) se basa en la [capa de confianza de Einstein](https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust_layer.htm) y hereda todas sus capacidades de seguridad, gobernanza y confianza.A medida que interactúa con Tableau Agent, los datos y las conversaciones enviados al modelo grande de lenguaje (LLM) no se guardan en el LLM.Nunca se utilizan datos del cliente para entrenar el modelo.Para obtener más información sobre IA en Tableau y la capa de confianza de Einstein, consulte [IA en Tableau](https://help.tableau.com/current/tableau/es-es/about_tableau_gai.htm).

Tableau Agent en Tableau Server (versión 2025.3 y posteriores), no utiliza la Capa de confianza de Einstein.En su lugar, se conecta directamente a su proveedor de modelos grandes de lenguaje.Para obtener más información, consulte [IA en Tableau y la confianza](https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust.htm) y [Activar IA en Tableau en su sitio de Tableau Server](https://help.tableau.com/current/server/es-es/sites_gai_server.htm).

## Consideraciones sobre la facturación de Tableau Agent

**Nota**: A partir de octubre de 2025, IA en Tableau ya no consume créditos de Einstein Request por el uso de la IA.Otros servicios, como los servicios de Data 360, aún pueden consumir otros tipos de créditos.Los créditos de Data 360 incluyen créditos de Data Service y créditos Flex.El tipo y la cantidad de créditos consumidos varían según el modelo de crédito que haya elegido para su organización de Salesforce.Para obtener más información, consulte [Preguntas frecuentes sobre actualizaciones de tarjetas de tasas de créditos de Einstein Request y Flex](https://help.salesforce.com/s/articleView?id=005197697&type=1) y [Consideraciones sobre las facturas de auditoría y comentarios](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) en el Centro de ayuda de Salesforce.

Cuando utiliza las funcionalidades de IA generativa al conectarse a Tableau Cloud, puede consumir créditos de Data 360 si utiliza la funcionalidad de recopilación y almacenamiento de datos de Einstein (también conocida como Pista de auditoría) como parte de la configuración de IA en Tableau.Para obtener más información, consulte [Uso de IA en Tableau](https://help.tableau.com/current/tableau/es-es/tableau_gai_usage.htm).

Si utiliza funcionalidades de IA generativa al estar conectado a Tableau Server, se conectará al propio proveedor de LLM de su organización.Las solicitudes no pasan por la Capa de confianza de Einstein ni incurren en ninguna facturación asociada.Su uso se facturará directamente, según su acuerdo de proveedor de LLM específico.Para obtener más información, consulte [Activar la IA en su sitio de Tableau Server](https://help.tableau.com/current/server/es-es/sites_gai_server.htm).

## Introducción a Tableau Agent

Puede abrir Tableau Agent seleccionando el icono del Agente ![Icono de Tableau Agent](/tableau/current/es-es/pro/desktop/es-es/Img/tab_gai_desktop_agent_icon.png) en la barra de herramientas al lado de Mostrarme o desde la barra superior en el editor de cálculos.

El icono solo se mostrará o estará activo si se cumplen las siguientes condiciones:

- **Tableau Cloud**: Tiene una conexión a Internet activa y ha [iniciado sesión](https://help.tableau.com/current/pro/desktop/es-es/sign_in_server.htm#tableau-cloud) en un sitio de Tableau Cloud con Tableau Cloud+ o Tableau+ e IA en Tableau activados para la creación web.También debe tener permisos para acceder a Tableau Agent.Para obtener más información, consulte [Activar IA en Tableau para su sitio](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm).
    
    - Si no tiene un sitio de Tableau Cloud con Tableau Cloud+ o Tableau+, pero desea probar las funcionalidades de Tableau Agent, puede registrarse para una prueba gratuita de Tableau Cloud que incluye las funcionalidades de Tableau Agent.Para iniciar su prueba, complete este [formulario](https://www.tableau.com/es-es/products/trial) o póngase en contacto con su ejecutivo de cuentas.
- **Tableau Server** (versión 2025.3 y posteriores): Ha iniciado sesión en un sitio de Tableau Server con IA en Tableau configurado y activado para la creación web.Para obtener más información, consulte [Activar la IA en su sitio de Tableau Server](https://help.tableau.com/current/server/es-es/sites_gai_server.htm).
- Está en una pestaña de la hoja de trabajo y conectado a una fuente de datos.
- Tableau Agent no está disponible para historias.A partir de la versión 2026.3, si se conecta a Tableau Cloud, puede configurar los ajustes de Tableau Agent para dashboards, pero no hay otras capacidades disponibles.Tableau Agent para dashboards no está disponible cuando se conecta a un sitio de Tableau Server.Para obtener más información, consulte [Tableau Agent para dashboards](https://help.tableau.com/current/pro/desktop/es-es/dashboard_narratives_overview.htm).

Se recomienda el uso de Tableau Agent en extracciones de datos o datos basados en archivos para mejorar el rendimiento.Tableau Agent para creación de visualizaciones también funciona con conexiones en tiempo real o archivos cargados en formato.hyper, .csv, .txt y .xlsx tipos de archivo.Los cubos no son compatibles actualmente.

Para obtener más información sobre lo que puede hacer Tableau Agent y cómo obtener los mejores resultados, consulte [Explorar los datos con Tableau Agent](https://help.tableau.com/current/online/es-es/web_author_einstein.htm) y [Preguntas frecuentes sobre Tableau Agent](https://help.tableau.com/current/online/es-es/web_author_einstein_faq.htm).