---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d526ccb5f4ee505ecba2f28d69980fa9112a24445fed33f5118f61de4b733144
title: "Inicio rápido: Gráficos de combinación"
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/public/desktop/qs_combo_charts.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/es-es/qs_combo_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bfe0e8ac3c5d0dd117c043689ab0848c7cb5b5f2cf750c4979ca610622650199
description: "Quick start: build a combination chart using multiple mark types."
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear un gráfico de combinación

Los gráficos de combinación son vistas que utilizan varios tipos de marca en la misma visualización. Por ejemplo, puede mostrar la suma de ganancias en forma de barras con una línea que cruza las barras que muestra la suma de ventas. También puede usar un gráfico de combinación para mostrar varios niveles de detalle en la misma vista. Por ejemplo, puede tener un gráfico de líneas con líneas individuales en el que se muestra el promedio de ventas a lo largo del tiempo para cada segmento de cliente y luego puede tener otra línea que muestre el promedio combinado en todos los segmentos de clientes.

Para crear un gráfico de combinación, siga los pasos que se indican a continuación.

1. Conéctese a la fuente de datos Muestra - Supertienda (si es necesario, puede descargarla desde la página de datos de muestra de Tableau Public).
2. Vaya a una nueva hoja de trabajo.
3. Desde el panel **Datos**, arrastre Fecha de pedido al estante Columnas.
4. En el estante Columnas, haga clic con el botón derecho en YEAR(Order Date) y seleccione Mes.
    
    ![Menú de filtro con la opción Mes seleccionada y resaltada.](/tableau/next/es-es/public/desktop/es-es/Img/area_charts1.2.png)
5. Desde el panel **Datos**, arrastre Ventas al estante Filas.
6. Desde el panel **Datos**, arrastre Ganancias al estante Filas y colóquelo a la derecha de SUM(Sales).
7. En el estante Filas, haga clic con el botón derecho en SUM(Profit) y seleccione Eje doble.
    
    ![Un gráfico de líneas con el menú contextual expandido y la opción de eje doble seleccionada.](/tableau/next/es-es/public/desktop/es-es/Img/combo_chart3.png)
    
    La vista se actualiza. Nombres de medidas se añade a Color en la tarjeta Marcas para diferenciar las líneas.
    
    ![Una visualización de un gráfico de líneas que muestra las ganancias y las ventas por mes, con las ganancias mostradas en azul y las ventas en naranja.](/tableau/next/es-es/public/desktop/es-es/Img/combo_chart2.png)
    
    **Nota:** Algunas marcas se pueden ocultar detrás de otras. Para mover las marcas hacia adelante o hacia atrás, haga clic con el botón derecho en uno de los ejes en la visualización y seleccione Mover marcas atrás o Mover marcas adelante.
8. En la tarjeta Marcas SUM(Profit), haga clic en la lista desplegable Tipo de marca y seleccione Barra.
    
    ![Marca la tarjeta con la marca de Suma de Ganancias seleccionada y un menú desplegable expandido con la opción de gráfico de barras seleccionada.](/tableau/next/es-es/public/desktop/es-es/Img/combo_chart4.png)
9. En la visualización, haga clic con el botón derecho en el eje Ganancias y seleccione Sincronizar eje.
    
    ![Gráfico de barras con el menú contextual expandido y la opción de sincronizar ejes seleccionada.](/tableau/next/es-es/public/desktop/es-es/Img/combo_chart5.png)
    
    La vista se actualizará y será similar a la siguiente:
    
    ![Una visualización que muestra las ganancias y las ventas por mes, con las ganancias mostradas en barras azules y las ventas en una línea naranja.](/tableau/next/es-es/public/desktop/es-es/Img/combo_chart6.png)