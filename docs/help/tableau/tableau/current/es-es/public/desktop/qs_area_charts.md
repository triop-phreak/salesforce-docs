---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c574ecab8d041201713f9623c82c4b669ebc577f46bb53593d927a77362d645e
title: "Inicio rápido: Gráficos de áreas"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/qs_area_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/qs_area_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47d7f2bf3af2db1aa87887abacf2b50cb410ccd2ea03cb790b8e312a52812af2
description: "Quick start: create an area chart to show accumulated totals over time."
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear un gráfico de área

Un gráfico de área es un gráfico de líneas en el que el área entre la línea y el eje aparece sombreada con un color. Estos gráficos normalmente se usan para representar los totales acumulados a lo largo del tiempo y son la forma convencional de visualizar líneas apiladas.

Los bloques de diseño básicos para un gráfico de área son los siguientes:

- **Tipo de marca**: Área
- **Estante Columnas**: Dimensión
- **Estante Filas**: Medida
- **Color**: Dimensión

Puede crear un gráfico de área con dimensiones discretas o continuas.

- Las dimensiones _continuas_ muestran los datos con un eje lineal y continuo. Estos gráficos son útiles para mostrar tendencias y cambios proporcionales, especialmente cuando los puntos de datos no están espaciados uniformemente.
- Las dimensiones _discretas_ muestran datos con encabezados categóricos discretos. Estos gráficos son útiles para mostrar datos incrementales, como los períodos fiscales.

Para obtener más información sobre los tipos de datos discretos y continuos, consulte [Dimensiones y medidas, azul y verde.](https://help.tableau.com/current/pro/desktop/es-es/datafields_typesandroles.htm)

Para crear un gráfico de área, siga estos pasos:

1. Conéctese a la fuente de datos **Muestra - Supertienda** (si es necesario, puede descargarla desde la [página de datos de muestra de Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Vaya a una nueva hoja de trabajo.
3. Desde el panel **Datos**, arrastre Fecha de pedido al estante Columnas.
4. En el estante Columnas, haga clic con el botón derecho en YEAR(Order Date) y seleccione Mes.
    
    ![Menú de filtro con la opción Mes seleccionada y resaltada.](/tableau/current/es-es/public/desktop/es-es/Img/area_charts1.2.png)
5. Desde el panel **Datos**, arrastre Cantidad al estante Filas.
6. Desde el panel **Datos**, arrastre Modo de envío hasta Color en la tarjeta Marcas.
7. En la tarjeta Marcas, haga clic en la lista desplegable Tipo de marca y seleccione Área.
    
    ![Tipos de gráficos de área que se muestran en el menú Marcas, con el tipo Área seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/area_charts2.png)

La visualización se convierte en lo siguiente:

![Un gráfico de áreas apiladas muestra la cantidad de pedidos a lo largo del tiempo, segmentado por el método de envío.](/tableau/current/es-es/public/desktop/es-es/Img/area_charts1.png)

Puede agregar formato a un gráfico de área. Por ejemplo, puede editar la leyenda de color y activar las etiquetas y los bordes de marcas. Para obtener más información, consulte [Dar formato en el nivel de la hoja de trabajo](https://help.tableau.com/current/public/desktop/es-es/formatting_worksheet.htm).

También puede usar las acciones de resaltado con gráficos de área. Por ejemplo, si selecciona un color en la leyenda o activa el resalto, se resaltará toda el área en lugar de solo la línea. Para obtener más información, consulte [Acciones de resaltado](https://help.tableau.com/current/public/desktop/es-es/actions_highlight.htm).