---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e379f4034f1df642e2c0994ae87028e61273cfbed6de021986f5bea3b17ffc9
title: Cálculos de tablas rápidos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/calculations_tablecalculations_quick.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations_quick.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dcc4f7509aed2bd15f88dde8d7e3227633ecb313b0a80d82749cbf846b7e627f
description: Apply quick table calculations to a visualization using common default settings.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Cálculos de tablas rápidos

Los cálculos de tablas rápidos le permiten aplicar rápidamente un cálculo de tabla común a la visualización usando la configuración más habitual para ese tipo de cálculo. En este artículo se describe cómo aplicar un cálculo de tabla rápido a una visualización utilizando un ejemplo.

Los siguientes cálculos de tabla rápidos están disponibles en Tableau:

- Total acumulado
- Diferencia
- Diferencia de porcentaje
- Porcentaje del total
- Clasificación
- Percentil
- Promedio móvil
- Total hasta la fecha
- Tasa de crecimiento compuesta
- Crecimiento interanual
- Crecimiento hasta la fecha

Para obtener más información sobre algunos de estos cálculos, consulte [Tipos de cálculo de tabla](https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations_definebasic_runningtotal.htm).

## ¿En qué se diferencia un cálculo de tabla rápido de un cálculo de tabla?

Los cálculos de tabla rápidos son cálculos de tabla que puede aplicar rápidamente a su visualización en Tableau. Se aplican a la visualización con la configuración más habitual relativa al tipo de cálculo seleccionado, de modo que pueda seguir con su análisis. Con los cálculos de tabla tradicionales puede aplicar la misma configuración, aunque deberá hacerlo manualmente.

## Aplicar un cálculo de tabla rápido a la visualización

Siga los pasos que se indican a continuación para aplicar un cálculo de tabla rápido a una visualización.

### Configurar la visualización

1. Abra Tableau Desktop y conéctese a la fuente de datos **Sample-Superstore** que se incluye con Tableau y navegue hasta una nueva hoja de trabajo.
2. Desde el panel **Datos**, arrastre Fecha de pedido al estante Columnas.
3. Arrastre Estado hasta el estante Filas.
4. Arrastre Ventas hasta Texto en la tarjeta Marcas.
5. Arrastre Ganancias hasta Color en la tarjeta Marcas:
6. En la tarjeta Marcas, haga clic en la lista desplegable Tipo de marca y seleccione Cuadrado.
    
    ![Menú desplegable de la tarjeta Marcas.](/tableau/current/es-es/public/desktop/es-es/Img/quicktablecalc1.png)

La visualización se actualizará y será similar a la siguiente:

![Un mapa de calor con datos de ventas por estado y año.](/tableau/current/es-es/public/desktop/es-es/Img/quicktablecalc2.png)

### Aplicar el cálculo de tabla rápido

1. En la tarjeta Marcas, haga clic con el botón derecho en SUM(Ganancias) y seleccione Cálculo de tabla rápido > Promedio móvil.
    
    **Nota:** Solo puede realizar cálculos de tabla rápidos en medidas de la vista.
    
    Un símbolo delta aparece en el campo para indicar que se está aplicando un cálculo de tabla rápido en él. Los colores en la visualización se actualizan para mostrar el promedio móvil de ganancias a lo largo de los años.

![Cálculo de tabla rápido.](/tableau/current/es-es/public/desktop/es-es/Img/quicktablecalc3.gif)

### (Opcional) Personalizar el cálculo de tabla rápido

1. En la tarjeta Marcas, haga clic con el botón derecho en Sum(Ganancias) y seleccione Editar cálculo de tabla.
2. En el cuadro de diálogo que se abre, puede configurar las siguientes opciones:

- El tipo de cálculo
- Cómo agregar los valores
- Cómo efectuar el cálculo (direccionamiento y creación de divisiones en el cálculo)

Para obtener más información sobre estas opciones, consulte [Tipos de cálculo de tabla](https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations_definebasic_runningtotal.htm) y [Conceptos básicos: direccionamiento y creación de divisiones](https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations.htm#Basics).

La visualización se actualiza cuando realiza cambios en el cálculo. Se utiliza el resaltado y la numeración para mostrar cómo se está realizando el cálculo. Por ejemplo, en la siguiente imagen, el cálculo se efectúa para cada estado en toda la tabla.

![Cuadro de diálogo de cálculo de tabla.](/tableau/current/es-es/public/desktop/es-es/Img/quicktablecalc4.png)

Si se modifica esta configuración, la visualización y el resaltado se actualizarán para indicar el cambio.

![Cuadro de diálogo de cálculo de tabla.](/tableau/current/es-es/public/desktop/es-es/Img/quicktablecalc5.png)

## Consulte también

[Comprender los cálculos: cálculos de tabla](https://help.tableau.com/current/public/desktop/es-es/calculations_calculatedfields_understand_types.htm#Table)

[Transformar valores con cálculos de tablas](https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations.htm)

[Personalizar cálculos de tablas](https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations_custom.htm)