---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7eff0557d915847e590b96d716353e084f35a2dcb48da335fff91f0613397597
title: Trabajar con métricas y dashboards de Tableau Pulse
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/pulse_dashboard.md
canonical_url: https://help.tableau.com/current/online/es-es/pulse_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4527dc929f31f51ac1692da45dc96626676420476cfbbf24ecabe4af47542c6f
description: Add Tableau Pulse metrics to dashboards and see recommended metrics to create from a dashboard.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Trabajar con métricas y dashboards de Tableau Pulse

Lleve métricas de Tableau Pulse a dashboards con el objeto de dashboard Pulse y cree métricas recomendadas basadas en los datos utilizados en un dashboard.

## Añadir métricas a un dashboard

Para mostrar métricas junto con otro contenido en un panel, agregue el objeto Pulse Metric. Las métricas que están disponibles para agregar a un panel son aquellas que se conectan a las mismas fuentes de datos publicadas que utiliza el libro de trabajo. Para obtener más información sobre los objetos de dashboard, consulte [Agregar objetos de dashboard y establecer sus opciones](https://help.tableau.com/current/pro/desktop/es-es/dashboards_create.htm#add-dashboard-objects-and-set-their-options).

1. En un dashboard, desde la sección Objetos, arrastre el objeto Pulse Metric al dashboard.
2. Seleccione una definición de métrica para ver la lista de métricas basadas en esa definición. Si no se muestran definiciones de métricas, cree una en Tableau Pulse.
3. Seleccione una métrica.
4. Para la visualización de la métrica, elija si desea mostrar la tarjeta completa o una tarjeta compacta.
5. Para darle estilo a la métrica como las tarjetas en la página de inicio de Tableau Pulse, active Usar estilo de Tableau Pulse. El estilo de Tableau Pulse agrega esquinas redondeadas y un borde elevado. Sin esta opción de estilo, las métricas de un dashboard se parecen a otros objetos de dashboard sin bordes.
6. Para que la métrica se filtre cuando los usuarios seleccionen filtros de dashboard, active Responder a la selección de filtros. Para comprender qué filtros se aplican a las métricas de Pulse, consulte [Cómo afectan los filtros del dashboard a las métricas de Pulse](#filters).
7. Para vincular la tarjeta de métricas a la página de exploración de información de Tableau Pulse, active Vincular a Tableau Pulse. El vínculo se abrirá en una nueva pestaña.
8. Seleccione Agregar al dashboard.

Después de haber agregado un objeto Pulse Metric, puede cambiar la métrica o ajustar la configuración seleccionando Configurar desde el menú contextual del objeto.

![Menú contextual del objeto del dashboard](/tableau/current/es-es/online/es-es/Img/pulse_dashboard_object_configure.png)

### Cómo afectan los filtros del dashboard a las métricas de Pulse

Para que una métrica de Pulse responda a un filtro de dashboard, el filtro debe cumplir ciertas condiciones.

- El filtro proviene de la misma fuente de datos a la que se conecta la definición de métrica.
- El filtro es un filtro de métrica ajustable en la definición de métrica.
- El filtro es una dimensión. Los filtros de tiempo y medida de un dashboard no filtran las métricas de Pulse.
- El filtro se aplica a través de un filtro expuesto (consulte [Mostrar filtros interactivos en la vista](https://help.tableau.com/current/pro/desktop/es-es/filtering.htm#ShowFilter)) o seleccionando Mantener solamente o Excluir en una marca o encabezado (consulte [Seleccionar para mantener o excluir puntos de datos en la vista](https://help.tableau.com/current/pro/desktop/es-es/filtering.htm#SelectData)). Las acciones de filtro que envían información entre hojas (consulte [Acciones de filtro](https://help.tableau.com/current/pro/desktop/es-es/actions_filter.htm)) no filtran las métricas de Pulse.

Si hay varios filtros para la misma dimensión en un panel, las métricas de Pulse responden a la combinación de filtros basados en estas reglas.

- Si el conjunto de filtros incluye valores o ambos excluyen valores, el conjunto combinado de valores seleccionados se aplica a la métrica. Por lo tanto, si el filtro 1 incluye los valores A y B, y el filtro 2 incluye los valores B y C, los filtros de A, B y C se aplican a la métrica.
- Si el filtro 1 incluye un conjunto de valores y el filtro 2 excluye ese mismo conjunto de valores, los filtros se cancelan y no se aplican filtros a la métrica.
- Si el filtro 1 incluye valores y el filtro 2 excluye valores y los valores no son iguales, entonces los valores que no se cancelen se aplican a la métrica. Por lo tanto, si el filtro 1 incluye A, B y C, y el filtro 2 excluye A y B, entonces el único valor incluido es C.
- Si se seleccionan todos los valores del filtro 1, ya sea para incluir o excluir, se trata como si no hubiera filtro. Por lo tanto, solo el filtro 2, donde se han realizado selecciones, se aplica a la métrica.

## Ver métricas recomendadas para un panel

Para tener ventaja al crear una definición de métrica, puede crear una a partir de la lista de métricas recomendadas que se muestran para los paneles.

1. Mientras visualiza el panel desde el que desea crear una definición de métrica, seleccione el botón Guía de datos en la barra de herramientas.
2. En el dashboard, seleccione la visualización con los datos que quiera usar.
    
    La Guía de datos muestra métricas recomendadas para esta visualización. Según la forma en la que los datos de la visualización se ajusten a los requisitos de una métrica, es posible que no vea las métricas recomendadas. Si la Guía de datos no puede recomendar una métrica completa, muestra las medidas o dimensiones recomendadas o la fuente de datos principal utilizada para conectarse.  
      
    ![El panel Guía de datos mostrando las métricas recomendadas](/tableau/current/es-es/online/es-es/Img/pulse_data_guide_bootstrapping.png)
3. Seleccione una recomendación para configurarla en Tableau Pulse.
4. La recomendación se rellena previamente en el editor de definición de Tableau Pulse. Para terminar de configurar su definición, consulte [Configurar la definición principal](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#create).