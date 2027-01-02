---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c22c30dbabfe44a67e548eef7dd9551ce012b1f27f5ad586ab325321f53683c2
title: Funciones numéricas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/functions_functions_number.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/functions_functions_number.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe3fcb3b2f27b6a7d7882719bf803cb21537a331c3fa5f2d783bf0f9967de703
description: Reference for Tableau number functions used in calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Funciones numéricas

En este artículo se presentan las funciones numéricas y sus usos en Tableau. También se muestra cómo crear un cálculo numérico mediante un ejemplo.

## Por qué usar funciones numéricas

Las funciones numéricas le permiten realizar cálculos en los valores de datos de los campos. Las funciones numéricas solo pueden usarse con campos que contengan valores numéricos. Para obtener más información, consulte [Tipos de datos](https://help.tableau.com/current/public/desktop/es-es/datafields_typesandroles_datatypes.htm).

Por ejemplo, podría tener un campo que contenga valores para la discordancia en su presupuesto, titulado Discordancia de presupuesto. Uno de los valores podría ser -7. Puede usar la función ABS para indicar el valor absoluto de dicho número y todos los números restantes en dicho campo.

El cálculo se podría parecer a lo siguiente:

`ABS[Budget Variance]`

Y para ese valor -7, el resultado sería 7.

## Funciones numéricas disponibles en Tableau

### ABS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ABS(number)</code></td></tr><tr><td>Resultado</td><td>Número (positivo)</td></tr><tr><td>Definición</td><td>Devuelve el valor absoluto del <code>&lt;number&gt;</code> dado.</td></tr><tr><td>Ejemplo</td><td><pre>ABS(-7) = 7<br>ABS([Budget Variance])</pre><p>El segundo ejemplo devuelve el valor absoluto para todos los números que el Discordancia campo Varianza de presupuesto.</p></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#SIGN" class="xref">SIGN</a></code>.</td></tr></tbody></table>

### ACOS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ACOS(number)</code></td></tr><tr><td>Resultado</td><td>Número (ángulo en radianes)</td></tr><tr><td>Definición</td><td>Devuelve el arcocoseno (ángulo) del <code>&lt;number&gt;</code> dado.</td></tr><tr><td>Ejemplo</td><td><pre>ACOS(-1) = 3.14159265358979</pre></td></tr><tr><td>Notas</td><td>La función inversa, <code><a href="#COS" class="xref">COS</a></code>, toma el ángulo en radianes como argumento y devuelve el coseno.</td></tr></tbody></table>

### ASIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ASIN(number)</code></td></tr><tr><td>Resultado</td><td>Número (ángulo en radianes)</td></tr><tr><td>Definición</td><td>Devuelve el arcoseno (ángulo) de un <code>&lt;number&gt;</code> dado.</td></tr><tr><td>Ejemplo</td><td><pre>ASIN(1) = 1.5707963267949</pre></td></tr><tr><td>Notas</td><td>La función inversa, <code><a href="#SIN" class="xref">SIN</a></code>, toma el ángulo en radianes como argumento y devuelve el seno.</td></tr></tbody></table>

### ATAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ATAN(number)</code></td></tr><tr><td>Resultado</td><td>Número (ángulo en radianes)</td></tr><tr><td>Definición</td><td>Devuelve el arcotangente (ángulo) de un <code>&lt;number&gt;</code> dado.</td></tr><tr><td>Ejemplo</td><td><pre>ATAN(180) = 1.5652408283942</pre></td></tr><tr><td>Notas</td><td><p>La función inversa, <code>TAN</code>, toma el ángulo en radianes como argumento y devuelve la tangente.</p><p>Consulte también <code><a href="#ATAN2" class="xref">ATAN2</a></code> y <code><a href="#COT" class="xref">COT</a></code>.</p></td></tr></tbody></table>

### ATAN2

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ATAN2(y number, x number)</code></td></tr><tr><td>Resultado</td><td>Número (ángulo en radianes)</td></tr><tr><td>Definición</td><td>Indica el arcotangente (ángulo) entre dos números (x e y). El resultado está en radianes.</td></tr><tr><td>Ejemplo</td><td><pre>ATAN2(2, 1) = 1.10714871779409</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> y <code><a href="#COT" class="xref">COT</a></code>.</td></tr></tbody></table>

### CEILING

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>CEILING(number)</code></td></tr><tr><td>Resultado</td><td>Entero</td></tr><tr><td>Definición</td><td>Redondea un <code>&lt;number&gt;</code> al entero más cercano de valor igual o superior.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">CEILING(2.1) = 3</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#FLOOR" class="xref">FLOOR</a></code> y <code><a href="#ROUND" class="xref">ROUND</a></code>.</td></tr><tr><td>Limitaciones de la base de datos</td><td><p><code>CEILING</code> está disponible a través de los siguientes conectores: Microsoft Excel, Text File, Statistical File, Published Data Source, Amazon EMR Hadoop Hive, Amazon Redshift, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL&nbsp;Server, Salesforce, Spark&nbsp;SQL.</p></td></tr></tbody></table>

### COS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>COS(number)</code><p>El argumento numérico es el ángulo en radianes.</p></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Indica el coseno de un ángulo.</td></tr><tr><td>Ejemplo</td><td><pre>COS(PI( ) /4) = 0.707106781186548</pre></td></tr><tr><td>Notas</td><td><p>La función inversa, <code><a href="#ACOS" class="xref">ACOS</a></code>, toma el coseno como argumento y devuelve el ángulo en radianes.</p><p>Consulte también <code><a href="#PI" class="xref">PI</a></code>. Para convertir un ángulo de grados a radianes, use <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</p></td></tr></tbody></table>

### COT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>COT(number)</code><p>El argumento numérico es el ángulo en radianes.</p></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Indica la cotangente de un ángulo.</td></tr><tr><td>Ejemplo</td><td><pre>COT(PI( ) /4) = 1</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> y <code><a href="#PI" class="xref">PI</a></code>. Para convertir un ángulo de grados a radianes, use <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</td></tr></tbody></table>

### DEGREES

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>DEGREES(number)</code><p>El argumento numérico es el ángulo en radianes.</p></td></tr><tr><td>Resultado</td><td>Número (grados)</td></tr><tr><td>Definición</td><td>Convierte un ángulo en radianes a grados.</td></tr><tr><td>Ejemplo</td><td><pre>DEGREES(PI( )/4) = 45.0</pre></td></tr><tr><td>Notas</td><td><p>La función inversa, <code><a href="#RADIANS" class="xref">RADIANS</a></code>, toma un ángulo en grados y lo devuelve en radianes.</p><p>Consulte también <code><a href="#PI" class="xref">PI</a>()</code>.</p></td></tr></tbody></table>

### DIV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>DIV(integer1, integer2)</code></td></tr><tr><td>Resultado</td><td>Entero</td></tr><tr><td>Definición</td><td>Devuelve la parte entera de una operación de división en la que <code>&lt;integer1&gt;</code> se divide entre <code>&lt;integer2&gt;</code>.</td></tr><tr><td>Ejemplo</td><td><pre>DIV(11,2) = 5</pre></td></tr></tbody></table>

### EXP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>EXP(number)</code></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Devuelve e elevado a la potencia del <code>&lt;number&gt;</code> dado.</td></tr><tr><td>Ejemplo</td><td><pre>EXP(2) = 7.389<br>EXP(-[Growth Rate]*[Time])</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#LN" class="xref">LN</a></code>.</td></tr></tbody></table>

### FLOOR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>FLOOR(number)</code></td></tr><tr><td>Resultado</td><td>Entero</td></tr><tr><td>Definición</td><td>Redondea un número al <code>&lt;number&gt;</code> más cercano de valor igual o inferior.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">FLOOR(7.9) = 7</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#CEILING" class="xref">CEILING</a></code> y <code><a href="#ROUND" class="xref">ROUND</a></code>.</td></tr><tr><td>Limitaciones de la base de datos</td><td><p><code>FLOOR</code> está disponible a través de los siguientes conectores: Microsoft Excel, Text File, Statistical File, Published Data Source, Amazon EMR Hadoop Hive, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL&nbsp;Server, Salesforce, Spark&nbsp;SQL.</p></td></tr></tbody></table>

### HEXBINX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>HEXBINX(number, number)</code></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Asigna unas coordenadas x, y a la coordenada x de la agrupación hexagonal más cercana. Las agrupaciones tienen una longitud lateral de 1, por lo que es necesario escalar las entradas correctamente.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">HEXBINX([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>Notas</td><td><code>HEXBINX </code> y <code><a href="#HEXBINY" class="xref">HEXBINY</a></code> son funciones de agrupación y trazado para agrupaciones hexagonales. Las agrupaciones hexagonales son una opción eficaz y elegante para mostrar los datos en un plano x/y como un mapa. Dado que los grupos son hexagonales, cada uno se aproxima a un círculo y minimiza las variaciones en la distancia entre el punto de datos y el centro de la agrupación. Esto hace que la agrupación sea más precisa e informativa.</td></tr></tbody></table>

### HEXBINY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>HEXBINY(number, number)</code></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Asigna unas coordenadas x, y a la coordenada y de la agrupación hexagonal más cercana. Las agrupaciones tienen una longitud lateral de 1, por lo que es necesario escalar las entradas correctamente.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">HEXBINY([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#HEXBINX" class="xref">HEXBINX</a></code>.</td></tr></tbody></table>

### LN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>LN(number)</code></td></tr><tr><td>Resultado</td><td><p>Número</p><p>La salida es <code>Null</code> si el argumento es menor o igual a cero.</p></td></tr><tr><td>Definición</td><td>Devuelve el logaritmo natural de un <code>&lt;number&gt;</code>.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">LN(50) = 3.912023005</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#EXP" class="xref">EXP</a></code> y <code><a href="#LOG" class="xref">LOG</a></code>.</td></tr></tbody></table>

### LOG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>LOG(number, [base])</code><p>Si el argumento base opcional no está presente, se utiliza la base 10.</p></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Indica el logaritmo de un número para la base dada.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">LOG(16,4) = 2</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#POWER" class="xref">POWER</a></code> <code><a href="#LN" class="xref">LN</a></code>.</td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>MAX(expression)</code> o <code>MAX(expr1, expr2)</code></td></tr><tr><td>Resultado</td><td>El mismo tipo de datos que el argumento, o <code>NULL&nbsp;</code> si alguna parte del argumento es nula.</td></tr><tr><td>Definición</td><td><p>Indica el máximo de dos argumentos, los cuales deben ser del mismo tipo de datos.</p><p><code>MAX</code> se puede aplicar también a un solo campo como una agregación.</p></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>Notas</td><td><p><b>Para cadenas</b></p><p><code>MAX</code> suele ser el valor que aparece en último lugar en orden alfabético.</p><p class="note">Para las fuentes de datos de bases de datos, el valor de cadena <code>MAX</code> es el valor más alto en la secuencia de orden definido por la base de datos para esta columna.</p><p><b>Para fechas</b></p><p>Para las fechas, <code>MAX</code> es la fecha más reciente. Si <code>MAX</code> es una agregación, el resultado no tendrá una jerarquía de fechas. Si <code>MAX</code> es una comparación, el resultado conservará la jerarquía de fechas.</p><p><b>Como agregación</b></p><p><code>MAX(expression)</code> es una función agregada y devuelve un solo resultado agregado. Se muestra como <code>AGG(expression)</code> en la visualización.</p><p><b>Como comparación</b></p><p><code>MAX(expr1, expr2)</code> compara los dos valores y devuelve un valor de nivel de fila.</p><p>Consulte también <code><a href="#MIN" class="xref">MIN</a></code>.</p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>MIN(expression)</code> o <code>MIN(expr1, expr2)</code></td></tr><tr><td>Resultado</td><td>El mismo tipo de datos que el argumento, o <code>NULL&nbsp;</code> si alguna parte del argumento es nula.</td></tr><tr><td>Definición</td><td><p>Indica el mínimo de dos argumentos, los cuales deben ser del mismo tipo de datos.</p><p><code>MIN </code> se puede aplicar también a un solo campo como una agregación.</p></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>Notas</td><td><p><b>Para cadenas</b></p><p><code>MIN</code> suele ser el valor que aparece en primer lugar en orden alfabético.</p><p class="note">Para las fuentes de datos de bases de datos, el valor de cadena <code>MIN</code> es el valor más bajo en la secuencia de orden definido por la base de datos para esta columna.</p><p><b>Para fechas</b></p><p>Para las fechas, <code>MIN</code> es la fecha más anterior. Si <code>MIN</code> es una agregación, el resultado no tendrá una jerarquía de fechas. Si <code>MIN</code> es una comparación, el resultado conservará la jerarquía de fechas.</p><p><b>Como agregación</b></p><p><code>MIN(expression)</code> es una función agregada y devuelve un solo resultado agregado. Se muestra como <code>AGG(expression)</code> en la visualización.</p><p><b>Como comparación</b></p><p><code>MIN(expr1, expr2)</code> compara los dos valores y devuelve un valor de nivel de fila.</p><p>Consulte también <code><a href="#MAX" class="xref">MAX</a></code>.</p></td></tr></tbody></table>

### PI

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>PI()</code></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Devuelve la constante numérica pi: 3,14159...</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">PI()&nbsp;= 3.14159</pre></td></tr><tr><td>Notas</td><td>Útil para funciones trigonométricas que toman su entrada en radianes. Consulte también <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</td></tr></tbody></table>

### POWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>POWER(number, power)</code></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Eleva el <code>&lt;number&gt;</code> a la <code>&lt;power&gt;</code> especificada.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">POWER(5,3) = 125<br>POWER([Temperature], 2)</pre></td></tr><tr><td>Notas</td><td>También puede usar el símbolo ^, como en <code>5^3 = POWER(5,3) = 125</code><p>Consulte también <code><a href="#EXP" class="xref">EXP</a></code>, <code><a href="#LOG" class="xref">LOG</a></code> y <code><a href="#SQUARE" class="xref">SQUARE</a></code>.</p></td></tr></tbody></table>

### RADIANS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>RADIANS(number)</code></td></tr><tr><td>Resultado</td><td>Número (ángulo en radianes)</td></tr><tr><td>Definición</td><td>Convierte el <code>&lt;number&gt;</code> dado en grados a radianes.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">RADIANS(180) = 3.14159</pre></td></tr><tr><td>Notas</td><td>La función inversa, <code><a href="#DEGREES" class="xref">DEGREES</a></code>, toma un ángulo en radianes y lo devuelve en grados.</td></tr></tbody></table>

### ROUND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ROUND(number, [decimals])</code></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td><p>Redondea <code>&lt;number&gt;</code> a una cantidad de dígitos especificada.</p><p>El argumento opcional <code>decimals</code> especifica la cantidad de puntos decimales de precisión que se incluyen en el resultado final. Si se omiten los <code>decimals</code>, el número se redondea al entero más cercano.</p></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">ROUND(1/3, 2) = 0.33</pre></td></tr><tr><td>Notas</td><td><p>Algunas bases de datos, como SQL Server, permiten especificar una longitud negativa, donde -1 redondea el número a decenas, -2 lo redondea a centenas y así sucesivamente. Esto no es cierto en todas las bases de datos. Por ejemplo, no es cierto en Excel o Access.</p><blockquote><p>[!TIP]</p><p><b>Consejo</b>: Debido a que <code>ROUND</code> puede tener problemas debido a la representación subyacente de los números en punto flotante, como 9,405 redondeando a 9,40, puede ser preferible <a href="https://help.tableau.com/current/pro/desktop/es-es/formatting_specific_numbers.htm">formatear el número</a> con el número deseado de puntos decimales en lugar de redondearlo. Dar formato a 9,405 con dos decimales producirá el 9,41 esperado.</p></blockquote><p>Consulte también <code><a href="#CEILING" class="xref">CEILING</a></code> y <code><a href="#FLOOR" class="xref">FLOOR</a></code>.</p></td></tr></tbody></table>

### SIGN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>SIGN(number)</code></td></tr><tr><td>Resultado</td><td>-1, 0 o 1</td></tr><tr><td>Definición</td><td>Devuelve la firma de un <code>&lt;number&gt;</code>: los posibles valores de devolución son -1 si el número es negativo, 0 si el número es cero, o 1 si el número es positivo.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">SIGN(AVG(Profit)) = -1</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#ABS" class="xref">ABS</a></code>.</td></tr></tbody></table>

### SIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>SIN(number)</code><p>El argumento numérico es el ángulo en radianes.</p></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Indica el seno de un ángulo.</td></tr><tr><td>Ejemplo</td><td><pre>SIN(0) = 1.0<br>SIN(PI( )/4) = 0.707106781186548</pre></td></tr><tr><td>Notas</td><td><p>La función inversa, <code><a href="#ASIN" class="xref">ASIN</a></code>, toma el seno como argumento y devuelve el ángulo en radianes.</p><p>Consulte también <code><a href="#PI" class="xref">PI</a></code>. Para convertir un ángulo de grados a radianes, use <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</p></td></tr></tbody></table>

### SQRT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>SQRT(number)</code></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Devuelve la raíz cuadrada de un <code>&lt;number&gt;</code>.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">SQRT(25) = 5</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#SQUARE" class="xref">SQUARE</a></code>.</td></tr></tbody></table>

### SQUARE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>SQUARE(number)</code></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Devuelve el cuadrado de un <code>&lt;number&gt;</code>.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">SQUARE(5) = 25</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#SQRT" class="xref">SQRT</a></code> y <code><a href="#POWER" class="xref">POWER</a></code>.</td></tr></tbody></table>

### TAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>TAN(number)</code><p>El argumento numérico es el ángulo en radianes.</p></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Indica la tangente de un ángulo.</td></tr><tr><td>Ejemplo</td><td><pre>TAN(PI ( )/4) = 1.0</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#ATAN2" class="xref">ATAN2</a></code>,<code><a href="#COT" class="xref">COT</a></code> y <code><a href="#PI" class="xref">PI</a></code>. Para convertir un ángulo de grados a radianes, use <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</td></tr></tbody></table>

### ZN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ZN(expression)</code></td></tr><tr><td>Resultado</td><td>Cualquiera, o o</td></tr><tr><td>Definición</td><td><p>Indica la <code>&lt;expression&gt;</code> si no es null, de lo contrario, indica cero.</p><p>Utilice esta función para reemplazar los valores nulos con ceros.</p></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">ZN(Grade) = 0</pre></td></tr><tr><td>Notas</td><td>Esta es una función muy útil cuando se utilizan campos que pueden contener valores nulos en un cálculo. Al incluir el campo en <code>ZN</code>, puede evitar errores causados al calcular con valores nulos.</td></tr></tbody></table>  

## Crear un cálculo numérico

Siga los pasos que se indican a continuación para aprender a crear un cálculo numérico.

1. En Tableau Desktop, conéctese a la fuente de datos guardada **Muestra - Supertienda**, que se incluye con Tableau.
2. Vaya a una hoja de trabajo y seleccione Análisis \> Crear campo calculado.
3. En el editor de cálculo que se abre, haga lo siguiente:

- Asigne el nombre Minimum Sales (ventas mínimas) a la transacción del campo calculado
- Escriba la fórmula siguiente:
    
    `MIN(Sales)`
- Cuando haya terminado, haga clic en Aceptar.

El nuevo cálculo numérico aparece en **Medidas** del panel **Datos**. Igual que con el resto de los campos, puede usarlo en una o más visualizaciones.

Cuando Minimum Sales se coloca en Texto en la tarjeta Marcas de la hoja de trabajo, su nombre cambia **a AGG(Minimum Sales),** lo que indica que no se puede agregar más, puesto que ya se ha agregado al nivel mínimo de detalle (el valor de ventas más pequeño de todos los registros).

Este ejemplo muestra las ventas mínimas por categoría.

![Una tabla que muestra categorías y sus valores asociados.](/tableau/current/es-es/public/desktop/es-es/Img/number_function1.png)

Cuando la subcategoría se incluye en la vista, se muestran las ventas mínimas para cada subcategoría.

![Una tabla que muestra la cantidad de artículos dentro de diferentes categorías y subcategorías.](/tableau/current/es-es/public/desktop/es-es/Img/number_function2.png)

## Consulte también

[Funciones en Tableau](https://help.tableau.com/current/public/desktop/es-es/functions.htm)

[Funciones de Tableau (alfabéticamente)](https://help.tableau.com/current/public/desktop/es-es/functions_all_alphabetical.htm)

[Funciones de Tableau (por categorías)](https://help.tableau.com/current/public/desktop/es-es/functions_all_categories.htm)

[Redactar cálculos en Tableau](https://help.tableau.com/current/public/desktop/es-es/functions_operators.htm)