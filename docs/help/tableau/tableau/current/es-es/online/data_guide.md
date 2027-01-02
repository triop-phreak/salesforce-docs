---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac94c3fb3253e4c918a44cb4b1fe85f03fff8b328ff8b8b21a16680a30b50083
title: Explorar los dashboards con la guía de datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/data_guide.md
canonical_url: https://help.tableau.com/current/online/es-es/data_guide.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 858b0467b3dd9aed4e685f7b56c5cac30e7ad3c78a1454825a5e92fd195f77ef
description: Use Data Guide to add author descriptions and surface insights about a dashboard for users.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Explorar los dashboards con la guía de datos

¿Alguna vez descubrió un nuevo dashboard de Tableau y se preguntó qué significan los datos o cómo usarlos? O, ¿alguna vez publicó un nuevo dashboard y deseaba poder incluir instrucciones sobre cómo usar su dashboard ?

La Guía de datos proporciona información útil sobre un dashboard e información sobre los datos que hay detrás. La Guía de datos permite a los creadores de dashboards proporcionar un contexto más explicativo para los usuarios finales, como descripciones y enlaces a recursos, directamente en el dashboard. Además, la Guía de datos muestra automáticamente información con tecnología de [Explique los datos](https://help.tableau.com/current/pro/desktop/es-es/explain_data.htm) para ayudar a los usuarios a encontrar valores atípicos y obtener información sobre las explicaciones de una marca. Explicar la visualización (con la tecnología de Explique los datos) identifica las medidas atípicas y los posibles impulsores clave detrás de ellas.

Estos detalles contextualmente relevantes pueden ayudar a los usuarios del dashboard a navegar y usar nuevos dashboards más fácilmente, lo que les permite encontrar información más rápidamente, confiar en que están buscando los datos correctos, proporcionar contexto para los datos y establecer confianza en su comprensión de la visualización.

Alternativamente, si tiene un sitio de Tableau Cloud con Tableau+, puede usar la función Narrativas de dashboards de Tableau Agent para explorar su dashboard usando IA. Para obtener más información, consulte [Crear narrativas de dashboards con Tableau Agent (Beta)](https://help.tableau.com/current/pro/desktop/es-es/dashboard-narratives.htm).

## Personalizar la guía de datos como autor

1. Desde su dashboard, haga clic en el botón Editar.
2. Seleccione Guía de datos en la barra de herramientas.
3. En el dashboard Guía de datos, escriba una descripción para ayudar a sus usuarios finales a comprender el propósito de su dashboard.
4. Seleccione Agregar enlace e introduzca una etiqueta descriptiva para el texto de su enlace y la URL.
5. Seleccione Aceptar.
6. Seleccione una visualización (una hoja en el dashboard). La Guía de datos se actualiza automáticamente para que pueda agregar una descripción y recursos que sean relevantes para cada visualización en su dashboard.
7. Escriba una descripción y agregue enlaces relevantes para la visualización.
8. Seleccione Aceptar.

> [!TIP]
> 
> **Consejo:** Para usar la Guía de datos para escribir texto alternativo personalizado para mejorar la accesibilidad de sus visualizaciones, consulte [Muestre más texto y hágalo útil](https://help.tableau.com/v0.0/pro/desktop/es-es/accessibility_create_view.htm#show-more-text-and-make-it-helpful).

## Explore la Guía de datos como usuario del dashboard

1. Desde el dashboard, seleccione Guía de datos en la barra de herramientas.
2. Lea la descripción del dashboard y explore los recursos proporcionados por el autor del dashboard.
3. Expanda Datos en este dashboard y Valores atípicos detectados para obtener más información sobre los datos subyacentes utilizados en el dashboard.
4. Seleccione una visualización (un objeto en el dashboard).
5. Lea la descripción de la visualización y explore los recursos proporcionados por el autor del dashboard.
6. Expanda Resumen de datos y Valores atípicos detectados para obtener más información sobre los datos en esa visualización.
7. Seleccione una o varias marcas, como una barra en un gráfico o una región en un mapa, para ver información sobre los datos en esta marca, y los filtros aplicados. Seleccione una sola marca para ver posibles Explicaciones por su valor.  
      
    ![Animación breve que muestra cómo la Guía de datos muestra información diferente cuando hace clic en un tablero, una visualización o una marca](/tableau/current/es-es/online/es-es/Img/data_guide_ovw.gif)

## Explore la Guía de datos en diferentes niveles

De forma predeterminada, la Guía de datos se cierra cuando abre un libro de trabajo. Y puede abrir la Guía de datos en la barra de herramientas. En la parte superior del dashboard de la Guía de datos, verá el nombre del dashboard o visualización que seleccionó. Como autor del dashboard, puede escribir descripciones tanto para el dashboard como para las visualizaciones individuales que conforman su dashboard.

### Comprender los detalles a nivel del dashboard

A nivel del dashboard, Guía de datos:

- Muestra el nombre del dashboard, el autor y la última fecha de publicación.
- Puede incluir una descripción escrita por el autor del dashboard y enlaces a recursos relacionados, como vídeos o páginas wiki.
- Enumera las fuentes de datos utilizadas por el dashboard y los detalles sobre los datos, como qué dimensiones y medidas se utilizan.
- Revela valores atípicos detectados en el dashboard que son identificados por Explique los datos. Para obtener más información, consulte [Primeros pasos con Explique los datos](https://help.tableau.com/current/online/es-es/explain_data_basics.htm).  
      
    ![El dashboard Guía de datos en el nivel del dashboard](/tableau/current/es-es/online/es-es/Img/data_guide_dashboard_level.png)

### Comprender los detalles del nivel de visualización

Cuando un usuario selecciona una visualización específica (objeto de dashboard), Guia de datos:

- Muestra el nombre de la visualización.
- Puede incluir una descripción escrita por el autor del dashboard y enlaces a recursos relacionados, como vídeos o páginas wiki.
- Enumera las fuentes de datos utilizadas por el dashboard, incluidas las dimensiones y medidas utilizadas.
- Enumera los filtros aplicados y los datos utilizados en la visualización, para que pueda identificar cómo los filtros con los que interactúan los usuarios influyen en los datos. Solo se muestran los filtros que un usuario puede cambiar.
- Tiene un resumen de los datos utilizados en la visualización, incluida la cantidad de puntos de datos y los detalles de ordenación.
- Revela valores atípicos detectados en la visualización identificados por Explique los datos. Para obtener más información, consulte [Primeros pasos con Explique los datos](https://help.tableau.com/current/online/es-es/explain_data_basics.htm).  
      
    ![El panel Guía de datos en el nivel de visualización](/tableau/current/es-es/online/es-es/Img/data_guide_viz_level.png)

### Comprender los detalles del nivel de calificación

Cuando un usuario selecciona una marca o varias (como una región en un mapa), la Guía de datos:

- Muestra el nombre de la marca.
- Enumera los filtros aplicados y los datos utilizados en la visualización, para que sepa qué se incluye y qué se excluye.
- Revela valores atípicos detectados en la visualización identificados por Explique los datos. Para obtener más información, consulte [Primeros pasos con Explique los datos](https://help.tableau.com/current/online/es-es/explain_data_basics.htm).
    
      
    ![El panel Guía de datos en el nivel de marca](/tableau/current/es-es/online/es-es/Img/data_guide_mark_level.png)

### Obtener recomendaciones de métricas de Tableau Pulse

En Tableau Cloud, cuando un usuario selecciona una visualización, la Guía de datos muestra métricas recomendadas según los campos utilizados en esa visualización. Los usuarios pueden seleccionar una recomendación para continuar configurándola en Tableau Pulse. Para obtener más información, consulte [Crear métricas con Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm).

Si no hay campos que se puedan recomendar, pero la fuente de datos utilizada por la visualización es una fuente de datos publicada, los usuarios pueden seleccionar la fuente de datos a la que conectarse en Tableau Pulse. Si la Guía de datos no puede recomendar métricas, campos o una fuente de datos, los usuarios aún pueden abrir Tableau Pulse para crear métricas desde cero.

![El panel Guía de datos mostrando las métricas recomendadas](/tableau/current/es-es/online/es-es/Img/pulse_data_guide_bootstrapping.png)

## Controlar la visibilidad de la Guía de datos

De forma predeterminada, la Guía de datos se cierra cuando abre un libro de trabajo. Cuando abre o cierra la Guía de datos, permanece en este estado para todos los libros de trabajo del sitio. En 2023.1 o posteriores, un administrador del sitio puede ocultar la Guía de datos para todos los usuarios. Esto elimina el botón Guía de datos de la barra de herramientas de Tableau en todos los libros de trabajo del sitio. Para ocultar la Guía de datos:

1. En el panel de la izquierda, seleccione Configuración.
2. Desde la pestaña General, desplázese hasta Disponibilidad de la Guía de datos.
3. Seleccione Ocultar.
4. Seleccione Guardar.