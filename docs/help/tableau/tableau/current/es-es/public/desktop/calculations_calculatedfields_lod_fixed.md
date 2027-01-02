---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 79d0fc64338646825da5176c149fe1b41b2e578e2ff124b18ac1fa23939ca945
title: Expresiones de nivel de detalle FIXED
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/calculations_calculatedfields_lod_fixed.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/calculations_calculatedfields_lod_fixed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e6d8ff08be42adb6905af240fcd3c2a063172e02601f53e8fd9ad2805071731
description: Use FIXED LOD expressions to compute values from specified dimensions, ignoring the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Expresiones de nivel de detalle FIXED

Las expresiones de nivel de detalle FIXED calculan un valor usando las dimensiones especificadas sin referencia a las dimensiones de la vista.

Los ejemplos siguientes se pueden volver a crear usando la fuente de datos Muestra - Supertienda.

## Ejemplo 1

En la siguiente vista se muestra el intervalo entre la fecha de primera compra de un cliente y cualquier compra posterior:

![Un gráfico de líneas que muestra las ventas promedio a lo largo del tiempo, con un cuadro de texto que apunta a un punto distinto en el gráfico de líneas que dice: "los primeros clientes tienden a realizar compras iniciales más grandes y continúan comprando más".](/tableau/current/es-es/public/desktop/es-es/Img/calculations_lod_fixed_ex1_758x524.png)

### Paso a paso

A continuación se indica cómo crear la vista anterior con la fuente de datos Muestra - Supertienda, suministrada con Tableau Desktop.

1. Cree dos campos calculados: una expresión de nivel de detalle fijo (FIXED) y una resta de fecha.
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Nombre</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Fórmula</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Fecha de primera compra</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">{FIXED [Customer Name] : MIN([Order Date])}</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Días transcurridos desde la primera compra</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">DATETRUNC('day', [Order Date])-DATETRUNC('day', [First Purchase Date])</td></tr></tbody></table>
2. Arrastre Días transcurridos desde la primera compra desde el área Medidas del panel Datos hasta el área Dimensiones.
    
    Como este campo calculado contiene una operación de resta, el resultado es un número y, por esto, Tableau lo asigna a la categoría de medidas. No obstante, lo utilizará como una dimensión.
3. Arrastre Días transcurridos desde la primera compra a Columnas.
4. Haga clic en Días transcurridos desde la primera compra, en Columnas, y seleccione Continuo.
5. Arrastre Ventas a Filas.
6. Cambie la agregación de Ventas en Filas de SUM a AVG.
7. Añada un cálculo de tablas rápido a Ventas en Filas: total acumulado.
8. Arrastre Fecha de primera compra a Color.
9. Haga clic en + en el campo YEAR(Fecha de primera compra), en Color, para añadir el siguiente nivel en la jerarquía de fechas: QUARTER(Fecha de primera compra).
    
    ![Se pasa el cursor sobre un óvalo en la tarjeta Marcas, revelando una descripción emergente que dice: "año de la primera fecha de compra".](/tableau/current/es-es/public/desktop/es-es/Img/calculations_lod_fixed_ex1b.png)
10. Tableau no colocará automáticamente dos campos en Color, pero puede hacerlo haciendo clic en el icono situado a la izquierda del campo QUARTER(Fecha de primera compra) y seleccionando Color:
    
    ![Un menú desplegable junto a un óvalo en la tarjeta Marcas se expande, revelando varias opciones, entre las que se puede seleccionar el Color.](/tableau/current/es-es/public/desktop/es-es/Img/calculations_lod_fixed_ex1c.png)
11. Arrastre la leyenda Color hasta el lado izquierdo de la vista, debajo de la tarjeta Marcas.
    
    Ahora la vista debería tener el aspecto siguiente:
    
    ![Un gráfico de líneas que muestra las ventas promedio acumuladas por trimestre de 2013 a 2016.](/tableau/current/es-es/public/desktop/es-es/Img/calculations_lod_fixed_ex1d.png)

La visualización aporta datos a medida que interactúa con ella. Seleccione trimestres concretos en la leyenda de color de la izquierda para ver cómo compraron los clientes en determinados trimestres y cómo siguieron gastando en los trimestres posteriores. Observe que los clientes logrados en la fase inicial (2013) suelen gastar a un mayor ritmo, incluso teniendo en cuenta el hecho de que han tenido más tiempo para ello, por lo que las líneas azules (para 2013) están más arriba en el eje X que el resto de las líneas. Si hubiera utilizado un valor de fecha estándar en el eje Y, la vista habría sido más fácil de crear, aunque no todas las líneas empezarían en las mismas coordenadas, por lo que resultaría más complicado comparar los índices de compra.

También puede arrastrar YEAR(Fecha de primera compra) o QUARTER(Fecha de primera compra) a Color para ver las tendencias anuales o de temporada de una forma más clara.

## Ejemplo 2

La siguiente expresión de nivel de detalle FIXED calcula la suma de las ventas por región:

`{FIXED [Region] : SUM([Sales])}`

Luego, esta expresión de nivel de detalle, llamada \[Ventas por región\], se coloca en Texto para mostrar las ventas totales por región:

![Una tabla que muestra la suma de las ventas por estado de EE. UU., organizada por región.](/tableau/current/es-es/public/desktop/es-es/Img/calculations_lod_fixed_states.png)

El nivel de detalle de vista es \[**Región**\] más \[**Estado**\], pero como las expresiones de nivel de detalle FIXED no tienen en cuenta el nivel de detalle de vista, el cálculo solo usa la dimensión \[**Región**\], de modo que los valores para los estados individuales en cada región son idénticos. Consulte [Expresiones de nivel de detalle y agregación](https://help.tableau.com/current/public/desktop/es-es/calculations_calculatedfields_lod_replication.htm) para entender por qué esto es así.

Si se hubiera usado en la expresión de nivel de detalle la palabra clave INCLUDE en lugar de FIXED, los valores serían distintos para cada estado porque Tableau agregaría la dimensión en la expresión (\[Región\]) con las dimensiones adicionales en la vista (\[Estado\]) al determinar los valores para esa expresión. El resultado sería:

![Una tabla que muestra las poblaciones de los estados por región.](/tableau/current/es-es/public/desktop/es-es/Img/calculations_fixed_states_include.png)