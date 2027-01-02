---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c623bc16c57adcae53312c539f2a023e6bb82a6d6aaee6763f0a4e8276fe993b
title: Crear cálculos de nivel de detalle, de clasificación y de sección
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_calculations.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_calculations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 025e0d6c010d67b7bcca1e5f0abaaf1858e44bf37cf05145cb40edcabecda6f3
description: Create level of detail, rank, and tile calculations in Tableau Prep.
---
[Saltar al contenido principal](#main-content)

# Crear cálculos de nivel de detalle, de clasificación y de sección

**Nota:** a partir de la versión 2020.4.1, puede crear y editar flujos en Tableau Server y Tableau Cloud. El contenido de este tema se aplica a todas las plataformas, a menos que se especifique lo contrario. Para obtener más información acerca de la creación de flujos en la web, consulte **Tableau Prep en la web** en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/prep_web_auth.htm) y [Tableau Cloud](https://help.tableau.com/current/online/es-es/prep_web_auth.htm).

Puede utilizar campos calculados para crear nuevos datos utilizando los datos que ya existen en su fuente de datos. Tableau Prep admite muchos de los tipos de cálculo que también se utilizan en Tableau Desktop. Para obtener información general sobre la creación de cálculos, consulte [Comenzar a usar los cálculos en Tableau](https://help.tableau.com/current/pro/desktop/es-es/calculations_calculatedfields_create.htm).

**Nota**: Cuando cree un campo calculado, evite utilizar el nombre reservado "Número de registros". El uso de este nombre reservado generará un error relacionado con los permisos.

A partir de la versión 2020.1.3 de Tableau Prep Builder y en la web, se pueden utilizar las funciones analíticas FIXED (nivel de detalle o LOD) y RANK y ROW\_NUMBER para realizar cálculos más complejos.

Por ejemplo, agregue un cálculo de LOD FIXED para cambiar la granularidad de los campos de su tabla, utilice la función analítica ROW\_NUMBER () para encontrar rápidamente las filas duplicadas, o utilice una de las funciones RANK () para encontrar los valores N superiores o inferiores a N para una selección de filas con datos similares. Si quiere más información a la hora de construir este tipo de expresiones, puede usar el editor visual de cálculos.

A partir de la versión 2021.4.1 de Tableau Prep Builder y en la web, puede usar la funcionalidad de sección para distribuir filas en un número específico de depósitos.

**Nota**: algunas de las funciones que se admiten en Tableau Desktop podrían no ser compatibles todavía en Tableau Prep. Para ver las funciones disponibles para Tableau Prep, revise la lista de funciones en el editor de cálculo.

## Calcular el nivel de detalle

Cuando se necesita calcular datos en varios niveles de granularidad en la misma tabla, se puede escribir un nivel de expresión de detalle (LOD) para hacerlo. Por ejemplo, si quisiera encontrar el total de las ventas de cada región, podría escribir un cálculo como `{FIXED [Region] : SUM([Sales])}`.

Tableau Prep admite la expresión de nivel de detalle FIXED y usa la sintaxis `{FIXED [Field1],[Field2] : Aggregation([Field)}`.

Las expresiones de LOD tienen dos partes en la ecuación que están separadas por dos puntos.

- **FIXED \[Field\]** (obligatorio): este es el campo o campos para los que quiere calcular los valores. Por ejemplo, si quisiera encontrar el total de ventas para el cliente y la región, debería escribir `FIXED [Customer ID], [Region]:`. Si no se selecciona ningún campo, esto equivale a realizar la agregación definida en el lado derecho de los dos puntos y repetir ese valor para cada fila.
- **Aggregation (\[Field\])** (obligatorio): seleccione lo que quiere calcular y el nivel de agregación que desea. Por ejemplo, si quiere encontrar el total de ventas, entonces escriba `SUM([Sales]`.

Cuando se utiliza esta función en Tableau Prep, se aplican los siguientes requisitos:

- No se admiten las expresiones LOD `INCLUDE` ni `EXCLUDE`.
- Los cálculos de agregación solo se admiten dentro de una expresión LOD. Por ejemplo, `SUM([Sales])` no sería válida, pero `{FIXED [Region] : SUM([Sales])}` sí.
- Las expresiones de anidación dentro de una expresión de LOD no son compatibles. Por ejemplo, no se admite `{ FIXED [Region] : AVG( [Sales] ) / SUM( [Profit] )}`.
- No se admite la combinación de una expresión LOD con otra expresión. Por ejemplo, no se admite `[Sales]/{ FIXED [Country / Region]:SUM([Sales])}`.

### Crear cálculos de Nivel de detalle (LOD)

Para crear un cálculo con un nivel de detalle, puede utilizar el editor de cálculo para escribir el cálculo usted mismo o si desea una experiencia más guiada, puede utilizar el editor de cálculo visual donde selecciona sus campos y Tableau Prep escribe el cálculo por usted.

#### Editor de cálculos

1. En la barra de herramientas del panel de perfiles, haga clic en Crear campo calculado. En una tarjeta de perfil o en una cuadrícula de datos, haga clic en el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) y seleccione Crear campo calculado > Cálculo personalizado.
    
    ![El menú Más opciones con la opción de crear un cálculo personalizado.](/tableau/current/es-es/prep/es-es/Img/prep_lod_rank_menu_tile.png)
2. En el editor de cálculo, introduzca un nombre para su cálculo e introduzca la expresión.
    
    Por ejemplo, para encontrar el promedio de días de envío de productos por ciudad, cree un cálculo como el que se muestra a continuación.
    
    ![El cuadro de diálogo Editor de cálculos que muestra la sintaxis de cálculo para calcular los días promedio de envío por producto.](/tableau/current/es-es/prep/es-es/Img/prep_LOD_expression_example2.png)

#### Editor de cálculo visual

Seleccione los campos de una lista y Tableau Prep construirá el cálculo mientras realiza las selecciones. En el panel izquierdo se muestra una vista previa de los resultados para que pueda ver los resultados de sus selecciones sobre la marcha.

1. En una tarjeta de perfil o en el panel de resultados, haga clic en el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) y seleccione Crear campo calculado > LOD Fixed.
    
    ![Un menú que muestra opciones para un campo calculado.](/tableau/current/es-es/prep/es-es/Img/prep_LOD_visual_menu_tile.png)
2. En el editor de Cálculo visual, haga lo siguiente:
    
    - En la sección Agrupar por, seleccione los campos para los que desea calcular los valores. El campo en el que seleccionó la opción de menú Crear campo calculado > LOD Fixed se añade de forma predeterminada. Haga clic en el icono más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) para añadir cualquier campo adicional a su cálculo. Esto llena el lado izquierdo de la ecuación, `{FIXED [Field1],[Field2] :`.
    - En la sección Calcular usando, seleccione el campo que desea usar para calcular sus nuevos valores. Después, seleccione su agregación. Esto llena el lado derecho de la ecuación, `Aggregation([Field)}`.
        
        Un gráfico debajo del campo muestra la distribución de los valores y un recuento total para cada combinación de valores. En función del tipo de datos, puede ser un gráfico de caja, un rango de valores o los valores reales.
        
        ![Una tabla LOD fijo de datos de ventas de clientes con un gráfico de diagrama de caja.](https://help.tableau.com/tableau/current/es-es/prep/es-es/Img/prep_LOD_visual.png)
        
        **Nota**: los valores de agregación disponibles varían según el tipo de datos asignado al campo.
    - Para eliminar un campo, haga clic con el botón derecho del ratón o Ctrl + clic (MacOS) en el cuadro desplegable de los campos de la sección Agrupar por y seleccione Eliminar campo.
    - En el panel izquierdo, haga doble clic en el encabezado del campo e introduzca un nombre para su cálculo.
3. Haga clic en Hecho para añadir el nuevo campo calculado. En el panel Cambios, puede ver el cálculo generado por Tableau Prep. Haga clic en Editar para abrir el editor de cálculo visual para realizar cualquier cambio.
    
    ![La sintaxis de una expresión de nivel de detalle (LOD) FIJO en el panel Cambios.](/tableau/current/es-es/prep/es-es/Img/prep_LOD_changes.png)

## Calcular el rango o el número de fila

Las funciones analíticas, a veces denominadas cálculos de ventana, permiten realizar cálculos en toda la tabla, o una selección de filas (partición) en el conjunto de datos. Por ejemplo, al aplicar una clasificación a una selección de filas, se utilizaría la siguiente sintaxis de cálculo:

`{PARTITION [field]: {ORDERBY [field]: RANK() }}`

- **PARTITION** (opcional): designe las filas sobre las que quiere realizar el cálculo. Puede especificar más de un campo, pero si desea utilizar toda la tabla, omita esta parte de la función y Tableau Prep tratará todas las filas como la partición. Por ejemplo: `{ORDERBY [Sales] : RANK() }`.
- **ORDERBY** (obligatorio): especifique uno o más campos que quiera usar para generar la secuencia para el rango.
- **Rank ()** (obligatorio): especifique el tipo de clasificación o ROW\_NUMBER () que desea calcular. Tableau Prep admite las funciones RANK(), RANK\_DENSE(), RANK\_MODIFIED(), RANK\_PERCENTILE(), y ROW\_NUMBER().
- **DESC** o **ASC** (opcional): representa el orden descendente (DESC) o ascendente (ASC). De forma predeterminada, el rango se ordena en orden descendente, por lo que no es necesario especificar esto en la expresión. Si quiere cambiar el orden de clasificación, añada ASC a la expresión.
    
    También puede incluir ambas opciones en la función. Por ejemplo, si se quisiera clasificar una selección de filas, pero se quisieran ordenar en sentido ascendente y luego aplicar la clasificación en orden descendente, se incluirían estas dos opciones en la expresión. Por ejemplo: `{PARTITION [Country], [State]: {ORDERBY [Sales] ASC,[Customer Name] DESC: RANK() }}`

Cuando se utiliza esta funcionalidad, se aplican los siguientes requisitos:

- Las expresiones de anidación dentro de una función de RANK () no se admiten. Por ejemplo, no se admite `[Sales]/{PARTITION [Country]: {ORDERBY [Sales]: RANK() }} / SUM( [Profit] )}`.
- Combinar una función de RANK () con otra expresión no se admite. Por ejemplo, no se admite `[Sales]/{PARTITION [Country]: {ORDERBY [Sales]: RANK() }}`.

### Funciones analíticas admitidas

<table style="width: 100%;" class="simple-table"><colgroup><col><col style="width: 390px;"><col></colgroup><tbody><tr><th><b>Función</b></th><th><b>Descripción</b></th><th><b>Resultado</b></th></tr><tr><td>RANK ()</td><td><p>Asigna una clasificación de números enteros empezando por el 1, en orden ascendente o descendente a cada fila. Si las filas tienen el mismo valor, comparten la clasificación que se asigna a la primera instancia del valor. El número de filas con la misma clasificación se suma al calcular la clasificación para la siguiente fila, por lo que no se pueden obtener valores de rango consecutivos.</p><p><strong>Cálculo de muestra</strong>: <code>{ORDERBY [Commission] DESC: RANK()}</code></p></td><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_rank_example_new.png" alt="Una tabla que muestra la comisión de ventas ganada por cinco vendedores y su clasificación."></td></tr><tr><td>RANK_DENSE()</td><td><p>Asigna un rango de números enteros empezando por el 1, en orden ascendente o descendente a cada fila. Si las filas tienen el mismo valor, comparten la clasificación que se asigna a la primera instancia del valor, pero no se saltan los valores de clasificación, por lo que se verán valores de clasificación consecutivos.</p><p><strong>Cálculo de muestra</strong>: <code>{ORDERBY [Commission] DESC: RANK_DENSE()}</code></p></td><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_rank_dense_example_new.png" alt="Una tabla de vendedores, sus comisiones, las regiones que cubren y su clasificación densa."></td></tr><tr><td>RANK_MODIFIED()</td><td><p>Asigna una clasificación de números enteros empezando por el 1, en orden ascendente o descendente a cada fila. Si las filas tienen el mismo valor, comparten la clasificación que se asigna a la última instancia del valor. Rank_Modified se calcula como <code>Rank  + (Rank + Number of duplicate rows - 1)</code>.</p><p><strong>Cálculo de muestra</strong>: <code>{ORDERBY [Commission] DESC: RANK_MODIFIED()}</code></p></td><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_rank_modified_example_new.png" alt="Una tabla que muestra la comisión de ventas obtenida por cinco vendedores y su clasificación utilizando el método RANK_MODIFIED."></td></tr><tr><td>RANK_PERCENTILE()</td><td><p>Asigna una clasificación de percentil de 0 a 1 en orden ascendente o descendente a cada fila. RANK_PERCENTILE se calcula como <code>(Rank-1)/(Total  rows-1)</code>.</p><p><strong>Cálculo de muestra</strong>: <code>{ORDERBY [Commission] DESC: RANK_PERCENTILE()}</code></p><p class="note"><b>Nota:</b> en caso de empate, Tableau Prep redondea el rango hacia abajo, de forma similar a PERCENT_RANK() en SQL.</p></td><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_rank_percentile_example_new.png" alt="Una tabla que muestra el percentil de clasificación, el vendedor, la región y la comisión."></td></tr><tr><td>ROW_NUMBER()</td><td><p>Asigna un identificador de fila secuencial a cada fila única. No se salta ningún valor de número de fila. Si tiene filas duplicadas y utiliza este cálculo, los resultados podrían cambiar cada vez que se ejecuta el flujo si el orden de las filas cambia.</p><p><strong>Cálculo de muestra</strong>: <code>{ORDERBY [Commission] DESC: ROW_NUMBER()}</code></p></td><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_rank_row_number_example_new.png" alt="Una tabla que muestra los vendedores, su región, el importe de la comisión y el número de fila."></td></tr></tbody></table>

El siguiente ejemplo muestra una comparación de cada una de las funciones anteriores aplicadas al mismo conjunto de datos.

![Una tabla de clasificación, clasificación densa, clasificación modificada y percentil de clasificación.](/tableau/current/es-es/prep/es-es/Img/prep_rank_example_all.png)

### Crear cálculos de Clasificación o Número de Fila

Para crear un cálculo de Rank o Row\_Number, puede utilizar el editor de cálculo para escribir el cálculo usted mismo o si desea una experiencia más guiada, puede utilizar el editor de cálculo visual donde selecciona sus campos y Tableau Prep escribe el cálculo por usted.

**Nota**: los cálculos de ROW\_NUMBER () no están disponibles en el editor de cálculo visual.

#### Editor de cálculos

Utilice el editor de cálculo para crear cualquiera de los cálculos de RANK () o ROW\_NUMBER() admitidos. La lista de cálculos analíticos admitidos se muestra en el editor de cálculos en el menú desplegable Referencia en Análisis.

1. En la barra de herramientas del panel de perfiles, haga clic en Crear campo calculado. En una tarjeta de perfil o en una cuadrícula de datos, haga clic en el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) y seleccione Crear campo calculado > Cálculo personalizado.
    
    ![El menú Más opciones con la opción de crear un cálculo personalizado.](/tableau/current/es-es/prep/es-es/Img/prep_lod_rank_menu_tile.png)
2. En el editor de cálculo, introduzca un nombre para su cálculo e introduzca la expresión.
    
    Por ejemplo, para encontrar el último pedido del cliente, cree un cálculo como el que se muestra a continuación y luego mantenga solo las filas de pedidos del cliente que estén clasificadas con el número 1.
    
    ![El editor de cálculos agrega un campo calculado, "Último pedido del cliente", que utiliza la función RANK.](/tableau/current/es-es/prep/es-es/Img/prep_rank_example2.png)

**Ejemplo**: usar ROW\_NUMBER para encontrar y eliminar los valores duplicados.

Este ejemplo utiliza el conjunto de datos de muestra Superstore de Tableau Prep Builder para encontrar y eliminar los valores duplicados exactos del campo ID de la fila utilizando la función ROW\_NUMBER.

1. Abra el flujo de muestra Superstore.
2. En el panel de flujo, para el paso de entrada Orders West, haga clic en el paso Limpiar, Cambiar nombre de estados.
3. En la barra de tareas, haga clic en Crear campo calculado.
4. En el editor de cálculo, asigne el nombre "Duplicates" al nuevo campo y use `ROW_NUMBER` para añadir un número de fila al campo ID de fila usando la expresión `{PARTITION [Row ID]: {ORDERBY[Row ID]:ROW_NUMBER()}}` y haga clic en Guardar.
    
    ![El Editor de cálculos que muestra la sintaxis de cálculo para eliminar valores duplicados utilizando la función ROW\_NUMBER().](/tableau/current/es-es/prep/es-es/Img/prep_calc_row_number.png)
5. En el nuevo campo calculado, haga clic con el botón derecho del ratón o Cmd-clic (MacOS) en el valor de campo 1 y seleccione Mantener solamente en el menú.
    
    ![Conservan solo la opción de una lista de duplicados.](/tableau/current/es-es/prep/es-es/Img/prep_ROW_NUM_Example.png)
    
    <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 253px;"><col></colgroup><tbody><tr><th>Antes de</th><th>Después de</th></tr><tr><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_ROW_NUM_example3.png" alt="La tabla de datos anterior antes de ser utilizada en un cálculo."></td><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_ROW_NUM_example2.png" alt="La tabla de datos posterior a un cálculo."></td></tr></tbody></table>

#### Editor de cálculo visual

Al igual que cuando se crea un cálculo de nivel de detalle, puede usar el editor de cálculo visual para construir un cálculo de clasificación. Seleccione los campos que quiera incluir en el cálculo, luego seleccione los campos que quiera usar para clasificar las filas y el tipo de clasificación que quiera calcular. En el panel izquierdo se muestra una vista previa de los resultados para que pueda ver los resultados de sus selecciones sobre la marcha.

1. En una tarjeta de perfil o en el panel de resultados, haga clic en el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) y seleccione Crear campo calculado > Clasificación.
    
    ![El menú Más opciones que muestra el submenú Crear campo calculado para Clasificación.](/tableau/current/es-es/prep/es-es/Img/prep_rank_visual_nav_tile_r.png)
2. En el editor de cálculo visual, haga lo siguiente:
    
    - En la sección Agrupar por, seleccione los campos con filas para los que desea calcular valores. Esto crea la parte de la Partición del cálculo.
        
        Después de seleccionar su primer campo, haga clic en el signo más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) para agregar cualquier campo adicional a su cálculo. Si desea incluir todas las filas o eliminar un campo, haga clic con el botón derecho del ratón o Cmd-clic (MacOS) en el cuadro desplegable de los campos de la sección Agrupar por y seleccione Eliminar campo.
    - En la sección Ordenar por, seleccione los campos que desea usar para clasificar sus nuevos valores. El campo en el que seleccionó la opción de menú Crear campo calculado > Clasificación se añade de forma predeterminada.
        
        Haga clic en el icono más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) para añadir cualquier campo adicional a su cálculo y seleccione su tipo de Clasificación. Haga clic en el icono de ordenamiento ![Icono Ordenar.](/tableau/current/es-es/prep/es-es/Img/prep_rank_visual_order.png) para cambiar el orden de clasificación de descendente (DESC) a ascendente (ASC).
        
        **Nota**: los valores de la clasificación varían según el tipo de datos asignados al campo.
    - En el panel izquierdo, haga doble clic en el encabezado del campo e introduzca un nombre para su cálculo.
        
        ![El editor de cálculo visual utilizado para calcular la clasificación de un conjunto de campos.](/tableau/current/es-es/prep/es-es/Img/prep_rank_visual_calc_editor.png)
3. Haga clic en Hecho para añadir el nuevo campo calculado. En el panel Cambios, puede ver el cálculo generado por Tableau Prep Builder. Haga clic en Editar para abrir el editor de cálculo visual para realizar cualquier cambio.
    
    ![El panel Cambios en un flujo que muestra cinco campos calculados para clasificación densa, clasificación, percentil de clasificación, clasificación modificada y número de fila.](/tableau/current/es-es/prep/es-es/Img/prep_rank_changes_pane.png)

## Calcular secciones

Utilice la funcionalidad Sección para distribuir filas en un número específico de depósitos creando un campo calculado. Seleccione los campos por los que desea distribuir y el número de grupos (secciones) que se utilizarán. También puede seleccionar campos adicionales para crear particiones donde las filas en la sección se distribuyen en grupos. Use el editor de cálculo para indicar la sintaxis manualmente o use el editor de cálculo visual para seleccionar los campos y Tableau Prep escribirá el cálculo por usted.

Por ejemplo, si tiene filas de datos de estudiantes y desea ver qué estudiantes están en el 50 % superior y el 50 % inferior, puede agrupar los datos en dos secciones.

![Una tabla de estudiantes, sus materias y sus calificaciones.](/tableau/current/es-es/prep/es-es/Img/prep_tiles_calc_excel.png)

El siguiente ejemplo muestra dos grupos para la mitad superior e inferior de las calificaciones de los estudiantes. La sintaxis de este método es:

`{ORDERBY [Grade] DESC:NTILE(2)}`

![Una tabla que muestra los nombres de los estudiantes, las materias y las calificaciones.](/tableau/current/es-es/prep/es-es/Img/prep_tiles_calc_students.png)

También puede crear una partición, donde cada valor de un campo es una partición separada, y dividir los datos en grupos para cada partición.

El siguiente ejemplo muestra la creación de particiones para el campo Asunto. Se crea una partición para cada materia y se crean dos grupos (secciones) para el campo Calificación. Luego, las filas se distribuyen uniformemente en los dos grupos para las tres particiones. La sintaxis de este método es:

`{PARTITION [Subject]:{ORDERBY [Grade] DESC:NTILE(2)}}`

![Una tabla muestra el cálculo, el estudiante, la materia y la calificación. La asignatura está resaltada.](/tableau/current/es-es/prep/es-es/Img/prep_tiles_calc_partition.png)

### Crear cálculos de secciones

Para crear un cálculo de secciones, puede utilizar el editor de cálculo para escribir el cálculo usted mismo o si desea una experiencia más guiada, puede utilizar el editor de cálculo visual donde selecciona sus campos y Tableau Prep escribe el cálculo por usted.

#### Editor de cálculo visual

Cuando utiliza el editor de cálculo visual para crear un cálculo de sección, se muestra una vista previa de los resultados en el panel izquierdo.

1. Seleccione una tarjeta de perfil para crear un cálculo de sección.
2. Haga clic en el menú de opciones Más y seleccione Crear campo calculado > Sección.
    
    ![Crear un cálculo de sección mediante el editor de cálculo visual.](/tableau/current/es-es/prep/es-es/Img/prep_tiles_calc_visual_menu.png)
    
    La tarjeta de perfil seleccionada se agrega como un campo ORDERBY.
3. En el editor de cálculo visual, haga lo siguiente:
    
    - Seleccione el número de agrupaciones de mosaicos que desee. El valor predeterminado para Secciones es 1.
    - En la sección Agrupar por, seleccione los campos de las filas para las que desea calcular los valores. Esto crea la parte `PARTITION` del cálculo. Puede tener varios campos Agrupar por para un solo cálculo.
        
        Haga clic en el icono más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) para añadir cualquier campo adicional a su cálculo. Si desea incluir todas las filas o eliminar un campo, haga clic con el botón derecho del ratón o Cmd-clic (MacOS) en el cuadro desplegable de los campos de la sección Agrupar por y seleccione Eliminar campo.
    - En el panel izquierdo, haga doble clic en el encabezado del campo e introduzca un nombre para su cálculo.
    - En la sección Ordenar por, seleccione uno o más campos que desee usar para agrupar y distribuir sus nuevos valores. Debe tener al menos un campo Ordenar por. El campo en el que seleccionó la opción de menú Crear campo calculado > Sección se añade de forma predeterminada.
        
        ![Una tabla de cifras de ventas, organizada por región.](/tableau/current/es-es/prep/es-es/Img/prep_tiles_calc_visual_create.png)
4. Para ordenar los resultados, haga lo siguiente:
    
    - Haga clic en cualquiera de las filas de cálculo para filtrar los resultados de la agrupación seleccionada
    - Cambie el orden ascendente o descendente del orden por campo.
5. Haga clic en Hecho para añadir el nuevo campo calculado.
6. En el panel Cambios, puede ver el cálculo generado por Tableau Prep Builder. Haga clic en Editar para abrir el editor de cálculo visual para realizar cualquier cambio.
    
    En el siguiente ejemplo se muestra una división de cuartiles de filas. Se crea una partición basada en cuatro regiones de EE. UU. y, luego, los datos del campo Ventas se agrupan uniformemente en las particiones.
    
    ![Mantener el campo calculado como una sección.](/tableau/current/es-es/prep/es-es/Img/prep_tile_calc.gif)

#### Editor de cálculos

1. En la barra de herramientas del panel de perfiles, haga clic en Crear campo calculado. En una tarjeta de perfil o en una cuadrícula de datos, haga clic en el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) y seleccione Crear campo calculado > Cálculo personalizado.
    
    ![El menú Más opciones con la opción de crear un cálculo personalizado.](/tableau/current/es-es/prep/es-es/Img/prep_lod_rank_menu_tile.png)
2. En el editor de cálculo, introduzca un nombre para su cálculo e introduzca la expresión. Por ejemplo, para ordenar filas de estudiantes por grados en dos grupos y luego agruparlos por materia, use: `{PARTITION [Subject]:{ORDERBY [Grade] DESC:NTILE(2)}}`.
    
    ![Un formulario para agregar un campo calculado con un menú desplegable que enumera las opciones de cálculo.](/tableau/current/es-es/prep/es-es/Img/prep_tiles_calc_menu.png)
    
    Los cálculos de secciones incluyen los siguientes elementos: 
    
    - **PARTICIÓN** (opcional): una cláusula de partición diferencia las filas de un conjunto de resultados en particiones donde se usa la función NTILE().
    - **ORDERBY** (obligatorio): la cláusula ORDER BY define la distribución de filas en cada partición donde se utiliza NTILE().
    - **NTILE** (obligatorio): NTILE es el número entero en el que se dividen las filas.
        
        **Nota**: Cuando todas las filas son divisibles por la cláusula NTILE, la función divide las filas de manera uniforme entre el número de secciones. Cuando el número de filas no es divisible por la cláusula NTILE, los grupos resultantes se dividen en contenedores de diferentes tamaños.
    - **DESC** o **ASC** (opcional): representa el orden descendente (DESC) o ascendente (ASC). De forma predeterminada, la sección se ordena en orden descendente, por lo que no es necesario especificar esto en la expresión. Si quiere cambiar el orden de clasificación, añada ASC a la expresión.
3. Haga clic en Guardar.
    
    El campo generado muestra las asignaciones de agrupación de secciones (agrupación) asociadas con cada fila de la tabla.