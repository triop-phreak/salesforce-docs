---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a46bc1fa93d1daf0cc99c355495bc0eb79132b17f404e607c59dc37e188c7b3
title: "Paso 7: Construir Tableau Next"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/tableau-next/tableau_next_setup_guide_build.md
canonical_url: https://help.tableau.com/current/tableau-next/es-es/tableau_next_setup_guide_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73982fbab2c67228cec8e0cca1c369bfd2fe8e22c67928300ebcf22badbaae02
description: "Step 7 of Tableau Next setup: build workspaces, models, metrics, and dashboards."
products:
  - Tableau Next
---
[Saltar al contenido principal](#main-content)

# Paso 7: Construir Tableau Next

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

**¿Quién realiza este paso?** Cualquier usuario con un conjunto de permisos Administrador de Tableau Next, Analista de plataforma de Tableau Next o Analista de autoservicio de Tableau Next.

**Información sobre este paso:** Una vez completada la configuración y habilitadas las funcionalidades, usted y su equipo estarán listos para analizar y tomar medidas sobre sus datos en Tableau Next.

## Crear espacios de trabajo

**Por qué:** Todo en Tableau Next se crea dentro de un espacio de trabajo. Un espacio de trabajo es un lugar flexible para que los analistas creen y reutilicen activos de análisis para responder preguntas sobre sus datos.

Cómo hacerlo

1. En la página de inicio de Tableau Next, haga clic en Nuevo espacio de trabajo.
2. Asigne un nombre al espacio de trabajo.
3. Agregue una descripción del espacio de trabajo.

Más información: [Analizar datos en espacios de trabajo de Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm)

## Conectar los datos a los espacios de trabajo

**Por qué:** Tableau Next se basa en datos de Data Cloud. Esto puede ser acceder a activos existentes en Data Cloud o cargar datos (como un archivo CSV o Excel) de Tableau Next a Data Cloud.

Cómo hacerlo

1. Añadir un activo de datos existente.
    
    1. En la pestaña del espacio de trabajo, haga clic en Agregar y luego seleccione Activo existente.
    2. En la ventana Seleccionar un objeto para agregar, seleccione los recursos que desea cargar.
    3. Para limitar su búsqueda, filtre los recursos por tipo o escriba un nombre en el cuadro de búsqueda.
    4. Haga clic en Seleccionar.
2. Cargue un archivo.
    
    1. Desde un nuevo espacio de trabajo: haga clic en Conectar con nuevos datos y, a continuación, haga clic en Cargar archivos.
    2. Desde un espacio de trabajo existente: haga clic en Agregar, seleccione Nuevos datosy, a continuación, haga clic en Cargar archivos.

Más información: [Agregar datos a un espacio de trabajo de Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm)

## Crear modelos semánticos

**Por qué:** Con los modelos semánticos, sus datos se unifican en una única fuente de información, accesible en todo Salesforce. Los modelos semánticos proporcionan una forma de que sus datos se interpreten de forma coherente en Salesforce asignándolos a términos y lógica empresariales estandarizados.

Cómo hacerlo

1. Desde su espacio de trabajo, haga clic en Agregar y seleccione Nuevo modelo semántico.
2. Seleccione el objeto de modelo de datos en el que desea crear relaciones y haga clic en Seleccionar.
3. Para agregar otro objeto de datos, en Objetos de datos, haga clic en el icono del signo más.
4. Si desea conectar los objetos de datos en función de un campo común, puede crear una relación. Puede hacerlo manualmente o puede dejar que Einstein [le sugiera relaciones](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm).
5. Haga clic en Mostrar sugerencias y, a continuación, revise las sugerencias y aplíquelas si es necesario. Siempre puede activar o desactivar las sugerencias usando el botón de alternancia Relaciones sugeridas.
6. Continúe creando su modelo agregando más objetos de datos, campos calculados, parámetros y vistas lógicas. Para obtener más información, consulte [Estructurar los datos dentro de un modelo semántico](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm).

**Nota:** Si desea utilizar Concierge para explorar detalles de métricas y dashboards con lenguaje natural, debe habilitar la preparación del agente de análisis en el modelo semántico a partir del cual se crea la métrica o el dashboard.

Más información: [Acerca de los modelos semánticos](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)

## Definir y añadir métricas

**Por qué:** Una métrica es un KPI empresarial del que puede realizar un seguimiento a lo largo del tiempo y utilizar para evaluar el rendimiento o los procesos empresariales. Una métrica se deriva de una o más medidas. Puede aplicar una opinión a una métrica (por ejemplo, subir es bueno o malo), a una agregación (por ejemplo, suma, no acumulativa, promedio, mínimo, máximo) y otros contextos empresariales.

Cómo hacerlo

1. En su espacio de trabajo, abra el modelo que desea utilizar para definir una métrica.
2. Para crear una nueva métrica, seleccione Mediciones en el menú desplegable Nuevo.
3. Defina la métrica. Para obtener más información, consulte [Crear una métrica para un modelo semántico en Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm).

Más información: [Acerca de las métricas](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)

## Crear visualizaciones y dashboards

**Por qué:** Tableau Next es una plataforma para análisis visuales. Las visualizaciones y los dashboards son esenciales para analizar datos en Tableau Next.

Cómo hacerlo

La creación de visualizaciones y dashboards es demasiado compleja para una sola sección paso a paso de esta guía. Lea estos documentos de ayuda para comprender cómo crear visualizaciones y dashboards con muchas funciones en Tableau Next.

- [Crear visualizaciones detalladas en Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
    
    Las visualizaciones son representaciones visuales de los datos en forma de tabla o gráfico. Una visualización es una forma poderosa de explorar y analizar datos. En Tableau Next, puede crear visualizaciones con características, filtros, cálculos y acciones enriquecidos.

- [Crear dashboards eficaces con Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
    
    El dashboard de Einstein para Tableau está diseñado para agilizar su flujo de trabajo al proporcionar una descripción general clara e intuitiva de toda la información crítica que necesita. Ya sea que esté realizando un seguimiento de las métricas de rendimiento, administrando tareas o supervisando datos clave, los dashboards reúnen todo en un solo lugar.

## Compartir e insertar recursos

**Por qué:** Comparta sus espacios de trabajo y recursos con otros usuarios. Inserte métricas y dashboards de Tableau Next en páginas Lightning.

Cómo hacerlo

1. Compartir un recurso de Tableau Next con un usuario
    
    1. En un espacio de trabajo, dashboard, visualización o modelo semántico, haga clic en Compartir.
    2. En la pestaña Administrar acceso, escriba el nombre del usuario con el que desea compartir y seleccione el usuario.
    3. En los espacios de trabajo, seleccione el rol Viewer o Editor para el usuario. Solo el rol Viewer está disponible para otros tipos de recursos.
    4. Haga clic en Agregar.
    5. Haga clic en Listo para cerrar el cuadro de diálogo Opciones para compartir.
2. Agregar un dashboard de Tableau Next a una página de Lightning
    
    1. En la página de Lightning en la que desea insertar un dashboard, haga clic en el icono Configuración y seleccione Editar página.
    2. En la paleta de componentes Generador de aplicaciones Lightning, seleccione Dashboard de Tableau Next y arrastre el componente a la página.
    3. En el panel de propiedades del componente, utilice la lista desplegable del dashboard para seleccionar el dashboard que desea insertar y configurar el resto de las propiedades.
    4. Después de insertar su componente, guarde y active su página de Lightning.
3. Agregar un dashboard de Tableau Next a una página de Lightning
    
    1. En la página de Lightning en la que desea insertar una métrica, haga clic en el icono Configuración y seleccione Editar página.
    2. En la paleta de componentes Generador de aplicaciones Lightning, seleccione Métrica de Tableau Next y arrastre el componente a la página.
    3. En el panel de propiedades del componente, configure las propiedades.
    4. Después de insertar su componente, guarde y active su página de Lightning.

Más información: [Compartir e insertar](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)

## ¡Listo!

Enhorabuena. Ha creado contenido de análisis en Tableau Next.

## Recursos

- [Analizar datos en espacios de trabajo de Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm&type=5)
- [Agregar datos a un espacio de trabajo de Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)
- [Crear una relación con relaciones sugeridas](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- [Habilitar la preparación del agente de análisis](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)
- [Estructurar los datos dentro de un modelo semántico](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm)
- [Acerca de los modelos semánticos](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)
- [Crear una métrica para un modelo semántico en Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm)
- [Acerca de las métricas](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)
- [Crear visualizaciones detalladas en Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
- [Crear dashboards eficaces con Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
- [Compartir e insertar](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)