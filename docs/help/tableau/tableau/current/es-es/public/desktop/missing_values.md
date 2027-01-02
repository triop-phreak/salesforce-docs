---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 886f169d13e29511ac448978afdcfa83a46a4b8815829aec3d2f3dc839fb503e
title: Mostrar u ocultar valores faltantes o filas y columnas vacías
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/missing_values.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/missing_values.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c2a9bdd80329322a99290b58401562f7a655c3c3abf1c6878c3e6f519a03eb8
description: Show or hide missing values, empty rows, and empty columns in a view.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Mostrar u ocultar valores faltantes o filas y columnas vacías

Cuando trabaja con agrupaciones de fechas o números, Tableau solo muestra los valores que se representan en sus datos.Si sus datos no contienen el rango completo de valores, no se mostrarán los valores faltantes.

Considere el siguiente conjunto de datos.Contiene una columna para **Mes** y una columna para **Tamaño**.Hay filas para los meses de enero a mayo y de septiembre a diciembre, sin datos registrados para junio, julio o agosto.Si crea un gráfico de líneas en Tableau, los meses faltantes no se mostrarán.Opcionalmente puede mostrar los meses faltantes para aclarar que no hubo datos registrados durante ese tiempo.

![](/tableau/current/es-es/public/desktop/es-es/Img/missing_values_0.png "Un pequeño conjunto de datos sin filas para junio, julio o agosto.")

## Mostrar valores faltantes de un rango conocido

Tableau puede inferir los meses faltantes de junio, julio y agosto a partir de este conjunto de datos de ejemplo porque hay un dominio posible claramente definido, como por ejemplo para fechas o contenedores numéricos.Si sus datos contienen lunes, martes, miércoles, sábado y domingo, Tableau puede completar los valores faltantes, como jueves y viernes.Sin embargo, si su conjunto de datos fuera una lista de colores como verde azulado, verde, azul y amarillo, Tableau no puede inferir los valores faltantes porque no hay una forma definitiva de saber cuáles deberían ser el resto de los valores.

Si no ve la opción para Mostrar valores faltantes, sus datos no cumplen el requisito por el cual Tableau puede determinar los valores faltantes.

### Activar o desactivar valores faltantes

De manera predeterminada, los valores de encabezado faltantes en un rango de fechas o agrupaciones numéricas no se muestran.El eje x en este ejemplo va de mayo a septiembre.

![Un gráfico de líneas que muestra datos de ventas de enero a diciembre.](/tableau/current/es-es/public/desktop/es-es/Img/missing_values1.png)

Puede mostrar los valores de encabezado faltantes para indicar datos incompletos.

- Haga clic con el botón derecho (Control-clic en Mac) en los encabezados de fechas o agrupaciones y seleccione Mostrar valores que faltan.

![Un menú con la opción de mostrar los valores faltantes.](/tableau/current/es-es/public/desktop/es-es/Img/missing_values3.png)

El eje x en este ejemplo se actualiza para incluir los encabezados de junio, julio y agosto.

![Un gráfico de líneas que ilustra las tendencias de ventas durante un período de 12 meses, con valores faltantes en el medio.](/tableau/current/es-es/public/desktop/es-es/Img/missing_values2.png)

Para volver al comportamiento predeterminado, puede desactivar nuevamente la opción Mostrar valores faltantes.

- Haga clic con el botón derecho (Control-clic en Mac) en los encabezados de fechas o agrupaciones y desmarque Mostrar valores que faltan.

## Valores nulos y faltantes

Existe una diferencia entre valores de encabezado faltantes y datos nulos.En el ejemplo de los meses faltantes, junio, julio y agosto faltan en el conjunto de datos como filas enteras.Marzo está presente como una fila en los datos, pero el valor de la columna Tamaño para marzo está vacío.Este es un valor nulo.

![](/tableau/current/es-es/public/desktop/es-es/Img/missing_vs_null.png "Un pequeño conjunto de datos con una celda vacía para febrero y ninguna fila para junio, julio o agosto.")

En una visualización, hay un indicador nulo solo para valores nulos, no para espacios debidos a valores de encabezado faltantes.

![](/tableau/current/es-es/public/desktop/es-es/Img/missing_vs_null_2.png "Un gráfico de líneas con espacios vacíos debido a valores nulos y faltantes")

Puede sustituir los valores nulos con un campo calculado mediante la función ZN().ZN reemplaza los valores nulos (pero no los valores de encabezado faltantes) por ceros.El tamaño para marzo es nulo, por lo que `ZN(Size)` pondría un cero para marzo.Sin embargo, no hay filas para junio, julio o agosto. ZN no crearía filas ni agregaría ceros para esos meses porque faltan en lugar de ser nulos.

![](/tableau/current/es-es/public/desktop/es-es/Img/missing_vs_null_3.png "Dos gráficos de barras con información faltante durante varios meses.Uno también tiene un nulo, el otro tiene un 0")

Consulte [Funciones numéricas](https://help.tableau.com/current/public/desktop/es-es/functions_functions_number.htm) para obtener detalles sobre la función ZN, o [Dar formato a valores nulos](https://help.tableau.com/current/public/desktop/es-es/formatting_specific_numbers.htm#Format_null_values) para obtener más información sobre cómo gestionar valores nulos.

**Nota:** También puede realizar cálculos sobre los valores que faltan y que se muestran en la vista.Para ello, abra el menú Análisis de la parte superior y, a continuación, seleccione Deducir propiedades de valores que faltan.Para obtener un ejemplo de esto, consulte [Modelado predictivo con marcas generadas](https://help.tableau.com/current/public/desktop/es-es/predictions_generated_marks.htm).

## Mostrar y ocultar filas y columnas vacías

Disponible solo en Tableau Desktop.

Cuando está trabajando con campos que no son agrupaciones de fechas o números, Tableau oculta los las filas y columnas vacías de forma predeterminada.

Por ejemplo, imagine que está mirando los clubes de estudiantes y los estudiantes que están en esos clubes.Si hay un estudiante que no está en un club, el nombre de ese estudiante no aparecerá en la visualización solo de dimensiones de estudiante y club.Para mostrar filas vacías, seleccione Análisis > Trazado de tabla\> Mostrar flas vacías.

<table class="table--plain"><colgroup><col style="width: 50%;"><col><col></colgroup><tbody><tr><td><p><b>Filas vacías ocultas (predeterminado)</b></p><p>Jay no está en ningún club, así que no hay fila para el estudiante Jay.Cada fila tiene una marca de marcador de posición (Abc).</p></td><td><p><b>Filas vacías mostradas</b></p><p>Jay no está en ningún club, pero se muestran filas vacías, por lo que hay una fila para Jay sin marca de marcador de posición (Abc).</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/missing_values5.png" alt="Un gráfico de barras horizontales del total de horas trabajadas por tres empleados."></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/missing_values4.png" alt="Un gráfico de barras horizontales del total de horas trabajadas por cuatro empleados."></td></tr></tbody></table>

Del mismo modo, para mostrar las columnas vacías, seleccione Análisis > Trazado de tabla \> Mostrar columnas vacías.

**Nota**: Si está trabajando con relaciones multivariante en fuentes de datos con múltiples tablas base, puede haber una lógica más compleja que determine cuándo se ven valores nulos en filas vacías.Para obtener más información, consulte [Acerca de los modelos de datos de relaciones multifactor](https://help.tableau.com/current/public/desktop/es-es/datasource_mfr_multiple_base_tables.htm).