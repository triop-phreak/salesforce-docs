---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ad0863fb5438af07384e3f0e9b88f1f36de2f7b26f388adb0673ac808d33817
title: 數位函數
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/functions_functions_number.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/functions_functions_number.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c63fcc5ced13c2279a1fed1ca7a51f6406bc1c76beeec3d89f08f83ee21d57c7
description: Reference for Tableau number functions used in calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[跳至主要內容](#main-content)

# 數位函數

本文介紹數位函數及其在 Tableau 中的用法。它還示範了如何使用範例建立數字計算。

## 為何使用數位函數

數位函數允許您對欄位中的資料值執行運算。欄位函數只能用於包含數位值的欄位。有關詳情，請參閱[資料類型](https://help.tableau.com/current/public/desktop/zh-tw/datafields_typesandroles_datatypes.htm)。

例如，可能有一個名為 \[Budget Variance\] （預算差異）的欄位，其中包含預算中的差異值。其中一個值可能為 -7。您可以使用 ABS 函數返回該數位以及該欄位中所有其他數位的絕對值。

計算可能如下所示：

`ABS[Budget Variance]`

因此，如果值為 -7，則輸出為 7。

## Tableau 中的可用數位函數清單

### ABS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ABS(number)</code></td></tr><tr><td>輸出</td><td>數字（正數）</td></tr><tr><td>定義</td><td>傳回指定 <code>&lt;number&gt;</code> 的絕對值。</td></tr><tr><td>範例</td><td><pre>ABS(-7) = 7<br>ABS([Budget Variance])</pre><p>第二個範例傳回「預算差異」欄位中包含的所有數字的絕對值。</p></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#SIGN" class="xref">SIGN</a></code>。</td></tr></tbody></table>

### ACOS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ACOS(number)</code></td></tr><tr><td>輸出</td><td>數字（以弧度表示的角度）</td></tr><tr><td>定義</td><td>傳回給定 <code>&lt;number&gt;</code> 的反餘弦（角度）。</td></tr><tr><td>範例</td><td><pre>ACOS(-1) = 3.14159265358979</pre></td></tr><tr><td>說明</td><td>反函數 <code><a href="#COS" class="xref">COS</a></code> 以弧度表示的角度作為引數，並傳回餘弦。</td></tr></tbody></table>

### ASIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ASIN(number)</code></td></tr><tr><td>輸出</td><td>數字（以弧度表示的角度）</td></tr><tr><td>定義</td><td>傳回給定 <code>&lt;number&gt;</code> 的反正弦（角度）。</td></tr><tr><td>範例</td><td><pre>ASIN(1) = 1.5707963267949</pre></td></tr><tr><td>說明</td><td>反函數 <code><a href="#SIN" class="xref">SIN</a></code> 以弧度表示的角度作為引數，並傳回正弦。</td></tr></tbody></table>

### ATAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ATAN(number)</code></td></tr><tr><td>輸出</td><td>數字（以弧度表示的角度）</td></tr><tr><td>定義</td><td>傳回給定 <code>&lt;number&gt;</code> 的反正切（角度）。</td></tr><tr><td>範例</td><td><pre>ATAN(180) = 1.5652408283942</pre></td></tr><tr><td>說明</td><td><p>反函數 <code>TAN</code> 以弧度表示的角度作為引數，並傳回正切。</p><p>另請參閱 <code><a href="#ATAN2" class="xref">ATAN2</a></code> 和 <code><a href="#COT" class="xref">COT</a></code>。</p></td></tr></tbody></table>

### ATAN2

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ATAN2(y number, x number)</code></td></tr><tr><td>輸出</td><td>數字（以弧度表示的角度）</td></tr><tr><td>定義</td><td>傳回兩個數字（x 和 y）之間的反正切（角度）。結果以弧度表示。</td></tr><tr><td>範例</td><td><pre>ATAN2(2, 1) = 1.10714871779409</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#ATAN" class="xref">ATAN</a></code>、<code><a href="#TAN" class="xref">TAN</a></code> 和 <code><a href="#COT" class="xref">COT</a></code>。</td></tr></tbody></table>

### CEILING

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>CEILING(number)</code></td></tr><tr><td>輸出</td><td>整數</td></tr><tr><td>定義</td><td>將 <code>&lt;number&gt;</code> 四捨五入為值相等或更大的最近整數。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">CEILING(2.1) = 3</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#FLOOR" class="xref">FLOOR</a></code> 和 <code><a href="#ROUND" class="xref">ROUND</a></code>。</td></tr><tr><td>資料庫限制</td><td><p><code>CEILING</code> 可透過以下連接器使用：Microsoft Excel、文字檔案、統計檔案、已發佈資料來源、Amazon EMR Hadoop Hive、Amazon Redshift、Cloudera Hadoop、DataStax Enterprise、Google Analytics (分析)、Google BigQuery、Hortonworks Hadoop Hive、MapR Hadoop Hive、Microsoft SQL Server、Salesforce、Spark SQL。</p></td></tr></tbody></table>

### COS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>COS(number)</code><p>數字引數是以弧度表示的角度。</p></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>返回角度的余弦。</td></tr><tr><td>範例</td><td><pre>COS(PI( ) /4) = 0.707106781186548</pre></td></tr><tr><td>說明</td><td><p>反函數 <code><a href="#ACOS" class="xref">ACOS</a></code> 以餘弦作為引數，並傳回以弧度表示的角度。</p><p>另請參閱 <code><a href="#PI" class="xref">PI</a></code>。若要將角度從度數轉換為弧度，請使用 <code><a href="#RADIANS" class="xref">RADIANS</a></code>。</p></td></tr></tbody></table>

### COT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>COT(number)</code><p>數字引數是以弧度表示的角度。</p></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>返回角度的餘切。</td></tr><tr><td>範例</td><td><pre>COT(PI( ) /4) = 1</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#ATAN" class="xref">ATAN</a></code>、<code><a href="#TAN" class="xref">TAN</a></code> 和 <code><a href="#PI" class="xref">PI</a></code>。若要將角度從度數轉換為弧度，請使用 <code><a href="#RADIANS" class="xref">RADIANS</a></code>。</td></tr></tbody></table>

### DEGREES

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>DEGREES(number)</code><p>數字引數是以弧度表示的角度。</p></td></tr><tr><td>輸出</td><td>數字（度）</td></tr><tr><td>定義</td><td>將以弧度表示的角度轉換為度數。</td></tr><tr><td>範例</td><td><pre>DEGREES(PI( )/4) = 45.0</pre></td></tr><tr><td>說明</td><td><p>反函數 <code><a href="#RADIANS" class="xref">RADIANS</a></code> 取得以度表示的角度，並傳回以弧度表示的角度。</p><p>另請參閱 <code><a href="#PI" class="xref">PI</a>()</code>。</p></td></tr></tbody></table>

### DIV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>DIV(integer1, integer2)</code></td></tr><tr><td>輸出</td><td>整數</td></tr><tr><td>定義</td><td>傳回將 <code>&lt;integer1&gt;</code> 除以 <code>&lt;integer2&gt;</code> 的除法運算的整數部分。</td></tr><tr><td>範例</td><td><pre>DIV(11,2) = 5</pre></td></tr></tbody></table>

### EXP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>EXP(number)</code></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>傳回 e 的給定 <code>&lt;number&gt;</code> 次方。</td></tr><tr><td>範例</td><td><pre>EXP(2) = 7.389<br>EXP(-[Growth Rate]*[Time])</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#LN" class="xref">LN</a></code>。</td></tr></tbody></table>

### FLOOR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>FLOOR(number)</code></td></tr><tr><td>輸出</td><td>整數</td></tr><tr><td>定義</td><td>將數字四捨五入為值相等或更小的最近 <code>&lt;number&gt;</code>。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">FLOOR(7.9) = 7</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#CEILING" class="xref">CEILING</a></code> 和 <code><a href="#ROUND" class="xref">ROUND</a></code>。</td></tr><tr><td>資料庫限制</td><td><p><code>FLOOR</code> 可透過以下連接器使用：Microsoft Excel、文字檔案、統計檔案、已發佈資料來源、Amazon EMR Hadoop Hive、Cloudera Hadoop、DataStax Enterprise、Google Analytics (分析)、Google BigQuery、Hortonworks Hadoop Hive、MapR Hadoop Hive、Microsoft SQL Server、Salesforce、Spark SQL。</p></td></tr></tbody></table>

### HEXBINX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>HEXBINX(number, number)</code></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>將 x、y 座標對應到最接近的六邊形資料桶的 x 座標。資料桶的邊長為 1，因此，可能需要相應地縮放輸入。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">HEXBINX([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>說明</td><td><code>HEXBINX </code> 和 <code><a href="#HEXBINY" class="xref">HEXBINY</a></code> 是用於六邊形資料桶的分桶和標繪函數。六邊形資料桶是對 x/y 平面（例如地圖）中的資料進行視覺化的有效而簡潔的選項。由於資料桶是六邊形的，因此每個資料桶都非常近似於一個圓，並最大程度地減少了從資料點到資料桶中心的距離變化。這使得聚類分析更加準確並且能提供有用的資訊。</td></tr></tbody></table>

### HEXBINY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>HEXBINY(number, number)</code></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>將 x、y 座標對應到最接近的六邊形資料桶的 y 座標。資料桶的邊長為 1，因此，可能需要相應地縮放輸入。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">HEXBINY([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#HEXBINX" class="xref">HEXBINX</a></code>。</td></tr></tbody></table>

### LN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>LN(number)</code></td></tr><tr><td>輸出</td><td><p>數字</p><p>若引數小於或等於 0，則輸出為 <code>Null</code>。</p></td></tr><tr><td>定義</td><td>傳回 <code>&lt;number&gt;</code> 的自然對數。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">LN(50) = 3.912023005</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#EXP" class="xref">EXP</a></code> 和 <code><a href="#LOG" class="xref">LOG</a></code>。</td></tr></tbody></table>

### LOG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>LOG(number, [base])</code><p>若可選的底數引數不存在，則使用底數 10。</p></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>返回數字以給定底數為底的對數。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">LOG(16,4) = 2</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#POWER" class="xref">POWER</a></code> <code><a href="#LN" class="xref">LN</a></code>。</td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>MAX(expression)</code> 或 <code>MAX(expr1, expr2)</code></td></tr><tr><td>輸出</td><td>與引數相同的資料類型，若引數的任何部分為 NULL，則為 <code>NULL&nbsp;</code>。</td></tr><tr><td>定義</td><td><p>傳回兩個引數中的最大值，這兩個引數必須具有相同的資料類型。</p><p><code>MAX</code> 也可以作為彙總套用於單一欄位。</p></td></tr><tr><td>範例</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>說明</td><td><p><b>對於字串</b></p><p><code>MAX</code> 通常是按字母順序排列在最後的值。</p><p class="note">對於資料庫資料來源，<code>MAX</code> 字串值是資料庫為欄定義的排序順序中的最高值。</p><p><b>對於日期</b></p><p>對於日期，<code>MAX</code> 為最近的日期。若 <code>MAX</code> 為彙總，結果將沒有日期階層。若 <code>MAX</code> 為比較，結果將保留日期階層。</p><p><b>作為彙總</b></p><p><code>MAX(expression)</code> 為彙總函數，會傳回單一彙總結果。這在視覺效果中顯示為 <code>AGG(expression)</code>。</p><p><b>作為比較</b></p><p><code>MAX(expr1, expr2)</code> 會比較兩個值，並傳回一個列層級值。</p><p>另請參閱 <code><a href="#MIN" class="xref">MIN</a></code>。</p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>MIN(expression)</code> 或 <code>MIN(expr1, expr2)</code></td></tr><tr><td>輸出</td><td>與引數相同的資料類型，若引數的任何部分為 NULL，則為 <code>NULL&nbsp;</code>。</td></tr><tr><td>定義</td><td><p>傳回兩個引數（必須為相同資料類型）的最小值。</p><p><code>MIN </code> 也可以作為彙總套用於單一欄位。</p></td></tr><tr><td>範例</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>說明</td><td><p><b>對於字串</b></p><p><code>MIN</code> 通常是按字母順序排列在最前面的值。</p><p class="note">對於資料庫資料來源，<code>MIN</code> 字串值是資料庫為欄定義的排序順序中的最低值。</p><p><b>對於日期</b></p><p>對於日期，<code>MIN</code> 為最早的日期。如果 <code>MIN</code> 是彙總，結果不會有日期階層。如果 <code>MIN</code> 是比較，結果將保留日期階層。</p><p><b>作為彙總</b></p><p><code>MIN(expression)</code> 為彙總函數，會傳回單一彙總結果。這在視覺效果中顯示為 <code>AGG(expression)</code>。</p><p><b>作為比較</b></p><p><code>MIN(expr1, expr2)</code> 會比較兩個值，並傳回一個列層級值。</p><p>另請參閱 <code><a href="#MAX" class="xref">MAX</a></code>。</p></td></tr></tbody></table>

### PI

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>PI()</code></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>傳回數字常數 pi：3.14159...</td></tr><tr><td>範例</td><td><pre xml:space="preserve">PI()&nbsp;= 3.14159</pre></td></tr><tr><td>說明</td><td>對於以弧度為輸入的三角函數很有用。另請參閱 <code><a href="#RADIANS" class="xref">RADIANS</a></code>。</td></tr></tbody></table>

### POWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>POWER(number, power)</code></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>計算 <code>&lt;number&gt;</code> 的指定 <code>&lt;power&gt;</code> 次方。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">POWER(5,3) = 125<br>POWER([Temperature], 2)</pre></td></tr><tr><td>說明</td><td>也可以使用 ^ 符號，例如 <code>5^3 = POWER(5,3) = 125</code><p>另請參閱 <code><a href="#EXP" class="xref">EXP</a></code>、<code><a href="#LOG" class="xref">LOG</a></code> 和 <code><a href="#SQUARE" class="xref">SQUARE</a></code>。</p></td></tr></tbody></table>

### RADIANS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>RADIANS(number)</code></td></tr><tr><td>輸出</td><td>數字（以弧度表示的角度）</td></tr><tr><td>定義</td><td>將給定的 <code>&lt;number&gt;</code> 從度數轉換為弧度。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">RADIANS(180) = 3.14159</pre></td></tr><tr><td>說明</td><td>反函數 <code><a href="#DEGREES" class="xref">DEGREES</a></code> 取得以弧度表示的角度，並傳回以度表示的角度。</td></tr></tbody></table>

### ROUND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ROUND(number, [decimals])</code></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td><p>將 <code>&lt;number&gt;</code> 四捨五入到指定的位數。</p><p>可選的 <code>decimals</code> 引數指定最終結果中要包含的小數位數精度。若省略 <code>decimals</code>，則數字將四捨五入到最近的整數。</p></td></tr><tr><td>範例</td><td><pre xml:space="preserve">ROUND(1/3, 2) = 0.33</pre></td></tr><tr><td>說明</td><td><p>某些資料庫（例如 SQL Server）允許指定負長度，其中 -1 將數字四捨五入為 10 位數，-2 將數字四捨五入為 100 位數，依此類推。此功能並不適用於所有資料庫。例如，Excel 和 Access 不具備此功能。</p><blockquote><p>[!TIP]</p><p><b>提示</b>：由於 <code>ROUND</code> 可能會因數字的基本浮點標記法而遇到問題（例如 9.405 四捨五入為 9.40），因此最好<a href="https://help.tableau.com/current/pro/desktop/zh-tw/formatting_specific_numbers.htm">將數字格式化</a>為所需的小數位數，而不是四捨五入。將 9.405 格式化為兩位小數將得到預期的 9.41。</p></blockquote><p>另請參閱 <code><a href="#CEILING" class="xref">CEILING</a></code> 和 <code><a href="#FLOOR" class="xref">FLOOR</a></code>。</p></td></tr></tbody></table>

### SIGN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>SIGN(number)</code></td></tr><tr><td>輸出</td><td>-1、0 或 1</td></tr><tr><td>定義</td><td>傳回 <code>&lt;number&gt;</code> 的符號：若數字為負，則傳回的值可能為 -1；若數字為零，則為 0；若數字為正，則為 1。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">SIGN(AVG(Profit)) = -1</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#ABS" class="xref">ABS</a></code>。</td></tr></tbody></table>

### SIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>SIN(number)</code><p>數字引數是以弧度表示的角度。</p></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>返回角度的正弦。</td></tr><tr><td>範例</td><td><pre>SIN(0) = 1.0<br>SIN(PI( )/4) = 0.707106781186548</pre></td></tr><tr><td>說明</td><td><p>反函數 <code><a href="#ASIN" class="xref">ASIN</a></code> 以正弦作為引數，並傳回以弧度表示的角度。</p><p>另請參閱 <code><a href="#PI" class="xref">PI</a></code>。若要將角度從度數轉換為弧度，請使用 <code><a href="#RADIANS" class="xref">RADIANS</a></code>。</p></td></tr></tbody></table>

### SQRT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>SQRT(number)</code></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>傳回 <code>&lt;number&gt;</code> 的平方根。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">SQRT(25) = 5</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#SQUARE" class="xref">SQUARE</a></code>。</td></tr></tbody></table>

### SQUARE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>SQUARE(number)</code></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>傳回 <code>&lt;number&gt;</code> 的平方。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">SQUARE(5) = 25</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#SQRT" class="xref">SQRT</a></code> 和 <code><a href="#POWER" class="xref">POWER</a></code>。</td></tr></tbody></table>

### TAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>TAN(number)</code><p>數字引數是以弧度表示的角度。</p></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>返回角度的正切。</td></tr><tr><td>範例</td><td><pre>TAN(PI ( )/4) = 1.0</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#ATAN" class="xref">ATAN</a></code>、<code><a href="#ATAN2" class="xref">ATAN2</a></code>、<code><a href="#COT" class="xref">COT</a></code> 和 <code><a href="#PI" class="xref">PI</a></code>。若要將角度從度數轉換為弧度，請使用 <code><a href="#RADIANS" class="xref">RADIANS</a></code>。</td></tr></tbody></table>

### ZN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ZN(expression)</code></td></tr><tr><td>輸出</td><td>任意，或 o</td></tr><tr><td>定義</td><td><p>若 <code>&lt;expression&gt;</code> 不為 NULL，則傳回該運算式，否則傳回零。</p><p>使用此函數可將 NULL 值取代為零。</p></td></tr><tr><td>範例</td><td><pre xml:space="preserve">ZN(Grade) = 0</pre></td></tr><tr><td>說明</td><td>在計算中使用可能包含 NULL 的欄位時，這是一個非常有用的函數。用 <code>ZN</code> 包裝欄位可以防止因 NULL 計算而導致的錯誤。</td></tr></tbody></table>  

## 建立數字計算

按照下面的步驟進行操作以瞭解如何建立數字計算。

1. 在 Tableau Desktop 中，連線到 Tableau 附帶的**\[範例 - 超級市場\]**已儲存資料來源。
2. 巡覽到工作表，並選取 \[分析\] \> \[建立計算欄位\]。
3. 在開啟的計算編輯器中，執行以下操作：

- 將計算欄位命名為 \[Minimum Sales transaction\] （最低銷售額交易）
- 輸入以下公式：
    
    `MIN(Sales)`
- 完成後，按一下 \[確定\]。

新的數字計算將出現在 \[**資料**\] 窗格中的 \[**度量**\] 下。就像其他欄位一樣，您可以在一個或多個視覺效果中使用該欄位。

將「Minimum Sales」放到工作表「標記」卡上的「文字」中時，其名稱將變更為**「AGG(Minimum Sales)」**，表明它無法進一步彙總，因為其已經彙總到最低詳細資料層級（所有記錄的最低銷售額值）。

此範例顯示每個類別的最低銷售額。

![顯示類別及其關聯值的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/number_function1.png)

將子類放到檢視中後，將會顯示每個子類的最低銷售額。

![顯示不同類別和子類別中項目數量的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/number_function2.png)

## 另請參閱

[Tableau 中的函數](https://help.tableau.com/current/public/desktop/zh-tw/functions.htm)

[Tableau 函數（按字母順序）](https://help.tableau.com/current/public/desktop/zh-tw/functions_all_alphabetical.htm)

[Tableau 函數（按類別）](https://help.tableau.com/current/public/desktop/zh-tw/functions_all_categories.htm)

[在 Tableau 中編寫計算](https://help.tableau.com/current/public/desktop/zh-tw/functions_operators.htm)