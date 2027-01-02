---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed46e4e03fb646582c12a4e7c0f735b33888c52866a178b2ead1b78199d2efb6
title: Crear mapas que muestren datos de proporción o agregados en Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/maps_howto_choropleth.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/maps_howto_choropleth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6636b42cc7a0ff97f4d1010e73e8e6fe981f39f4c7cb5db8aa910bf5f6594f9e
description: Create choropleth (filled) maps that show ratio or aggregated data in Tableau.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear mapas que muestren datos de proporción o agregados en Tableau

En Tableau Desktop puede crear mapas que muestren datos de proporción o agregados de forma similar al ejemplo siguiente. Estos tipos de mapas se llaman mapas de coropletas o rellenos.

Los mapas de coropletas son perfectos para mostrar datos de proporción o datos agregados de polígonos. Estos polígonos pueden ser condados, regiones, estados o cualquier área o región que pueda geocodificarse en Tableau. Incluso pueden ser territorios personalizados creados en Tableau. Para obtener más información, consulte [Crear territorios en un mapa](https://help.tableau.com/current/pro/desktop/es-es/maps_custom_territories.htm).

![mapa de coropletas](/tableau/current/es-es/pro/desktop/es-es/Img/choropleth_maps1.png)

Nota: Cuando use datos agregados, tenga cuidado al usar recuentos. Los recuentos suelen estar relacionados con el tamaño o la población de las regiones. Por ejemplo, es probable que tenga un mayor recuento de ventas en regiones con un mayor número de personas.

En este tema se muestra un ejemplo de cómo crear un mapa de coropletas. Siga el ejemplo de este tema para obtener información sobre cómo configurar la fuente de datos y crear la vista para un mapa de coropletas.

## Su fuente de datos

Para crear un mapa de coropletas, la fuente de datos debe incluir los siguientes tipos de información:

- Valores cuantitativos o cualitativos.
- Nombres de ubicación (si Tableau los reconoce) o polígonos personalizados. Para obtener más información, consulte [Crear mapas de Tableau a partir de archivos espaciales](https://help.tableau.com/current/pro/desktop/es-es/maps_shapefiles.htm).

La tabla siguiente es un fragmento de la fuente de datos countyObesity + (Obesity\_State\_County) incluida en el [Libro de trabajo de ejemplo Crear mapas de coropletas en Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateChoroplethMapsinTableauExampleWorkbook/County_Obesity_Map) de Tableau Public. Contiene columnas para el estado, el condado y el porcentaje de obesidad en 2012.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>State</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Provincia/Municipio/Condado</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Obesity Percent - 2012</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Autauga County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">30.9000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Baldwin County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">26.7000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Barbour County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40.8000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bibb County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40.1000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Blount County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32.4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bullock County</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">44.5000</td></tr></tbody></table>

## Bloques de diseño de mapas básicos:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Estante Columnas</b>:</td><td><i>Longitud</i> (medida continua, rol geográfico de longitud asignado)</td></tr><tr><td><b>Estante Filas</b>:</td><td><i>Latitud</i> (medida continua, rol geográfico de latitud asignado)</td></tr><tr><td><b>Detalle</b>:</td><td>Una o varias <i>unidades geográficas</i> (dimensiones con roles geográficos asignados)</td></tr><tr><td><b>Color</b>:</td><td><i>Medida</i> o <i>dimensión</i></td></tr><tr><td><b>Tipo de marca</b>:</td><td><i>Automático</i> o <i>Mapa</i></td></tr></tbody></table>

## Crear la vista de mapa

Para poner en práctica este ejemplo, descargue el [Libro de trabajo de ejemplo Crear mapas de coropletas en Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateChoroplethMapsinTableauExampleWorkbook/County_Obesity_Map) de Tableau Public y ábralo en Tableau Desktop.

1. Abra una nueva hoja de trabajo.
2. En el panel **Datos**, en la carpeta State, County, haga doble clic en **State**.
    
    El estado se añade a la sección Detalle de la tarjeta Marcas y la latitud y la longitud se añaden a los estantes Columnas y Filas. Para cada estado de la fuente de datos, se crea una vista de mapa con un punto de datos.
3. En la vista de mapa, seleccione los puntos de datos **Alaska** y **Hawaii**, y después haga clic en Excluir en la descripción emergente que se muestra.  
      
    ![Un primer plano de un punto de datos en un mapa coroplético de los Estados Unidos para el estado de Alaska, con las opciones Mantener solamente o Excluir mostradas.](/tableau/current/es-es/pro/desktop/es-es/Img/choropleth_maps2.png)
4. En la tarjeta Marcas, haga clic en el icono de más del campo **State** para profundizar al nivel de detalle County.
    
    Una vez hecho esto, la fuente de datos contiene un punto de datos para cada condado.
5. En el panel Datos, en la carpeta countyObesity$, arrastre **Percent 2012** a Color en la tarjeta Marcas.
    
    La vista de mapa cambia a un tipo de marcas de mapa relleno y los polígonos quedan coloreados en verde. Tenga en cuenta que la agregación predeterminada para la medida Percent-2012 es SUM.  
      
    ![Un mapa coroplético de los Estados Unidos con condados sombreados por un porcentaje del valor suma.](/tableau/current/es-es/pro/desktop/es-es/Img/choropleth_maps3.png)
6. En la tarjeta Marcas, haga clic con el botón derecho en el campo **Percent-2012** y seleccione Atributo.
    
    Dado que los datos de este campo ya son un porcentaje, no tiene sentido agregarlo en una suma.
7. En la tarjeta Marcas, haga clic en Color y seleccione Editar colores.  
      
    ![Tarjeta de marcas con configuraciones de color, tamaño, etiqueta y efectos para las marcas.](/tableau/current/es-es/pro/desktop/es-es/Img/choropleth_maps4.png)
8. En el cuadro de diálogo Editar colores, haga clic en el menú desplegable de colores, seleccione Naranja y después haga clic en Aceptar.
9. En la tarjeta Marcas, haga clic en Color, vaya a Efectos y, en la flecha desplegable **Límite**, seleccione Ninguno.  
      
    ![Tarjeta Marcas con las opciones de color del borde que se muestran.](/tableau/current/es-es/pro/desktop/es-es/Img/choropleth_maps5.png)

El mapa de coropletas ya está terminado. Hay un porcentaje de obesidad para cada polígono (condado) de la vista de mapa.  
![Un mapa coroplético de los Estados Unidos con condados sombreados por un porcentaje del valor del atributo.](/tableau/current/es-es/pro/desktop/es-es/Img/choropleth_maps6.png)

### Agregar contexto espacial adicional

Puede agregar contexto espacial adicional, como límites estatales, agregando otra capa a su mapa.

1. Desde el panel Datos, arrastre State a la hoja de trabajo y suéltelo en Agregar una capa de marcas.  
      
    ![La dimensión Estado colocada en Agregar una capa de marcas.](/tableau/current/es-es/pro/desktop/es-es/Img/maps_choropleth_layer.png)  
    Ahora puede ver dos capas en su tarjeta Marcas: State y Country.
2. En la capa State de su tarjeta Marcas, establezca el tipo de marca en Mapa.
3. Haga clic en Color y luego arrastre el porcentaje de opacidad del 80 % al 0 %.  
      
    ![Mapa coroplético de los Estados Unidos.](/tableau/current/es-es/pro/desktop/es-es/Img/maps_choropleth_layer_color.png)

Su mapa se actualiza para mostrar los límites estatales para un contexto adicional sobre los datos del condado.

### Nota sobre la distribución de color

La distribución que especifique para el color de los polígonos tiene un gran impacto en la interpretación de los datos por parte de los usuarios. Por ejemplo, en el mapa creado en la sección [Crear la vista de mapa](#Build) se ha usado la distribución de color predeterminada de Tableau. El color se ha distribuido de forma uniforme en todos los valores. La vista de mapa tiene este aspecto:  
  
![Un mapa coroplético de Estados Unidos.](/tableau/current/es-es/pro/desktop/es-es/Img/choropleth_maps8.png)  

Sin embargo, si decide distribuir los valores en cinco colores (color escalonado en Tableau), el aspecto del mapa podría ser este:  
  
![Un mapa coroplético de Estados Unidos.](/tableau/current/es-es/pro/desktop/es-es/Img/choropleth_maps8.png)  

O es posible que quiera ver cuartiles. Si usa percentiles en sus datos y luego usa colores escalonados para cuatro pasos, cada paso tendrá el 25 % de los datos y podría verse así:  
  
![Un mapa coroplético de Estados Unidos.](/tableau/current/es-es/pro/desktop/es-es/Img/choropleth_maps9.png)  

Observe que al usar los cuartiles las altas tasas de obesidad del sur son más visibles.

La distribución de color que elija dependerá de la información que intente mostrar.

Por ejemplo, si quiere mostrar que las tasas de obesidad son superiores en el sur, puede elegir el ejemplo con cuartiles. Sin embargo, si quiere mostrar que las tasas de obesidad son altas en los Estados Unidos en general, puede elegir el primer ejemplo, con el color distribuido uniformemente. Ninguno de los dos es correcto o incorrecto: simplemente cuentan historias distintas.

### Nota sobre el nivel de detalle

El nivel de detalle que especifique en un mapa de coropletas determina los patrones que quiere ver en los datos. Si quiere ver un patrón simplificado, considere la opción de efectuar la agregación en un nivel de detalle superior de la jerarquía. En cambio, si quiere analizar los datos más en profundidad para detectar tendencias más pequeñas, considere la opción de efectuar la agregación en un nivel de detalle inferior de la jerarquía.

Por ejemplo, la vista de mapa que ha creado en la sección [Crear la vista de mapa](#Build) se ha agregado en el nivel de detalle County, que es el más bajo de la fuente de datos. Si es apropiado para su conjunto de datos, puede agregar a un mayor nivel de detalle, como el estado.

## Consulte también:

[Conceptos de la creación de mapas en Tableau](https://help.tableau.com/current/pro/desktop/es-es/maps_build.htm)

[Asignar funciones geográficas](https://help.tableau.com/current/pro/desktop/es-es/maps_geographicroles.htm)

[Crear mapas que muestren valores cuantitativos en Tableau](https://help.tableau.com/current/pro/desktop/es-es/maps_howto_symbol.htm)

[Crear territorios en un mapa](https://help.tableau.com/current/pro/desktop/es-es/maps_custom_territories.htm)