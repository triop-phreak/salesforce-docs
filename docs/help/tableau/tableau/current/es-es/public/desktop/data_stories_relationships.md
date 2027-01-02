---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 010a06513a2bfffe23c9a74b28105ea8781b7755481f955dbbbcd1e024d567c7
title: "Configurar los ajustes de Historia con datos de Tableau: Relaciones"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/data_stories_relationships.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/data_stories_relationships.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 27e3788efce6c291da9e38327e0f932768902cb78e38759c188be52f88adaceb
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Configurar los ajustes de Historia con datos de Tableau: Relaciones

**Cambios importantes en las historias con datos de Tableau**

Historias con datos de Tableau se retiró en Tableau Desktop, Tableau Cloud, y Tableau Server en enero de 2025 (2025.1). Con los avances en las tecnologías del lenguaje natural, estamos desarrollando una interfaz mejorada que hará que sea más fácil hacer preguntas sobre sus datos y estar al tanto de los cambios. Para obtener más información, consulte [Cómo Tableau Pulse con Tableau AI está reinventando la experiencia de los datos.](https://www.tableau.com/es-es/blog/tableau-pulse-and-tableau-ai)

La configuración Relaciones le permite asignar relaciones entre medidas en historias de datos de Tableau que tienen varias medidas. Para configurar Relaciones, su historia debe tener una dimensión y múltiples medidas. Para obtener más información, consulte [Crear relaciones de medidas personalizadas en su historia con datos de Tableau](https://help.tableau.com/current/public/desktop/es-es/data_stories_relationship_story.htm).

Hay dos tipos de relaciones:

- Real frente vs. de referencia
- Período actual/más reciente vs. anterior

Use Actual vs. valor de referencia cuando desee saber si su rendimiento está por encima o por debajo de sus puntos de referencia de rendimiento, por ejemplo, al realizar informes de cuota. Este tipo de relación también es útil para identificar puntos de datos que requieren un análisis adicional porque están significativamente por encima o por debajo de su punto de referencia. Para usar Real vs. valor de referencia, las medidas que está comparando deben tener el mismo tipo de valor.

Use Actual/Más reciente vs. anterior cuando desee ver si sus indicadores clave de rendimiento (KPI) aumentan, disminuyen o se mantienen constantes a lo largo del tiempo. Para usar Período actual/más reciente vs. anterior, debe usar un tipo de historia discreta. Para obtener más información, consulte [Elija el tipo de historia adecuado para su historia con datos de Tableau Desktop](https://help.tableau.com/current/public/desktop/es-es/data_stories_story_types.htm).

Además, puede utilizar las relaciones Real vs. valor de referencia y Actual/más reciente vs. anterior simultáneamente. Las medidas de su visualización que no forman parte de las relaciones configuradas se describen en párrafos separados.

## Crear una relación Real vs. valor de referencia para historias continuas o discretas

Utilice la relación Real vs. valor de referencia cuando una medida sea un punto de referencia para otras medidas. Por ejemplo, podría comparar las ventas reales con un objetivo de ventas, por lo que su historia escribe información sobre si superó o no su objetivo. Cuando utiliza este tipo de relación, la historia elimina el contenido innecesario y se centra en lo más importante: comparar una métrica con su valor de referencia asociado.

1. [Agregar una historia con datos de Tableau a un dashboard](https://help.tableau.com/current/public/desktop/es-es/data_stories_create.htm).
2. Desde su dashboard, haga clic en el ícono de Configuración en la esquina superior izquierda de su objeto Historia con datos.
3. En el cuadro de diálogo Historia con datos, haga clic en la pestaña Relaciones.
4. Marque la casilla de Real vs. Valor de referencia.
5. Primero, seleccione la medida que es el punto de referencia.
6. Luego, seleccione la medida que desea comparar con el valor de referencia.
7. Haga clic en Guardar.

## Crear relación Período actual/más reciente vs. anterior

Utilice la relación Período actual/más reciente vs. anterior para comparar el rendimiento de dos medidas durante un período. Por ejemplo, podría comparar dos productos para ver qué producto generó la mayor cantidad de ingresos durante el último año.

1. [Agregar una historia con datos de Tableau a un dashboard](https://help.tableau.com/current/public/desktop/es-es/data_stories_create.htm).
2. Desde su dashboard, haga clic en el ícono de Configuración en la esquina superior izquierda de su objeto Historia con datos.
3. En el cuadro de diálogo Historia con datos, haga clic en la pestaña Relaciones.
4. Marque la casilla de Período actual/más reciente vs. anterior.
5. Primero seleccione la medida para el período anterior.
6. Luego, seleccione la medida para el período actual.
7. Ingrese la etiqueta para el período que está midiendo, por ejemplo, año.
8. Elija el número de períodos a medir.
9. Haga clic en Guardar.