---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c499bf3df898ea5e9de310d6ad7c5dffe8f38ccfd60cb2572a8661800b8c264e
title: Funzioni numeriche
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/functions_functions_number.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/functions_functions_number.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 44ba21ff89472f4cc16633c4c14664e7d69ea95e1486df5e4f85e5945f7ab795
description: Reference for Tableau number functions used in calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Funzioni numeriche

Questo articolo illustra le funzioni numeriche e i relativi utilizzi in Tableau. Mostra anche come creare un calcolo numerico attraverso un esempio.

## Perché usare le funzioni numeriche

Le funzioni numeriche ti consentono di eseguire calcoli sui valori dei dati nei campi. È possibile utilizzare le funzioni numeriche solo con campi contenenti valori numerici. Per maggiori informazioni, consulta [Tipi di dati](https://help.tableau.com/current/public/desktop/it-it/datafields_typesandroles_datatypes.htm).

Ad esempio, potresti avere un campo contenente valori relativi alla varianza nel budget, denominato Varianza budget. Uno di questi valori potrebbe essere -7. Puoi utilizzare la funzione ABS per restituire il valore assoluto di tale numero e tutti gli altri numeri in quel campo.

Il calcolo potrebbe presentarsi in questo modo:

`ABS[Budget Variance]`

E per quel valore -7, l’output sarebbe 7.

## Funzioni numeriche disponibili in Tableau:

### ABS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>ABS(number)</code></td></tr><tr><td>Output</td><td>Numero (positivo)</td></tr><tr><td>Definizione</td><td>Restituisce il valore assoluto del numero <code>&lt;number&gt;</code> dato.</td></tr><tr><td>Esempio</td><td><pre>ABS(-7) = 7<br>ABS([Budget Variance])</pre><p>Il secondo esempio restituisce il valore assoluto per tutti i numeri contenuti nel campo Budget Variance.</p></td></tr><tr><td>Note</td><td>Vedi anche <code><a href="#SIGN" class="xref">SIGN</a></code>.</td></tr></tbody></table>

### ACOS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>ACOS(number)</code></td></tr><tr><td>Output</td><td>Numero (angolo in radianti)</td></tr><tr><td>Definizione</td><td>Restituisce l’arcocoseno (angolo) del numero <code>&lt;number&gt;</code> dato.</td></tr><tr><td>Esempio</td><td><pre>ACOS(-1) = 3.14159265358979</pre></td></tr><tr><td>Note</td><td>La funzione inversa, <code><a href="#COS" class="xref">COS</a></code>, accetta come argomento l’angolo in radianti e restituisce il coseno.</td></tr></tbody></table>

### ASIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>ASIN(number)</code></td></tr><tr><td>Output</td><td>Numero (angolo in radianti)</td></tr><tr><td>Definizione</td><td>Restituisce l’arcoseno (angolo) del numero <code>&lt;number&gt;</code> dato.</td></tr><tr><td>Esempio</td><td><pre>ASIN(1) = 1.5707963267949</pre></td></tr><tr><td>Note</td><td>La funzione inversa, <code><a href="#SIN" class="xref">SIN</a></code>, accetta come argomento l’angolo in radianti e restituisce il seno.</td></tr></tbody></table>

### ATAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>ATAN(number)</code></td></tr><tr><td>Output</td><td>Numero (angolo in radianti)</td></tr><tr><td>Definizione</td><td>Restituisce l’arcotangente (angolo) di un numero <code>&lt;number&gt;</code> dato.</td></tr><tr><td>Esempio</td><td><pre>ATAN(180) = 1.5652408283942</pre></td></tr><tr><td>Note</td><td><p>La funzione inversa, <code>TAN</code>, accetta come argomento l’angolo in radianti e restituisce la tangente.</p><p>Vedi anche <code><a href="#ATAN2" class="xref">ATAN2</a></code> e <code><a href="#COT" class="xref">COT</a></code>.</p></td></tr></tbody></table>

### ATAN2

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>ATAN2(y number, x number)</code></td></tr><tr><td>Output</td><td>Numero (angolo in radianti)</td></tr><tr><td>Definizione</td><td>Restituisce l’arcotangente (angolo) tra due numeri (x e y). Il risultato è in radianti.</td></tr><tr><td>Esempio</td><td><pre>ATAN2(2, 1) = 1.10714871779409</pre></td></tr><tr><td>Note</td><td>Vedi anche <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> e <code><a href="#COT" class="xref">COT</a></code>.</td></tr></tbody></table>

### CEILING

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>CEILING(number)</code></td></tr><tr><td>Output</td><td>Intero</td></tr><tr><td>Definizione</td><td>Arrotonda un numero <code>&lt;number&gt;</code> al numero intero più vicino di valore uguale o superiore.</td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">CEILING(2.1) = 3</pre></td></tr><tr><td>Note</td><td>Vedi anche <code><a href="#FLOOR" class="xref">FLOOR</a></code> e <code><a href="#ROUND" class="xref">ROUND</a></code>.</td></tr><tr><td>Limitazioni del database</td><td><p><code>CEILING</code> è disponibile tramite i seguenti connettori: Microsoft Excel, file di testo, file di statistiche, origini dati pubblicate, Amazon EMR Hadoop Hive, Amazon Redshift, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL&nbsp;Server, Salesforce, Spark&nbsp;SQL.</p></td></tr></tbody></table>

### COS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>COS(number)</code><p>L’argomento numerico è l’angolo in radianti.</p></td></tr><tr><td>Output</td><td>Numero</td></tr><tr><td>Definizione</td><td>Restituisce il coseno di un angolo.</td></tr><tr><td>Esempio</td><td><pre>COS(PI( ) /4) = 0.707106781186548</pre></td></tr><tr><td>Note</td><td><p>La funzione inversa, <code><a href="#ACOS" class="xref">ACOS</a></code>, accetta il coseno come argomento e restituisce l’angolo in radianti.</p><p>Vedi anche <code><a href="#PI" class="xref">PI</a></code>. Per convertire un angolo da gradi in radianti, utilizza <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</p></td></tr></tbody></table>

### COT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>COT(number)</code><p>L’argomento numerico è l’angolo in radianti.</p></td></tr><tr><td>Output</td><td>Numero</td></tr><tr><td>Definizione</td><td>Restituisce la cotangente di un angolo.</td></tr><tr><td>Esempio</td><td><pre>COT(PI( ) /4) = 1</pre></td></tr><tr><td>Note</td><td>Vedi anche <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> e <code><a href="#PI" class="xref">PI</a></code>. Per convertire un angolo da gradi in radianti, utilizza <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</td></tr></tbody></table>

### DEGREES

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>DEGREES(number)</code><p>L’argomento numerico è l’angolo in radianti.</p></td></tr><tr><td>Output</td><td>Numero (gradi)</td></tr><tr><td>Definizione</td><td>Converte un angolo da radianti in gradi.</td></tr><tr><td>Esempio</td><td><pre>DEGREES(PI( )/4) = 45.0</pre></td></tr><tr><td>Note</td><td><p>La funzione inversa, <code><a href="#RADIANS" class="xref">RADIANS</a></code>, accetta un angolo in gradi e restituisce l’angolo in radianti.</p><p>Vedi anche <code><a href="#PI" class="xref">PI</a>()</code>.</p></td></tr></tbody></table>

### DIV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>DIV(integer1, integer2)</code></td></tr><tr><td>Output</td><td>Intero</td></tr><tr><td>Definizione</td><td>Restituisce la parte intera di un’operazione di divisione, in cui <code>&lt;integer1&gt;</code> è diviso per <code>&lt;integer2&gt;</code>.</td></tr><tr><td>Esempio</td><td><pre>DIV(11,2) = 5</pre></td></tr></tbody></table>

### EXP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>EXP(number)</code></td></tr><tr><td>Output</td><td>Numero</td></tr><tr><td>Definizione</td><td>Restituisce e innalzato alla potenza del numero <code>&lt;number&gt;</code> dato.</td></tr><tr><td>Esempio</td><td><pre>EXP(2) = 7.389<br>EXP(-[Growth Rate]*[Time])</pre></td></tr><tr><td>Note</td><td>Vedi anche <code><a href="#LN" class="xref">LN</a></code>.</td></tr></tbody></table>

### FLOOR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>FLOOR(number)</code></td></tr><tr><td>Output</td><td>Intero</td></tr><tr><td>Definizione</td><td>Arrotonda un numero <code>&lt;number&gt;</code> al numero più vicino di valore uguale o inferiore.</td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">FLOOR(7.9) = 7</pre></td></tr><tr><td>Note</td><td>Vedi anche <code><a href="#CEILING" class="xref">CEILING</a></code> e <code><a href="#ROUND" class="xref">ROUND</a></code>.</td></tr><tr><td>Limitazioni del database</td><td><p><code>FLOOR</code> è disponibile tramite i seguenti connettori: Microsoft Excel, file di testo, file di statistiche, origini dati pubblicate, Amazon EMR Hadoop Hive, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL&nbsp;Server, Salesforce, Spark&nbsp;SQL.</p></td></tr></tbody></table>

### HEXBINX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>HEXBINX(number, number)</code></td></tr><tr><td>Output</td><td>Numero</td></tr><tr><td>Definizione</td><td>Mappa una coordinata x, y alla coordinata x del contenitore esagonale più vicino. I contenitori hanno una lunghezza laterale di 1, quindi potrebbe essere necessario ridimensionare gli input in modo appropriato.</td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">HEXBINX([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>Note</td><td><code>HEXBINX </code>e <code><a href="#HEXBINY" class="xref">HEXBINY</a></code> sono funzioni di creazione di contenitori e tracciato per contenitori esagonali. I contenitori esagonali sono un’opzione efficiente ed elegante per visualizzare i dati in un piano x/y come ad esempio una mappa. Poiché i contenitori sono esagonali, ogni contenitore si avvicina molto a un cerchio e riduce al minimo la variazione della distanza tra il punto dati e il centro del contenitore. Questo rende il clustering più accurato e informativo.</td></tr></tbody></table>

### HEXBINY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>HEXBINY(number, number)</code></td></tr><tr><td>Output</td><td>Numero</td></tr><tr><td>Definizione</td><td>Mappa una coordinata x, y alla coordinata y del contenitore esagonale più vicino. I contenitori hanno una lunghezza laterale di 1, quindi potrebbe essere necessario ridimensionare gli input in modo appropriato.</td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">HEXBINY([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>Note</td><td>Vedi anche <code><a href="#HEXBINX" class="xref">HEXBINX</a></code>.</td></tr></tbody></table>

### LN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>LN(number)</code></td></tr><tr><td>Output</td><td><p>Numero</p><p>L’output è <code>Null</code> se l’argomento è minore o uguale a zero.</p></td></tr><tr><td>Definizione</td><td>Restituisce il logaritmo naturale del numero <code>&lt;number&gt;</code>.</td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">LN(50) = 3.912023005</pre></td></tr><tr><td>Note</td><td>Vedi anche <code><a href="#EXP" class="xref">EXP</a></code> e <code><a href="#LOG" class="xref">LOG</a></code>.</td></tr></tbody></table>

### LOG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>LOG(number, [base])</code><p>Se l’argomento base facoltativo non è presente, viene utilizzata la base 10.</p></td></tr><tr><td>Output</td><td>Numero</td></tr><tr><td>Definizione</td><td>Restituisce il logaritmo di un numero per la base data.</td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">LOG(16,4) = 2</pre></td></tr><tr><td>Note</td><td>Vedi anche <code><a href="#POWER" class="xref">POWER</a></code> <code><a href="#LN" class="xref">LN</a></code>.</td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>MAX(expression)</code> oppure <code>MAX(expr1, expr2)</code></td></tr><tr><td>Output</td><td>Stesso tipo di dati dell’argomento o <code>NULL&nbsp;</code>se qualsiasi parte dell’argomento è NULL.</td></tr><tr><td>Definizione</td><td><p>Restituisce il massimo dei due argomenti, che devono essere dello stesso tipo di dati.</p><p><code>MAX</code> può anche essere applicato a un singolo campo come aggregazione.</p></td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>Note</td><td><p><b>Per le stringhe</b></p><p><code>MAX</code> è solitamente l’ultimo valore in ordine alfabetico.</p><p class="note">Per le origini dati di database, <code>MAX</code> permette di trovare il valore stringa più alto nella sequenza di ordinamento definita dal database per quella colonna.</p><p><b>Per le date</b></p><p>Per le date, <code>MAX</code> è la data più recente. Se <code>MAX</code> è un’aggregazione, il risultato non avrà una gerarchia di date. Se <code>MAX</code> è un confronto, il risultato manterrà la gerarchia di date.</p><p><b>Come aggregazione</b></p><p><code>MAX(expression)</code> è una funzione aggregata e restituisce un singolo risultato aggregato. Questo risultato viene mostrato come <code>AGG(expression)</code> nella visualizzazione.</p><p><b>Come confronto</b></p><p><code>MAX(expr1, expr2)</code> confronta i due valori e restituisce un valore a livello di riga.</p><p>Vedi anche <code><a href="#MIN" class="xref">MIN</a></code>.</p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>MIN(expression)</code> oppure <code>MIN(expr1, expr2)</code></td></tr><tr><td>Output</td><td>Stesso tipo di dati dell’argomento o <code>NULL&nbsp;</code>se qualsiasi parte dell’argomento è NULL.</td></tr><tr><td>Definizione</td><td><p>Restituisce il minimo dei due argomenti, che devono essere dello stesso tipo di dati.</p><p><code>MIN </code>può anche essere applicato a un singolo campo come aggregazione.</p></td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>Note</td><td><p><b>Per le stringhe</b></p><p><code>MIN</code> è solitamente il primo valore in ordine alfabetico.</p><p class="note">Per le origini dati di database, <code>MIN</code> permette di trovare il valore stringa più basso nella sequenza di ordinamento definita dal database per quella colonna.</p><p><b>Per le date</b></p><p>Per le date, <code>MIN</code> è la prima data. Se <code>MIN</code> è un’aggregazione, il risultato non avrà una gerarchia di date. Se <code>MIN</code> è un confronto, il risultato manterrà la gerarchia di date.</p><p><b>Come aggregazione</b></p><p><code>MIN(expression)</code> è una funzione aggregata e restituisce un singolo risultato aggregato. Questo risultato viene mostrato come <code>AGG(expression)</code> nella visualizzazione.</p><p><b>Come confronto</b></p><p><code>MIN(expr1, expr2)</code> confronta i due valori e restituisce un valore a livello di riga.</p><p>Vedi anche <code><a href="#MAX" class="xref">MAX</a></code>.</p></td></tr></tbody></table>

### PI

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>PI()</code></td></tr><tr><td>Output</td><td>Numero</td></tr><tr><td>Definizione</td><td>Restituisce la costante numerica pi greco: 3,14159...</td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">PI()&nbsp;= 3.14159</pre></td></tr><tr><td>Note</td><td>Utile per le funzioni trigonometriche che ricevono input in radianti. Vedi anche <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</td></tr></tbody></table>

### POWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>POWER(number, power)</code></td></tr><tr><td>Output</td><td>Numero</td></tr><tr><td>Definizione</td><td>Eleva il numero <code>&lt;number&gt;</code> alla potenza <code>&lt;power&gt;</code> specificata.</td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">POWER(5,3) = 125<br>POWER([Temperature], 2)</pre></td></tr><tr><td>Note</td><td>È inoltre possibile utilizzare il simbolo ^, ad esempio <code>5^3 = POWER(5,3) = 125</code><p>Vedi anche <code><a href="#EXP" class="xref">EXP</a></code>, <code><a href="#LOG" class="xref">LOG</a></code> e <code><a href="#SQUARE" class="xref">SQUARE</a></code>.</p></td></tr></tbody></table>

### RADIANS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>RADIANS(number)</code></td></tr><tr><td>Output</td><td>Numero (angolo in radianti)</td></tr><tr><td>Definizione</td><td>Converte il numero <code>&lt;number&gt;</code> specificato da gradi in radianti.</td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">RADIANS(180) = 3.14159</pre></td></tr><tr><td>Note</td><td>La funzione inversa, <code><a href="#DEGREES" class="xref">DEGREES</a></code>, accetta un angolo in radianti e restituisce l’angolo in gradi.</td></tr></tbody></table>

### ROUND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>ROUND(number, [decimals])</code></td></tr><tr><td>Output</td><td>Numero</td></tr><tr><td>Definizione</td><td><p>Arrotonda <code>&lt;number&gt;</code> a un determinato numero di cifre.</p><p>L’argomento facoltativo <code>decimals</code> specifica quante posizioni decimali di precisione includere nel risultato finale. Se <code>decimals</code> è omesso, il numero viene arrotondato al numero intero più vicino.</p></td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">ROUND(1/3, 2) = 0.33</pre></td></tr><tr><td>Note</td><td><p>Alcuni database, come SQL Server, permettono di specificare una lunghezza negativa, dove -1 arrotonda il numero alle decine, -2 arrotonda alle centinaia e così via. Questo non è vero per tutti i database. Ad esempio, non è vero per Excel o Access.</p><blockquote><p>[!TIP]</p><p><b>Suggerimento</b>: poiché <code>ROUND</code> può incorrere in problemi dovuti alla rappresentazione in virgola mobile sottostante dei numeri, ad esempio 9,405 arrotondato a 9,40, potrebbe essere preferibile <a href="https://help.tableau.com/current/pro/desktop/it-it/formatting_specific_numbers.htm">formattare il numero</a> al numero desiderato di posizioni decimali anziché arrotondarlo. Formattando 9,405 a due cifre decimali si otterrà il valore previsto 9,41.</p></blockquote><p>Vedi anche <code><a href="#CEILING" class="xref">CEILING</a></code> e <code><a href="#FLOOR" class="xref">FLOOR</a></code>.</p></td></tr></tbody></table>

### SIGN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>SIGN(number)</code></td></tr><tr><td>Output</td><td>-1, 0 o 1</td></tr><tr><td>Definizione</td><td>Restituisce il segno di un numero <code>&lt;number&gt;</code>: i possibili valori restituiti sono -1 se il numero è negativo, 0 se il numero è zero o 1 se il numero è positivo.</td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">SIGN(AVG(Profit)) = -1</pre></td></tr><tr><td>Note</td><td>Vedi anche <code><a href="#ABS" class="xref">ABS</a></code>.</td></tr></tbody></table>

### SIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>SIN(number)</code><p>L’argomento numerico è l’angolo in radianti.</p></td></tr><tr><td>Output</td><td>Numero</td></tr><tr><td>Definizione</td><td>Restituisce il seno di un angolo.</td></tr><tr><td>Esempio</td><td><pre>SIN(0) = 1.0<br>SIN(PI( )/4) = 0.707106781186548</pre></td></tr><tr><td>Note</td><td><p>La funzione inversa, <code><a href="#ASIN" class="xref">ASIN</a></code>, accetta il seno come argomento e restituisce l’angolo in radianti.</p><p>Vedi anche <code><a href="#PI" class="xref">PI</a></code>. Per convertire un angolo da gradi in radianti, utilizza <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</p></td></tr></tbody></table>

### SQRT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>SQRT(number)</code></td></tr><tr><td>Output</td><td>Numero</td></tr><tr><td>Definizione</td><td>Restituisce la radice quadrata di un numero <code>&lt;number&gt;</code>.</td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">SQRT(25) = 5</pre></td></tr><tr><td>Note</td><td>Vedi anche <code><a href="#SQUARE" class="xref">SQUARE</a></code>.</td></tr></tbody></table>

### SQUARE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>SQUARE(number)</code></td></tr><tr><td>Output</td><td>Numero</td></tr><tr><td>Definizione</td><td>Restituisce il quadrato di un numero <code>&lt;number&gt;</code>.</td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">SQUARE(5) = 25</pre></td></tr><tr><td>Note</td><td>Vedi anche <code><a href="#SQRT" class="xref">SQRT</a></code> e <code><a href="#POWER" class="xref">POWER</a></code>.</td></tr></tbody></table>

### TAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>TAN(number)</code><p>L’argomento numerico è l’angolo in radianti.</p></td></tr><tr><td>Output</td><td>Numero</td></tr><tr><td>Definizione</td><td>Restituisce la tangente di un angolo.</td></tr><tr><td>Esempio</td><td><pre>TAN(PI ( )/4) = 1.0</pre></td></tr><tr><td>Note</td><td>Vedi anche <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#ATAN2" class="xref">ATAN2</a></code>, <code><a href="#COT" class="xref">COT</a></code> e <code><a href="#PI" class="xref">PI</a></code>. Per convertire un angolo da gradi in radianti, utilizza <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</td></tr></tbody></table>

### ZN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>ZN(expression)</code></td></tr><tr><td>Output</td><td>Qualsiasi oppure 0</td></tr><tr><td>Definizione</td><td><p>Restituisce l’espressione <code>&lt;expression&gt;</code> se non è Null, altrimenti restituisce zero.</p><p>Utilizza questa funzione per sostituire i valori Null con zeri.</p></td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">ZN(Grade) = 0</pre></td></tr><tr><td>Note</td><td>Questa funzione è molto utile quando si utilizzano campi che possono contenere valori Null in un calcolo. Racchiudendo il campo con <code>ZN</code>, è possibile prevenire errori causati dal calcolo con i valori Null.</td></tr></tbody></table>  

## Creare un calcolo numerico

Per informazioni su come creare un calcolo logico, segui i passaggi seguenti.

1. In Tableau Desktop, connettiti all’origine dati salvata **Esempio - Supermercato**, fornita con Tableau.
2. Passa a un foglio di lavoro e seleziona Analisi > Crea campo calcolato.
3. Nell’editor di calcolo che si apre, esegui le seguenti operazioni:

- Denomina il campo calcolato Transazione vendite minime.
- Immetti la seguente formula:
    
    `MIN(Sales)`
- Al termine, fai clic su OK.

Visualizzerai il nuovo calcolo numerico sotto **Misurazioni** nel riquadro **Dati**. Proprio come gli altri campi, puoi utilizzarlo in una o più visualizzazioni.

Quando il valore Vendite minime viene posizionato su Testo sulla scheda Indicatori del foglio di lavoro, il relativo nome viene modificato in **AGG(Vendite minime)**, che indica che non è possibile aggregarlo ulteriormente, poiché è già aggregato fino al livello di dettaglio più basso (il valore di vendita più piccolo per tutti i record).

Questo esempio mostra le vendite minime per categoria.

![Tabella che mostra le categorie e i rispettivi valori associati.](/tableau/current/it-it/public/desktop/it-it/Img/number_function1.png)

Quando la sottocategoria viene inserita nella vista, vengono mostrate le vendite minime per ciascuna sottocategoria.

![Tabella che mostra la quantità di articoli all’interno di categorie e sottocategorie diverse.](/tableau/current/it-it/public/desktop/it-it/Img/number_function2.png)

## Vedi anche

[Funzioni in Tableau](https://help.tableau.com/current/public/desktop/it-it/functions.htm)

[Funzioni di Tableau (in ordine alfabetico)](https://help.tableau.com/current/public/desktop/it-it/functions_all_alphabetical.htm)

[Funzioni di Tableau (per categoria)](https://help.tableau.com/current/public/desktop/it-it/functions_all_categories.htm)

[Scrittura dei calcoli in Tableau](https://help.tableau.com/current/public/desktop/it-it/functions_operators.htm)