---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e010e98714445d17db71a0a092f971ffe01d92fdb67b35c1551a454b69a035a5
title: Descripción general de Tableau Next
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/tableau-next/tableau_next_overview.md
canonical_url: https://help.tableau.com/current/tableau-next/es-es/tableau_next_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5539cb41f7c6f8b91dde02f33494b70587c457f151ad7d12848c9dea612b2062
description: Overview of Tableau Next, workspaces, and analytic assets.
products:
  - Tableau Next
---
[Saltar al contenido principal](#main-content)

# Descripción general de Tableau Next

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

Tableau Next es una plataforma de análisis flexible que da prioridad a las API, creada con una capa de datos unificada y una semántica de confianza, e integra Salesforce con Agentforce. ¿Tiene curiosidad por saber cómo Tableau Next encaja con Tableau? Consulte los [Productos y funcionalidades de Tableau](https://help.tableau.com/current/tableau-next/es-es/tableau_next_tableau_product_overview.htm).

**Consejo:** Para obtener más información sobre Tableau Next, consulte la [documentación de Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&type=5) en el Centro de ayuda de Salesforce.

Tableau Next se estructura en torno al concepto de [espacios de trabajo](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace.htm&type=5) como unidades organizativas de [recursos](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_asset.htm&type=5). Los recursos son las “piezas” utilizadas en el análisis. Comienzan con los datos, que se enriquecen con la semántica, luego se analizan con visualizaciones y métricas y, finalmente, se presentan en los dashboards.

Tipos de recursos y dónde se crean y ubican:

- Los **[datos](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)** siempre son un objeto de Data 360: un DMO, un DLO, un CIO o un CSV almacenado como un DLO. Para obtener más información, consulte [Términos y conceptos esenciales de los datos](https://help.tableau.com/current/tableau-next/es-es/tableau_next_sf_datacloud_terms.htm#data-terms-essentials).
- Los **[modelos semánticos](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5)** se pueden crear en Data 360 o Tableau Next. Se crean con Semantic Model Builder.
- Las **[métricas](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)** se crean a partir de un modelo semántico, ya sea en Data 360 o Tableau Next.
- Las **[visualizaciones](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm&type=5)** se crean en Tableau Next. Las visualizaciones se crean con el Generador de visualizaciones.
- Los **[dashboards](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm&type=5)** se crean en Tableau Next. Los dashboards se crean con el Generador de dashboards.

![](/tableau/current/es-es/tableau-next/es-es/Img/tab_next_data.png)

El análisis no es útil hasta que se ve y se actúa en consecuencia. [Compartir e insertar](https://help.salesforce.com/s/articleView?id=analytics.tua_embed.htm&type=5) los recursos de Tableau Next se realiza en el flujo de trabajo, incluso en [Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_share.htm). Y con [Agentforce](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&type=5) incorporado, tiene a su alcance un agente que le ayudará a crear o consumir análisis.

## Espacios de trabajo para organizar, construir y compartir sus recursos de análisis

Los espacios de trabajo pueden contener estos recursos directamente o contener referencias a un recurso. Los recursos se pueden ubicar en el propio espacio de trabajo, en otro espacio de trabajo o en Data 360. Una referencia a un recurso es un enlace a un recurso que se encuentra fuera del espacio de trabajo. La lista de recursos en un área de trabajo es una lista de posibles piezas que se pueden usar juntas para un análisis.

![Un espacio de trabajo que muestra los distintos tipos de recursos](/tableau/current/es-es/tableau-next/es-es/Img/tableau_next_workspace.png)

Como regla general, cree un nuevo espacio de trabajo siempre que trabaje en un proyecto discreto que necesite su propia colección de recursos. Si se necesitan los mismos recursos para el análisis relacionado, se puede utilizar el mismo espacio de trabajo. Cuando la pregunta de análisis es diferente, incluso si algunos de los mismos recursos pueden ser relevantes, puede ser útil crear un espacio de trabajo diferente.

Los recursos deben estar en un único espacio de trabajo. Se pueden utilizar en varios espacios de trabajo agregando una referencia a un recurso existente. El recurso no se copia en el otro espacio de trabajo cuando se agrega como referencia, simplemente se marca allí para facilitar el acceso.

## Tipos de recursos en los espacios de trabajo

Los **datos** pueden estar en Data 360 o pueden ser externos y hacer referencia a ellos mediante un objeto de Data 360. Un espacio de trabajo de Tableau Next simplemente contiene la información de conexión a los datos.

- Tableau Next puede conectarse a DMO (objetos de modelo de datos), DLO (objetos de lago de datos) y CIO (objetos de información calculada) desde Data 360.
- Se puede conectar un archivo CSV a un espacio de trabajo de Tableau Next y cargar y almacenar los datos en Data 360 como un archivo DLO.

Para profundizar en los datos en el contexto de Tableau y Tableau Next, consulte [Términos y conceptos esenciales de los datos](https://help.tableau.com/current/tableau-next/es-es/tableau_next_sf_datacloud_terms.htm#data-terms-essentials).

Los **modelos semánticos** forman la capa semántica y consisten en un modelo de datos (qué DMO usar y cómo se relacionan entre sí) y definiciones comerciales de los datos (nombres de campo, agregaciones, cálculos, etc.). En esencia, la semántica añade significado al proporcionar contexto a los datos sin procesar. Los modelos semánticos se crean con Semantic Model Builder, presente en Tableau Next y Data 360. La tecnología que impulsa los modelos semánticos es Semántica de Tableau, que también controla las consultas necesarias para el análisis.

Para obtener información detallada sobre los modelos semánticos en el contexto de Tableau y Tableau Next, consulte [Fundamentos de la semántica de datos](https://help.tableau.com/current/tableau-next/es-es/tableau_next_sf_datacloud_terms.htm#semantics-essentials).

Las **métricas** se basan en modelos semánticos en Tableau Next o [Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&type=5) y son una forma simplificada de realizar un seguimiento de los cambios de una medida a lo largo del tiempo. Las métricas se pueden agrupar y filtrar por diferentes dimensiones. A diferencia de las visualizaciones, las métricas tienen un formato coherente para proporcionar información de un vistazo sobre las tendencias de datos clave.

Las **visualizaciones** son las unidades de análisis. Una visualización es un único cuadro o gráfico, creado con un generador de visualizaciones de arrastrar y soltar. Por ejemplo, pueden ser gráficos de barras, gráficos de líneas o diagramas de dispersión.

Los **dashboards** pueden contener métricas de Tableau Next o Data 360, visualizaciones de Tableau Next y widgets específicos del dashboard, como texto, filtros y botones. Los dashboards también pueden incorporar acciones impulsadas por Salesforce Flows. Dado que puede dar formato a un dashboard y agregar más contexto del que se puede ofrecer con una visualización, la mayoría de los análisis que consumen los usuarios corporativos deben ser dashboards en lugar de visualizaciones.

## Trabajar con Tableau Next

### Sus datos y semántica, siempre con usted

A medida que [Tableau Next y Tableau](https://help.tableau.com/current/online/es-es/tableau_next_tableau_product_overview.htm) continúan construyendo integraciones más sólidas, estamos agregando la capacidad de realizar análisis donde usted quiera, independientemente de dónde se encuentren sus datos.

¿Por qué tendría datos en un lugar y querría hacer análisis en otro? Puede que desee realizar el análisis en un entorno distinto de donde se encuentran los datos por varios motivos:

- Desea trabajar en un entorno más familiar.
- Necesita utilizar la funcionalidad que solo está disponible en una plataforma específica.
- Quiere que el análisis esté donde están los consumidores.

### Interoperabilidad

Tableau Cloud, Tableau Server y Tableau Desktop tienen un [conector de Semántica de Tableau](https://help.tableau.com/current/pro/desktop/es-es/examples_tableau_semantics.htm) para acceder y usar modelos semánticos de Semántica de Tableau.

Tableau Next tiene la capacidad de crear un [modelo semántico de una fuente de datos publicada (PDS)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5) en un sitio de Tableau Cloud.

- **Nota**: Para crear un modelo semántico a partir de una fuente de datos publicada, debe haber un vínculo entre el usuario de Salesforce y un usuario de Tableau Cloud. Consulte [Configurar la relación de confianza entre Salesforce y Tableau](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_pds_trust.htm&type=5) en la ayuda de Salesforce para obtener más información.

### Agentforce para análisis

Agentforce es una parte integral de Tableau Next. Con [Agentforce Tableau](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa.htm&type=5), puede convertir los datos en información más rápido con Data Pro, Concierge e Inspector.

### Configuración de Tableau Next para el administrador del sitio

Tableau Next está integrado con Data 360. Lograr que los analistas y los consumidores de análisis usen Tableau Next implica varios pasos:

1. Configurar Data 360 para Tableau Next
2. Configurar la semántica de Tableau
3. Crear el administrador de Tableau Next
4. Habilitar Tableau Next
5. Asignar a un usuario el conjunto de permisos de Tableau Next

Para obtener más información, consulte [Administrador: Configurar Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin.htm&type=5) en la ayuda de Tableau Next o la guía de configuración de [Guía de configuración de Tableau Next](https://help.tableau.com/current/tableau-next/es-es/tableau_next_setup_guide.htm) en la ayuda de Tableau.