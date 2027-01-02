---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d9159e57b43b388613e2f0022d23291a19193796db19da6a0e5d13103037e26
title: "Ejemplo: añadir un parámetro a una vista de mapa"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/parameters_ex1parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/parameters_ex1parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fde0c764fddb525533cd4e33d1f1437355ff23d27aec2c796841f090a5674515
description: "example: add a parameter to a map view to set a birth rate threshold."
products:
  - Tableau Desktop
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Ejemplo: añadir un parámetro a una vista de mapa

En este ejemplo se usa la fuente de datos de ejemplo Indicadores Mundiales para mostrar lo siguiente:

- Cómo crear una vista de mapa en la que se muestre la tasa de natalidad de cada país del mundo.
- Cómo crear un campo calculado que diferencie entre países/regiones con una tasa de natalidad baja de los que la tienen alta.
- Cómo crear y mostrar un parámetro de modo que los usuarios puedan establecer el umbral que determine las tasas de natalidad alta y baja.

## Crear una vista de mapa

1. En el panel Datos, haga doble clic en Latitud y, a continuación, en Longitud.
    
    Tableau coloca la Longitud en Columnas, la Latitud en Filas y muestra un mapa del mundo.
2. Arrastre la dimensión Año al estante Filtros.
3. En el cuadro de diálogo Filtrar campo \[año\], seleccione Años y haga clic en Siguiente:
    
    ![Un cuadro de diálogo de campo de filtro con una lista de opciones para filtrar datos por año.](/tableau/current/es-es/public/desktop/es-es/Img/parameter_example1.png)
4. En el cuadro de diálogo Filtrar \[año de año\], seleccione 2012 y haga clic en Aceptar:
    
    ![Un cuadro de diálogo de filtro con casillas de verificación para seleccionar años del 2002 al 2012.](/tableau/current/es-es/public/desktop/es-es/Img/parameter_example2.png)
5. Arrastre la dimensión País al estante Detalles.
6. Establezca el tipo Marcas como Mapa:
    
    ![Menú desplegable en la tarjeta Marcas ampliado para mostrar varias opciones de tipo de gráfico, con el mapa seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/filled_pie1.png)
7. Arrastre la medida Tasa de natalidad a Etiqueta.

Así tiene un mapa en el que se muestran tasas de natalidad para países/regiones de todo el mundo:

![Un mapa del mundo con etiquetas de porcentaje.](/tableau/current/es-es/public/desktop/es-es/Img/parameter_example4.png)

Puede hacer zoom en el mapa o situar encima el cursor para ver una descripción emergente de cualquier país.

## Crear un campo calculado para establecer un umbral

El paso siguiente es diferenciar entre una tasa alta y una baja.

1. En el menú superior, seleccione Análisis > Crear campo calculado.
2. Asígnele el nombre `High Birth Rate` y escriba o copie este cálculo al campo de fórmula:
    
    `IF ([Birth Rate]) >= 0.014 THEN "High" ELSE "Low" END`
    
    El valor 0,014 equivale a 1,4 %. El intervalo de valores reales que podemos ver en el mapa va de menos del 1 % a casi el 5 %.
    
    Al hacer clic en Aceptar para aplicar y guardar el cálculo, Tableau lo categoriza como una dimensión.
3. Arrastre Tasa de natalidad alta al estante Color.
    
    Ahora en el mapa se muestran los países/regiones con una tasa de natalidad baja en un color, y en otro los países/regiones con una tasa de natalidad alta:
    
    ![Un mapa que ilustra las variaciones globales en las tasas de natalidad.](/tableau/current/es-es/public/desktop/es-es/Img/parameter_example6.png)
    
    Pero la definición de tasa de natalidad alta como cualquier valor igual o superior a 1,4 % es arbitraria: ese valor se ha elegido porque divide los países/regiones en partes iguales.
    
    En su lugar, puede dejar que los usuarios definan ese umbral, o bien proporcionarles un control que pueden usar para ver cómo se cambia el mapa al cambiar el umbral. Para ello, tiene que crear un parámetro.
    
    ## Crear un parámetro

1. Haga clic con el botón derecho (Control-clic en un Mac) en el panel Datos y seleccione Crear > Parámetro.
    
    **Nota:** Si ha hecho clic en un campo del panel Datos, es posible que haya campos rellenados. Puede cambiarlos según sus necesidades.
2. En el cuadro de diálogo Crear parámetro, asigne el nombre `Set Birth Rate` al parámetro nuevo y configúrelo como se muestra:
    
    ![Un panel de edición de parámetros con opciones para nombrar el parámetro y establecer propiedades y rango de valores.](/tableau/current/es-es/public/desktop/es-es/Img/parameter_example7.png)
    
    Para obtener información sobre los campos del cuadro de diálogo Crear parámetro, consulte [Crear parámetros](https://help.tableau.com/current/public/desktop/es-es/parameters_create.htm).
    
    Puesto que el Tipo de datos es Flotante, el control de parámetro, cuando se muestra en el siguiente procedimiento, tiene forma de barra deslizante. Esto se debe a que los valores de punto flotantes son continuos: hay un número infinito de valores posibles.
    
    El Valor actual establece el valor predeterminado del parámetro: 0,019 es 1,9 %. La sección Intervalo de valores establece los valores mínimo y máximo y el tamaño del escalón (es decir, la cantidad mínima que provoca un cambio en el valor).
3. Haga clic en Aceptar.

## Crear y mostrar el control de parámetro

Ahora tiene que conectar el parámetro al campo Tasa de natalidad alta.

1. Haga clic con el botón derecho en Tasa de natalidad alta en el panel Datos y seleccione Editar.
2. Cambie el valor 0,014 codificado que hay en la definición del campo por el nombre del parámetro:
    
    `IF ([Birth Rate]) >= [Set Birth Rate] THEN "High" ELSE "Low" END`
    
    A continuación, haga clic en Aceptar.
3. Haga clic con el botón derecho en el parámetro Establecer tasa de natalidad del panel Datos y seleccione Mostrar control de parámetro.

De manera predeterminada, el control de parámetro se muestra a la derecha. Ahora usted y los usuarios de la vista pueden aumentar o reducir este valor en incrementos para ver cómo la modificación de la definición de "tasa de natalidad alta" afecta al mapa.

![Un mapa que ilustra las variaciones globales en las tasas de natalidad con un cuadro de parámetros que permite al usuario ver las marcas en un determinado nivel.](/tableau/current/es-es/public/desktop/es-es/Img/parameter_example8.png)