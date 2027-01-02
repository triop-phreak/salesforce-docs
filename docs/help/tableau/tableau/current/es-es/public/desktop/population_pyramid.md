---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd01809608d26f941cf618d7c2552749007676c467cd206629ad50d1240a09f4
title: Crear una pirámide de población
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/population_pyramid.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/population_pyramid.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 136a7279ae722cda4228948497078610c2a055625cb9c0d0506092b5c7c39bee
description: Create a population pyramid to show distribution of age groups in a population.
products:
  - Tableau Desktop
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Crear una pirámide de población

Una pirámide de población, también conocida como diagrama de estructura de edad, permite mostrar la distribución de varios grupos de edad dentro de una población.

Una distribución habitual en este tipo de visualización es la separación de poblaciones masculinas y femeninas por edad. Para crear una pirámide poblacional con Tableau, en primer lugar separe la población (medida) en dos grupos, hombres y mujeres, y luego cree "agrupaciones" para los grupos de edad que desee representar en la pirámide poblacional.

Por ejemplo, suponga que trabaja con una tabla de United States Census Bureau que contiene datos de población, sexo y edad.

Para crear una agrupación y dividir una medida en dos grupos.

1. Descargue y abra el siguiente libro de trabajo de Tableau Public.
    1. Vaya a [https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateaPopulationPyramid/Sheet1](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateaPopulationPyramid/Sheet1).
    2. Haga clic en Descargar libro de trabajo en la esquina superior derecha y, a continuación, abra el libro de trabajo.
2. Seleccione Hoja de trabajo > Borrar > Hoja.
3. En el panel Datos, haga clic con el botón derecho en el campo **Edad** y seleccione Crear > Agrupaciones.
4. En el cuadro de diálogo Crear agrupaciones, escriba un tamaño de agrupación según los grupos de edades en los que esté interesado y, a continuación, haga clic en Aceptar.
    
    En este ejemplo, el tamaño de la agrupación es 10. Esto quiere decir que las cohortes de edad se definen con incrementos de 10 años.
    
    ![Cuadro de diálogo Editar contenedores para agregar un nuevo nombre de campo y especificar el tamaño de los contenedores.](/tableau/current/es-es/public/desktop/es-es/Img/pop_pyra_bin.png)
5. Arrastre la agrupación que creó hasta el estante Filas.
    
    ![Una tabla con rangos de edad de 0 a 80.](/tableau/current/es-es/public/desktop/es-es/Img/pop_pyra_initial.png)
6. Seleccione Análisis > Crear un campo calculado y, a continuación, siga este procedimiento:
    
    - Escriba un nombre para el cálculo. Para este ejemplo, escriba **Población de hombres**.
    - Escriba una fórmula similar a la siguiente para aislar el constituyente de hombres de la población:
        
        `IF [Gender] = 1 THEN [ESTBASE2010] END`
        
        En este caso, los datos censales han definido el valor de Sexo para hombres como "1". El campo "ESTBASE2010" contiene valores de población estimados.
7. De forma similar al paso 5, seleccione Análisis > Crear un campo calculado y, a continuación, siga este procedimiento:
    
    - Escriba un nombre para el cálculo. Para este ejemplo, escriba **Población de mujeres**.
    - Escriba una fórmula similar a la siguiente para aislar el constituyente de mujeres de la población:
        
        `IF [Gender] = 2 THEN [ESTBASE2010] END`
        
        En este caso, los datos censales han definido el valor de Sexo para mujeres como "2". El campo "ESTBASE2010" contiene valores de población estimados.
8. Arrastre los campos calculados que creó hasta el estante Columnas y hasta el campo **Sexo** del estante Color.
    
    **Nota:** para cambiar las asignaciones de colores, haga clic en el estante Color y, a continuación, haga clic en Editar colores.
9. Haga clic con el botón derecho en el eje de Población de hombres, seleccione Editar eje, seleccione la casilla de verificación Invertido para invertir el orden de los valores que se muestran en el eje y, a continuación, haga clic en Aceptar.
    
    ![Un cuadro de diálogo para editar un eje, completo con opciones de rango, escala y títulos.](/tableau/current/es-es/public/desktop/es-es/Img/pop_pyra_axis.png)

Después de cambiar el orden de ordenamiento de la agrupación, la pirámide de población será similar a la siguiente:

![Gráfico de barras que ilustra la comparación de las poblaciones masculina y femenina por grupo de edad.](/tableau/current/es-es/public/desktop/es-es/Img/pop_pyra_final.png)