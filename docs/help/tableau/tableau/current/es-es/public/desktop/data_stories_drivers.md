---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd11968bd958cd9959ac6d121e654a63f524d638d000665dfd16ab55b687ff66
title: "Configurar los ajustes de Historia con datos de Tableau: Controladores"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/data_stories_drivers.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/data_stories_drivers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aabb4c56ce8146c5d7f760915757e3505c05dd0320e6502a4c0ba0582b7872c3
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Configurar los ajustes de Historia con datos de Tableau: Controladores

**Cambios importantes en las historias con datos de Tableau**

Historias con datos de Tableau se retiró en Tableau Desktop, Tableau Cloud, y Tableau Server en enero de 2025 (2025.1). Con los avances en las tecnologías del lenguaje natural, estamos desarrollando una interfaz mejorada que hará que sea más fácil hacer preguntas sobre sus datos y estar al tanto de los cambios. Para obtener más información, consulte [Cómo Tableau Pulse con Tableau AI está reinventando la experiencia de los datos.](https://www.tableau.com/es-es/blog/tableau-pulse-and-tableau-ai)

Hipotéticamente, digamos que sus ventas mensuales aumentaron significativamente. ¿Qué impulsó ese aumento en las ventas? ¿Y qué podría haber restado valor a (compensar) esas mayores ventas? La configuración de controladores en su historia con datos puede responder esas preguntas.

En Historias con datos, los impulsores contribuyen a un valor total. Las compensaciones restan valor a un valor total. Encontrará información sobre impulsores y compensadores en historias discretas y continuas. Y estos conocimientos facilitan la comprensión exacta de lo que sucede en los datos y por qué.

## Establecer controladores de dimensión

1. [Agregar una historia con datos de Tableau a un dashboard](https://help.tableau.com/current/public/desktop/es-es/data_stories_create.htm).
2. Desde su dashboard, haga clic en el ícono de Configuración en la esquina superior izquierda de su objeto Historia con datos.
3. En el cuadro de diálogo Historia con datos, haga clic en la pestaña Controladores.
4. En la sección Controladores de dimensión, seleccione el tipo de controlador que tenga el mayor impacto en su análisis:  
    Para Recuento, establezca el número máximo de colaboradores y compensadores.  
    Para % individual, establezca umbrales para escribir sobre colaboradores y compensadores individuales.  
    Para % acumulativo, establezca umbrales para escribir sobre colaboradores y compensadores en función de su valor colectivo.
5. Haga clic en Guardar.

## Comprender los tipos de controladores de dimensión

- Count especifica el número de entidades (colaboradores y compensadores) mencionadas en su historia. Por ejemplo, use Count para ver los tres principales colaboradores y compensadores en sus datos.
- El % individual establece un umbral y los valores superiores a ese umbral se incluyen en su historia. Por ejemplo, use % individual para especificar que desea escribir solo sobre entidades que representen más del 5% del valor total.
- El % acumulativo establece un umbral de porcentaje del valor total que las entidades incluidas representan colectivamente. Por ejemplo, use % acumulativo para especificar que desea escribir sobre las entidades que contribuyeron con al menos el 90 % de ese valor total. En este ejemplo, las entidades se describen en orden de magnitud hasta que el valor acumulado de esas entidades represente el 90 % del valor total.

## Usar colaboradores secundarios

Para usar colaboradores secundarios, debe tener una segunda dimensión que no sea el tiempo. Cuando usa colaboradores secundarios, cada controlador sobre el que se escribe también tiene detalles y controladores para su colaborador secundario. Por ejemplo, si está analizando las ventas de la tienda, un colaborador secundario sería una clase dentro de un departamento. Los colaboradores secundarios permiten un análisis más profundo. Pero los colaboradores secundarios también pueden contener mucha información para caber en una sola oración de su historia.

## Establecer controladores métricos

Para las medidas que se componen de otras medidas de subcategoría, el análisis de impulsores puede explicar el impacto que tuvo cada medida en el valor de nivel superior. Por ejemplo, los costes de materiales y los costes operativos contribuyen al coste total.

Para usar controladores de métricas, debe tener varias medidas para el análisis de métricas. Luego, puede especificar las relaciones entre cada medida.

1. [Agregar una historia con datos de Tableau a un dashboard](https://help.tableau.com/current/public/desktop/es-es/data_stories_create.htm).
2. Desde su dashboard, haga clic en el ícono de Configuración en la esquina superior izquierda de su objeto Historia con datos.
3. En el cuadro de diálogo Historia con datos, haga clic en la pestaña Controladores.
4. En la sección Controladores de métricas, primero elija la medida que es una subcategoría de otra medida.
5. Luego, elija la medida que es la categoría principal.
6. Haga clic en Guardar.

> [!TIP]
> 
> **Sugerencia:** La configuración de verbosidad también se aplica a los controladores. Al cambiar la configuración de verbosidad de su historia, puede ajustar la forma en que se escriben las ideas. Si usa mucha verbosidad, verá más información entre paréntesis. Si usa poca verbosidad, obtendrá una perspectiva escrita más concisa sobre sus controladores. Para obtener más información, consulte [Configurar los ajustes de Historia con datos de Tableau: narrativa](https://help.tableau.com/current/public/desktop/es-es/data_stories_narrative.htm).

![Animación de hacer clic en el icono Configuración en un objeto de historia con datos, configurar controladores de dimensión, configurar controladores de métrica y guardar.](/tableau/current/es-es/public/desktop/es-es/Img/data_stories_drivers.gif)