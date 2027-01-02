---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7621f93652bc409cc0494f26a666925141d780288446aad84d51ed5e973d94e3
title: Tipos de cálculo de tabla
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/calculations_tablecalculations_definebasic_runningtotal.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations_definebasic_runningtotal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 148551d35c8728dc756bea96f30e0787a12ec29444ac95e9cc5c2894470c4918
description: Reference of table calculation types like Difference From, Moving, and Percent of Total.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Tipos de cálculo de tabla

En este artículo se describen los tipos de cálculos de tabla que están disponibles en Tableau y cuándo se deben utilizar. En él se emplean ejemplos sencillos para mostrar cómo cada cálculo transforma los datos en una tabla. Para obtener más información sobre cómo crear y configurar cálculos de tabla, consulte [Crear un cálculo de tabla](https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations.htm#Create).

## Cálculo Diferencia desde

Un cálculo de tabla Diferencia desde calcula la diferencia entre el valor actual y otro valor de la tabla para cada marca de la visualización.

Con un cálculo Diferencia desde, Diferencia de porcentaje desde o Porcentaje desde, hay siempre dos valores que se deben tener en cuenta: el valor actual y el valor a partir del que se debe calcular la diferencia. En la mayoría de los casos, le interesará calcular la diferencia entre el valor actual y el valor anterior. Sin embargo, en algunos casos es posible que quiera hacer algo diferente.

Para especificar a partir de qué valor se debe calcular la diferencia:

1. Haga clic con el botón derecho en una medida de la vista y seleccione Añadir cálculo de tabla.
2. En el cuadro de diálogo Cálculo de tabla, en **Relativo a**, seleccione una de las opciones siguientes:
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Anterior</td><td>Calcula la diferencia entre el valor actual y el valor <i>anterior</i> en la división. Este es el valor predeterminado.</td></tr><tr><td>Siguiente</td><td>Calcula la diferencia entre el valor actual y el valor <i>siguiente</i> en la división.</td></tr><tr><td>Primero</td><td>Calcula la diferencia entre el valor actual y el <i>primer</i> valor en la división.</td></tr><tr><td>Último</td><td>Calcula la diferencia entre el valor actual y el <i>último</i> valor en la división.</td></tr></tbody></table>

  

### Ejemplo

Observe esta tabla de texto. En ella se muestran las ventas mensuales totales de cuatro años de una gran cadena comercial.

![Una tabla que muestra las cifras de ventas por mes y trimestre de 2022 a 2014.](/tableau/current/es-es/public/desktop/es-es/Img/calcs_table_types1.png)

Use un cálculo de tabla Diferencia desde para calcular cómo fluctúan mensualmente las ventas (cuánto aumentan o descienden) con los años.

![Una tabla que muestra las ventas por trimestre y mes. Se selecciona una fila y la ventana Cálculo de tabla muestra opciones para editar el tipo de cálculo y las especificaciones de cálculo.](/tableau/current/es-es/public/desktop/es-es/Img/calcs_table_type2.png)

Puede ver que en enero hubo una diferencia de 3944 $ entre las ventas de 2022 y 2023.

> [!TIP]
> 
> **Consejo**: al calcular el crecimiento año tras año, el primer año no tiene un año anterior con el cual compararse, de modo que la columna queda en blanco. Oculte la columna que no desee mostrar para mantener intacto el cálculo. Para obtener información detallada, consulte [Ocultar filas y columnas](https://help.tableau.com/current/public/desktop/es-es/buildmanual_shelves.htm#HideRowCol).  
>   
> ¿Por qué? Si filtró el primer año para que desaparezca de la vista, se elimina de los cálculos. Luego, el segundo año no tiene un año anterior con el cual compararse y se deja en blanco. Si en lugar de filtrar oculta la columna, el cálculo se mantiene intacto.

## Cálculo Mover

Para cada marca de la vista, un cálculo de tablas Cálculo móvil (o _corrido_) determina el valor de una marca en la vista realizando agregaciones en un número específico de valores alrededor del valor actual.

Por lo general, se usa un cálculo móvil para suavizar las fluctuaciones a corto plazo en los datos, para que pueda ver tendencias a largo plazo. Por ejemplo, en los datos de valores financieros hay tantas fluctuaciones cada día que es difícil ver las tendencias más importantes a través de todos los altibajos. Puede usar un cálculo para definir un rango de valores que resumir mediante una agregación de su preferencia.

#### Ejemplo

Observe esta tabla de texto. En ella se muestran las ventas mensuales totales de cuatro años de una gran cadena comercial.

![Una tabla que muestra las cifras de ventas por mes y trimestre de 2022 a 2014.](/tableau/current/es-es/public/desktop/es-es/Img/calcs_table_types1.png)

Use un cálculo Mover para ver la evolución de la tendencia de los totales de ventas con el tiempo. Para ello, puede transformar cada total mensual para obtener la media del total mensual y de los dos meses anteriores a lo largo del tiempo.

![Una tabla de texto y el menú de opciones de cálculo de tabla que muestra el cálculo usando Tabla (hacia abajo y luego a lo ancho)](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations_moving4.png)

Puede ver el promedio de ventas a lo largo del tiempo. Por ejemplo, el valor que aparece en el mes de diciembre de 2024 es el promedio de ventas de octubre, noviembre y diciembre de 2024. El valor que aparece en el mes de enero de 2025 es el promedio de ventas de noviembre y diciembre de 2025 y de enero de 2025.

### Añadir cálculo secundario

Con los cálculos de tablas Total acumulado y Cálculo móvil, puede transformar valores dos veces para obtener el resultado que desea (es decir, añadir un cálculo de tablas secundario sobre el cálculo de tablas principal). Por ejemplo, puede añadir un cálculo de tablas inicial para calcular el total acumulado de las ventas por mes en cada año individual y luego un cálculo secundario para calcular la diferencia porcentual interanual de cada mes de un año con respecto al siguiente.

Para ver un ejemplo en el que se muestre cómo crear un cálculo secundario, consulte [Cálculo Total acumulado](#Running).

## Cálculo Diferencia de porcentaje desde

Un cálculo de tabla Diferencia de porcentaje desde calcula la diferencia entre el valor actual y otro valor como porcentaje para cada marca de la visualización.

Con un cálculo Diferencia desde, Diferencia de porcentaje desde o Porcentaje desde, hay siempre dos valores que se deben tener en cuenta: el valor actual y el valor a partir del que se debe calcular la diferencia. En la mayoría de los casos, le interesará calcular la diferencia entre el valor actual y el valor anterior. Sin embargo, en algunos casos es posible que quiera hacer algo diferente.

Para especificar a partir de qué valor se debe calcular la diferencia:

1. Haga clic con el botón derecho en una medida de la vista y seleccione Añadir cálculo de tabla.
2. En el cuadro de diálogo Cálculo de tabla, en **Relativo a**, seleccione una de las opciones siguientes:
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Anterior</td><td>Calcula la diferencia entre el valor actual y el valor <i>anterior</i> en la división. Este es el valor predeterminado.</td></tr><tr><td>Siguiente</td><td>Calcula la diferencia entre el valor actual y el valor <i>siguiente</i> en la división.</td></tr><tr><td>Primero</td><td>Calcula la diferencia entre el valor actual y el <i>primer</i> valor en la división.</td></tr><tr><td>Último</td><td>Calcula la diferencia entre el valor actual y el <i>último</i> valor en la división.</td></tr></tbody></table>

  
  

#### Ejemplo

Observe esta tabla de texto. En ella se muestran las ventas mensuales totales de cuatro años de una gran cadena comercial.

![Una tabla que muestra las cifras de ventas por mes y trimestre de 2022 a 2014.](/tableau/current/es-es/public/desktop/es-es/Img/calcs_table_types1.png)

Use un cálculo de tabla Diferencia porcentual desde para calcular cómo fluctúan mensualmente las ventas (cuánto aumentan o descienden) con los años. Los valores se calculan como porcentajes.

![Una tabla de texto con una columna resaltada y el menú de opciones de cálculo de tabla que muestra el cálculo usando Tabla (abajo)](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations_pctdifffrom1.png)

En 2022, entre enero y febrero hubo una diferencia del -69 % en las ventas, mientras que entre febrero y marzo de hubo un aumento de las ventas de un 1160 %.

## Cálculo Porcentaje desde

Un cálculo de tabla Porcentaje desde calcula un valor en forma de porcentaje de otro valor (normalmente en forma de porcentaje del valor anterior de la tabla) para cada marca de la visualización.

Con un cálculo Diferencia desde, Diferencia de porcentaje desde o Porcentaje desde, hay siempre dos valores que se deben tener en cuenta: el valor actual y el valor a partir del que se debe calcular la diferencia. En la mayoría de los casos, le interesará calcular la diferencia entre el valor actual y el valor anterior. Sin embargo, en algunos casos es posible que quiera hacer algo diferente.

Para especificar a partir de qué valor se debe calcular la diferencia:

1. Haga clic con el botón derecho en una medida de la vista y seleccione Añadir cálculo de tabla.
2. En el cuadro de diálogo Cálculo de tabla, en **Relativo a**, seleccione una de las opciones siguientes:
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Anterior</td><td>Calcula la diferencia entre el valor actual y el valor <i>anterior</i> en la división. Este es el valor predeterminado.</td></tr><tr><td>Siguiente</td><td>Calcula la diferencia entre el valor actual y el valor <i>siguiente</i> en la división.</td></tr><tr><td>Primero</td><td>Calcula la diferencia entre el valor actual y el <i>primer</i> valor en la división.</td></tr><tr><td>Último</td><td>Calcula la diferencia entre el valor actual y el <i>último</i> valor en la división.</td></tr></tbody></table>

  
  

#### Ejemplo

Observe esta tabla de texto. En ella se muestran las ventas mensuales totales de cuatro años de una gran cadena comercial.

![Una tabla que muestra las cifras de ventas por mes y trimestre de 2022 a 2014.](/tableau/current/es-es/public/desktop/es-es/Img/calcs_table_types1.png)

Use un cálculo de tabla Porcentaje desde para calcular el porcentaje de un valor anterior.

![Una tabla de texto con una columna resaltada y el menú de opciones de cálculo de tabla que muestra el cálculo usando Tabla (abajo)](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations_pctfrom1.png)

Para 2022, febrero hizo el 31 % de las ventas en enero; marzo consiguió el 1,260 % de las ventas de febrero, y así sucesivamente.

## Cálculo Porcentaje del total

Para cada marca de la vista, un cálculo de tablas Porcentaje del total calcula un valor como porcentaje de todos los valores en la división actual.

#### Ejemplo

Observe esta tabla de texto. En ella se muestran las ventas mensuales totales de cuatro años de una gran cadena comercial.

![Una tabla que muestra las cifras de ventas por mes y trimestre de 2022 a 2014.](/tableau/current/es-es/public/desktop/es-es/Img/calcs_table_types1.png)

Utilice un cálculo de tabla Porcentaje del total para calcular el porcentaje de un importe total. Por ejemplo, qué parte de las ventas trimestrales provienen de cada mes mediante Panel (vertical). En 2022, enero representa el 19,11 % de las ventas realizadas en el primer trimestre.

![Una tabla de texto con la intersección de una fila y una columna resaltada y el menú de opciones de cálculo de tabla que muestra el cálculo mediante el panel (abajo)](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations_pctoftotal1.png)

Use Tabla (vertical) para calcular el porcentaje de las ventas totales conseguidas cada mes dentro de un año. Por ejemplo, observará que el mes de enero representa el 2,94 % de las ventas conseguidas en 2022.

![Una tabla de texto con una columna resaltada y el menú de opciones de cálculo de tabla que muestra el cálculo usando Tabla (abajo)](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations_pctoftotal2.png)

## Cálculo Percentil

Para cada marca de la vista, un cálculo de tablas Percentil calcula una calificación de percentil para cada valor en una división.

#### Ejemplo

Observe esta tabla de texto. En ella se muestran las ventas mensuales totales de cuatro años de una gran cadena comercial.

![Una tabla que muestra las cifras de ventas por mes y trimestre de 2022 a 2014.](/tableau/current/es-es/public/desktop/es-es/Img/calcs_table_types1.png)

Use un cálculo de tabla Percentil para clasificar en un año las ventas totales mensuales en forma de porcentaje, y no como una clasificación de número entero (por ejemplo, de 1 a 12).

![Una tabla de texto con una columna resaltada y el menú de opciones de cálculo de tabla que muestra el cálculo usando Tabla (abajo)](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations_percentile1.png)

Dado que en febrero de 2022 hubo muy pocas ventas si se compara con el total general, se clasifica como un 0,0 % (o el número 1 de 12). Este ejemplo es ascendente y, por lo tanto, se clasifica del valor menor al mayor. Las ventas de enero fueron algo mayores y se clasificaron como el 9,1 % (número 2 de 12 meses). Dado que noviembre fue el mes de 2022 en el que se hicieron más ventas, se clasifica como el 100 % (número 12 de 12).

### Descendente frente a Ascendente

El orden Ascendente ordena los valores del más bajo al más alto. El orden Descendente ordena los valores del más alto al más bajo.

## Cálculo Clasificación

Para cada marca de la vista, un cálculo de tablas Calificación computa una calificación jerárquica para cada valor en una división.

#### Ejemplo

Observe esta tabla de texto. En ella se muestran las ventas mensuales totales de cuatro años de una gran cadena comercial.

![Una tabla que muestra las cifras de ventas por mes y trimestre de 2022 a 2014.](/tableau/current/es-es/public/desktop/es-es/Img/calcs_table_types1.png)

Use un cálculo de tabla Clasificación para calcular una clasificación de todos los meses de un año.

![table\_calculations\_rank1.png](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations_rank1.png)

Dado que septiembre fue el mes de 2022 en el que se hicieron más ventas, se clasifica como el número 1. La clasificación se muestra en orden descendente, lo que significa que se ordena de mayor a menor. Por otro lado, como febrero de 2022 fue el mes en el que se consiguieron menos ventas, se clasifica como el número 12.

### Descendente frente a Ascendente

El orden Ascendente ordena los valores del más bajo al más alto. El orden Descendente ordena los valores del más alto al más bajo. Para un cálculo de tablas Calificación, el valor predeterminado es Descendente.

### Tipo de clasificación

Un problema de los cálculos Calificación es que puede haber más de una marca con el mismo valor. ¿Qué ocurriría si, por ejemplo, tanto Tablas en la región central como Aparatos en la región del sur tuvieran ventas exactamente de $36.729? Tableau le permite especificar cómo manejar tales casos incluyendo un campo adicional cuando Tipo de cálculo es Clasificación.

Las opciones se enumeran a continuación. La secuencia numérica muestra cómo la opción calificaría un conjunto de cuatro valores, en el que dos de ellos son idénticos:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 40%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 60%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Opción</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Resultado</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Competencia (1, 2, 2, 4)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Se asignan valores idénticos a clasificaciones distintas. El valor más alto se califica con el número 1 y los dos siguientes valores, que son idénticos, reciben simultáneamente el número 2. El último valor se clasifica con el número 4.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Competencia modificada (1, 3, 3, 4)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Se asignan valores idénticos a clasificaciones distintas. El valor más alto se clasifica con el número 1 y los dos siguientes valores, que son idénticos, reciben simultáneamente el número 3. El último valor se clasifica con el número 4.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Denso (1, 2, 2, 3)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Se asignan valores idénticos a clasificaciones distintas. El siguiente valor después de los valores duplicados se calcula como si los valores duplicados fueran un solo valor.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Único (1, 2, 3, 4)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los valores duplicados reciben calificaciones únicas, según la dirección hacia la cual se esté calculando la calificación.</td></tr></tbody></table>

## Cálculo Total acumulado

Para cada marca de la vista, un cálculo de tablas Total acumulado agrega valores de forma acumulativa en una división. Puede hacerlo sumando valores, calculando la media de valores o sustituyendo todos los valores con el valor real más bajo o más alto.

### Ejemplo de seguimiento

Observe esta tabla de texto. En ella se muestran las ventas mensuales totales de cuatro años de una gran cadena comercial.

![Una tabla que muestra las cifras de ventas por mes y trimestre de 2022 a 2014.](/tableau/current/es-es/public/desktop/es-es/Img/calcs_table_types1.png)

Quiere ver un total acumulado de las ventas de cada año, de modo que las ventas de cada mes se sumen a las ventas de todos los meses anteriores.

### Crear la vista básica

1. Conéctese a la fuente de datos Muestra— Supertienda.
2. Haga clic y arrastre el campo Order Date en el panel Datos hasta el estante Columnas.
    
    El nivel de fecha predeterminado es YEAR(Order Date).
3. Haga clic y arrastre el campo Order Date de nuevo para soltarlo ahora en el estante Filas.
4. Haga clic a la derecha del campo para abrir el menú contextual. A continuación, seleccione Trimestre.
    
    ![Menú contextual de un campo de fecha que muestra la parte discreta de la fecha del trimestre](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations_base2.png)
    
    Verá dos opciones con el nombre Trimestre. Elija la primera.
    
    Ahora en el campo aparece QUARTER(Order Date).
    
    **Nota**: Si está creando la vista en la Web, el menú tendrá un aspecto ligeramente diferente.
5. Haga clic y arrastre el campo Order Date por tercera vez y suéltelo en el estante Filas, a la derecha de QUARTER(Order Date).
6. Haga clic a la derecha del campo para abrir el menú contextual. Seleccione Mes (de nuevo, elija la primera de las dos opciones llamada Mes). Ahora el campo muestra MONTH(Order Date).
7. Arrastre Ventas del panel Datos y suéltelo en Texto, en la tarjeta Marcas.

Ahora puede ver la vista básica, que muestra las ventas en un periodo de cuatro años, por mes, trimestre y año.

### Añadir un cálculo de tabla Total acumulado a la vista básica

1. Haga clic en el campo SUM(Sales) en la tarjeta Marcas y seleccione Agregar cálculo de tablas...
2. En el cuadro de diálogo Cálculo de tablas, seleccione Total acumulado como el Tipo de cálculo.
3. Elija Tabla (vertical) en la lista Calcular usando.
    
    El resalto en la vista muestra cómo establece este valor de Calcular usando el alcance del cálculo:
    
    ![Una tabla de totales de pedidos mensuales con la columna de un año resaltada](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations_running1.png)
    
    Comparando los valores de la vista de texto original con los valores de esta vista, puede ver que el resultado es correcto. Los valores mensuales ascienden de forma constante. El valor de Diciembre (494.040) es el mismo valor que ve al mostrar los totales generales de columna (en el menú Análisis, seleccione Totales > Mostrar totales generales de columna).
4. Haga clic en la X en la esquina superior derecha del cuadro de diálogo Cálculos de tablas para cerrarlo.

### El total acumulado puede ser una agregación diferente

En un cálculo de tablas Total acumulado, Tableau puede actualizar valores de forma acumulativa empleando métodos de agregación diferentes de la suma. Elija una de las opciones de la lista desplegable que se encuentra bajo el campo Tipo de cálculo:

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><span class="uicontrol">Agregación</span></td><td><span class="uicontrol">Significado</span></td></tr><tr><td>Suma</td><td>Cada valor se añade al valor anterior.</td></tr><tr><td>Promedio</td><td>El total acumulado calcula la media del valor actual y todos los anteriores.</td></tr><tr><td>Mínimo</td><td>Todos los valores se sustituyen con el valor más bajo de la división original.</td></tr><tr><td>Máximo</td><td>Todos los valores se sustituyen con el valor más alto de la división original.</td></tr></tbody></table>

### Opción Reinicio cada

La opción Reinicio cada solo está disponible cuando se selecciona Dimensiones específicas en el cuadro de diálogo Cálculos de tablas y cuando se selecciona más de una dimensión en el campo situado justo debajo de la opción Calcular usando (es decir, cuando se ha definido más de una dimensión como campo de direccionamiento).

![La sección Calcular usando de una ventana de cálculo de tabla con dimensiones específicas seleccionadas](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations_restartingevery.png)

Reinicio cada no está disponible al definir un cálculo de tablas con cualquier otra opción de Calcular usando.

Puede usar este ajuste para establecer un salto (es decir, reiniciar el cálculo) en la vista en función de una dimensión concreta.

#### Reinicio cada puede ser útil en las siguientes situaciones:

- Con fechas u otras jerarquías si reinicia cada mes, conforme traiga el valor Año o Trimestre, Tableau sabrá que tiene que realizar la partición automáticamente.
- Con los elementos que no sean jerarquías, Reinicio cada afecta al orden. Si desea redireccionar por Productos y realizar la división por Estado, pero desea que los productos estén ordenados por SUM(Ventas) en cada estado, debe incluir Estados como campo de direccionamiento en Dimensiones específicas, pero reiniciar cada uno de los estados. De lo contrario, el orden por SUM(Ventas) se basaría en la suma de ventas de cada producto de todos los estados.

Por ejemplo, si toma el resultado del cálculo Total acumulado, puede ver el efecto de Reinicio cada haciendo lo siguiente:

1. Haga clic en el campo SUM(Sales) en la tarjeta Marcas y seleccione Editar cálculo de tablas.
2. En el cuadro de diálogo Cálculo de tablas, seleccione Dimensiones específicas.
    
    Observe que ahora están marcadas dos dimensiones en el cuadro de lista de dimensiones. Trimestre de fecha de pedido y Mes de fecha de pedido. Estos son los campos de direccionamiento y, dado que se usa más de un campo para el direccionamiento, está disponible Reinicio cada.
    
    Las opciones disponibles de la lista desplegable **Reinicio cada** son:
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Ninguno</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Especifica que el cálculo se debe realizar al nivel de la máxima granularidad. Esta es la opción predeterminada. Esta opción no cambia la vista.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Trimestre de fecha de pedido</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Especifica que el cálculo se debe realizar al nivel de trimestre.</td></tr></tbody></table>
3. Si selecciona Trimestre de fecha de pedido, la vista se actualiza para mostrar el efecto del cambio:
    
    ![Una tabla de texto con la intersección de una fila y una columna resaltadas](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations_running2.png)
    
    Ahora el cálculo se reinicia tras cada trimestre. Si hace clic fuera del cuadro de diálogo Cálculos de tablas (para quitar el resalto) puede verlo más claramente.
4. Haga clic en la X en la esquina superior derecha del cuadro de diálogo Cálculos de tablas para cerrarlo.

### Añadir cálculo secundario

Con los cálculos de tablas Total acumulado y Cálculo móvil, puede transformar valores dos veces para obtener el resultado que desea (es decir, añadir un cálculo de tablas secundario sobre el cálculo de tablas principal). Por ejemplo, puede añadir un cálculo de tablas inicial para calcular el total acumulado de las ventas por mes en cada año individual y luego un cálculo secundario para calcular la diferencia porcentual interanual de cada mes de un año con respecto al siguiente.

Para hacerlo, primero añada el cálculo de tablas principal, como se muestra anteriormente. Después continúe de este modo:

1. Haga clic en el campo SUM(Sales) en la tarjeta Marcas y seleccione Editar cálculo de tablas.
2. En el cuadro de diálogo Cálculo de tablas, haga clic en Añadir cálculo secundario.
3. En el segundo panel, seleccione Diferencia de porcentaje desde como el Tipo de cálculo secundario.
4. No necesita cambiar la selección de Calcular usando: Tabla (a lo largo) es la opción correcta.
    
    ![Una ventana de cálculo de tabla que le permite personalizar los cálculos.](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations_running3.png)
5. Haga clic en la X en la esquina superior derecha para cerrar el cuadro de diálogo Cálculo de tablas.
    
    Ahora la vista muestra lo que necesita, una diferencia interanual en forma de porcentaje de un total acumulado:
    
    ![Una tabla que muestra las cantidades de pedidos por mes y año.](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations_running4.png)
    
    ## Consulte también
    
    [Crear un cálculo de tabla](https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations.htm#Create)
    
    [Conceptos básicos: direccionamiento y creación de divisiones](https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations.htm#Basics)