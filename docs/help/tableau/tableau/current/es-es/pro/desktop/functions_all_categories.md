---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e374339971dbfd5424e316c365e31775b86567e525b327c0209d6ece4bb5250
title: Todas las funciones (por categorías)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/functions_all_categories.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/functions_all_categories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c943790cbe6c82d9baad43e9ff368b3d9839d0bcd4911fc1afc7f04329c7a47
description: Reference of all Tableau calculation functions organized by category.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Funciones de Tableau (por categorías)

Las funciones de Tableau de esta referencia están organizadas por categorías. Haga clic en una categoría para explorar sus funciones. O pulse Ctr+F (Comando - F en Mac) para abrir un cuadro de búsqueda que puede utilizar para buscar una función específica en la página.

Funciones numéricas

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

Funciones de cadena

### ASCII

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ASCII(string)</code></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Devuelve el código ASCII del primer carácter de una <code>&lt;string&gt;</code>.</td></tr><tr><td>Ejemplo</td><td><pre>ASCII('A') = 65</pre></td></tr><tr><td>Notas</td><td>Este es el inverso de la función <code>CHAR</code>.</td></tr></tbody></table>

### CHAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>CHAR(number)</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Devuelve el carácter codificado por el <code>&lt;number&gt;</code> de código ASCII.</td></tr><tr><td>Ejemplo</td><td><pre>CHAR(65) = 'A'</pre></td></tr><tr><td>Notas</td><td>Este es el inverso de la función <code>ASCII</code>.</td></tr></tbody></table>

### CONTAINS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>CONTAINS(string, substring)</code></td></tr><tr><td>Resultado</td><td>Booleano</td></tr><tr><td>Definición</td><td>Indica true si la cadena dada contiene la subcadena especificada.</td></tr><tr><td>Ejemplo</td><td><pre>CONTAINS("Calculation", "alcu") = true</pre></td></tr><tr><td>Notas</td><td><p>Consulte también la <a href="https://help.tableau.com/current/pro/desktop/es-es/functions_functions_logical.htm" target="_blank">función lógica</a> <code>IN</code> así como RegEx compatible en la <a href="https://help.tableau.com/current/pro/desktop/es-es/functions_functions_additional.htm" target="_blank">documentación de funciones adicionales</a>.</p><p>Dependiendo de la fuente de datos, CONTAINS puede distinguir entre mayúsculas y minúsculas. Es decir, para algunas fuentes de datos, <code>CONTAINS("Calculation", "ALCU") = false</code> pero <code>CONTAINS("Calculation", "alcu") = true</code>. Consulte también <a href="#UPPER" class="xref">UPPER</a>, <a href="#LOWER" class="xref">LOWER</a> y <a href="#PROPER" class="xref">PROPER</a></p></td></tr></tbody></table>

### ENDSWITH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ENDSWITH(string, substring)</code></td></tr><tr><td>Resultado</td><td>Booleano</td></tr><tr><td>Definición</td><td>Indica true si la cadena dada finaliza con la subcadena especificada. Se ignoran los espacios posteriores en blanco.</td></tr><tr><td>Ejemplo</td><td><pre>ENDSWITH("Tableau", "leau") = true</pre></td></tr><tr><td>Notas</td><td>Consulte también la RegEx compatibles en la <a href="https://help.tableau.com/current/pro/desktop/es-es/functions_functions_additional.htm" target="_blank">documentación de funciones adicionales</a>.</td></tr></tbody></table>

### FIND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>FIND(string, substring, [start])</code></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td><p>Indica la posición de índice de la subcadena en la cadena, o 0 si no se encuentra la subcadena. El primer carácter de la cadena es la posición 1.</p><p>Si se agrega el argumento numérico opcional <code>start</code>, la función ignora cualquier instancia de subcadena que aparece antes de la posición de inicio.</p></td></tr><tr><td>Ejemplo</td><td><pre>FIND("Calculation", "alcu") = 2</pre><pre>FIND("Calculation", "Computer") = 0</pre><pre xml:space="preserve">FIND("Calculation", "a", 3) = 7</pre><pre xml:space="preserve">FIND("Calculation", "a", 2) = 2</pre><pre xml:space="preserve">FIND("Calculation", "a", 8) = 0</pre></td></tr><tr><td>Notas</td><td>Consulte también la RegEx compatibles en la <a href="https://help.tableau.com/current/pro/desktop/es-es/functions_functions_additional.htm" target="_blank">documentación de funciones adicionales</a>.</td></tr></tbody></table>

### FINDNTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>FINDNTH(string, substring, occurrence)</code></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Indica la posición de la aparición número n de la subcadena dentro de la cadena especificada, donde n se define mediante el argumento de aparición.</td></tr><tr><td>Ejemplo</td><td><pre>FINDNTH("Calculation", "a", 2) = 7</pre></td></tr><tr><td>Notas</td><td><p><code>FINDNTH</code> no está disponible en todas las fuentes de datos.</p><p>Consulte también la RegEx compatibles en la <a href="https://help.tableau.com/current/pro/desktop/es-es/functions_functions_additional.htm" target="_blank">documentación de funciones adicionales</a>.</p></td></tr></tbody></table>

### LEFT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>	LEFT(string, number)</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Devuelve el <code>&lt;number&gt;</code> de caracteres que se encuentra en el extremo izquierdo de la cadena.</td></tr><tr><td>Ejemplo</td><td><pre>LEFT("Matador", 4) = "Mata"</pre></td></tr><tr><td>Notas</td><td>Consulte también <a href="#MID" class="xref">MID</a> y <a href="#RIGHT" class="xref">RIGHT</a>.</td></tr></tbody></table>

### LEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>LEN(string)</code></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Indica la longitud de la cadena.</td></tr><tr><td>Ejemplo</td><td><pre>LEN("Matador") = 7</pre></td></tr><tr><td>Notas</td><td>No confundir con la <a href="https://help.tableau.com/current/pro/desktop/es-es/functions_functions_spatial.htm" target="_blank">función espacial</a> <code>LENGTH</code>.</td></tr></tbody></table>

### LOWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>LOWER(string)</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Devuelve la <code>&lt;string&gt;</code> proporcionada con todos los caracteres en minúscula.</td></tr><tr><td>Ejemplo</td><td><pre>LOWER("ProductVersion") = "productversion"</pre></td></tr><tr><td>Notas</td><td>Consulte también <a href="#UPPER" class="xref">UPPER</a> y <a href="#PROPER" class="xref">PROPER</a>.</td></tr></tbody></table>

### LTRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>	LTRIM(string)</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Devuelve la <code>&lt;string&gt;</code> proporcionada con todos los espacios iniciales eliminados.</td></tr><tr><td>Ejemplo</td><td><pre>LTRIM(" Matador ") = "Matador "</pre></td></tr><tr><td>Notas</td><td>Consulte también <a href="#RTRIM" class="xref">RTRIM</a>.</td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>MAX(expression)</code> o <code>MAX(expr1, expr2)</code></td></tr><tr><td>Resultado</td><td>El mismo tipo de datos que el argumento, o <code>NULL&nbsp;</code> si alguna parte del argumento es nula.</td></tr><tr><td>Definición</td><td><p>Indica el máximo de dos argumentos, los cuales deben ser del mismo tipo de datos.</p><p><code>MAX</code> se puede aplicar también a un solo campo como una agregación.</p></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>Notas</td><td><p><b>Para cadenas</b></p><p><code>MAX</code> suele ser el valor que aparece en último lugar en orden alfabético.</p><p class="note">Para las fuentes de datos de bases de datos, el valor de cadena <code>MAX</code> es el valor más alto en la secuencia de orden definido por la base de datos para esta columna.</p><p><b>Para fechas</b></p><p>Para las fechas, <code>MAX</code> es la fecha más reciente. Si <code>MAX</code> es una agregación, el resultado no tendrá una jerarquía de fechas. Si <code>MAX</code> es una comparación, el resultado conservará la jerarquía de fechas.</p><p><b>Como agregación</b></p><p><code>MAX(expression)</code> es una función agregada y devuelve un solo resultado agregado. Se muestra como <code>AGG(expression)</code> en la visualización.</p><p><b>Como comparación</b></p><p><code>MAX(expr1, expr2)</code> compara los dos valores y devuelve un valor de nivel de fila.</p><p>Consulte también <code><a href="#MIN" class="xref">MIN</a></code>.</p></td></tr></tbody></table>

### MID

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>(MID(string, start, [length])</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td><p>Devuelve una cadena que empieza en la posición <code>start</code> especificada. El primer carácter de la cadena es la posición 1.</p><p>Si se agrega el argumento numérico opcional <code>length</code>, la cadena indicada incluye solo esa cantidad de caracteres.</p></td></tr><tr><td>Ejemplo</td><td><pre>MID("Calculation", 2) = "alculation"</pre><pre>MID("Calculation", 2, 5) ="alcul"</pre></td></tr><tr><td>Notas</td><td>Consulte también la RegEx compatibles en la <a href="https://help.tableau.com/current/pro/desktop/es-es/functions_functions_additional.htm" target="_blank">documentación de funciones adicionales</a>.</td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>MIN(expression)</code> o <code>MIN(expr1, expr2)</code></td></tr><tr><td>Resultado</td><td>El mismo tipo de datos que el argumento, o <code>NULL&nbsp;</code> si alguna parte del argumento es nula.</td></tr><tr><td>Definición</td><td><p>Indica el mínimo de dos argumentos, los cuales deben ser del mismo tipo de datos.</p><p><code>MIN </code> se puede aplicar también a un solo campo como una agregación.</p></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>Notas</td><td><p><b>Para cadenas</b></p><p><code>MIN</code> suele ser el valor que aparece en primer lugar en orden alfabético.</p><p class="note">Para las fuentes de datos de bases de datos, el valor de cadena <code>MIN</code> es el valor más bajo en la secuencia de orden definido por la base de datos para esta columna.</p><p><b>Para fechas</b></p><p>Para las fechas, <code>MIN</code> es la fecha más anterior. Si <code>MIN</code> es una agregación, el resultado no tendrá una jerarquía de fechas. Si <code>MIN</code> es una comparación, el resultado conservará la jerarquía de fechas.</p><p><b>Como agregación</b></p><p><code>MIN(expression)</code> es una función agregada y devuelve un solo resultado agregado. Se muestra como <code>AGG(expression)</code> en la visualización.</p><p><b>Como comparación</b></p><p><code>MIN(expr1, expr2)</code> compara los dos valores y devuelve un valor de nivel de fila.</p><p>Consulte también <code><a href="#MAX" class="xref">MAX</a></code>.</p></td></tr></tbody></table>

### PROPER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>PROPER(string)</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td><p>Devuelve la <code>&lt;string&gt;</code> proporcionada con la primera letra de cada palabra en mayúscula y las letras restantes en minúsculas.</p></td></tr><tr><td>Ejemplo</td><td><pre>PROPER("PRODUCT name") = "Product Name"</pre><pre>PROPER("darcy-mae") = "Darcy-Mae"</pre></td></tr><tr><td>Notas</td><td><p>Los espacios y los caracteres no alfanuméricos, como la puntuación, se tratan como separadores.</p><p>Consulte también <a href="#LOWER" class="xref">LOWER</a> y <a href="#UPPER" class="xref">UPPER</a>.</p></td></tr> <tr><td>Limitaciones de la base de datos</td><td>PROPER solo está disponible para algunos archivos planos y en extracciones. Si necesita usar PROPER en una fuente de datos que de otro modo no lo admite, considere usar una extracción.</td></tr></tbody></table>

### REPLACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>REPLACE(string, substring, replacement</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Busca <code>&lt;string&gt;</code> para <code>&lt;substring&gt;</code> y lo reemplaza con <code>&lt;replacement&gt;</code>. Si no se encuentra <code>&lt;substring&gt;</code>, se elimina el cambio a la cadena.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">REPLACE("Version 3.8", "3.8", "4x") = "Version 4x"</pre></td></tr><tr><td>Notas</td><td>Consulte también <code>REGEXP_REPLACE</code> en la <a href="https://help.tableau.com/current/pro/desktop/es-es/functions_functions_additional.htm" target="_blank">documentación de funciones adicionales</a>.</td></tr></tbody></table>

### RIGHT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>RIGHT(string, number)</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Devuelve el <code>&lt;number&gt;</code> de caracteres que se encuentra en el extremo derecho de la cadena.</td></tr><tr><td>Ejemplo</td><td><pre>RIGHT("Calculation", 4) = "tion"</pre></td></tr><tr><td>Notas</td><td>Consulte también <a href="#LEFT" class="xref">LEFT</a> y <a href="#MID" class="xref">MID</a>.</td></tr></tbody></table>

### RTRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>RTRIM(string)</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Devuelve la <code>&lt;string&gt;</code> proporcionada con todos los espacios posteriores eliminados.</td></tr><tr><td>Ejemplo</td><td><pre>RTRIM(" Calculation ") = " Calculation"</pre></td></tr><tr><td>Notas</td><td>Consulte también <a href="#LTRIM" class="xref">LTRIM</a> y <a href="#TRIM" class="xref">TRIM</a>.</td></tr></tbody></table>

### SPACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>SPACE(number)</code></td></tr><tr><td>Resultado</td><td>Cadena (específicamente, solo espacios)</td></tr><tr><td>Definición</td><td>Devuelve una cadena compuesta por el número especificado de espacios repetidos.</td></tr><tr><td>Ejemplo</td><td><pre>SPACE(2) = "  "</pre></td></tr></tbody></table>

### SPLIT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>SPLIT(string, delimiter, token number)</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Indica una subcadena a partir de una cadena (usa un carácter delimitador para dividir la cadena en una secuencia de tokens).</td></tr><tr><td>Ejemplo</td><td><pre>SPLIT ("a-b-c-d", "-", 2) = "b"</pre><pre>SPLIT ("a|b|c|d", "|", -2) = "c"</pre></td></tr><tr><td>Notas</td><td><p>La cadena se interpreta como una secuencia alterna de delimitadores y tokens. Para la cadena <code>abc-defgh-i-jkl</code>, donde el carácter delimitador es “<code>-</code>”, los tokens son (1) <code>abc</code>, (2) <code>defgh</code>, (3) <code>i</code> y (4) <code>jlk</code>.</p><p><code>SPLIT</code> devuelve el token que se corresponde con el número de token. Cuando el número de token es positivo, los tokens se cuentan empezando desde el extremo izquierdo de la cadena; cuando el número de token es negativo, los tokens se cuentan empezando desde la derecha.</p><p>Consulte también REGEX compatible en la <a href="https://help.tableau.com/current/pro/desktop/es-es/functions_functions_additional.htm" target="_blank">documentación de funciones adicionales</a>.</p></td></tr><tr><td>Limitaciones de la base de datos</td><td><p>Los comandos de división y división personalizada están disponibles para los siguientes tipos de fuentes de datos: extracciones de datos de Tableau, Microsoft Excel, archivos de texto, archivos PDF, Salesforce, OData, Microsoft Azure Market Place, Google Analytics, Vertica, Oracle, MySQL, PostgreSQL, Teradata, Amazon Redshift, Aster Data, Google Big Query, Cloudera Hadoop Hive, Hortonworks Hive y Microsoft SQL Server.</p><p>Algunas fuentes de datos imponen límites en la división de cadenas. Consulte las limitaciones de la función SPLIT más adelante en este tema.</p></td></tr></tbody></table>

### STARTSWITH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>STARTSWITH(string, substring)</code></td></tr><tr><td>Resultado</td><td>Booleano</td></tr><tr><td>Definición</td><td>Indica true si la <code>string</code> comienza por la <code>substring</code>. Se ignoran los espacios iniciales en blanco.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">STARTSWITH("Matador, "Ma") = TRUE</pre></td></tr><tr><td>Notas</td><td>Consulte también <a href="#CONTAINS" class="xref">CONTAINS</a> así como RegEx compatible en la <a href="https://help.tableau.com/current/pro/desktop/es-es/functions_functions_additional.htm" target="_blank">documentación de funciones adicionales</a>.</td></tr></tbody></table>

### TRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>TRIM(string)</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Devuelve la <code>&lt;string&gt;</code> proporcionada con los espacios iniciales y posteriores eliminados.</td></tr><tr><td>Ejemplo</td><td><pre>TRIM(" Calculation ") = "Calculation"</pre></td></tr><tr><td>Notas</td><td>Consulte también <a href="#LTRIM" class="xref">LTRIM</a> y <a href="#RTRIM" class="xref">RTRIM</a>.</td></tr></tbody></table>

### UPPER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>UPPER(string)</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Devuelve la <code>&lt;string&gt;</code> proporcionada con todos los caracteres en mayúscula.</td></tr><tr><td>Ejemplo</td><td><pre>UPPER("Calculation") = "CALCULATION"</pre></td></tr><tr><td>Notas</td><td>Consulte también <a href="#PROPER" class="xref">PROPER</a> y <a href="#LOWER" class="xref">LOWER</a>.</td></tr></tbody></table>

Funciones de fecha

**Nota:** Las funciones de fecha no tienen en cuenta el inicio del año fiscal configurado. Consulte [Fechas fiscales](https://help.tableau.com/current/pro/desktop/es-es/dates_fiscal.htm).

### DATE

Escriba la función de conversión que cambia las expresiones de cadenas y números en fechas, siempre que estén en un formato reconocible.

<table class="table--plain"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>DATE(expression)</code></td></tr><tr><td>Resultado</td><td>Fecha</td></tr><tr><td>Definición</td><td>Devuelve una fecha dada a una expresión de número, cadena o <code>&lt;expression&gt;</code> de fecha.</td></tr><tr><td>Ejemplo</td><td><pre>DATE([Employee Start Date])</pre><pre>DATE("September 22, 2018") </pre><pre xml:space="preserve">DATE("9/22/2018")</pre><pre>DATE(#2018-09-22 14:52#)</pre></td></tr><tr><td>Notas</td><td><p>A diferencia de <code><a href="#DATEPARS" class="xref">DATEPARSE</a></code>, no es necesario proporcionar un patrón, ya que <code>DATE</code> reconoce automáticamente muchos formatos de fecha estándar. Si <code>DATE</code> no reconoce la entrada, intente usar <code>DATEPARSE</code> y especifique el formato.</p><p><code><a href="#MAKEDATE" class="xref">MAKEDATE</a></code> es otra función similar, pero <code>MAKEDATE</code> requiere la entrada de valores numéricos para el año, el mes y el día.</p></td></tr></tbody></table>

### DATEADD

Agrega un número específico de partes de fecha (meses, días, etc.) a la fecha de inicio.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>DATEADD(date_part, interval, date)</code></td></tr><tr><td>Resultado</td><td>Fecha</td></tr><tr><td>Definición</td><td>Indica la <code>&lt;date&gt;</code> con el valor numérico especificado de <code>&lt;interval&gt;</code> ya añadido a la <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code> especificada de la fecha en cuestión. Por ejemplo, agregar tres meses o 12 días a una fecha de inicio.</td></tr><tr><td>Ejemplo</td><td><p>Retrasar todas las fechas de vencimiento por una semana</p><pre>DATEADD('week', 1, [due date])</pre><p>Agregar 280 días a la fecha 20 de febrero de 2021</p><pre xml:space="preserve">DATEADD('day', 280, #2/20/21#) = #November 27, 2021#</pre></td></tr><tr><td>Notas</td><td>Admite fechas ISO 8601.</td></tr></tbody></table>

### DATEDIFF

Devuelve el número de partes de fechas (semanas, años, etc.) entre dos fechas.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>DATEDIFF(date_part, date1, date2, [start_of_week])</code></td></tr><tr><td>Resultado</td><td>Entero</td></tr><tr><td>Definición</td><td>Indica la diferencia entre <code>&lt;date1&gt;</code> y <code>&lt;date2&gt;</code> que se expresa en unidades de <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code>. Por ejemplo, restar las fechas en que alguien entró y salió de una banda para ver cuánto tiempo estuvo en la banda.</td></tr><tr><td>Ejemplo</td><td><p>Número de días entre el 25 de marzo de 1986 y el 20 de febrero de 2021</p><pre>DATEDIFF('day', #3/25/1986#, #2/20/2021#) = 12,751</pre><p>¿Cuántos meses estuvo alguien en una banda?</p><pre>DATEDIFF('month', [date joined band], [date left band])</pre></td></tr><tr><td>Notas</td><td>Admite fechas ISO 8601.</td></tr></tbody></table>

### DATENAME

Devuelve el nombre de la parte de la fecha especificada como una cadena discreta.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>DATENAME(date_part, date, [start_of_week])</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Indica <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code> de <code>&lt;date&gt;</code> como una cadena.</td></tr><tr><td>Ejemplo</td><td><pre>DATENAME('year', #3/25/1986#) = "1986"</pre><pre>DATENAME('month', #1986-03-25#) = "March"</pre></td></tr><tr><td>Notas</td><td><p>Admite fechas ISO 8601.</p><p>Un cálculo muy similar es <a href="#DATEPART" class="xref">DATEPART</a>, que devuelve el valor de la parte de la fecha especificada como un entero continuo. <code>DATEPART</code> puede ser más rápido porque es una operación numérica.</p><p>Al cambiar los atributos del resultado del cálculo (dimensión o medida, continua o discreta) y el formato de fecha, los resultados de <code>DATEPART</code> y <code>DATENAME</code> se pueden formatear para que sean idénticos.</p><p>Una función inversa es <a href="#DATEPARS" class="xref">DATEPARSE</a>, que toma un valor de cadena y lo formatea como una fecha.</p></td></tr></tbody></table>

### DATEPARSE

Devuelve cadenas formateadas específicamente como fechas.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>DATEPARSE(date_format, date_string)</code></td></tr><tr><td>Resultado</td><td>Fecha</td></tr><tr><td>Definición</td><td>El argumento <code>&lt;date_format&gt;</code> describe cómo se organiza el campo <code>&lt;date_string&gt;</code>. Debido a la variedad de formas en que se puede ordenar, el campo de cadena <code>&lt;date_format&gt;</code> debe coincidir exactamente. Para ver una explicación completa y los detalles de formato, consulte <a href="https://help.tableau.com/current/pro/desktop/es-es/data_dateparse.htm" target="_blank">Convertir un campo en un campo de fecha</a></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">DATEPARSE('yyyy-MM-dd', "1986-03-25") = #March 25, 1986#</pre></td></tr><tr><td>Notas</td><td><p><code><a href="#top" class="xref">DATE</a></code> es una función similar que reconoce automáticamente muchos formatos de fecha estándar. <code>DATEPARSE</code> puede ser una opción mejor si <code>DATE</code> no reconoce el patrón de entrada.</p><p><code><a href="#MAKEDATE" class="xref">MAKEDATE</a></code> es otra función similar, pero <code>MAKEDATE</code> requiere la entrada de valores numéricos para el año, el mes y el día.</p><p>Las funciones inversas, que separan las fechas y devuelven el valor de sus partes, son <code><a href="#DATEPART" class="xref">DATEPART</a></code> (salida de entero) y <code><a href="#DATENAME" class="xref">DATENAME</a></code> (salida de cadena).</p></td></tr><tr><td>Limitaciones de la base de datos</td><td><p><code>DATEPARSE</code> está disponible por medio de los siguientes conectores:&nbsp;conexiones de archivos de texto y de Excel no heredadas, Amazon EMR Hadoop Hive, Cloudera Hadoop, Hojas de cálculo de Google, Hortonworks Hadoop Hive, MapR Hadoop Hive, MySQL, Oracle, PostgreSQL y extracciones de Tableau. Algunos formatos pueden no estar disponibles para todas las conexiones.</p><p><code>DATEPARSE</code> no es compatible con las variantes de Hive. Solo se admiten Denodo, Drill y Snowflake.</p></td></tr></tbody></table>

### DATEPART

Devuelve el nombre de la parte de la fecha especificada como un entero.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>DATEPART(date_part, date, [start_of_week])</code></td></tr><tr><td>Resultado</td><td>Entero</td></tr><tr><td>Definición</td><td>Indica <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code> de <code>&lt;date&gt;</code> como un entero.</td></tr><tr><td>Ejemplo</td><td><pre>DATEPART('year', #1986-03-25#) = 1986</pre><pre>DATEPART('month', #1986-03-25#) = 3</pre></td></tr><tr><td>Notas</td><td><p>Admite fechas ISO 8601.</p><p>Un cálculo muy similar es <code><a href="#DATENAME" class="xref">DATENAME</a></code>, que devuelve el nombre de la parte de la fecha especificada como una cadena discreta. <code>DATEPART</code> puede ser más rápido porque es una operación numérica. Al cambiar los atributos del campo (dimensión o medida, continua o discreta) y el formato de la fecha, los resultados de <code>DATEPART</code> y <code>DATENAME</code> se pueden formatear para que sean idénticos.</p><p>Una función inversa es <code><a href="#DATEPARS" class="xref">DATEPARSE</a></code>, que toma un valor de cadena y lo formatea como una fecha.</p></td></tr></tbody></table>

### DATETRUNC

Esta función se puede considerar como un redondeo de fechas. Toma una fecha específica y devuelve una versión de esa fecha en la especificidad deseada. Debido a que cada fecha debe tener un valor para el día, el mes, el trimestre y el año, `DATETRUNC` establece los valores como el valor más bajo para cada parte de la fecha hasta la parte de la fecha especificada. Consulte el ejemplo para obtener más información.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>DATETRUNC(date_part, date, [start_of_week])</code></td></tr><tr><td>Resultado</td><td>Fecha</td></tr><tr><td>Definición</td><td>Trunca la <code>&lt;date&gt;</code> a la precisión especificada por la <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code>. Esta función indica una fecha nueva. Por ejemplo, al truncar una fecha que está en la mitad del mes en el nivel de mes, esta función indica el primer día del mes.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">DATETRUNC('day', #9/22/2018#) = #9/22/2018#</pre><pre xml:space="preserve">DATETRUNC('iso-week', #9/22/2018#) = #9/17/2018#</pre><p>(el lunes de la semana que contiene el 22/09/2018)</p><pre xml:space="preserve">DATETRUNC(quarter, #9/22/2018#) = #7/1/2018# </pre><p>(el primer día del trimestre que contiene el 22/09/2018)</p><p class="note">Nota: Para semana e iso-semana, <code>start_of_week</code> entra en juego. Las iso-semanas siempre comienzan el lunes. Para la configuración regional de este ejemplo, un <code>start_of_week</code> sin especificar significa que la semana comienza el domingo.</p></td></tr><tr><td>Notas</td><td><p>Admite fechas ISO 8601.</p><p>No debería usar <code>DATETRUNC</code> para, por ejemplo, dejar de mostrar la hora de un campo de fecha y hora en una visualización. Si desea truncar la visualización de una fecha en lugar de redondear su precisión, <a href="https://help.tableau.com/current/pro/desktop/es-es/dates_custom_date_formats.htm" target="_blank">ajuste el formato</a>.</p><p>Por ejemplo, <code>DATETRUNC('day', #5/17/2022 3:12:48 PM#)</code>, si se formatea en la visualización para mostrar segundos, se mostrará como <code>5/17/2022 12:00:00 AM</code>. El valor se trunca a día, pero la pantalla pasa a segundos.</p></td></tr></tbody></table>

### DAY

Devuelve el día de del mes (1-31) como un entero.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>DAY(date)</code></td></tr><tr><td>Resultado</td><td>Entero</td></tr><tr><td>Definición</td><td>Devuelve el día de la <code>&lt;date&gt;</code> dada como un entero.</td></tr><tr><td>Ejemplo</td><td><pre>Day(#September 22, 2018#) = 22</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">QUARTER</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code>y los equivalentes ISO.</td></tr></tbody></table>

### ISDATE

Comprueba si la cadena tiene un formato de fecha válido.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ISDATE(string)</code></td></tr><tr><td>Resultado</td><td>Booleano</td></tr><tr><td>Definición</td><td>Devuelve true si una <code>&lt;string&gt;</code> dada es una fecha válida.</td></tr><tr><td>Ejemplo</td><td><pre>ISDATE(09/22/2018) = true</pre><pre>ISDATE(22SEP18) = false</pre></td></tr><tr><td>Notas</td><td>El argumento requerido debe ser una cadena. ISDATE no se puede utilizar para un campo con un tipo de datos de fecha; el cálculo devolverá un error.</td></tr></tbody></table>

### ISOQUARTER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ISOQUARTER(date)</code></td></tr><tr><td>Resultado</td><td>Entero</td></tr><tr><td>Definición</td><td>Devuelve el trimestre basado en semanas ISO8601 de una <code>&lt;date&gt;</code> dada como un número entero.</td></tr><tr><td>Ejemplo</td><td><pre>ISOQUARTER(#1986-03-25#) = 1</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> y los no ISO equivalentes.</td></tr></tbody></table>

### ISOWEEK

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ISOWEEK(date)</code></td></tr><tr><td>Resultado</td><td>Entero</td></tr><tr><td>Definición</td><td>Devuelve la semana basada en semanas ISO8601 de una <code>&lt;date&gt;</code> dada como un número entero.</td></tr><tr><td>Ejemplo</td><td><pre>ISOWEEK(#1986-03-25#) = 13</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> y los no ISO equivalentes.</td></tr></tbody></table>

### ISOWEEKDAY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ISOWEEKDAY(date)</code></td></tr><tr><td>Resultado</td><td>Entero</td></tr><tr><td>Definición</td><td>Devuelve el día de la semana basado en semanas ISO8601 de una <code>&lt;date&gt;</code> dada como un número entero.</td></tr><tr><td>Ejemplo</td><td><pre>ISOWEEKDAY(#1986-03-25#) = 2</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> y los no ISO equivalentes.</td></tr></tbody></table>

### ISOYEAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ISOYEAR(date)</code></td></tr><tr><td>Resultado</td><td>Entero</td></tr><tr><td>Definición</td><td>Devuelve el año basado en semanas ISO8601 de una determinada <code>&lt;date&gt;</code> como un número entero.</td></tr><tr><td>Ejemplo</td><td><pre>ISOYEAR(#1986-03-25#) = 1,986</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code> y los no ISO equivalentes.</td></tr></tbody></table>

### MAKEDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>MAKEDATE(year, month, day)</code></td></tr><tr><td>Resultado</td><td>Fecha</td></tr><tr><td>Definición</td><td>Devuelve un valor de fecha construido a partir del <code>&lt;year&gt;</code>, <code>&lt;month&gt;</code> y <code>&lt;day&gt;</code> especificados.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">MAKEDATE(1986,3,25) = #1986-03-25#</pre></td></tr><tr><td>Notas</td><td><p class="note"><b>Nota</b>: Los valores ingresados incorrectamente se ajustarán a una fecha, como <code>MAKEDATE(2020,4,31) = May 1, 2020</code> en lugar de devolver un error de que no existe el 31 de abril.</p><p>Disponible para las extracciones de datos de Tableau. Compruebe la disponibilidad en otras fuentes de datos.</p><p><code>MAKEDATE</code> requiere entradas numéricas para las partes de una fecha. Si sus datos son una cadena que debería ser una fecha, pruebe la función <code><a href="#top" class="xref">DATE</a></code>. <code>DATE</code> reconoce automáticamente muchos formatos de fecha estándar. Si <code>DATE</code> no reconoce la entrada, pruebe a usar <code><a href="#DATEPARS" class="xref">DATEPARSE</a></code>.</p></td></tr></tbody></table>

### MAKEDATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>MAKEDATETIME(date, time)</code></td></tr><tr><td>Resultado</td><td>Datetime</td></tr><tr><td>Definición</td><td>Devuelve una fecha y una hora que combinan una <code>&lt;date&gt;</code> y una <code>&lt;time&gt;</code>. La fecha puede ser de tipo fecha, fecha y hora o cadena. La hora debe ser fecha y hora.</td></tr><tr><td>Ejemplo</td><td><pre>MAKEDATETIME("1899-12-30", #07:59:00#) = #12/30/1899 7:59:00 AM#</pre><pre>MAKEDATETIME([Date], [Time]) = #1/1/2001 6:00:00 AM#</pre></td></tr><tr><td>Notas</td><td><p>Esta función solo está disponible para las conexiones compatibles con MySQL (que en Tableau son MySQL y Amazon Aurora).</p><p><code><a href="#MAKETIME" class="xref">MAKETIME</a></code> es una función similar disponible para las extracciones de datos de Tableau y algunas otras fuentes de datos.</p></td></tr></tbody></table>

### MAKETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>MAKETIME(hour, minute, second)</code></td></tr><tr><td>Resultado</td><td>Datetime</td></tr><tr><td>Definición</td><td>Devuelve un valor de fecha construido a partir del <code>&lt;hour&gt;</code>, <code>&lt;minute&gt;</code> y <code>&lt;second&gt;</code> especificados.</td></tr><tr><td>Ejemplo</td><td><pre>MAKETIME(14, 52, 40) = #1/1/1899 14:52:40#</pre></td></tr><tr><td>Notas</td><td><p>Debido a que Tableau no admite un tipo de datos de hora, solo fecha y hora, la salida es una fecha y hora. La porción de fecha del campo será 1/1/1899.</p><p>Función similar a <code><a href="#MAKEDATETIME" class="xref">MAKEDATETIME</a></code>, que solo está disponible para conexiones compatibles con MYSQL.</p></td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>MAX(expression)</code> o <code>MAX(expr1, expr2)</code></td></tr><tr><td>Resultado</td><td>El mismo tipo de datos que el argumento, o <code>NULL</code> si alguna parte del argumento es nula.</td></tr><tr><td>Definición</td><td><p>Indica el máximo de dos argumentos, los cuales deben ser del mismo tipo de datos.</p><p><code>MAX</code> se puede aplicar también a un solo campo como una agregación.</p></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>Notas</td><td><p><b>Para cadenas</b></p><p><code>MAX</code> suele ser el valor que aparece en último lugar en orden alfabético.</p><p class="note">Para las fuentes de datos de bases de datos, el valor de cadena <code>MAX</code> es el valor más alto en la secuencia de orden definido por la base de datos para esta columna.</p><p><b>Para fechas</b></p><p>Para las fechas, <code>MAX</code> es la fecha más reciente. Si <code>MAX</code> es una agregación, el resultado no tendrá una jerarquía de fechas. Si <code>MAX</code> es una comparación, el resultado conservará la jerarquía de fechas.</p><p><b>Como agregación</b></p><p><code>MAX(expression)</code> es una función agregada y devuelve un solo resultado agregado. Se muestra como <code>AGG(expression)</code> en la visualización.</p><p><b>Como comparación</b></p><p><code>MAX(expr1, expr2)</code> compara los dos valores y devuelve un valor de nivel de fila.</p><p>Consulte también <code><a href="#MIN" class="xref">MIN</a></code>.</p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>MIN(expression)</code> o <code>MIN(expr1, expr2)</code></td></tr><tr><td>Resultado</td><td>El mismo tipo de datos que el argumento, o <code>NULL&nbsp;</code> si alguna parte del argumento es nula.</td></tr><tr><td>Definición</td><td><p>Indica el mínimo de dos argumentos, los cuales deben ser del mismo tipo de datos.</p><p><code>MIN </code> se puede aplicar también a un solo campo como una agregación.</p></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>Notas</td><td><p><b>Para cadenas</b></p><p><code>MIN</code> suele ser el valor que aparece en primer lugar en orden alfabético.</p><p class="note">Para las fuentes de datos de bases de datos, el valor de cadena <code>MIN</code> es el valor más bajo en la secuencia de orden definido por la base de datos para esta columna.</p><p><b>Para fechas</b></p><p>Para las fechas, <code>MIN</code> es la fecha más anterior. Si <code>MIN</code> es una agregación, el resultado no tendrá una jerarquía de fechas. Si <code>MIN</code> es una comparación, el resultado conservará la jerarquía de fechas.</p><p><b>Como agregación</b></p><p><code>MIN(expression)</code> es una función agregada y devuelve un solo resultado agregado. Se muestra como <code>AGG(expression)</code> en la visualización.</p><p><b>Como comparación</b></p><p><code>MIN(expr1, expr2)</code> compara los dos valores y devuelve un valor de nivel de fila.</p><p>Consulte también <code><a href="#MAX" class="xref">MAX</a></code>.</p></td></tr></tbody></table>

### MONTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>MONTH(date)</code></td></tr><tr><td>Resultado</td><td>Entero</td></tr><tr><td>Definición</td><td>Devuelve el mes de la <code>&lt;date&gt;</code> dada como un número entero.</td></tr><tr><td>Ejemplo</td><td><pre>MONTH(#1986-03-25#) = 3</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#QUARTER" class="xref">QUARTER</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> y los equivalentes ISO</td></tr></tbody></table>

### NOW

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>NOW()</code></td></tr><tr><td>Resultado</td><td>Datetime</td></tr><tr><td>Definición</td><td>Devuelve la fecha y hora actual del sistema.</td></tr><tr><td>Ejemplo</td><td><pre>NOW() = 1986-03-25 1:08:21 PM</pre></td></tr><tr><td>Notas</td><td><p><code>NOW</code> no acepta argumentos.</p><p>Consulte también <code><a href="#TODAY" class="xref">TODAY</a></code>, un cálculo similar que devuelve una fecha en lugar de una fecha y una hora.</p><p>Si la fuente de datos es una conexión activa, la fecha y la hora del sistema podrían estar en otra zona horaria. Para obtener más información, consulte la <a href="https://kb.tableau.com/articles/issue/now-function-returns-utc-time?lang=es-es">Base de conocimientos</a>.</p></td></tr></tbody></table>

### QUARTER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>QUARTER(date)</code></td></tr><tr><td>Resultado</td><td>Entero</td></tr><tr><td>Definición</td><td>Devuelve el trimestre de la <code>&lt;date&gt;</code> dada como un número entero.</td></tr><tr><td>Ejemplo</td><td><pre>QUARTER(#1986-03-25#) = 1</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> y los equivalentes ISO</td></tr></tbody></table>

### TODAY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>TODAY()</code></td></tr><tr><td>Resultado</td><td>Fecha</td></tr><tr><td>Definición</td><td>Devuelve la fecha actual del sistema local.</td></tr><tr><td>Ejemplo</td><td><pre>TODAY() = 1986-03-25</pre></td></tr><tr><td>Notas</td><td><p><code>TODAY</code> no acepta argumentos.</p><p>Consulte también <a href="#NOW" class="xref">NOW</a>, un cálculo similar que devuelve una fecha y hora en lugar de una fecha.</p><p>Si la fuente de datos es una conexión activa, la fecha del sistema podría estar en otra zona horaria. Para obtener más información, consulte la <a href="https://kb.tableau.com/articles/issue/now-function-returns-utc-time?lang=es-es">Base de conocimientos</a>.</p></td></tr></tbody></table>

### WEEK

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>WEEK(date)</code></td></tr><tr><td>Resultado</td><td>Entero</td></tr><tr><td>Definición</td><td>Devuelve la semana de la <code>&lt;date&gt;</code> dada como un número entero.</td></tr><tr><td>Ejemplo</td><td><pre>WEEK(#1986-03-25#) = 13</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">QUARTER</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> y los equivalentes ISO</td></tr></tbody></table>

### YEAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>YEAR(date)</code></td></tr><tr><td>Resultado</td><td>Entero</td></tr><tr><td>Definición</td><td>Devuelve el año de la <code>&lt;date&gt;</code> dada como un número entero.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">YEAR(#1986-03-25#) = 1,986</pre></td></tr><tr><td>Notas</td><td>Consulte también <code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">QUARTER</a></code> y los equivalentes ISO</td></tr></tbody></table>

## date\_part

Muchas funciones de fecha en Tableau toman el argumento `date_part`, que es una constante de cadena que le dice a la función qué parte de una fecha considerar, como día, semana, trimestre, etc. Los valores `date_part` válidos que puede usar son:

| date\_part | Valores |
| --- | --- |
| `'year'` | Año con cuatro dígitos |
| `'quarter'` | 1-4 |
| `'month'` | 1-12 o “enero”, “febrero”, etc. |
| `'dayofyear'` | Día del año; 1 de enero es 1, 1 de febrero es 32, etc. |
| `'day'` | 1-31 |
| `'weekday'` | 1-7 o “domingo”, “lunes”, etc. |
| `'week'` | 1-52 |
| `'hour'` | 0-23 |
| `'minute'` | 0-59 |
| `'second'` | 0-60 |
| `'iso-year'` | Año ISO 8601 de cuatro dígitos |
| `'iso-quarter'` | 1-4 |
| `'iso-week'` | 1-52 y el inicio de la semana siempre es lunes |
| `'iso-weekday'` | 1-7 y el inicio de la semana siempre es lunes |

Funciones lógicas

### AND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>&lt;expr1&gt; AND &lt;expr2&gt;</code></td></tr><tr><td>Definición</td><td>Realiza la conjunción lógica de dos expresiones. (Si ambos lados son True, la prueba lógica devuelve True).</td></tr><tr><td>Resultado</td><td>Booleano (True o False)</td></tr><tr><td>Ejemplo</td><td><pre>IF [Season] = "Spring" AND "[Season] = "Fall" <br>THEN "It's the apocalypse and footwear doesn't matter" <br>END</pre><p><i>"Si tanto (Temporada = Primavera) como (Temporada = Otoño) son true simultáneamente, entonces devuelve: Es el apocalipsis y el calzado no importa".</i></p></td></tr><tr><td>Notas</td><td><p>A menudo se utiliza con <a href="#IF" class="xref">IF</a> y <a href="#IIF" class="xref">IIF</a>. Consulte también <a href="#NOT" class="xref">NOT</a> y <a href="#OR" class="xref">O</a>.</p><p>Si ambas expresiones son <code>TRUE</code> (no son <code>FALSE</code> o <code>NULL</code>), el resultado será <code>TRUE</code>. Si cualquiera de las expresiones es <code>NULL</code>, entonces el resultado es <code>NULL</code>. En todos los demás casos, el resultado será <code>FALSE</code>.</p><p>Si crea un cálculo en el cual el resultado de una comparación de <code>AND</code> se muestra en una hoja de trabajo, Tableau muestra <code>TRUE</code> y <code>FALSE</code>. Si desea cambiar esto, use el área Formato en el cuadro de diálogo de formato.</p><p class="note"><b>Nota</b>:&nbsp;El operador <code>AND</code> usa <i>evaluación de circuito corto</i>. Esto significa que si la primera expresión se evalúa y es <code>FALSE</code>, entonces la segunda expresión no se evalúa en absoluto. Puede ser útil si la segunda expresión tiene como resultado un error cuando la primera expresión es <code>FALSE</code>, porque la segunda expresión, en este caso, nunca se evalúa.</p></td></tr></tbody></table>

### CASE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code><b>CASE</b> &lt;expression&gt; 
                        <br>WHEN &lt;value1&gt; THEN &lt;then1&gt; 
                        <br>WHEN &lt;value2&gt; THEN &lt;then2&gt; 
                        <br>...
                        <br>[ELSE &lt;default&gt;]<br>END</code></td></tr><tr><td>Resultado</td><td>Depende del tipo de datos de los valores <code>&lt;then&gt;</code>.</td></tr><tr><td>Definición</td><td><p>Evalúa la <code>expression</code> y la compara con las opciones especificadas (<code>&lt;value1&gt;</code>, <code>&lt;value2&gt;</code>, etc.). Cuando se encuentra un <code>value</code> que coincide con la expresión, CASE devuelve el valor de la <code>return</code> correspondiente. En caso de que no se encuentre ninguna coincidencia, se devolverá la expresión predeterminada. Si no hay ninguna devolución predeterminada y no hay valores que coincidan, se devolverá Null.</p></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve"><code><b>CASE</b> [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br>END</code></pre><p><i>"Mire el campo Estación. Si el valor es Verano, devolverá Sandalias. Si el valor es Invierno, devolverá Botas. Si ninguna de las opciones del cálculo coincide con lo que hay en el campo Estación, devolverá Zapatillas".</i></p></td></tr><tr><td>Notas</td><td><p>Consulte también <a href="#IF" class="xref">IF</a> y <a href="#IIF" class="xref">IIF</a>.</p><p>Usado con <a href="#WHEN" class="xref">WHEN</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> y <a href="#END" class="xref">END</a>.</p><blockquote><p>[!TIP]</p><p><b>Consejo</b>: Muchas veces puede usar un grupo para obtener los mismos resultados que una función CASE complicada, o usar CASE para reemplazar la funcionalidad de agrupación nativa, como en el ejemplo anterior. Es posible que desee probar cuál es más eficaz para su escenario.</p></blockquote></td></tr></tbody></table>

### ELSE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>CASE &lt;expression&gt; 
							<br>WHEN &lt;value1&gt; THEN &lt;then1&gt; 
							<br>WHEN &lt;value2&gt; THEN &lt;then2&gt; 
							<br>...
						<br>[<b>ELSE</b> &lt;default&gt;]<br>END</code></td></tr><tr><td>Definición</td><td>Una pieza opcional de una expresión <code>IF</code>&nbsp;o <code>CASE</code> utilizada para especificar un valor predeterminado para devolver si ninguna de las expresiones probadas es true.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br><b>ELSE</b>&nbsp;'Sneakers'&nbsp;<br>END</pre><pre>CASE [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br><b>ELSE</b> 'Sneakers' <br>END</pre></td></tr><tr><td>Notas</td><td><p>Usado con <a href="#CASE" class="xref">CASE</a>, <a href="#WHEN" class="xref">WHEN</a>, <a href="#IF" class="xref">IF</a>, <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a> y <a href="#END" class="xref">END</a></p><p><code>ELSE</code> es opcional con <code>CASE</code> y <code>IF</code>. En un cálculo donde <code>ELSE</code> no se especifica, si ninguno de los <code>&lt;test&gt;</code>es true, el cálculo general devolverá un valor null.</p><p><code>ELSE</code> no requiere una condición (como <code>[Season] = "Winter"</code>) y puede considerarse como una forma de gestión de valores nulos.</p></td></tr></tbody></table>

### ELSEIF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>[<b>ELSEIF</b> &lt;test2&gt; THEN &lt;then2&gt;]</code></td></tr><tr><td>Definición</td><td>Una pieza opcional de una expresión <code>IF</code>&nbsp;utilizada para especificar condiciones adicionales más allá del IF inicial.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">IF [Season] = "Summer" THEN 'Sandals' <br><b>ELSEIF</b> [Season] = "Winter" THEN 'Boots' <br><b>ELSEIF</b> [Season] = "Spring" THEN 'Sneakers' <br><b>ELSEIF</b> [Season] = "Autumn" THEN 'Sneakers'<br>ELSE 'Bare feet' <br>END</pre></td></tr><tr><td>Notas</td><td><p>Se usa con <a href="#IF" class="xref">IF</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> y <a href="#END" class="xref">END</a></p><p><code>ELSEIF</code> puede considerarse como cláusulas <code>IF</code> adicionales. <code>ELSEIF</code> es opcional y se puede repetir varias veces.</p><p>A diferencia de <code>ELSE</code>, <code>ELSEIF</code> requiere una condición (como <code>[Season] = "Winter"</code>).</p></td></tr></tbody></table>

### END

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Definición</td><td>Se utiliza para cerrar una expresión <code>IF</code>&nbsp;o <code>CASE</code>.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br><b>END</b></pre><p><i>"Si Estación = Verano, devolverá Sandalias. Si no, mire la siguiente expresión. Si Estación = Invierno, devolverá Botas. Si ninguna de las expresiones es true, devolverá Zapatillas".</i></p><pre>CASE [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br><b>END</b></pre><p><i><i>"Mire el campo Estación. Si el valor es Verano, devolverá Sandalias. Si el valor es Invierno, devolverá Botas. Si ninguna de las opciones del cálculo coincide con lo que hay en el campo Estación, devolverá Zapatillas".</i></i></p></td></tr><tr><td>Notas</td><td><p>Usado con <a href="#CASE" class="xref">CASE</a>, <a href="#WHEN" class="xref">WHEN</a>, <a href="#IF" class="xref">IF</a>, <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a> y <a href="#ELSE" class="xref">ELSE</a>.</p></td></tr></tbody></table>

### IF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code><b>IF</b> &lt;test1&gt; THEN &lt;then1&gt; <br>[ELSEIF &lt;test2&gt; THEN &lt;then2&gt;...]<br>[ELSE &lt;default&gt;] <br>END</code></td></tr><tr><td>Resultado</td><td>Depende del tipo de datos de los valores <code>&lt;then&gt;</code>.</td></tr><tr><td>Definición</td><td><p>Prueba una serie de expresiones que devuelven el valor <code>&lt;then&gt;</code> para la primera <code>&lt;test&gt;</code> true.</p></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br><b>END</b></pre><p><i>"Si Estación = Verano, devolverá Sandalias. Si no, mire la siguiente expresión. Si Estación = Invierno, devolverá Botas. Si ninguna de las expresiones es true, devolverá Zapatillas".</i></p></td></tr><tr><td>Notas</td><td><p>Consulte también <a href="#IF" class="xref">IF</a> e <a href="#IIF" class="xref">IIF</a>.</p><p>Se usa con <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> y <a href="#END" class="xref">END</a></p></td></tr></tbody></table>

### IFNULL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>IFNULL(expr1, expr2)</code></td></tr><tr><td>Resultado</td><td>Depende del tipo de datos de los valores <code>&lt;expr&gt;</code>.</td></tr><tr><td>Definición</td><td><p>Devuelve <code>&lt;expr1&gt;</code> si no es null, de lo contrario, devuelve <code>&lt;expr2&gt;</code>.</p></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">IFNULL([Assigned Room], "TBD")</pre><p><i>"Si el campo Sala asignada no es null, devolverá su valor. Si el campo Sala asignada es null, devolverá TBD".</i></p></td></tr><tr><td>Notas</td><td><p>Comparar con <a href="#ISNULL" class="xref">ISNULL</a>. <code>IFNULL</code> siempre devuelve un valor. <code>ISNULL</code>&nbsp;devuelve un valor booleano (True o False).</p><p>Consulte también <a href="#ZN" class="xref">ZN</a>.</p></td></tr></tbody></table>

### IIF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code><b>IIF</b>(&lt;test&gt;, &lt;then&gt;, &lt;else&gt;, [&lt;unknown&gt;])</code></td></tr><tr><td>Resultado</td><td>Depende del tipo de datos de los valores de la expresión.</td></tr><tr><td>Definición</td><td>Comprueba si se cumple una condición (<code>&lt;test&gt;</code>), y devuelve <code>&lt;then&gt;</code> si la prueba es true, <code>&lt;else&gt;</code>&nbsp;si la prueba es false, y un valor opcional para <code>&lt;unknown&gt;</code> si la prueba es null. Si no se especifica la incógnita opcional, <code>IIF</code> devolverá null.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">IIF([Season] = 'Summer', 'Sandals', 'Other footwear')</pre><p><i>"Si Estación = Verano, devolverá Sandalias. Si no, devolverá Otro calzado"</i></p><pre xml:space="preserve">IIF([Season] = 'Summer', 'Sandals', <br>   IIF('Season' = 'Winter', 'Boots',  'Other footwear')<br>)</pre><p><i>"Si Estación = Verano, devolverá Sandalias. Si no, mire la siguiente expresión. Si Estación = Invierno, devolverá Botas. Si ninguna de las dos cosas es true, devolverá Zapatillas".</i></p><pre xml:space="preserve">IIF('Season' = 'Summer', 'Sandals', <br>   IIF('Season' = 'Winter', 'Boots',  <br>      IIF('Season' = 'Spring', 'Sneakers', 'Other footwear')<br>   )<br>)</pre><p><i>"Si Estación = Verano, devolverá Sandalias. Si no, mire la siguiente expresión. Si Estación = Invierno, devolverá Botas. Si ninguna de las expresiones es true, devolverá Zapatillas".</i></p></td></tr><tr><td>Notas</td><td><p>Consulte también <a href="#IF" class="xref">IF</a> e<a href="#CASE" class="xref">CASE</a>.</p><p><code>IIF</code> no tiene equivalente <code>ELSEIF</code> (como <code>IF</code>) o cláusulas <code>WHEN</code> repetidas (como <code>CASE</code>). En cambio, se pueden evaluar varias pruebas secuencialmente anidando expresiones <code>IIF</code> como el elemento <code>&lt;unknown&gt;</code>. Se devuelve el primer true (el más externo).</p><p>Es decir, en el siguiente cálculo, el resultado será Rojo, no Naranja, porque la expresión deja de evaluarse tan pronto como A = A se evalúa como true:</p><p><code>IIF('A' = 'A', 'Red', IIF('B' = 'B', 'Orange',  IIF('C' = 'D', 'Yellow', 'Green')))</code></p></td></tr></tbody></table>

### IN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>&lt;expr1&gt; IN &lt;expr2&gt;</code></td></tr><tr><td>Resultado</td><td>Booleano (True o False)</td></tr><tr><td>Definición</td><td>Devuelve <code>TRUE</code> si cualquier valor de <code>&lt;expr1&gt;</code> coincide con cualquier valor de <code>&lt;expr2&gt;</code>.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">SUM([Cost]) IN&nbsp;(1000, 15, 200)</pre><p><i>"¿El valor del campo Coste es 1000, 15 o 200?"</i></p><pre xml:space="preserve">[Field] IN&nbsp;[Set]</pre><p><i>"¿El valor del campo está presente en el conjunto?"</i></p></td></tr><tr><td>Notas</td><td><p>Los valores en <code>&lt;expr2&gt;</code> pueden ser un conjunto, una lista de valores literales o un campo combinado.</p><p>Consulte también <a href="#WHEN" class="xref">WHEN</a>.</p></td></tr></tbody></table>

### ISDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ISDATE(string)</code></td></tr><tr><td>Resultado</td><td>Booleano (True o False)</td></tr><tr><td>Definición</td><td>Indica True si una <code>&lt;string&gt;</code> es una fecha válida. La expresión de entrada debe ser un campo de cadena (texto).</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">ISDATE("2018-09-22")</pre><p><i>“¿La cadena 2018-09-22 tiene una fecha con formato correcto?”</i></p></td></tr><tr><td>Notas</td><td><p>Lo que se considera una fecha válida depende de la <a href="https://help.tableau.com/current/server/es-es/lang_intro.htm" target="_blank">configuración regional</a> del sistema que evalúa el cálculo. Por ejemplo:</p><p>En los EE.&nbsp;UU:</p><ul><li><code>ISDATE("2018-09-22") = TRUE</code></li><li><code>ISDATE("2018-22-09") = FALSE</code></li></ul><p>En el Reino Unido: </p><ul><li><code>ISDATE("2018-09-22") = FALSE</code></li><li><code>ISDATE("2018-22-09") = TRUE</code></li></ul><p></p></td></tr></tbody></table>

### ISNULL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ISNULL(expression)</code></td></tr><tr><td>Resultado</td><td>Booleano (True o False)</td></tr><tr><td>Definición</td><td><p>Devuelve true si la <code>&lt;expression&gt;</code> es NULL (no contiene datos válidos).</p></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">ISNULL([Assigned Room])</pre><p><i>"¿El campo Sala asignada es null?"</i></p></td></tr><tr><td>Notas</td><td><p>Compárelo con <a href="#IFNULL" class="xref">IFNULL</a>. <code>IFNULL</code> siempre devuelve un valor. <code>ISNULL</code> devuelve un booleano.</p><p>Consulte también <a href="#ZN" class="xref">ZN</a>.</p></td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>MAX(expression)</code> o <code>MAX(expr1, expr2)</code></td></tr><tr><td>Resultado</td><td>El mismo tipo de datos que el argumento, o <code>NULL&nbsp;</code> si alguna parte del argumento es nula.</td></tr><tr><td>Definición</td><td><p>Indica el máximo de dos argumentos, los cuales deben ser del mismo tipo de datos.</p><p><code>MAX</code> se puede aplicar también a un solo campo como una agregación.</p></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>Notas</td><td><p><b>Para cadenas</b></p><p><code>MAX</code> suele ser el valor que aparece en último lugar en orden alfabético.</p><p class="note">Para las fuentes de datos de bases de datos, el valor de cadena <code>MAX</code> es el valor más alto en la secuencia de orden definido por la base de datos para esta columna.</p><p><b>Para fechas</b></p><p>Para las fechas, <code>MAX</code> es la fecha más reciente. Si <code>MAX</code> es una agregación, el resultado no tendrá una jerarquía de fechas. Si <code>MAX</code> es una comparación, el resultado conservará la jerarquía de fechas.</p><p><b>Como agregación</b></p><p><code>MAX(expression)</code> es una función agregada y devuelve un solo resultado agregado. Se muestra como <code>AGG(expression)</code> en la visualización.</p><p><b>Como comparación</b></p><p><code>MAX(expr1, expr2)</code> compara los dos valores y devuelve un valor de nivel de fila.</p><p>Consulte también <code><a href="#MIN" class="xref">MIN</a></code>.</p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>MIN(expression)</code> o <code>MIN(expr1, expr2)</code></td></tr><tr><td>Resultado</td><td>El mismo tipo de datos que el argumento, o <code>NULL&nbsp;</code> si alguna parte del argumento es nula.</td></tr><tr><td>Definición</td><td><p>Indica el mínimo de dos argumentos, los cuales deben ser del mismo tipo de datos.</p><p><code>MIN </code> se puede aplicar también a un solo campo como una agregación.</p></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>Notas</td><td><p><b>Para cadenas</b></p><p><code>MIN</code> suele ser el valor que aparece en primer lugar en orden alfabético.</p><p class="note">Para las fuentes de datos de bases de datos, el valor de cadena <code>MIN</code> es el valor más bajo en la secuencia de orden definido por la base de datos para esta columna.</p><p><b>Para fechas</b></p><p>Para las fechas, <code>MIN</code> es la fecha más anterior. Si <code>MIN</code> es una agregación, el resultado no tendrá una jerarquía de fechas. Si <code>MIN</code> es una comparación, el resultado conservará la jerarquía de fechas.</p><p><b>Como agregación</b></p><p><code>MIN(expression)</code> es una función agregada y devuelve un solo resultado agregado. Se muestra como <code>AGG(expression)</code> en la visualización.</p><p><b>Como comparación</b></p><p><code>MIN(expr1, expr2)</code> compara los dos valores y devuelve un valor de nivel de fila.</p><p>Consulte también <code><a href="#MAX" class="xref">MAX</a></code>.</p></td></tr></tbody></table>

### NOT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>NOT&nbsp;&lt;expression&gt;</code></td></tr><tr><td>Resultado</td><td>Booleano (True o False)</td></tr><tr><td>Definición</td><td>Realiza una negación lógica en una expresión.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">IF <b>NOT</b> [Season] = "Summer" <br>THEN 'Don't wear sandals' <br>ELSE&nbsp;'Wear sandals'&nbsp;<br><b>END</b></pre><p><i>"Si la temporada no es igual al Verano, entonces devolverá: No uses sandalias. Si no, devolverá: Usa sandalias".</i></p></td></tr><tr><td>Notas</td><td><p>A menudo se utiliza con <a href="#IF" class="xref">IF</a> y <a href="#IIF" class="xref">IIF</a>. Consulte también <a href="#top" class="xref">DATE</a> y <a href="#OR" class="xref">O</a>.</p></td></tr></tbody></table>

### O

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>&lt;expr1&gt; OR &lt;expr2&gt;</code></td></tr><tr><td>Resultado</td><td>Booleano (True o False)</td></tr><tr><td>Definición</td><td>Realiza una disyunción lógica en dos expresiones.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">IF [Season] = "Spring"&nbsp;<b>OR</b>&nbsp;[Season] = "Fall" <br>THEN&nbsp;"Sneakers" <br>END</pre><p><i>"Si (Estación = Primavera)&nbsp;o (Estación = Otoño)&nbsp;es true, entonces devolverá Zapatillas".</i></p></td></tr><tr><td>Notas</td><td><p>A menudo se utiliza con <a href="#IF" class="xref">IF</a> y <a href="#IIF" class="xref">IIF</a>. Consulte también <a href="#top" class="xref">DATE</a> y <a href="#NOT" class="xref">NOT</a>.</p><p>Si cualquiera de las expresiones es <code>TRUE</code>, entonces el resultado es <code>TRUE</code>. Si ambas expresiones son <code>FALSE</code>, entonces el resultado es <code>FALSE</code>. Si ambas expresiones son <code>NULL</code>, entonces el resultado es <code>NULL</code>.</p><p>Si crea un cálculo en el cual el resultado de una comparación de <code>OR</code> se muestra en una hoja de trabajo, Tableau muestra TRUE y FALSE. Si desea cambiar esto, use el área Formato en el cuadro de diálogo de formato.</p><p class="note"><b>Nota</b>:&nbsp;El operador <code>OR</code> usa <em>evaluación de circuito corto</em>. Esto significa que si la primera expresión se evalúa y es <code>TRUE</code>, entonces la segunda expresión no se evalúa en absoluto. Puede ser útil si la segunda expresión tiene como resultado un error cuando la primera expresión es <code>TRUE</code>, porque la segunda expresión, en este caso, nunca se evalúa.</p></td></tr></tbody></table>

### THEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>IF &lt;test1&gt; <b>THEN</b> &lt;then1&gt; 
							<br>[ELSEIF &lt;test2&gt; <b>THEN</b> &lt;then2&gt;...]
							<br>[ELSE &lt;default&gt;] 
						<br>END</code></td></tr><tr><td>Definición</td><td>Una parte requerida de una expresión <code>IF</code>, <code>ELSEIF</code> o <code>CASE</code>, utilizada para definir qué resultado devolver si un valor o prueba específica es true.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">IF [Season] = "Summer"&nbsp;<b>THEN</b>&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;<b>THEN</b>&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br>END</pre><p><i>"Si Estación = Verano, devolverá Sandalias. Si no, mire la siguiente expresión. Si Estación = Invierno, devolverá Botas. Si ninguna de las expresiones es true, devolverá Zapatillas".</i></p><pre>CASE [Season] <br>WHEN 'Summer' <b>THEN</b> 'Sandals' <br>WHEN 'Winter' <b>THEN</b> 'Boots' <br>ELSE 'Sneakers' <br>END</pre><p><i><i>"Mire el campo Estación. Si el valor es Verano, devolverá Sandalias. Si el valor es Invierno, devolverá Botas. Si ninguna de las opciones del cálculo coincide con lo que hay en el campo Estación, devolverá Zapatillas".</i></i></p></td></tr><tr><td>Notas</td><td><p>Usado con <a href="#CASE" class="xref">CASE</a>, <a href="#WHEN" class="xref">WHEN</a>, <a href="#IF" class="xref">IF</a>, <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> y <a href="#END" class="xref">END</a></p></td></tr></tbody></table>

### WHEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>CASE &lt;expression&gt; 
							<br><b>WHEN</b> &lt;value1&gt; THEN &lt;then1&gt; 
							<br><b>WHEN</b> &lt;value2&gt; THEN &lt;then2&gt; 
							<br>...
						<br>[ELSE &lt;default&gt;]<br>END</code></td></tr><tr><td>Definición</td><td>Una parte requerida de una expresión <code>CASE</code>. Encuentra el primer <code>&lt;value&gt;</code> que coincide con la <code>&lt;expression&gt;</code> y devuelve el <code>&lt;then&gt;</code> correspondiente.</td></tr><tr><td>Ejemplo</td><td><pre>CASE [Season] <br><b>WHEN</b> 'Summer' THEN 'Sandals' <br><b>WHEN</b> 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br>END</pre><p><i>"Mire el campo Estación. Si el valor es Verano, devolverá Sandalias. Si el valor es Invierno, devolverá Botas. Si ninguna de las opciones del cálculo coincide con lo que hay en el campo Estación, devolverá Zapatillas".</i></p></td></tr><tr><td>Notas</td><td><p>Usado con <a href="#CASE" class="xref">CASE</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> y <a href="#END" class="xref">END</a>.</p><p><code>CASE</code> también admite construcciones <code>WHEN IN</code>, tales como:</p><pre xml:space="preserve">CASE &lt;expression&gt; <br><b>WHEN IN</b> &lt;set1&gt; THEN &lt;then1&gt; <br><b>WHEN IN</b> &lt;combinedfield&gt; THEN &lt;then2&gt; <br>... <br>ELSE &lt;default&gt; <br>END</pre><p>Los valores que compara <code>WHEN IN</code> deben ser un conjunto, una lista de valores literales o un campo combinado. Consulte también <a href="#IN" class="xref">IN</a>.</p></td></tr></tbody></table>

### ZN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ZN(expression)</code></td></tr><tr><td>Resultado</td><td>Depende del tipo de datos de la <code>&lt;expression&gt;</code>, o 0.</td></tr><tr><td>Definición</td><td>Devuelve &lt;expression&gt; si no es null, de lo contrario, devuelve cero.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">ZN([Test Grade])</pre><p><i>"Si la calificación de la prueba no es null, devolverá su valor. Si la calificación de la prueba es null, devolverá 0".</i></p></td></tr><tr><td>Notas</td><td><p><code>ZN</code> es un caso especializado de <a href="#IFNULL" class="xref">IFNULL</a> donde la alternativa si la expresión es null es siempre 0 en lugar de especificarse en el cálculo.</p><p><code>ZN</code> es especialmente útil cuando se realizan cálculos adicionales y un valor null haría que todo el cálculo fuera null. Pero tenga cuidado al interpretar estos resultados, null no siempre es sinónimo de 0 y podría representar datos que faltan.</p><p>Consulte también <a href="#ISNULL" class="xref">ISNULL</a>.</p></td></tr></tbody></table>

Funciones de agregación

### ATTR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ATTR(expression)</code></td></tr><tr><td>Definición</td><td>Indica el valor de la expresión si tiene un valor individual para todas las filas. De lo contrario, indica un asterisco. Se ignoran los valores nulos.</td></tr></tbody></table>

### AVG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>AVG(expression)</code></td></tr><tr><td>Definición</td><td>Indica el promedio de todos los valores de la expresión. Se ignoran los valores nulos.</td></tr><tr><td>Notas</td><td><code>AVG</code> solo puede utilizarse con campos numéricos.</td></tr></tbody></table>

### COLLECT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>COLLECT(spatial)</code></td></tr><tr><td>Definición</td><td>Un cálculo agregado que combina los valores del campo del argumento. Se ignoran los valores nulos.</td></tr><tr><td>Notas</td><td><code>COLLECT</code> solo puede utilizarse con campos espaciales.</td></tr></tbody></table>

### CORR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>CORR(expression1, expression2)</code></td></tr><tr><td>Resultado</td><td>Número de -1 a 1</td></tr><tr><td>Definición</td><td>Indica el coeficiente de correlación de Pearson de dos expresiones.</td></tr><tr><td>Ejemplo</td><td><pre>example</pre></td></tr><tr><td>Notas</td><td><p>La correlación de Pearson mide la relación lineal entre dos variables. Los resultados oscilan entre -1 y +1 (ambos incluidos), donde 1 indica una relación lineal positiva exacta, 0 indica que no hay ninguna relación lineal entre la varianza y −1 es una relación negativa exacta.</p><p>El cuadrado de un resultado de CORR es equivalente al valor R cuadrado de un modelo de línea de tendencia lineal. Consulte <a href="https://help.tableau.com/current/pro/desktop/es-es/trendlines_add.htm#Terms" target="_blank">Términos del modelo de línea de tendencia</a>.</p><p><b>Utilizar con expresiones LOD con ámbito de tabla:</b></p><p>Puede utilizar CORR para visualizar la correlación en una dispersión desagregada mediante una <a href="https://help.tableau.com/current/pro/desktop/es-es/calculations_calculatedfields_lod.htm#Table" target="_blank">expresión de nivel de detalle con ámbito de tabla</a>. Por ejemplo:</p><pre>{CORR(Sales, Profit)}</pre><p>Con una expresión de nivel de detalle, la correlación se aplica a todas las filas. Si ha utilizado una fórmula como <code>CORR(Sales, Profit)</code> (sin los paréntesis circundantes para convertirla en una expresión de nivel de detalle), la vista mostraría la correlación de cada punto del diagrama de dispersión con el resto de los puntos, que son indefinidos.</p></td></tr><tr><td>Limitaciones de la base de datos</td><td><p><code>CORR</code> está disponible con las siguientes fuentes de datos: extracciones de datos de Tableau, Cloudera Hive, EXASolution, Firebird (versión 3.0 y posteriores), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA (Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica.</p><p>En cuanto a otras fuentes de datos, plantéese la posibilidad de extraer los datos o de utilizar <code>WINDOW_CORR</code>. Consulte <a href="https://help.tableau.com/current/pro/desktop/es-es/functions_functions_tablecalculation.htm" target="_blank">Funciones de cálculo de tablas</a>.</p></td></tr></tbody></table>

### COUNT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>COUNT(expression)</code></td></tr><tr><td>Definición</td><td>Indica el número de elementos. No se cuentan los valores nulos.</td></tr></tbody></table>

### COUNTD

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>COUNTD(expression)</code></td></tr><tr><td>Definición</td><td>Indica el número de elementos definidos en un grupo. No se cuentan los valores nulos.</td></tr></tbody></table>

### COVAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>COVAR(expression1, expression2)</code></td></tr><tr><td>Definición</td><td>Indica la covarianza de <i>muestra</i> de dos expresiones.</td></tr><tr><td>Notas</td><td><p>La covarianza cuantifica cómo varían conjuntamente dos variables. Una covarianza positiva indica que las variables tienden a desplazarse hacia la misma dirección, como cuando los valores altos de una variable tienden a corresponderse con valores altos de la otra variable, como promedio. La <i>covarianza de muestra</i> utiliza el número de puntos de datos no nulos n - 1 para normalizar el cálculo de la covarianza, en vez de utilizar n, que se utiliza en la covarianza de población (disponible en la función <code>COVARP</code>). La covarianza de muestra es la opción adecuada si los datos representan una muestra aleatoria utilizada para estimar la covarianza de una población elevada.</p><p>Si <code>&lt;expression1&gt;</code> y <code>&lt;expression2&gt;</code> son iguales (por ejemplo, <code>COVAR([profit], [profit])</code>), <code>COVAR</code> indica un valor que especifica el alcance de la distribución de los valores.</p><p>El valor de <code>COVAR(X, X)</code> es equivalente al valor de <code>VAR(X)</code> y al valor de <code>STDEV(X)^2</code>.</p></td></tr><tr><td>Limitaciones de la base de datos</td><td><p><code>COVAR</code> está disponible con las siguientes fuentes de datos: extracciones de datos de Tableau, Cloudera Hive, EXASolution, Firebird (versión 3.0 y posteriores), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA (Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica.</p><p>En cuanto a otras fuentes de datos, plantéese la posibilidad de extraer los datos o de utilizar <code>WINDOW_COVAR</code>. Consulte <a href="https://help.tableau.com/current/pro/desktop/es-es/functions_functions_tablecalculation.htm" target="_blank">Funciones de cálculo de tablas</a>.</p></td></tr></tbody></table>

### COVARP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>COVARP(expression 1, expression2)</code></td></tr><tr><td>Definición</td><td>Indica la <i>covarianza de población</i> de dos expresiones.</td></tr><tr><td>Notas</td><td><p>La covarianza cuantifica cómo varían conjuntamente dos variables. Una covarianza positiva indica que las variables tienden a desplazarse hacia la misma dirección, como cuando los valores altos de una variable tienden a corresponderse con valores altos de la otra variable, como promedio. La <i>covarianza de población</i> es la covarianza de muestra multiplicada por (n-1)/n, donde n es el número total de puntos de datos no nulos. La covarianza de población es la opción adecuada si hay datos disponibles para todos los elementos de interés, a diferencia de cuando solo hay un subconjunto aleatorio de elementos, en cuyo caso se recomienda utilizar la covarianza de muestra (con la función <code>COVAR</code>).</p><p>Si <code>&lt;expression1&gt;</code> y <code>&lt;expression2&gt;</code> son iguales (por ejemplo, <code>COVARP([profit], [profit])</code>), <code>COVARP</code> indica un valor que especifica el alcance de la distribución de los valores. Nota: El valor de <code>COVARP(X, X)</code> es equivalente al valor de <code>VARP(X)</code> y al valor de <code>STDEVP(X)^2</code>.</p></td></tr><tr><td>Limitaciones de la base de datos</td><td><p><code>COVARP</code> está disponible con las siguientes fuentes de datos: extracciones de datos de Tableau, Cloudera Hive, EXASolution, Firebird (versión 3.0 y posteriores), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA (Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica</p><p>En cuanto a otras fuentes de datos, plantéese la posibilidad de extraer los datos o de utilizar <code>WINDOW_COVAR</code>. Consulte <a href="https://help.tableau.com/current/pro/desktop/es-es/functions_functions_tablecalculation.htm" target="_blank">Funciones de cálculo de tablas</a>.</p></td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>MAX(expression)</code> o <code>MAX(expr1, expr2)</code></td></tr><tr><td>Resultado</td><td>El mismo tipo de datos que el argumento, o <code>NULL&nbsp;</code> si alguna parte del argumento es nula.</td></tr><tr><td>Definición</td><td><p>Indica el máximo de dos argumentos, los cuales deben ser del mismo tipo de datos.</p><p><code>MAX</code> se puede aplicar también a un solo campo como una agregación.</p></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>Notas</td><td><p><b>Para cadenas</b></p><p><code>MAX</code> suele ser el valor que aparece en último lugar en orden alfabético.</p><p class="note">Para las fuentes de datos de bases de datos, el valor de cadena <code>MAX</code> es el valor más alto en la secuencia de orden definido por la base de datos para esta columna.</p><p><b>Para fechas</b></p><p>Para las fechas, <code>MAX</code> es la fecha más reciente. Si <code>MAX</code> es una agregación, el resultado no tendrá una jerarquía de fechas. Si <code>MAX</code> es una comparación, el resultado conservará la jerarquía de fechas.</p><p><b>Como agregación</b></p><p><code>MAX(expression)</code> es una función agregada y devuelve un solo resultado agregado. Se muestra como <code>AGG(expression)</code> en la visualización.</p><p><b>Como comparación</b></p><p><code>MAX(expr1, expr2)</code> compara los dos valores y devuelve un valor de nivel de fila.</p><p>Consulte también <code><a href="#MIN" class="xref">MIN</a></code>.</p></td></tr></tbody></table>

### MEDIAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>MEDIAN(expression)</code></td></tr><tr><td>Definición</td><td>Indica la mediana de una expresión en todos los registros. Se ignoran los valores nulos.</td></tr><tr><td>Notas</td><td><code>MEDIAN</code> solo puede utilizarse con campos numéricos.</td></tr><tr><td>Limitaciones de la base de datos</td><td><p><code>MEDIAN</code> <b>no</b> está disponible para las siguientes fuentes de datos: Access, Amazon Redshift, Cloudera Hadoop, HP Vertica, IBM DB2, IBM PDA (Netezza), Microsoft SQL Server, MySQL, SAP HANA, Teradata.</p><p>En el caso de otros tipos de fuentes de datos, los datos se pueden extraer en un archivo de extracción para usar esta función. Consulte <a href="https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm" target="_blank">Extraer los datos</a>.</p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>MIN(expression)</code> o <code>MIN(expr1, expr2)</code></td></tr><tr><td>Resultado</td><td>El mismo tipo de datos que el argumento, o <code>NULL&nbsp;</code> si alguna parte del argumento es nula.</td></tr><tr><td>Definición</td><td><p>Indica el mínimo de dos argumentos, los cuales deben ser del mismo tipo de datos.</p><p><code>MIN </code> se puede aplicar también a un solo campo como una agregación.</p></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>Notas</td><td><p><b>Para cadenas</b></p><p><code>MIN</code> suele ser el valor que aparece en primer lugar en orden alfabético.</p><p class="note">Para las fuentes de datos de bases de datos, el valor de cadena <code>MIN</code> es el valor más bajo en la secuencia de orden definido por la base de datos para esta columna.</p><p><b>Para fechas</b></p><p>Para las fechas, <code>MIN</code> es la fecha más anterior. Si <code>MIN</code> es una agregación, el resultado no tendrá una jerarquía de fechas. Si <code>MIN</code> es una comparación, el resultado conservará la jerarquía de fechas.</p><p><b>Como agregación</b></p><p><code>MIN(expression)</code> es una función agregada y devuelve un solo resultado agregado. Se muestra como <code>AGG(expression)</code> en la visualización.</p><p><b>Como comparación</b></p><p><code>MIN(expr1, expr2)</code> compara los dos valores y devuelve un valor de nivel de fila.</p><p>Consulte también <code><a href="#MAX" class="xref">MAX</a></code>.</p></td></tr></tbody></table>

### PERCENTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>PERCENTILE(expression, number)</code></td></tr><tr><td>Definición</td><td>Indica el valor de percentil de la expresión determinada correspondiente al <code>&lt;number&gt;</code> especificado.  <code>&lt;number&gt;</code> debe oscilar entre 0 y 1 (incluido), así como ser una constante numérica.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">PERCENTILE([Score], 0.9)</pre></td></tr><tr><td>Limitaciones de la base de datos</td><td><p>Esta función está disponible para las siguientes fuentes de datos:&nbsp;conexiones de archivos de texto y de Microsoft Excel no heredadas, tipos de fuentes de datos de extracción y de solo extracciones (por ejemplo, Google Analytics, OData o Salesforce), fuentes de datos de Sybase IQ 15.1 y posteriores, fuentes de datos de Oracle 10 y posteriores, fuentes de datos de Cloudera Hive y Hortonworks Hadoop Hive, fuentes de datos de EXASolution 4.2 y posteriores.</p><p>En el caso de otros tipos de fuentes de datos, los datos se pueden extraer en un archivo de extracción para usar esta función. Consulte <a href="https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm" target="_blank">Extraer los datos</a>.</p></td></tr></tbody></table>

### STDEV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>STDEV(expression)</code></td></tr><tr><td>Definición</td><td>Indica la desviación estándar estadística de todos los valores en la expresión dada basado en una muestra de la población.</td></tr></tbody></table>

### STDEVP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>STDEVP(expression)</code></td></tr><tr><td>Definición</td><td>Indica la desviación estándar estadística de todos los valores en la expresión dada en base a una población parcial.</td></tr></tbody></table>

### SUM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>SUM(expression)</code></td></tr><tr><td>Definición</td><td>Indica la suma de todos los valores de la expresión. Se ignoran los valores nulos.</td></tr><tr><td>Notas</td><td><code>SUM</code> solo puede utilizarse con campos numéricos.</td></tr></tbody></table>

### VAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>VAR(expression)</code></td></tr><tr><td>Definición</td><td>Indica la discordancia estadística de todos los valores en la expresión dada basado en una muestra de la población.</td></tr></tbody></table>

### VARP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>VARP(expression)</code></td></tr><tr><td>Definición</td><td>Indica la discordancia estadística de todos los valores en la expresión dada de toda la población.</td></tr></tbody></table>

Funciones de usuario

### FULLNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>FULLNAME( )</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td><p>Indica el nombre completo del usuario actual.</p></td></tr><tr><td>Ejemplo</td><td><pre>FULLNAME( )</pre><p>Esto devuelve el nombre completo del usuario que ha iniciado sesión, como "Hamlin Myrer".</p><pre xml:space="preserve">[Manager] = FULLNAME( )</pre><p>Si el gerente "Hamlin Myrer" inició sesión, este ejemplo solo devolverá el valor TRUE si el campo Gerente de la vista contiene la cadena "Hamlin Myrer".</p></td></tr><tr><td>Notas</td><td><p>Esta función comprueba:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> y <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;el nombre completo del usuario que ha iniciado sesión</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: el nombre completo local o de red para el usuario</li></ul><p><b>Filtros de usuario</b></p><p>Cuando se usa como filtro, un campo calculado, como <code>[Username field] = FULLNAME( )</code>, puede usarse para crear un filtro de usuarios que solo muestre datos importantes para la persona que inició sesión en el servidor.</p></td></tr></tbody></table>

### ISFULLNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ISFULLNAME("User Full Name")</code></td></tr><tr><td>Resultado</td><td>Booleano</td></tr><tr><td>Definición</td><td><p>Devuelve <code>TRUE</code> si el nombre completo del usuario actual coincide con el nombre completo especificado, o <code>FALSE</code> si no coincide.</p></td></tr><tr><td>Ejemplo</td><td><pre>ISFULLNAME("Hamlin Myrer")</pre></td></tr><tr><td>Notas</td><td><p>La expresión <code>&lt;"User Full Name"&gt;</code> debe ser una cadena literal y no un campo.</p><p>Esta función comprueba:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> y <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;el nombre completo del usuario que ha iniciado sesión</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: el nombre completo local o de red para el usuario</li></ul></td></tr></tbody></table>

### ISMEMBEROF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ISMEMBEROF("Group Name")</code></td></tr><tr><td>Resultado</td><td>Booleano o null</td></tr><tr><td>Definición</td><td><p>Devuelve <code>TRUE</code> si la persona que está usando Tableau es miembro de un grupo que coincide con la cadena dada, <code>FALSE</code> si no es miembro, y <code>NULL</code> si no han iniciado sesión.</p></td></tr><tr><td>Ejemplo</td><td><pre>ISMEMBEROF('Superstars')</pre><pre>ISMEMBEROF('domain.lan\Sales')</pre></td></tr><tr><td>Notas</td><td><p>La expresión <code>&lt;"Group Full Name"&gt;</code> debe ser una cadena literal y no un campo.</p><p>Si el usuario ha iniciado sesión en <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> o <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>, la membresía del grupo la determinan los grupos de Tableau. La función devolverá TRUE si la cadena dada es "Todos los usuarios"</p><p>La función <code>ISMEMBEROF( )</code> también aceptará dominios de Active Directory. El dominio de Active Directory debe declararse en el cálculo con el nombre del grupo.</p><p>Si se realiza un cambio en la pertenencia al grupo de un usuario, el cambio en los datos que se basan en la pertenencia al grupo se refleja en un libro de trabajo o vista con una nueva sesión. La sesión existente reflejará datos obsoletos.</p></td></tr></tbody></table>

### ISUSERNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>ISUSERNAME("username")</code></td></tr><tr><td>Resultado</td><td>Booleano</td></tr><tr><td>Definición</td><td>Indica <code>TRUE</code> si el nombre del usuario actual coincide con el nombre del usuario especificado. Si no coincide, indicará <code>FALSE</code>.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">ISUSERNAME("hmyrer")</pre></td></tr><tr><td>Notas</td><td><p>La expresión <code>&lt;"username"&gt;</code> debe ser una cadena literal y no un campo.</p><p>Esta función comprueba:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> y <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;el nombre del usuario que ha iniciado sesión</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: el nombre de usuario local o de red para el usuario</li></ul></td></tr></tbody></table>

### USERDOMAIN( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>USERDOMAIN(&nbsp;)</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Devuelve el dominio del usuario actual.</td></tr><tr><td>Notas</td><td><p>Esta función comprueba:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> y <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;el dominio de usuario del usuario que inició sesión</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: el dominio local si el usuario se encuentra en un dominio</li></ul></td></tr></tbody></table>

### USERNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>USERNAME( )</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Indica el nombre de usuario del usuario actual.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">USERNAME( )</pre><p>Esto devuelve el nombre del usuario que ha iniciado sesión, como “hmyrer”.</p><pre xml:space="preserve">[Manager] = USERNAME( )</pre><p>Si el gerente "hmyrer" inició sesión, este ejemplo solo devolverá el valor TRUE si el campo Gerente de la vista contiene la cadena "hmyrer".</p></td></tr><tr><td>Notas</td><td><p>Esta función comprueba:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> y <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;el nombre del usuario que ha iniciado sesión</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: el nombre de usuario local o de red para el usuario</li></ul><p><b>Filtros de usuario</b></p><p>Cuando se usa como filtro, un campo calculado, como <code>[Username field] = USERNAME( )</code>, puede usarse para crear un filtro de usuarios que solo muestre datos importantes para la persona que inició sesión en el servidor.</p></td></tr></tbody></table>

### USERATTRIBUTE

**Nota**: Antes de utilizar esta función, consulte [Funciones de atributos de usuario para controlar y personalizar el acceso a los datos](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_user.htm#user_attributes). Para obtener más información, según su flujo de trabajo, consulte [Autenticación y vistas insertadas](https://help.tableau.com/current/api/embedding_api/es-es/docs/embedding_api_auth.html) en la ayuda de la API de inserción v3, los temas [OIDC](https://help.tableau.com/current/online/es-es/openid_auth_server_config.htm#user_attributes) o [SAML](https://help.tableau.com/current/online/es-es/saml_config_site.htm#user_attributes) de Tableau Cloud, o los temas [OIDC](https://help.tableau.com/current/server/es-es/openid_auth_requirements.htm#user_attributes) o [SAML](https://help.tableau.com/current/server/es-es/config_saml.htm#user_attributes) de Tableau Server.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>USERATTRIBUTE('attribute_name')</code></td></tr><tr><td>Resultado</td><td>Cadena o valor nulo</td></tr><tr><td>Definición</td><td><p>Si <code>&lt;'attribute_name'&gt;</code> es parte de la respuesta JWT (a través de una aplicación conectada, UAT, notificación OIDC) o SAML XML pasada a Tableau, el cálculo devuelve el primer valor de <code>&lt;'attribute_name'&gt;</code>.</p><p>Devuelve NULL si <code>&lt;'attribute_name'&gt;</code> no existe.</p></td></tr><tr><td>Ejemplo</td><td><p>Supongamos que “Region” es el atributo de usuario que se incluye en la respuesta JWT o SAML y se pasa a Tableau.</p><p>Como autor del libro de trabajo, puede configurar su visualización para filtrar datos según una región específica. En ese filtro, puede hacer referencia al siguiente cálculo.</p><pre xml:space="preserve">[Region] = USERATTRIBUTE("Region")</pre><p>Cuando User2, de la región oeste, ve la visualización insertada, Tableau muestra los datos apropiados solo para la región oeste.</p></td></tr><tr><td>Notas</td><td>Puede usar la función <code>USERATTRIBUTEINCLUDES</code> si espera que <code>&lt;'attribute_name'&gt;</code> devuelva varios valores.</td></tr></tbody></table>

### USERATTRIBUTEINCLUDES

**Nota**: Antes de utilizar esta función, consulte [Funciones de atributos de usuario para controlar y personalizar el acceso a los datos](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_user.htm#user_attributes). Para obtener más información, según su flujo de trabajo, consulte [Autenticación y vistas insertadas](https://help.tableau.com/current/api/embedding_api/es-es/docs/embedding_api_auth.html) en la ayuda de la API de inserción v3, los temas [OIDC](https://help.tableau.com/current/online/es-es/openid_auth_server_config.htm#user_attributes) o [SAML](https://help.tableau.com/current/online/es-es/saml_config_site.htm#user_attributes) de Tableau Cloud, o los temas [OIDC](https://help.tableau.com/current/server/es-es/openid_auth_requirements.htm#user_attributes) o [SAML](https://help.tableau.com/current/server/es-es/config_saml.htm#user_attributes) de Tableau Server.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')</code></td></tr><tr><td>Resultado</td><td>Booleano</td></tr><tr><td>Definición</td><td><p>Devuelve <code>TRUE</code> si las siguientes condiciones son True:</p><ul><li><code>&lt;'attribute_name'&gt;</code> es parte de la respuesta JWT (a través de una aplicación conectada, UAT, notificación OIDC) o SAML XML pasada a Tableau</li><li>Uno de los valores <code>&lt;'attribute_name'&gt;</code> es igual a <code>&lt;'expected_value'&gt;</code> .</li></ul><p>De lo contrario, indica <code>FALSE</code>.</p></td></tr><tr><td>Ejemplo</td><td><p>Supongamos que “Region” es el atributo de usuario que se incluye en la respuesta JWT o SAML y se pasa a Tableau.</p><p>Como autor del libro de trabajo, puede configurar su visualización para filtrar datos según una región específica. En ese filtro, puede hacer referencia al siguiente cálculo.</p><pre xml:space="preserve">USERATTRIBUTEINCLUDES('Region', [Region])</pre><p>Si User2, de la región oeste, accede a la visualización insertada, Tableau verifica si el atributo de usuario Region coincide con uno de los valores del campo [Region]. Cuando es True, la visualización muestra los datos apropiados.</p><p>Cuando User3, de la región norte, accede a la misma visualización, no puede ver ningún dato porque no hay coincidencia con los valores del campo [Region].</p></td></tr></tbody></table>

Cálculos de tablas

### FIRST( )

* * *

Indica el número de filas desde la fila actual a la primera fila en la participación. Por ejemplo, la siguiente vista muestra ventas por trimestre. Cuando se calcula FIRST() dentro de la división Fecha, la compensación de la primera fila con la segunda fila es -1.

![Cálculo de tabla FIRST.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_first.png)

#### Ejemplo

Cuando el índice de la fila actual es 3, `FIRST() = -2`.

### INDEX( )

* * *

Indica el índice de la fila actual en la división sin ordenar con respecto al valor. El índice de la primera fila comienza en 1. Por ejemplo, la siguiente tabla muestra ventas por trimestre. Cuando se calcula INDEX() dentro de la división Fecha, el índice de cada fila es 1, 2, 3, 4..., etc.

![Cálculo de tablas INDEX.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_index.png)

#### Ejemplo

Para la tercera fila de la división, `INDEX() = 3`.

### LAST( )

* * *

Indica el número de filas desde la fila actual a la última fila de la división. Por ejemplo, la siguiente tabla muestra ventas por trimestre. Cuando se calcula LAST() dentro de la división Fecha, la compensación de la última fila con la segunda fila es 5.

![Cálculo de tablas LAST.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_last.png)

#### Ejemplo

Cuando el índice de la fila actual es 3 de 7, `LAST() = 4`.

### LOOKUP(expression, \[offset\])

* * *

Indica el valor de la expresión en una fila objetivo, especificada como compensación relativa desde la fila actual. Use FIRST() + n y LAST() - n como parte de su definición de compensación para un objetivo en relación con la primera/última fila en la división. Si se omite `offset`, la fila Comparar con debe configurarse en el menú de campo. Esta función indica NULL si la fila objetivo no se puede determinar.

La siguiente vista muestra ventas por trimestre. Cuando se calcula `LOOKUP (SUM(Sales), 2)` dentro de la división Fecha, cada fila muestra el valor de ventas de 2 trimestres en el futuro.

![Cálculo de tabla LOOKUP.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_lookup.png)

#### Ejemplo

`LOOKUP(SUM([Profit]), FIRST()+2)` calcula la SUM(Profit) en la tercera fila de la división.

### Funciones MODEL\_EXTENSION

Las funciones de extensión del modelo:

- MODEL\_EXTENSION\_BOOL
- MODEL\_EXTENSION\_INT
- MODEL\_EXTENSION\_REAL
- MODEL\_EXTENSION\_STRING

se utilizan para pasar datos a un modelo implementado en un servicio externo como R, TabPy o Matlab. Consulte [Extensiones de análisis](https://help.tableau.com/current/pro/desktop/es-es/r_connection_manage.htm).

### MODEL\_PERCENTILE(target\_expression, predictor\_expression(s))

* * *

Devuelve la probabilidad (entre 0 y 1) de que el valor esperado sea menor o igual que la marca observada, definida por la expresión de destino y otros predictores. Esta es la función de distribución predictiva posterior, también conocida como función de distribución acumulativa (CDF).

Esta función es la inversa de MODEL\_QUANTILE. Para obtener información sobre las funciones de modelado predictivo, consulte [Funciones de modelado predictivo en Tableau](https://help.tableau.com/current/pro/desktop/es-es/predictions_overview.htm).

#### Ejemplo

La siguiente fórmula devuelve el cuantil de la marca para la suma de ventas, ajustado para el recuento de pedidos.

`MODEL_PERCENTILE(SUM([Sales]), COUNT([Orders]))`

### MODEL\_QUANTILE(quantile, target\_expression, predictor\_expression(s))

* * *

Devuelve un valor numérico de destino dentro del intervalo probable definido por la expresión de destino y otros predictores, en un cuantil especificado. Este es el cuantil predictivo posterior.

Esta función es la inversa de MODEL\_PERCENTILE. Para obtener información sobre las funciones de modelado predictivo, consulte [Funciones de modelado predictivo en Tableau](https://help.tableau.com/current/pro/desktop/es-es/predictions_overview.htm).

#### Ejemplo

La siguiente fórmula devuelve la suma media (0,5) de ventas prevista, ajustada para el recuento de pedidos.

`MODEL_QUANTILE(0.5, SUM([Sales]), COUNT([Orders]))`

### PREVIOUS\_VALUE(expression)

* * *

Indica el valor de este cálculo en la fila anterior. Indica la expresión dada si la fila actual es la primera fila de la división.

#### Ejemplo

`SUM([Profit]) * PREVIOUS_VALUE(1)` calcula el producto en ejecución de SUM(Profit).

### RANK(expression, \['asc' | 'desc'\])

* * *

Indica la clasificación de jerarquía para la competencia estándar para la fila actual en la división. Se asignan valores idénticos a clasificaciones distintas. Use el argumento `'asc' | 'desc'` opcional para especificar un orden ascendente o descendente. El valor predeterminado es descendente.

Con esta función, el conjunto de valores (6, 9, 9, 14) se clasificaría como (4, 2, 2, 1).

Los valores nulos se ignoran en las funciones de clasificación. No se enumeran y no se cuentan contra el número total de registros en los cálculos de clasificación de percentil.

Para obtener información sobre las diferentes opciones de clasificación, consulte [Cálculo Clasificación](https://help.tableau.com/current/pro/desktop/es-es/calculations_tablecalculations_definebasic_runningtotal.htm#Rank).

#### Ejemplo

La siguiente imagen muestra el efecto de las distintas funciones de clasificación (RANK, RANK\_DENSE, RANK\_MODIFIED, RANK\_PERCENTILE y RANK\_UNIQUE) en un conjunto de valores. El conjunto de datos contiene información de 14 estudiantes (de StudentA a StudentN); la columna Edad muestra la edad actual de cada estudiante (todos tienen entre 17 y 20 años). Las demás columnas muestran el efecto de cada función de clasificación en el conjunto de valores de edad; en todas se emplea el orden predeterminado (ascendente o descendente) para la función.

![Una tabla que compara el rango de edades de los estudiantes utilizando diferentes métodos de clasificación.](/tableau/current/es-es/pro/desktop/es-es/Img/rank_compare.png)

### RANK\_DENSE(expression, \['asc' | 'desc'\])

* * *

Indica la clasificación densa para la fila actual de la división. Se asignan valores idénticos a una clasificación idéntica, pero no se insertan espacios en la secuencia numérica. Use el argumento `'asc' | 'desc'` opcional para especificar un orden ascendente o descendente. El valor predeterminado es descendente.

Con esta función, el conjunto de valores (6, 9, 9, 14) se clasificaría como (3, 2, 2, 1).

Los valores nulos se ignoran en las funciones de clasificación. No se enumeran y no se cuentan contra el número total de registros en los cálculos de clasificación de percentil.

Para obtener información sobre las diferentes opciones de clasificación, consulte [Cálculo Clasificación](https://help.tableau.com/current/pro/desktop/es-es/calculations_tablecalculations_definebasic_runningtotal.htm#Rank).

### RANK\_MODIFIED(expression, \['asc' | 'desc'\])

* * *

Indica la clasificación de competencia modificada para la fila actual de la división. Se asignan valores idénticos a clasificaciones distintas. Use el argumento `'asc' | 'desc'` opcional para especificar un orden ascendente o descendente. El valor predeterminado es descendente.

Con esta función, el conjunto de valores (6, 9, 9, 14) se clasificaría como (4, 3, 3, 1).

Los valores nulos se ignoran en las funciones de clasificación. No se enumeran y no se cuentan contra el número total de registros en los cálculos de clasificación de percentil.

Para obtener información sobre las diferentes opciones de clasificación, consulte [Cálculo Clasificación](https://help.tableau.com/current/pro/desktop/es-es/calculations_tablecalculations_definebasic_runningtotal.htm#Rank).

### RANK\_PERCENTILE(expression, \['asc' | 'desc'\])

* * *

Indica la clasificación de percentil para la fila actual de la división. Use el argumento `'asc' | 'desc'` opcional para especificar un orden ascendente o descendente. El valor predeterminado es ascendente.

Con esta función, el conjunto de valores (6, 9, 9, 14) se clasificaría como (0.00, 0.67, 0.67, 1.00).

Los valores nulos se ignoran en las funciones de clasificación. No se enumeran y no se cuentan contra el número total de registros en los cálculos de clasificación de percentil.

Para obtener información sobre las diferentes opciones de clasificación, consulte [Cálculo Clasificación](https://help.tableau.com/current/pro/desktop/es-es/calculations_tablecalculations_definebasic_runningtotal.htm#Rank).

### RANK\_UNIQUE(expression, \['asc' | 'desc'\])

* * *

Indica la clasificación única para la fila actual de la división. Se asignan valores idénticos a clasificaciones idénticas. Use el argumento `'asc' | 'desc'` opcional para especificar un orden ascendente o descendente. El valor predeterminado es descendente.

Con esta función, el conjunto de valores (6, 9, 9, 14) se clasificaría como (4, 2, 3, 1).

Los valores nulos se ignoran en las funciones de clasificación. No se enumeran y no se cuentan contra el número total de registros en los cálculos de clasificación de percentil.

Para obtener información sobre las diferentes opciones de clasificación, consulte [Cálculo Clasificación](https://help.tableau.com/current/pro/desktop/es-es/calculations_tablecalculations_definebasic_runningtotal.htm#Rank).

### RUNNING\_AVG(expression)

* * *

Indica el promedio de ejecución de la expresión dada, desde la primera fila de la división hasta la fila actual.

La siguiente vista muestra ventas por trimestre. Cuando se calcula `RUNNING_AVG(SUM([Sales])` dentro de la división Fecha, el resultado es un promedio móvil de los valores de venta de cada trimestre.

![Cálculo de tabla con promedio móvil.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_runningavg.png)

#### Ejemplo

`RUNNING_AVG(SUM([Profit]))` calcula el promedio de ejecución de SUM(Profit).

### RUNNING\_COUNT(expression)

* * *

Indica el conteo de ejecución de la expresión dada, desde la primera fila de la división hasta la fila actual.

#### Ejemplo

`RUNNING_COUNT(SUM([Profit]))` calcula el conteo de ejecución de SUM(Profit).

### RUNNING\_MAX(expression)

* * *

Indica el máximo de ejecución de la expresión dada, desde la primera fila de la división hasta la fila actual.

![Cálculo de tabla con un máximo actual.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_runningmax.png)

#### Ejemplo

`RUNNING_MAX(SUM([Profit]))` calcula el máximo de ejecución de SUM(Profit).

### RUNNING\_MIN(expression)

* * *

Indica el mínimo de ejecución de la expresión dada, desde la primera fila de la división hasta la fila actual.

![Cálculo de tabla con un mínimo actual.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_runningmin.png)

#### Ejemplo

`RUNNING_MIN(SUM([Profit]))` calcula el mínimo de ejecución de SUM(Profit).

### RUNNING\_SUM(expression)

* * *

Indica la suma de ejecución de la expresión dada, desde la primera fila de la división hasta la fila actual.

![Cálculo de tabla con suma actual.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_runningsum.png)

#### Ejemplo

`RUNNING_SUM(SUM([Profit]))` calcula la suma de ejecución de SUM(Profit)

### SIZE()

* * *

Indica el número de filas que hay en la división. Por ejemplo, la siguiente vista muestra ventas por trimestre. En la división Fecha, hay siete filas, por lo que el Size() de la división Fecha es 7.

![Tamaño de cálculo de tabla.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_size.png)

#### Ejemplo

`SIZE() = 5` cuando la división actual contiene cinco filas.

### Funciones SCRIPT\_

Las funciones del script:

- SCRIPT\_BOOL
- SCRIPT\_INT
- SCRIPT\_REAL
- SCRIPT\_STRING

se utilizan para pasar datos a un servicio externo como R, TabPy o Matlab. Consulte [Extensiones de análisis](https://help.tableau.com/current/pro/desktop/es-es/r_connection_manage.htm).

### TOTAL(expression)

* * *

Indica el total para la expresión dada en una división de cálculo de tablas.

#### Ejemplo

Supongamos que partimos de esta vista:

![Total de cálculo de tabla.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_total.png)

Abrimos el editor de cálculos y creamos un campo nuevo con el nombre Totalidad:

![Cálculo de tabla de la suma total de ventas.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_total2.png)

Luego colocamos Totalidad en Texto para reemplazar SUM(Ventas). La vista cambia y suma los valores basados en el valor predeterminado de Computar usando:

![Cálculo de tabla agregado a una visualización.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_total3.png)

Esto suscita una cuestión: ¿qué es el valor predeterminado de Computar usando? Al hacer clic con el botón derecho (Control + clic en un Mac) en Totalidad en el panel Datos y elegir Editar, aparece un dato nuevo adicional:

![Cálculo de tabla de la suma total de ventas.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_total4.png)

El valor predeterminado de Computar usando es Tabla (a lo largo). El resultado es que Totalidad suma los valores de cada fila de la tabla. Por lo tanto, el valor que vemos en cada fila es la suma de los valores de la versión original de la tabla.

Los valores de la fila 2011/Q1 en la tabla original eran 8601 $, 6579 $, 44 262 $ y 15 006 $. Los valores que hay en la tabla después de reemplazar SUM(Ventas) por Totalidad son todos 74 448 $, que es la suma de los valores originales.

Fíjese en el triángulo que aparece junto a Totalidad después de colocarlo en Texto:

![Cálculo de tabla agregado a una visualización y que se muestra en la tarjeta Marcas.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_total5.png)

Esto indica que este campo usa un cálculo de tablas. Puede hacer clic con el botón derecho en el campo y elegir Editar cálculo de tablas para redirigir la función a otro valor de Computar usando. Por ejemplo, lo puede establecer en Tabla (vertical). En este caso, la tabla tendría este aspecto:

![Cálculo de tabla agregado a una visualización y que se muestra en la tarjeta Marcas.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_total6.png)

### TOTAL(expression)

* * *

Indica el total para la expresión dada en una división de cálculo de tablas.

#### Ejemplo

Supongamos que partimos de esta vista:

![Total de cálculo de tabla.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_total.png)

Abrimos el editor de cálculos y creamos un campo nuevo con el nombre Totalidad:

![Cálculo de tabla de la suma total de ventas.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_total2.png)

Luego colocamos Totalidad en Texto para reemplazar SUM(Ventas). La vista cambia y suma los valores basados en el valor predeterminado de Computar usando:

![Cálculo de tabla agregado a una visualización.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_total3.png)

Esto suscita una cuestión: ¿qué es el valor predeterminado de Computar usando? Al hacer clic con el botón derecho (Control + clic en un Mac) en Totalidad en el panel Datos y elegir Editar, aparece un dato nuevo adicional:

![Cálculo de tabla de la suma total de ventas.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_total4.png)

El valor predeterminado de Computar usando es Tabla (a lo largo). El resultado es que Totalidad suma los valores de cada fila de la tabla. Por lo tanto, el valor que vemos en cada fila es la suma de los valores de la versión original de la tabla.

Los valores de la fila 2011/Q1 en la tabla original eran 8601 $, 6579 $, 44 262 $ y 15 006 $. Los valores que hay en la tabla después de reemplazar SUM(Ventas) por Totalidad son todos 74 448 $, que es la suma de los valores originales.

Fíjese en el triángulo que aparece junto a Totalidad después de colocarlo en Texto:

![Cálculo de tabla agregado a una visualización y que se muestra en la tarjeta Marcas.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_total5.png)

Esto indica que este campo usa un cálculo de tablas. Puede hacer clic con el botón derecho en el campo y elegir Editar cálculo de tablas para redirigir la función a otro valor de Computar usando. Por ejemplo, lo puede establecer en Tabla (vertical). En este caso, la tabla tendría este aspecto:

![Cálculo de tabla agregado a una visualización y que se muestra en la tarjeta Marcas.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_total6.png)

### WINDOW\_AVG(expression, \[start, end\])

* * *

Indica el promedio de la expresión dentro de la ventana. La ventana se define como compensaciones de la fila actual. Use FIRST()+n y LAST()-n para compensaciones de la primera o última fila de la división. Si se omite el comienzo y el final, se utiliza la división completa.

Existe una función de agregación equivalente: AVG. Consulte [Funciones de Tableau (alfabéticamente)](https://help.tableau.com/current/pro/desktop/es-es/functions_all_alphabetical.htm).

#### Ejemplo

La siguiente fórmula indica la ventana promedio de **SUM(Profit)** desde las dos filas anteriores hasta la fila actual.

`WINDOW_AVG(SUM[Profit]), -2, 0)`

### WINDOW\_CORR(expression1, expression2, \[start, end\])

* * *

Indica el coeficiente de correlación de Pearson de dos expresiones en la ventana. La ventana se define como compensaciones de la fila actual. Use FIRST()+n y LAST()-n para compensaciones de la primera o última fila de la división. Si se omite el comienzo y el final, se utiliza la división completa.

La correlación de Pearson mide la relación lineal entre dos variables. Los resultados oscilan entre -1 y +1 (ambos incluidos), donde 1 indica una relación lineal positiva exacta, como cuando un cambio positivo en una variable implica un cambio positivo de la magnitud correspondiente en el otro; 0 indica que no hay ninguna relación lineal entre la varianza y −1 es una relación negativa exacta.

Existe una función de agregación equivalente: CORR. Consulte [Funciones de Tableau (alfabéticamente)](https://help.tableau.com/current/pro/desktop/es-es/functions_all_alphabetical.htm).

#### Ejemplo

La siguiente fórmula indica la correlación de Pearson de SUM(Profit) y SUM(Sales) desde las cinco filas anteriores hasta la fila actual.

`WINDOW_CORR(SUM[Profit]), SUM([Sales]), -5, 0)`

### WINDOW\_COUNT(expression, \[start, end\])

* * *

Indica el conteo de la expresión dentro de la ventana. La ventana se define mediante las compensaciones de la fila actual. Use FIRST()+n y LAST()-n para compensaciones de la primera o última fila de la división. Si se omite el comienzo y el final, se usa la división completa.

#### Ejemplo

`WINDOW_COUNT(SUM([Profit]), FIRST()+1, 0)` calcula el conteo de SUM(Profit) desde la segunda fila hasta la actual

### WINDOW\_COVAR(expression1, expression2, \[start, end\])

* * *

Indica la _covarianza de muestra_ de dos expresiones en la ventana. La ventana se define como compensaciones de la fila actual. Use FIRST()+n y LAST()-n para compensaciones de la primera o última fila de la división. Si se omiten los argumentos inicial y final, la ventana será la división completa.

La covarianza de muestra utiliza el número de puntos de datos no nulos n - 1 para normalizar el cálculo de la covarianza, en vez de utilizar n, que se utiliza en la covarianza de población (con la función WINDOW\_COVARP). La covarianza de muestra es la opción adecuada si los datos representan una muestra aleatoria utilizada para estimar la covarianza de una población elevada.

Existe una función de agregación equivalente: COVAR. Consulte [Funciones de Tableau (alfabéticamente)](https://help.tableau.com/current/pro/desktop/es-es/functions_all_alphabetical.htm).

#### Ejemplo

La siguiente fórmula indica la covarianza de muestra de SUM(Profit) y SUM(Sales) desde las dos filas anteriores hasta la fila actual.

`WINDOW_COVAR(SUM([Profit]), SUM([Sales]), -2, 0)`

### WINDOW\_COVARP(expression1, expression2, \[start, end\])

* * *

Indica la _covarianza de población_ de dos expresiones en la ventana. La ventana se define como compensaciones de la fila actual. Use FIRST()+n y LAST()-n para compensaciones de la primera o última fila de la división. Si se omite el comienzo y el final, se utiliza la división completa.

La covarianza de población es la covarianza de muestra multiplicada por (n-1)/n, donde n es el número total de puntos de datos no nulos. La covarianza de población es la opción adecuada si hay datos disponibles para todos los elementos de interés, a diferencia de cuando solo hay un subconjunto aleatorio de elementos, en cuyo caso se recomienda utilizar la covarianza de muestra (con la función WINDOW\_COVAR).

Existe una función de agregación equivalente: COVARP. [Funciones de Tableau (alfabéticamente)](https://help.tableau.com/current/pro/desktop/es-es/functions_all_alphabetical.htm).

#### Ejemplo

La siguiente fórmula indica la covarianza de población de SUM(Profit) y SUM(Sales) desde las dos filas anteriores hasta la fila actual.

`WINDOW_COVARP(SUM([Profit]), SUM([Sales]), -2, 0)`

### WINDOW\_MEDIAN(expression, \[start, end\])

* * *

Indica la mediana de la expresión dentro de la ventana. La ventana se define mediante las compensaciones de la fila actual. Use FIRST()+n y LAST()-n para compensaciones de la primera o última fila de la división. Si se omite el comienzo y el final, se usa la división completa.

Por ejemplo, la siguiente vista muestra las ganancias trimestrales. Una mediana de ventana en la división Fecha indica las ganancias medias en todas las fechas.

![Cálculo de tabla con un operador de mediana de ventana.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_windowmedian.png)

#### Ejemplo

`WINDOW_MEDIAN(SUM([Profit]), FIRST()+1, 0)` calcula la mediana de SUM(Profit) desde la segunda fila hasta la actual.

### WINDOW\_MAX(expression, \[start, end\])

* * *

Indica el máximo de la expresión dentro de la ventana. La ventana se define mediante las compensaciones de la fila actual. Use FIRST()+n y LAST()-n para compensaciones de la primera o última fila de la división. Si se omite el comienzo y el final, se usa la división completa.

Por ejemplo, la siguiente vista muestra ventas por trimestre. Un máximo de ventana en la división Fecha indica las ventas máximas en todas las fechas.

![Cálculo de tabla con un operador de ventana máxima.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_windowmax.png)

#### Ejemplo

`WINDOW_MAX(SUM([Profit]), FIRST()+1, 0)` calcula el máximo de SUM(Profit) desde la segunda fila hasta la actual.

### WINDOW\_MIN(expression, \[start, end\])

* * *

Indica el mínimo de la expresión dentro de la ventana. La ventana se define mediante las compensaciones de la fila actual. Use FIRST()+n y LAST()-n para compensaciones de la primera o última fila de la división. Si se omite el comienzo y el final, se usa la división completa.

Por ejemplo, la siguiente vista muestra ventas por trimestre. Un mínimo de ventana en la división Fecha indica las ventas mínimas en todas las fechas.

![Cálculo de tabla con un operador de ventana mínima.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_windowmin.png)

#### Ejemplo

`WINDOW_MIN(SUM([Profit]), FIRST()+1, 0)` calcula el mínimo de SUM(Profit) desde la segunda fila hasta la actual.

### WINDOW\_PERCENTILE(expression, number, \[start, end\])

* * *

Indica el valor que corresponde al percentil especificado en la ventana. La ventana se define mediante las compensaciones de la fila actual. Use FIRST()+n y LAST()-n para compensaciones de la primera o última fila de la división. Si se omite el comienzo y el final, se usa la división completa.

#### Ejemplo

`WINDOW_PERCENTILE(SUM([Profit]), 0.75, -2, 0)` indica el percentil n.º 75 de SUM(Profit) desde las dos filas anteriores hasta la actual.

### WINDOW\_STDEV(expression, \[start, end\])

* * *

Indica la desviación estándar de muestra de la expresión dentro de la ventana. La ventana se define mediante las compensaciones de la fila actual. Use FIRST()+n y LAST()-n para compensaciones de la primera o última fila de la división. Si se omite el comienzo y el final, se usa la división completa.

#### Ejemplo

`WINDOW_STDEV(SUM([Profit]), FIRST()+1, 0)` calcula la desviación estándar de SUM(Profit) desde la segunda fila hasta la actual.

### WINDOW\_STDEVP(expression, \[start, end\])

* * *

Indica la desviación estándar parcial de la expresión dentro de la ventana. La ventana se define mediante las compensaciones de la fila actual. Use FIRST()+n y LAST()-n para compensaciones de la primera o última fila de la división. Si se omite el comienzo y el final, se usa la división completa.

#### Ejemplo

`WINDOW_STDEVP(SUM([Profit]), FIRST()+1, 0)` calcula la desviación estándar de SUM(Profit) desde la segunda fila hasta la actual.

### WINDOW\_SUM(expression, \[start, end\])

* * *

Indica la suma de la expresión dentro de la ventana. La ventana se define mediante las compensaciones de la fila actual. Use FIRST()+n y LAST()-n para compensaciones de la primera o última fila de la división. Si se omite el comienzo y el final, se usa la división completa.

Por ejemplo, la siguiente vista muestra ventas por trimestre. Una suma de ventana calculada en la división Fecha indica la suma de las ventas en todos los trimestres.

![Cálculo de tabla con un operador de suma de ventana.](/tableau/current/es-es/pro/desktop/es-es/Img/tablecalc_windowsum.png)

#### Ejemplo

`WINDOW_SUM(SUM([Profit]), FIRST()+1, 0)` calcula la suma de SUM(Profit) desde la segunda fila hasta la actual.

### WINDOW\_VAR(expression, \[start, end\])

* * *

Indica la discordancia de muestra de la expresión dentro de la ventana. La ventana se define mediante las compensaciones de la fila actual. Use FIRST()+n y LAST()-n para compensaciones de la primera o última fila de la división. Si se omite el comienzo y el final, se usa la división completa.

#### Ejemplo

`WINDOW_VAR((SUM([Profit])), FIRST()+1, 0)` calcula la discordancia de SUM(Profit) desde la segunda fila hasta la actual.

### WINDOW\_VARP(expression, \[start, end\])

* * *

Indica la discordancia parcial de la expresión dentro de la ventana. La ventana se define mediante las compensaciones de la fila actual. Use FIRST()+n y LAST()-n para compensaciones de la primera o última fila de la división. Si se omite el comienzo y el final, se usa la división completa.

#### Ejemplo

`WINDOW_VARP(SUM([Profit]), FIRST()+1, 0)` calcula la discordancia de SUM(Profit) desde la segunda fila hasta la actual.

Funciones de paso (RAWSQL)

Estas funciones de paso RAWSQL envían expresiones SQL directamente a la base de datos sin que Tableau las interprete primero. Si tiene funciones de base de datos personalizadas que Tableau no conoce, puede usar las funciones de paso para llamar a funciones personalizadas.

Debido a que Tableau no interpreta la expresión, debe definir la agregación cuando sea necesario. Puede usar la versión `RAWSQLAGG` de una función cuando necesita pasar una expresión agregada.

Es posible que las funciones de paso RAWSQL no funcionen con fuentes de datos federadas (combinadas en diferentes bases de datos) o publicadas.

## Sintaxis de RAWSQL

Las funciones de RAWSQL son de dos tipos: desasociadas y agregadas. Esto se especifica en la primera parte del nombre de la función, _RAWSQL_ o _RAWSQLAGG_. La parte final del nombre de la función es el tipo de salida, como _BOOL,_ _STR_o _INT_. En todas las demás funciones de RAWSQL, el argumento será `"sql_expr", [arg1], ...[arg2]`. Al escribir la función, puede usar una sintaxis de sustitución `%n` para insertar el nombre de campo o la expresión correctos.

### Sintaxis de sustitución %n

Por lo general, la base de datos no comprenderá los nombres de campo que se muestran en Tableau. Debido a que Tableau no interpreta las expresiones SQL de las funciones de paso, el uso de los nombres de campo de Tableau en su expresión puede causar errores. Use `%n` para insertar el nombre de campo o la expresión correctos de un cálculo de Tableau en SQL de paso.

Por ejemplo, imagine que tiene una función que calcula la mediana de un conjunto de valores, puede llamar a esa función en la columna de Tableau \[Sales\] de la siguiente forma:

RAWSQLAGG\_REAL("MEDIAN(%1)", \[Sales\])

- `REALSQLAGG` porque desea especificar la agregación.
- `REAL` porque la salida es numérica y no necesariamente un entero.
- `MEDIAN` es la agregación.
- `%1` es el marcador de posición de `[Sales]`.

## Funciones de RAWSQL

La expresión SQL se pasa directamente a la base de datos subyacente. Use %n en la expresión SQL como una sintaxis de sustitución para los valores de la base de datos.

Las siguientes funciones de RAWSQL están disponibles en Tableau:

### RAWSQL\_BOOL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>RAWSQL_BOOL("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>Resultado</td><td>Booleano</td></tr><tr><td>Definición</td><td>Indica un resultado booleano de una expresión de SQL dada.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">RAWSQL_BOOL("%1 &gt; %2", [Sales], [Profit])</pre><p>En el ejemplo, %1 es igual a [Sales] y %2 es igual a [Profit].</p></td></tr></tbody></table>

### RAWSQLAGG\_BOOL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>RAWSQLAGG_BOOL("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>Resultado</td><td>Booleano</td></tr><tr><td>Definición</td><td>Indica un resultado booleano de una expresión de SQL de agregación dada.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">RAWSQLAGG_BOOL("SUM( %1) &gt;SUM( %2)", [Sales], [Profit]) </pre><p>En el ejemplo, %1 es igual a [Sales] y %2 es igual a [Profit].</p></td></tr></tbody></table>

### RAWSQL\_DATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>RAWSQL_DATE("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>Resultado</td><td>Fecha</td></tr><tr><td>Definición</td><td>Indica un resultado de fecha de una expresión de SQL dada.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">RAWSQL_DATE("%1", [Order Date])</pre><p>En este ejemplo, %1 es igual a [Order Date].</p></td></tr></tbody></table>

### RAWSQLAGG\_DATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>RAWSQLAGG_DATE("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>Resultado</td><td>Fecha</td></tr><tr><td>Definición</td><td>Indica un resultado de fecha de una expresión de SQL de agregación dada</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">RAWSQLAGG_DATE("MAX(%1)", [Order Date])</pre><p>En este ejemplo, %1 es igual a [Order Date].</p></td></tr></tbody></table>

### RAWSQL\_DATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>RAWSQL_DATETIME("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>Resultado</td><td>Datetime</td></tr><tr><td>Definición</td><td>Indica un resultado de fecha y hora de una expresión de SQL dada.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">RAWSQL_DATETIME("%1", [Order Date])</pre><p>En este ejemplo, %1 es igual a [Order Date].</p></td></tr></tbody></table>

### RAWSQLAGG\_DATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>RAWSQLAGG_DATETIME("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>Resultado</td><td>Datetime</td></tr><tr><td>Definición</td><td>Indica un resultado de fecha y hora de una expresión de SQL de agregación dada.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">RAWSQLAGG_DATETIME("MIN(%1)", [Order Date])</pre><p>En este ejemplo, %1 es igual a [Order Date].</p></td></tr></tbody></table>

### RAWSQL\_INT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>RAWSQL_INT("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>Resultado</td><td>Entero</td></tr><tr><td>Definición</td><td>Indica un resultado íntegro de una expresión de SQL dada.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">RAWSQL_INT("500 + %1", [Sales])</pre><p>En este ejemplo, %1 es igual a [Sales].</p></td></tr></tbody></table>

### RAWSQLAGG\_INT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>RAWSQLAGG_INT("sql_expr", [arg1,] …[argN])</code></td></tr><tr><td>Resultado</td><td>Entero</td></tr><tr><td>Definición</td><td>Indica un resultado entero de una expresión de SQL de agregación dada.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">RAWSQLAGG_INT("500 + SUM(%1)", [Sales])</pre><p>En este ejemplo, %1 es igual a [Sales].</p></td></tr></tbody></table>

### RAWSQL\_REAL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>RAWSQL_REAL("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>Resultado</td><td>Numérico</td></tr><tr><td>Definición</td><td>Indica un resultado numérico de una expresión de SQL dada.</td></tr><tr><td>Ejemplo</td><td><pre>RAWSQL_REAL("-123.98 * %1", [Sales])</pre><p>En este ejemplo, %1 es igual a [Sales].</p></td></tr></tbody></table>

### RAWSQLAGG\_REAL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>RAWSQLAGG_REAL("sql_expr", [arg1,] …[argN])</code></td></tr><tr><td>Resultado</td><td>Numérico</td></tr><tr><td>Definición</td><td>Indica un resultado numérico de una expresión de SQL de agregación dada.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">RAWSQLAGG_REAL("SUM( %1)", [Sales])</pre><p>En este ejemplo, %1 es igual a [Sales].</p></td></tr></tbody></table>

### RAWSQL\_SPATIAL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>RAWSQL_SPATIAL("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>Resultado</td><td>Espacial</td></tr><tr><td>Definición</td><td>Indica un resultado espacial de una expresión de SQL dada.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">RAWSQL_SPATIAL("%1", [Geometry])</pre><p>En este ejemplo, %1 es igual a [Geometry].</p></td></tr><tr><td>Nota:</td><td>No hay una versión de <code>RAWSQLAGG</code> para esta función.</td></tr></tbody></table>

### RAWSQL\_STR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>RAWSQL_STR("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Indica una cadena de una expresión de SQL dada.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">RAWSQL_STR("%1", [Customer Name])</pre><p>En este ejemplo, %1 es igual a [Customer Name].</p></td></tr></tbody></table>

### RAWSQLAGG\_STR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>RAWSQLAGG_STR("sql_expr", [arg1,] …[argN])</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Indica una cadena de una expresión de SQL de agregación dada.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">RAWSQLAGG_STR("AVG(%1)", [Discount])</pre><p>En este ejemplo, %1 es igual a [Discount].</p></td></tr></tbody></table>

Funciones espaciales

Las funciones espaciales le permiten realizar análisis espacial avanzado y combinar archivos espaciales con datos en otros formatos, como archivos de texto u hojas de cálculo.

### ÁREA

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>AREA(Spatial Polygon, 'units')</code></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Devuelve el área de superficie total de un <code>&lt;spatial polygon&gt;</code>.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">AREA([Geometry], 'feet')</pre></td></tr><tr><td>Notas</td><td><p>Nombres de unidades compatibles (deben estar entre comillas en el cálculo, como <code>'miles'</code>):</p><ul><li><i>meters</i>: metros, m</li><li><i>kilometers</i>: kilómetros, km</li><li><i>miles</i>: millas, mi</li><li><i>feet</i>: pies, pi</li></ul><p></p></td></tr></tbody></table>

### BUFFER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>BUFFER(Spatial point, distance, 'units')</code><p><code>BUFFER(Spatial linestring, distance, 'units')</code></p><p><code>BUFFER(Spatial polygon, distance, 'units')</code></p><ul><li><i>meters</i>: metros, m</li><li><i>kilometers</i>: kilómetros, km</li><li><i>miles</i>: millas, mi</li><li><i>feet</i>: pies, pi</li></ul></td></tr><tr><td>Resultado</td><td>Geometría</td></tr><tr><td>Definición</td><td><p>Para los puntos espaciales, devuelve una forma de polígono centrada sobre un <code>&lt;spatial point&gt;</code>, con un radio determinado por la <code>&lt;distance&gt;</code> y los valores de <code>&lt;unit&gt;</code>.</p><p>Para cadenas lineales, calcula los polígonos formados al incluir todos los puntos dentro del radio de distancia desde la cadena lineal.</p><p>En el caso de los polígonos, calcula un polígono que puede ser un recuadro (distancia negativa) o un recuadro (distancia positiva) de cada polígono dado.</p></td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">BUFFER([Spatial Point Geometry], 25, 'mi')</pre><pre xml:space="preserve">BUFFER(MAKEPOINT(47.59, -122.32), 3, 'km')</pre><pre xml:space="preserve">BUFFER(MAKELINE(MAKEPOINT(0, 20),MAKEPOINT (30, 30)),20,'km'))</pre></td></tr><tr><td>Notas</td><td><p>Nombres de unidades compatibles (deben estar entre comillas en el cálculo, como <code>'miles'</code>):</p><ul><li><i>meters</i>: metros, m</li><li><i>kilometers</i>: kilómetros, km</li><li><i>miles</i>: millas, mi</li><li><i>feet</i>: pies, pi</li></ul></td></tr></tbody></table>

### DIFFERENCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>DIFFERENCE(Spatial, Spatial)</code></td></tr><tr><td>Resultado</td><td>Polígono espacial</td></tr><tr><td>Definición</td><td>Calcula las porciones de regiones restantes cuando todas las regiones en el segundo argumento se eliminan del primer argumento en áreas que se superponen.Descarta regiones del segundo argumento en áreas que no se superponen.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">DIFFERENCE(Spatial Polygon1, Spatial Polygon2)</pre></td></tr><tr><td>Notas</td><td><p>Admite polígonos y multipolígonos espaciales, no puntos ni líneas espaciales.</p></td></tr></tbody></table>

### DISTANCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>DISTANCE(SpatialPoint1, SpatialPoint2, 'units')</code></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Devuelve la medición de la distancia entre dos puntos de las <code>&lt;unit&gt;</code> especificadas.</td></tr><tr><td>Ejemplo</td><td><pre>DISTANCE([Origin Point],[Destination Point], 'km')</pre></td></tr><tr><td>Notas</td><td><p>Nombres de unidades compatibles (deben estar entre comillas en el cálculo, como <code>'miles'</code>):</p><ul><li><i>meters</i>: metros, m</li><li><i>kilometers</i>: kilómetros, km</li><li><i>miles</i>: millas, mi</li><li><i>feet</i>: pies, pi</li></ul></td></tr><tr><td>Limitaciones de la base de datos</td><td>Esta función solo se puede crear con una conexión en tiempo real, pero seguirá funcionando si la fuente de datos se convierte en una extracción.</td></tr></tbody></table>

### INTERSECTION

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>INTERSECTION (spatial, spatial)</code></td></tr><tr><td>Resultado</td><td>Polígono</td></tr><tr><td>Definición</td><td>Calcula y devuelve las porciones de regiones en el segundo argumento que se superponen a las regiones en el primer argumento.</td></tr><tr><td>Ejemplo</td><td><tt>INTERSECTION (Spatial Polygon1, Spatial Polygon2)</tt></td></tr><tr><td>Notas</td><td>Admite polígonos y multipolígonos espaciales, no puntos ni líneas espaciales.</td></tr></tbody></table>

### INTERSECTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>INTERSECTS (geometry1, geometry2)</code></td></tr><tr><td>Resultado</td><td>Booleano</td></tr><tr><td>Definición</td><td>Devuelve true o false indicando si dos geometrías se superponen en el espacio.</td></tr><tr><td>Notas</td><td>Combinaciones admitidas: punto/polígono, línea/polígono y polígono/polígono.</td></tr></tbody></table>

### LENGTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>LENGTH(geometry, 'units')</code></td></tr><tr><td>Resultado</td><td>Número</td></tr><tr><td>Definición</td><td>Devuelve la longitud de la ruta geodésica de la cadena o cadenas lineales en la <code>&lt;geometry&gt;</code> usando las <code>&lt;units&gt;</code> dadas.</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">LENGTH([Spatial], 'metres')</pre></td></tr><tr><td>Notas</td><td>El resultado es <code>&lt;NaN&gt;</code> si el argumento de geometría no tiene cadenas lineales, aunque se permiten otros elementos.</td></tr></tbody></table>

### MAKELINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code></td></tr><tr><td>Resultado</td><td>Geometría (línea)</td></tr><tr><td>Definición</td><td>Genera una marca de línea entre dos puntos.</td></tr><tr><td>Ejemplo</td><td><pre>MAKELINE(MAKEPOINT(47.59, -122.32), MAKEPOINT(48.5, -123.1))</pre></td></tr><tr><td>Notas</td><td>Útil para construir mapas de origen-destino.</td></tr></tbody></table>

### MAKEPOINT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>MAKEPOINT(latitude, longitude, [SRID])</code></td></tr><tr><td>Resultado</td><td>Geometría (punto)</td></tr><tr><td>Definición</td><td><p>Convierte los datos de las columnas <code>&lt;latitude&gt;</code> y <code>&lt;longitude&gt;</code> en objetos espaciales.</p><p>Si se añade el argumento opcional <code>&lt;SRID&gt;</code>, las entradas pueden ser otras coordenadas geográficas proyectadas.</p></td></tr><tr><td>Ejemplo</td><td><pre>MAKEPOINT(48.5, -123.1)</pre><pre xml:space="preserve">MAKEPOINT([AirportLatitude], [AirportLongitude])</pre><pre xml:space="preserve">MAKEPOINT([Xcoord],[Ycoord], 3493)</pre></td></tr><tr><td>Notas</td><td><p><code>MAKEPOINT</code> no puede utilizar los campos de latitud y longitud generados automáticamente.La fuente de datos debe contener las coordenadas de forma nativa.</p><p><code>SRID</code> es un identificador de referencia espacial que utiliza los <a href="https://epsg.io/" target="_blank">códigos del sistema de referencia ESPG</a> para especificar sistemas de coordenadas.Si no se especifica <code>SRID</code>, se asumirá WGS84, y los parámetros se tratarán como latitud/longitud en grados.</p><p>Puede utilizar <code>MAKEPOINT</code> para habilitar una fuente de datos espacialmente, de modo que se pueda unir con un archivo espacial mediante una unión espacial.Para obtener más información, consulte <a href="https://help.tableau.com/current/pro/desktop/es-es/maps_spatial_join.htm" class="xref">Unir archivos espaciales en Tableau</a>.</p></td></tr></tbody></table>

### NO\_CUTOUTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>NO_CUTOUTS (spatial)</code></td></tr><tr><td>Resultado</td><td>Polígono espacial corregido</td></tr><tr><td>Definición</td><td>Devuelve un polígono espacial corregido si una interpretación de Tierra plana requiere inversiones de polígonos; de lo contrario, devuelve el original.</td></tr><tr><td>Notas</td><td><p>Los formatos de archivo espacial como Keyhole Markup Language (.kml) requieren límites de polígonos para seguir una dirección de coordenadas específica.Si un conjunto de datos dibuja límites a la inversa, Tableau interpreta el espacio exterior como la forma.<code>NO_CUTOUTS</code> reordena estas coordenadas para restaurar el diseño correcto.</p></td></tr></tbody></table>

### OUTLINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>OUTLINE(spatial polygon)</code></td></tr><tr><td>Resultado</td><td>Geometría</td></tr><tr><td>Definición</td><td>Convierte una geometría de polígono en cadenas de líneas.</td></tr><tr><td>Notas</td><td><p>Es útil para crear una capa separada para un contorno al que se le puede aplicar un estilo diferente al del relleno.</p><p>Admite polígonos dentro de multipolígonos.</p></td></tr></tbody></table>

### PARSE\_WKT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>PARSE_WKT (String)</code></td></tr><tr><td>Resultado</td><td>Espacial (Geografía)</td></tr><tr><td>Definición</td><td>Convierte un campo de cadena de texto que contiene representaciones de texto conocido (WKT) de entidades geográficas (como puntos, cadenas lineales o polígonos) en un valor espacial.</td></tr><tr><td>Notas</td><td><p>Se supone que las coordenadas utilizan la latitud y longitud WGS-84.Para obtener más información sobre WKT, consulte <a href="https://en.wikipedia.org/wiki/Well-known_text_representation_of_geometry">Representación de geometría de texto conocido</a>.</p></td></tr></tbody></table>

### SHAPETYPE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>SHAPETYPE(geometry)</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Devuelve una cadena que describe la estructura de la <code>&lt;geometry&gt;</code> espacial, como Empty, Point, MultiPoint, LineString, MultiLinestring, Polygon, MultiPolygon, Mixed, and unsupported</td></tr><tr><td>Ejemplo</td><td><pre xml:space="preserve">SHAPETYPE(MAKEPOINT(48.5, -123.1)) = "Point"</pre></td></tr></tbody></table>

### SYMDIFFERENCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>SYMDIFFERENCE(spatial, spatial)</code></td></tr><tr><td>Resultado</td><td>Geometría</td></tr><tr><td>Definición</td><td>Calcula cualquier parte de las regiones del segundo argumento que se superpongan con las regiones del primer argumento y descarta ambas.Devuelve las porciones restantes de las regiones de ambos argumentos.</td></tr><tr><td>Ejemplo</td><td><p><code>SYMDIFFERENCE(Spatial Polygon1, Spatial Polygon2)</code></p></td></tr></tbody></table>

### UNIÓN DE FILAS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>UNION(spatial 1, [spatial 2])</code></td></tr><tr><td>Resultado</td><td>Geometría</td></tr><tr><td>Definición</td><td>Combina geometrías espaciales disolviendo límites adyacentes o superpuestos en una sola geometría espacial.</td></tr><tr><td>Notas</td><td><p>Cuando se utiliza con un argumento (<code>UNION(spatial)</code>), <code>UNION </code>actúa como una función de agregación que combina todos los objetos espaciales de un campo a través de las filas.</p><p>Cuando se usa con dos argumentos (<code>UNION(spatial1, spatial2)</code>), <code>UNION </code>fusiona dos campos espaciales o geometrías distintos.</p><p>Para puntos y cadenas de línea, <code>UNION </code>combina todos los elementos en una sola colección.Para los polígonos, las formas superpuestas o que se tocan se disuelven en un solo polígono o multipolígono.</p></td></tr></tbody></table>

### VALIDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>VALIDATE(spatial geometry)</code></td></tr><tr><td>Resultado</td><td>Geometría</td></tr><tr><td>Definición</td><td>Confirma la corrección topológica de la geometría en su valor espacial.Si el valor no se puede utilizar para el análisis debido a problemas como que el perímetro de un polígono se cruza consigo mismo, el resultado será nulo.Si la geometría es correcta, el resultado será la geometría original.</td></tr><tr><td>Ejemplo</td><td><p><code>UNION(VALIDATE([Geometry]))</code></p></td></tr></tbody></table>

Funciones adicionales

Consulte también: [Funciones de paso (RAWSQL)](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_passthrough.htm).

## Expresiones regulares 

Para obtener información sobre la sintaxis de las expresiones regulares, consulte la documentación de la fuente de datos. En las extracciones de Tableau, la sintaxis de las expresiones regulares se adhiere a los estándares de los ICU (componentes internacionales para Unicode), un proyecto de código abierto de bibliotecas maduras de C/C++ y Java para la compatibilidad con Unicode y para la internacionalización y globalización de software. Consulte la página [Expresiones regulares](http://userguide.icu-project.org/strings/regexp) en la guía de usuario de ICU en línea.

### REGEXP\_REPLACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>REGEXP_REPLACE(string, pattern, replacement)</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Indica una copia de la cadena dada en la que el patrón de la expresión regular se sustituye por la cadena de sustitución.</td></tr><tr><td>Ejemplo</td><td><pre>REGEXP_REPLACE('abc 123', '\s', '-') = 'abc-123'</pre></td></tr><tr><td>Notas</td><td><p>Esta función está disponible para fuentes de datos de archivos de texto, Hadoop Hive, Google BigQuery, PostgreSQL, extracciones de datos de Tableau, Microsoft Excel, Salesforce, Vertica, Pivotal Greenplum, Teradata (versión 14.1 y posteriores), Snowflake y Oracle.</p><p>Para extracciones de datos de Tableau, el patrón y el reemplazo deben ser constantes.</p></td></tr></tbody></table>

### REGEXP\_MATCH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>REGEXP_MATCH(string, pattern)</code></td></tr><tr><td>Resultado</td><td>Booleano</td></tr><tr><td>Definición</td><td>Indica true si una subcadena de la cadena especificada coincide con el patrón de la expresión regular.</td></tr><tr><td>Ejemplo</td><td><pre>REGEXP_MATCH('-([1234].[The.Market])-','\[\s*(\w*\.)(\w*\s*\])')=true</pre></td></tr><tr><td>Notas</td><td><p>Esta función está disponible para fuentes de datos de archivos de texto, Google BigQuery, PostgreSQL, extracciones de datos de Tableau, Microsoft Excel, Salesforce, Vertica, Pivotal Greenplum, Teradata (versión 14.1 y posteriores), Impala 2.3.0 (a través de fuentes de datos de Cloudera Hoop), Snowflake y Oracle.</p><p>En el caso de las extracciones de datos de Tableau, el patrón debe ser una constante.</p></td></tr></tbody></table>

### REGEXP\_EXTRACT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>REGEXP_EXTRACT(string, pattern)</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Indica la parte de una cadena que coincide con el patrón de la expresión regular.</td></tr><tr><td>Ejemplo</td><td><pre>REGEXP_EXTRACT('abc 123', '[a-z]+\s+(\d+)') = '123'</pre></td></tr><tr><td>Notas</td><td><p>Esta función está disponible para fuentes de datos de archivos de texto, Hadoop Hive, Google BigQuery, PostgreSQL, extracciones de datos de Tableau, Microsoft Excel, Salesforce, Vertica, Pivotal Greenplum, Teradata (versión 14.1 y posteriores), Snowflake y Oracle.</p><p>En el caso de las extracciones de datos de Tableau, el patrón debe ser una constante.</p></td></tr></tbody></table>

### REGEXP\_EXTRACT\_NTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxis</td><td><code>REGEXP_EXTRACT_NTH(string, pattern, index)</code></td></tr><tr><td>Resultado</td><td>Cadena</td></tr><tr><td>Definición</td><td>Indica la parte de una cadena que coincide con el patrón de la expresión regular. La subcadena se empareja con el grupo de captura nth, donde n es el índice determinado. Si el índice es 0, se indica toda la cadena.</td></tr><tr><td>Ejemplo</td><td><pre>REGEXP_EXTRACT_NTH('abc 123', '([a-z]+)\s+(\d+)', 2) = '123'</pre></td></tr><tr><td>Notas</td><td><p>Esta función está disponible para fuentes de datos de archivos de texto, PostgreSQL, extracciones de datos de Tableau, Microsoft Excel, Salesforce, Vertica, Pivotal Greenplum, Teradata (versión 14.1 y posteriores) y Oracle.</p><p>En el caso de las extracciones de datos de Tableau, el patrón debe ser una constante.</p></td></tr></tbody></table>

## Funciones específicas de Hadoop Hive

**Nota:** Solo las funciones PARSE\_URL y PARSE\_URL\_QUERY están disponibles para las fuentes de datos de Cloudera Impala.

### GET\_JSON\_OBJECT(JSON string, JSON path)

Indica el objeto JSON de la cadena JSON en función de la ruta JSON.

### PARSE\_URL(string, url\_part)

Indica un componente de la cadena URL determinada donde el componente está definido por parte\_url. Los valores parte\_url válidos incluyen: 'HOST', 'PATH', 'QUERY', 'REF', 'PROTOCOL', 'AUTHORITY', 'FILE' y 'USERINFO'.

Ejemplo

`PARSE_URL('http://www.tableau.com', 'HOST') = 'www.tableau.com'`

### PARSE\_URL\_QUERY(string, key)

Indica el valor del parámetro de consulta especificado en la cadena URL determinada. La clave define el parámetro de consulta.

Ejemplo

`PARSE_URL_QUERY('http://www.tableau.com?page=1&cat=4', 'page') = '1'`

### XPATH\_BOOLEAN(XML string, XPath expression string)

Indica true si la expresión XPath coincide con un nodo o se evalúa en true.

Ejemplo

`XPATH_BOOLEAN('<values> <value id="0">1</value><value id="1">5</value>', 'values/value[@id="1"] = 5') = true`

### XPATH\_DOUBLE(XML string, XPath expression string)

Indica el valor de punto flotante de la expresión XPath.

Ejemplo

`XPATH_DOUBLE('<values><value>1.0</value><value>5.5</value> </values>', 'sum(value/*)') = 6.5`

### XPATH\_FLOAT(XML string, XPath expression string)

Indica el valor de punto flotante de la expresión XPath.

Ejemplo

`XPATH_FLOAT('<values><value>1.0</value><value>5.5</value> </values>','sum(value/*)') = 6.5`

### XPATH\_INT(XML string, XPath expression string)

Indica el valor numérico de la expresión XPath o cero si esta no se puede evaluar en un número.

Ejemplo

`XPATH_INT('<values><value>1</value><value>5</value> </values>','sum(value/*)') = 6`

### XPATH\_LONG(XML string, XPath expression string)

Indica el valor numérico de la expresión XPath o cero si esta no se puede evaluar en un número.

Ejemplo

`XPATH_LONG('<values><value>1</value><value>5</value> </values>','sum(value/*)') = 6`

### XPATH\_SHORT(XML string, XPath expression string)

Indica el valor numérico de la expresión XPath o cero si esta no se puede evaluar en un número.

Ejemplo

`XPATH_SHORT('<values><value>1</value><value>5</value> </values>','sum(value/*)') = 6`

### XPATH\_STRING(XML string, XPath expression string)

Indica el texto del primer nodo coincidente.

Ejemplo

`XPATH_STRING('<sites ><url domain="org">http://www.w3.org</url> <url domain="com">http://www.tableau.com</url></sites>', 'sites/url[@domain="com"]') = 'http://www.tableau.com'`

## Funciones específicas de Google BigQuery

### DOMAIN(string\_url)

Dada una cadena URL, indica el dominio como una cadena.

Ejemplo

`DOMAIN('http://www.google.com:80/index.html') = 'google.com'`

### GROUP\_CONCAT(expression)

Concatena valores de cada registro en una única cadena delimitada por comas. Esta función actúa como SUM() para las cadenas.

Ejemplo

`GROUP_CONCAT(Region) = "Central,East,West"`

### HOST(string\_url)

Dada una cadena URL, indica el nombre de host como una cadena.

Ejemplo

`HOST('http://www.google.com:80/index.html') = 'www.google.com:80'`

### LOG2(number)

Indica el logaritmo de base 2 de un número.

Ejemplo

`LOG2(16) = '4.00'`

### LTRIM\_THIS(string, string)

Indica la primera cadena con cualquier ocurrencia inicial de la segunda cadena eliminada.

Ejemplo

`LTRIM_THIS('[-Sales-]','[-') = 'Sales-]'`

### RTRIM\_THIS(string, string)

Indica la primera cadena con cualquier ocurrencia final de la segunda cadena eliminada.

Ejemplo

`RTRIM_THIS('[-Market-]','-]') = '[-Market'`

### TIMESTAMP\_TO\_USEC(expression)

Convierte un tipo de datos TIMESTAMP en una marca de tiempo UNIX en microsegundos.

Ejemplo

`TIMESTAMP_TO_USEC(#2012-10-01 01:02:03#)=1349053323000000`

### USEC\_TO\_TIMESTAMP(expression)

Convierte una marca de tiempo UNIX en microsegundos en un tipo de datos TIMESTAMP.

Ejemplo

`USEC_TO_TIMESTAMP(1349053323000000) = #2012-10-01 01:02:03#`

### TLD(string\_url)

Dada una cadena URL, indica el dominio de nivel superior más cualquier dominio de país en la dirección URL.

Ejemplo

`TLD('http://www.google.com:80/index.html') = '.com'`

`TLD('http://www.google.co.uk:80/index.html') = '.co.uk'`

  
  

## ¿Desea obtener más información acerca de las funciones?

Consulte los [temas sobre funciones](https://help.tableau.com/current/pro/desktop/es-es/functions.htm).

## Consulte también

[Funciones de Tableau (alfabéticamente)](https://help.tableau.com/current/pro/desktop/es-es/functions_all_alphabetical.htm)