---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 90b7ea31d0cb8d976e874ce2a67467950ca679600d84f632d64ca70beb59630c
title: "Configurar los ajustes de la historia con datos de Tableau: Mostrar"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/data_stories_display.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/data_stories_display.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b701a4271cb2dcc495d2a19c728f411fb5779d6ea94ee4f8dc61b9225248b6a
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Configurar los ajustes de la historia con datos de Tableau: Mostrar

**Cambios importantes en las historias con datos de Tableau**

Historias con datos de Tableau se retiró en Tableau Desktop, Tableau Cloud, y Tableau Server en enero de 2025 (2025.1). Con los avances en las tecnologías del lenguaje natural, estamos desarrollando una interfaz mejorada que hará que sea más fácil hacer preguntas sobre sus datos y estar al tanto de los cambios. Para obtener más información, consulte [Cómo Tableau Pulse con Tableau AI está reinventando la experiencia de los datos.](https://www.tableau.com/es-es/blog/tableau-pulse-and-tableau-ai)

Puede configurar cómo se muestra el texto de su historia con datos de Tableau, como el color y el tamaño de la fuente. También puede elegir si su historia usa listas con viñetas o párrafos.

## Configurar la pantalla para su historia

1. [Agregar una historia con datos de Tableau a un dashboard](https://help.tableau.com/current/public/desktop/es-es/data_stories_create.htm).
2. Desde su dashboard, haga clic en el ícono de Configuración en la esquina superior izquierda de su objeto Historia con datos.
3. En el cuadro de diálogo Historia con datos, haga clic en la pestaña Mostrar.
4. Elija si desea que la estructura de su historia sea Viñetas o Párrafos.
5. Elija su tamaño de fuente.
6. Elija colores para representar cambios buenos y malos (disponible para historias continuas).
7. Elija si desea utilizar Ordenación dinámica.
8. Elija si desea utilizar una Vista condensada.
9. Haga clic en Guardar.

## Comprender cuándo usar la configuración de visualización de historias

Para usar el color, su historia debe ser continua. Al usar color, puede elegir colores de la paleta para representar cambios buenos y cambios malos. Para que su historia sepa si un cambio es bueno o malo, debe asignar significado a valores más grandes en la pestaña Características. Para obtener más información, consulte acerca de los desgloses, consulte [Configurar los ajustes de Historia con datos de Tableau: Características](https://help.tableau.com/current/public/desktop/es-es/data_stories_characteristics.htm). Después de configurar su pantalla, los estilos y colores se aplican en su historia en función de los umbrales para la línea de tendencia o el análisis de segmentos.

Si activa Ordenación dinámica, las perspectivas de las medidas en una historia se ordenan dinámicamente del mejor al peor valor promedio. Si ya tiene un pedido que desea mantener, desactive Ordenación dinámica.

Si activa la Vista condensada , se elimina el espacio adicional de su historia. Esto es útil si no tiene mucho espacio adicional en su dashboard o cuando tiene varios objetos de Historia con datos en un dashboard.