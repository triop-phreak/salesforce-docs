---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c79edb5e2931b9e2c0f737446fd80e84faff937cc5269c0157da2986be06e9ca
title: Crear filtros de corte
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/filtering_calculation.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/filtering_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6887b2d3baad9e856d885d45b5e158a0e58b0358ba6a79cfaf26eb6fe22b8be6
description: Create slicing filters for multidimensional data sources in Tableau.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear filtros de corte

Los filtros de segmentación, también conocidos como filtros de cálculo o segmentadores, son filtros de dimensión que se comportan de manera distinta para las fuentes de datos multidimensionales que para las fuentes de datos relacionales.

En Tableau, las fuentes de datos multidimensionales solo son compatibles con Windows.

Un filtro de segmentación existe cuando:

- La dimensión que se coloca en el estante Filtros no se encuentra en ningún otro estante de la vista.
- El filtro se ha definido para incluir varios valores. Por ejemplo:
    
    ![Cuadro de diálogo de filtro de cálculo con la pestaña General seleccionada y las categorías de muebles y suministros de oficina seleccionadas de la lista de categorías.](/tableau/current/es-es/pro/desktop/es-es/Img/caclfilter_1.png)

Para fuentes de datos relacionales, no hay nada que tener en cuenta sobre un filtro de segmentación. Tableau recalcula los valores para cada medida en la vista utilizando las agregaciones configuradas.

Pero debido a que las fuentes de datos multidimensionales contienen datos que se agregan en la fuente de datos, no se puede definir ninguna agregación para la "segmentación" que el filtro de dimensión corta mediante los valores de medidas individuales. Por tanto, Tableau realiza una suma. Debido a que se definen varios valores, el resultado es la suma de un grupo de sumas.

Por ejemplo, considere la vista siguiente, en la que se muestran las ganancias por región y estado.

![Un gráfico de barras que muestra las ganancias por estado y región.](/tableau/current/es-es/pro/desktop/es-es/Img/hve_calcfilter1.png)

Un filtro de segmentación que incluye los miembros T3 y T4 de la dimensión Trimestre se aplica después a los datos.

![Un menú de filtro para una hoja de cálculo que muestra las opciones "General", "Condición", "Superior", "Todos", "0", "1", "Trimestre 1", "Trimestre 2", "Trimestre 3" y "Trimestre 4".](/tableau/current/es-es/pro/desktop/es-es/Img/hve_calcfilter2.png)

En la vista resultante, las ganancias para Oregon en la región West son 2567. Este número se calculó sumando los valores de datos para T3 y T4.

![Un gráfico de barras que muestra las ganancias por estado, con las mayores ganancias en el oeste de Oregón.](/tableau/current/es-es/pro/desktop/es-es/Img/hve_calcfilter3.png)

El símbolo de suma (Σ) que se muestra en el estante Filtros de la vista de arriba indica que se trata de un filtro de segmentación. Si la agregación original para un campo es no aditiva (por ejemplo, Conteo definido), los valores que se muestran después de aplicar un filtro de segmentación pueden resultar inesperados.