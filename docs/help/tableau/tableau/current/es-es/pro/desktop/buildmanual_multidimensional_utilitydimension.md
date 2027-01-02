---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f531dacf6250190ed3032f8e7c35e824c6b666da3af27667776ba3502c407703
title: Dimensiones de utilidad
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/buildmanual_multidimensional_utilitydimension.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/buildmanual_multidimensional_utilitydimension.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b78f2f71103d19cd240467c073e5c77ed8198c277ca66493cfb8a23c4f0a565c
description: Set a utility dimension to model comparative cube values like Actual vs. Budgeted in Essbase.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Dimensiones de utilidad

**Nota:** Lo siguiente solo se aplica a determinadas fuentes de datos multidimensionales.

Algunas veces las bases de datos Oracle Essbase tienen dimensiones especiales usadas para modelar valores comparativos como Real frente a Presupuestado o Año actual frente a Años anteriores. Estas dimensiones son las dimensiones de utilidad y a menudo se configuran como Escenario o Años. Por ejemplo, los miembros de una dimensión Escenario se muestran a continuación.

![Un gráfico de barras horizontales que ilustra las ventas del escenario Gen2 para valores reales, presupuesto, variación y porcentaje de variación.](/tableau/current/es-es/pro/desktop/es-es/Img/utility_dimension1.png)

En la vista anterior, puede ver Ventas reales, Ventas presupuestadas, etc. Sin embargo, ¿qué pasa si quisiera comparar Ventas reales con Ventas presupuestadas en un gráfico de bala? En ese caso, debe configurar la dimensión Escenario para que se use como la dimensión de utilidad. Cuando configura una dimensión como la dimensión de utilidad, puede especificar qué miembro de la dimensión de utilidad usar para cada medida en la vista. Por ejemplo, a continuación un gráfico de bala muestra las ventas reales frente a las presupuestadas por región.

![Un gráfico de barras horizontales que compara las ventas por región.](/tableau/current/es-es/pro/desktop/es-es/Img/utility_dimension2.png)

Puede ver que la medida Ventas se usa dos veces en la vista. una vez para mostrar reales y una vez para mostrar presupuestadas.

**Para usar una dimensión como la dimensión de utilidad:**

1. Haga clic con el botón derecho en la dimensión, en el panel Datos, y seleccione **Configurar como dimensión de utilidad**.
    
    ![Un menú desplegable con la opción "Establecer como dimensión de utilidad" elegida.](/tableau/current/es-es/pro/desktop/es-es/Img/utility_dimension3.png)
    
    La dimensión del panel Datos (en este ejemplo, Escenario) ya no se puede utilizar como campo de dimensión en la vista. El área Medidas del panel Datos indica que hay una dimensión de la utilidad (en este ejemplo, \[por Escenario\] indica la dimensión de utilidad).
    
    ![Un panel Datos con una tabla de escenarios y medidas por escenario.](/tableau/current/es-es/pro/desktop/es-es/Img/utility_dimension4.png)
2. Arrastre una medida a la vista
3. Abra el menú de campo para la medida en la vista y seleccione el miembro de la dimensión de utilidad al cual desee anclar la medida.
    
    ![Un menú de opciones para el campo "Ventas", con el cursor sobre la opción "Presupuesto".](/tableau/current/es-es/pro/desktop/es-es/Img/utility_dimension5.png)

**Para eliminar una dimensión de utilidad:**

Abra el menú desplegable de la parte superior del panel Datos y seleccione **Borrar dimensión de utilidad**.

![Un menú contextual de dimensiones con la opción de borrar la dimensión de utilidad (escenario).](/tableau/current/es-es/pro/desktop/es-es/Img/utility_dimension6.png)

Cuando elimina la dimensión de utilidad, las medidas que hacen referencia a ella en la vista ya no son válidas.