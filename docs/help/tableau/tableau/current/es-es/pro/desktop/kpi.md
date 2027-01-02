---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f385eddead25f60eb42ffc46bb8f5c0462d21106db14e8237e2531be27b35d01
title: Visualizar indicadores de progreso clave
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/kpi.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/kpi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2705eb26e730ce6414d26a2d58bc4a3c6a18cab975f929b1e9bc54a8e0aefc4
description: Create a view that visualizes Key Progress Indicators using threshold calculations and shapes.
products:
  - Tableau Desktop
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Visualizar indicadores de progreso clave

En este artículo se explica cómo crear una vista que muestre indicadores clave de rendimiento (KPI). Un indicador clave de rendimiento es un valor medible que muestra el nivel de eficiencia con el que una empresa logra sus objetivos empresariales clave. A grandes rasgos, el procedimiento requiere hacer lo siguiente:

1. Crear una vista que incluya el campo o los campos (medidas) que desea evaluar.
2. Crear un campo calculado que establezca el umbral que señale el límite entre el éxito y el fracaso.
3. Actualizar la vista para usar marcas de forma específicas para los KPI para mostrar qué valores están por encima del umbral y cuáles por debajo.

**Nota**: Al conectarse a Microsoft Analysis Services, los cálculos KPI definidos en el cubo no están disponibles en Tableau. Sin embargo, tal como muestra el procedimiento siguiente, puede escribir sus propios cálculos KPI directamente dentro de Tableau y después usar los parámetros de Tableau para crear análisis hipotéticos muy flexibles. Para obtener más información sobre aspectos específicos de fuentes de datos de cubo, consulte [Fuentes de datos de cubo](https://help.tableau.com/current/pro/desktop/es-es/cubes.htm).

En el escenario se usa la fuente de datos Muestra - Supertienda que se suministra con Tableau Desktop para explicar cómo crear una vista de KPI que muestre una marca de verificación verde para las cifras de ventas superiores a 25 000 $ y una X roja para las que sean inferiores a esta cantidad.

## Crear una vista que incluya el campo que desea evaluar

En este caso, el campo es Ventas.

1. Conéctese a la fuente de datos Muestra - Supertienda.
2. En el panel Datos, arrastre Subcategoría a Filas y Región a Columnas.
3. En el panel Datos, arrastre Ventas hasta Texto en la tarjeta Marcas.

## Crear un campo calculado que establezca el umbral que señale el límite entre el éxito y el fracaso.

1. En el menú Análisis, seleccione Crear campo calculado para abrir el editor de cálculo. Dé nombre al KPI calculado y escriba o pegue la siguiente fórmula en la sección de fórmulas:
    
    `IF SUM ([Sales]) > 25000 THEN "Above Benchmark" ELSE "Below Benchmark" END`
2. Haga clic en Aceptar.

## Actualizar la vista para usar marcas de forma específicas para los KPI

1. En la tarjeta Marcas, seleccione Forma en la lista desplegable de vistas:
    
    ![Forma seleccionada de la lista desplegable de vista en la tarjeta Marcas.](/tableau/current/es-es/pro/desktop/es-es/Img/kpi1.png)
2. Desde el área Medidas del panel Datos, arrastre el campo KPI a Forma en la tarjeta Marcas.
3. Haga clic en Forma en la tarjeta Marcas para abrir el cuadro de diálogo Editar forma.
    
    Para obtener más información sobre las formas, consulte [Cambiar el tipo de marca en la vista](https://help.tableau.com/current/pro/desktop/es-es/viewparts_marks_marktypes.htm).
4. En la lista desplegable Seleccionar paleta de formas, seleccione KPI.
    
    Ahora está listo para asociar valores específicos del campo KPI con formas concretas.
5. Haga clic en Por encima de prueba comparativa, en Seleccionar elemento de datos, y luego en la marca de verificación verde en la paleta.
6. Haga clic en Por debajo de prueba comparativa, en Seleccionar elemento de datos, y luego en la X verde en la paleta.
    
    Ahora el cuadro de diálogo Editar forma tendrá el siguiente aspecto:
    
    ![Cuadro de diálogo Editar forma con opciones para configurar la forma del KPI seleccionado.](/tableau/current/es-es/pro/desktop/es-es/Img/kpi2.png)
7. Haga clic en Aceptar para cerrar el cuadro de diálogo Editar forma.
    
    Las formas en la vista muestran los indicadores correctos. Ahora solo tiene que ocultar las cifras de ventas.
8. Arrastre SUM(Sales) de la tarjeta Marcas a Detalle.
    
    ![Suma de la dimensión de ventas que aparece en la sección Detalles de la tarjeta Marcas.](/tableau/current/es-es/pro/desktop/es-es/Img/kpi3.png)

Ahora tiene una vista completa que muestra el rendimiento de productos individuales (subcategorías) en las cuatro regiones:

![Una visualización que muestra el rendimiento de varias subcategorías de productos en cuatro regiones.](/tableau/current/es-es/pro/desktop/es-es/Img/kpi4.png)

Es posible que la vista no sea tremendamente impactante por sí sola, pero puede ser un complemento interesante para un dashboard que muestre otras métricas de rendimiento.