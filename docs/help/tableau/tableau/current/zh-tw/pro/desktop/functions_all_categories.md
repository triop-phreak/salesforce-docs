---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e34b1082cfb5272e9464fad33b7dd42784df5858b80397f908281f0374aac773
title: 所有函數（分類）
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/functions_all_categories.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/functions_all_categories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3a22d99e18c2df637f985f316a88784513640f1ad162db9346d1b6a5dadfc2d1
description: Reference of all Tableau calculation functions organized by category.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# Tableau 函數（按類別）

此參考中的 Tableau 函數按類別組織。按一下類別可瀏覽其函數。或者，按 Ctrl+F（在 Mac 上按 Command-F）開啟搜尋框，您可以使用該搜尋框在頁面中搜尋特定函數。

數位函數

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

字串函數

### ASCII

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ASCII(string)</code></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>傳回 <code>&lt;string&gt;</code> 的第一個字元的 ASCII 碼。</td></tr><tr><td>範例</td><td><pre>ASCII('A') = 65</pre></td></tr><tr><td>說明</td><td>這是 <code>CHAR</code> 函數的反函數。</td></tr></tbody></table>

### 字元

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>CHAR(number)</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>返回透過 ASCII 代碼 <code>&lt;number&gt;</code> 編碼的字元。</td></tr><tr><td>範例</td><td><pre>CHAR(65) = 'A'</pre></td></tr><tr><td>說明</td><td>這是 <code>ASCII</code> 函數的反函數。</td></tr></tbody></table>

### CONTAINS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>CONTAINS(string, substring)</code></td></tr><tr><td>輸出</td><td>布林值</td></tr><tr><td>定義</td><td>如果給定字串包含指定子字串，則返回 true。</td></tr><tr><td>範例</td><td><pre>CONTAINS("Calculation", "alcu") = true</pre></td></tr><tr><td>說明</td><td><p>另請參閱 <a href="https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_logical.htm" target="_blank">邏輯函數</a> <code>IN</code> 以及<a href="https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_additional.htm" target="_blank">額外函數文件</a>中支援的正規表式。</p><p>CONTAINS 可能區分大小寫，具體取決於資料來源。也就是說，對於某些資料來源，<code>CONTAINS("Calculation", "ALCU") = false</code> ，但 <code>CONTAINS("Calculation", "alcu") = true</code>。另請參閱 <a href="#UPPER" class="xref">UPPER</a>、<a href="#LOWER" class="xref">LOWER</a> 和 <a href="#PROPER" class="xref">PROPER</a>。</p></td></tr></tbody></table>

### ENDSWITH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ENDSWITH(string, substring)</code></td></tr><tr><td>輸出</td><td>布林值</td></tr><tr><td>定義</td><td>如果給定字串以指定子字串結尾，則返回 true。會忽略尾隨空格。</td></tr><tr><td>範例</td><td><pre>ENDSWITH("Tableau", "leau") = true</pre></td></tr><tr><td>說明</td><td>另請參閱<a href="https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_additional.htm" target="_blank">額外函數文件</a>中支援的正規表式。</td></tr></tbody></table>

### FIND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>FIND(string, substring, [start])</code></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td><p>傳回子字串在字串中的索引位置，如果未找到子字串則傳回 0。字串中第一個字元的位置為 1。</p><p>如果新增了可選引數 <code>start</code>，則函數會忽略在開始位置之前出現的任何子字串執行個體。</p></td></tr><tr><td>範例</td><td><pre>FIND("Calculation", "alcu") = 2</pre><pre>FIND("Calculation", "Computer") = 0</pre><pre xml:space="preserve">FIND("Calculation", "a", 3) = 7</pre><pre xml:space="preserve">FIND("Calculation", "a", 2) = 2</pre><pre xml:space="preserve">FIND("Calculation", "a", 8) = 0</pre></td></tr><tr><td>說明</td><td>另請參閱<a href="https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_additional.htm" target="_blank">額外函數文件</a>中支援的正規表式。</td></tr></tbody></table>

### FINDNTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>FINDNTH(string, substring, occurrence)</code></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>返回指定字串內的第 n 個子字串的位置，其中 n 由 occurrence 參數定義。</td></tr><tr><td>範例</td><td><pre>FINDNTH("Calculation", "a", 2) = 7</pre></td></tr><tr><td>說明</td><td><p><code>FINDNTH</code> 對於所有資料來源都不可用。</p><p>另請參閱<a href="https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_additional.htm" target="_blank">額外函數文件</a>中支援的正規表式。</p></td></tr></tbody></table>

### LEFT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>	LEFT(string, number)</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>傳回字串最左側 <code>&lt;number&gt;</code> 的字元。</td></tr><tr><td>範例</td><td><pre>LEFT("Matador", 4) = "Mata"</pre></td></tr><tr><td>說明</td><td>另請參閱 <a href="#MID" class="xref">MID</a> 和 <a href="#RIGHT" class="xref">RIGHT</a>。</td></tr></tbody></table>

### LEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>LEN(string)</code></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>返回字串長度。</td></tr><tr><td>範例</td><td><pre>LEN("Matador") = 7</pre></td></tr><tr><td>說明</td><td>不要與<a href="https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_spatial.htm" target="_blank">空間函數</a> <code>LENGTH</code> 混淆。</td></tr></tbody></table>

### LOWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>LOWER(string)</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>傳回提供的 <code>&lt;string&gt;</code>，且全為小寫字元。</td></tr><tr><td>範例</td><td><pre>LOWER("ProductVersion") = "productversion"</pre></td></tr><tr><td>說明</td><td>另請參閱 <a href="#UPPER" class="xref">UPPER</a> 和 <a href="#PROPER" class="xref">PROPER</a>。</td></tr></tbody></table>

### LTRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>	LTRIM(string)</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>傳回移除所有前導空格的 <code>&lt;string&gt;</code>。</td></tr><tr><td>範例</td><td><pre>LTRIM(" Matador ") = "Matador "</pre></td></tr><tr><td>說明</td><td>另請參閱 <a href="#RTRIM" class="xref">RTRIM</a>。</td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>MAX(expression)</code> 或 <code>MAX(expr1, expr2)</code></td></tr><tr><td>輸出</td><td>與引數相同的資料類型，若引數的任何部分為 NULL，則為 <code>NULL&nbsp;</code>。</td></tr><tr><td>定義</td><td><p>傳回兩個引數（必須為相同資料類型）中的較大值。</p><p><code>MAX</code> 也可以作為彙總套用於單一欄位。</p></td></tr><tr><td>範例</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>說明</td><td><p><b>對於字串</b></p><p><code>MAX</code> 通常是按字母順序排在最後的值。</p><p class="note">對於資料庫資料來源，<code>MAX</code> 字串值是資料庫為欄定義的排序順序中的最高值。</p><p><b>對於日期</b></p><p>對於日期，<code>MAX</code> 是最近的日期。如果 <code>MAX</code> 是彙總，結果不會有日期階層。如果 <code>MAX</code> 是比較，結果將保留日期階層。</p><p><b>作為彙總</b></p><p><code>MAX(expression)</code> 為彙總函數，會傳回單一彙總結果。這在視覺效果中顯示為 <code>AGG(expression)</code>。</p><p><b>作為比較</b></p><p><code>MAX(expr1, expr2)</code> 會比較兩個值，並傳回一個列層級值。</p><p>另請參閱 <code><a href="#MIN" class="xref">MIN</a></code>。</p></td></tr></tbody></table>

### MID

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>(MID(string, start, [length])</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td><p>傳回從指定的 <code>start</code> 位置開始的字串。字串中第一個字元的位置為 1。</p><p>如果新增了可選數字參數 <code>length</code>，則傳回的字串僅包含該數字的字元。</p></td></tr><tr><td>範例</td><td><pre>MID("Calculation", 2) = "alculation"</pre><pre>MID("Calculation", 2, 5) ="alcul"</pre></td></tr><tr><td>說明</td><td>另請參閱<a href="https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_additional.htm" target="_blank">額外函數文件</a>中支援的正規表式。</td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>MIN(expression)</code> 或 <code>MIN(expr1, expr2)</code></td></tr><tr><td>輸出</td><td>與引數相同的資料類型，若引數的任何部分為 NULL，則為 <code>NULL&nbsp;</code>。</td></tr><tr><td>定義</td><td><p>傳回兩個引數（必須為相同資料類型）的最小值。</p><p><code>MIN </code> 也可以作為彙總套用於單一欄位。</p></td></tr><tr><td>範例</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>說明</td><td><p><b>對於字串</b></p><p><code>MIN</code> 通常是按字母順序排列在最前面的值。</p><p class="note">對於資料庫資料來源，<code>MIN</code> 字串值是資料庫為欄定義的排序順序中的最低值。</p><p><b>對於日期</b></p><p>對於日期，<code>MIN</code> 是最早的日期。如果 <code>MIN</code> 是彙總，結果不會有日期階層。如果 <code>MIN</code> 是比較，結果將保留日期階層。</p><p><b>作為彙總</b></p><p><code>MIN(expression)</code> 為彙總函數，會傳回單一彙總結果。這在視覺效果中顯示為 <code>AGG(expression)</code>。</p><p><b>作為比較</b></p><p><code>MIN(expr1, expr2)</code> 會比較兩個值，並傳回一個列層級值。</p><p>另請參閱 <code><a href="#MAX" class="xref">MAX</a></code>。</p></td></tr></tbody></table>

### PROPER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>PROPER(string)</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td><p>傳回提供的 <code>&lt;string&gt;</code>，其中每個單字的第一個字母大寫，其餘字母小寫。</p></td></tr><tr><td>範例</td><td><pre>PROPER("PRODUCT name") = "Product Name"</pre><pre>PROPER("darcy-mae") = "Darcy-Mae"</pre></td></tr><tr><td>說明</td><td><p>空格和非英數字元（如標點符號）也用作分隔符號。</p><p>另請參閱 <a href="#LOWER" class="xref">LOWER</a> 和 <a href="#UPPER" class="xref">UPPER</a>。</p></td></tr> <tr><td>資料庫限制</td><td>PROPER 僅適用於某些一般檔案和擷取。若您需要在不提供支援的資料來源中使用 PROPER，請考慮使用擷取。</td></tr></tbody></table>

### REPLACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>REPLACE(string, substring, replacement</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>在 <code>&lt;string&gt;</code> 中搜尋 <code>&lt;substring&gt;</code> 並將其替換為 <code>&lt;replacement&gt;</code>。如果未找到 <code>&lt;substring&gt;</code>，則字串保持不變。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">REPLACE("Version 3.8", "3.8", "4x") = "Version 4x"</pre></td></tr><tr><td>說明</td><td>另請參閱在<a href="https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_additional.htm" target="_blank">額外函數文件</a>中的 <code>REGEXP_REPLACE</code>。</td></tr></tbody></table>

### RIGHT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>RIGHT(string, number)</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>傳回字串最右側 <code>&lt;number&gt;</code> 的字元。</td></tr><tr><td>範例</td><td><pre>RIGHT("Calculation", 4) = "tion"</pre></td></tr><tr><td>說明</td><td>另請參閱 <a href="#LEFT" class="xref">LEFT</a> 和 <a href="#MID" class="xref">MID</a>。</td></tr></tbody></table>

### RTRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>RTRIM(string)</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>傳回移除所有尾端空格的 <code>&lt;string&gt;</code>。</td></tr><tr><td>範例</td><td><pre>RTRIM(" Calculation ") = " Calculation"</pre></td></tr><tr><td>說明</td><td>另請參閱 <a href="#LTRIM" class="xref">LTRIM</a> 和 <a href="#TRIM" class="xref">TRIM</a>。</td></tr></tbody></table>

### SPACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>SPACE(number)</code></td></tr><tr><td>輸出</td><td>字串（具體來說，只是空格）</td></tr><tr><td>定義</td><td>傳回由指定數量的重複空格組成的字串。</td></tr><tr><td>範例</td><td><pre>SPACE(2) = "  "</pre></td></tr></tbody></table>

### SPLIT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>SPLIT(string, delimiter, token number)</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>返回字串中的一個子字串，並使用分隔符號字元將字串分為一系列權杖。</td></tr><tr><td>範例</td><td><pre>SPLIT ("a-b-c-d", "-", 2) = "b"</pre><pre>SPLIT ("a|b|c|d", "|", -2) = "c"</pre></td></tr><tr><td>說明</td><td><p>字串將被解釋為分隔符號和權杖的交替序列。因此，對於字串 <code>abc-defgh-i-jkl</code>，其中分隔符號字元為「<code>-</code>」，權杖為 (1) <code>abc</code>、(2) <code>defgh</code>、(3) <code>i</code> 和 (4) <code>jlk</code></p><p><code>SPLIT</code> 傳回與權杖編號對應的權杖。如果權杖編號為正，則從字串的左側開始計算權杖；如果權杖編號為負，則從右側開始計算權杖。</p><p>另請參閱<a href="https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_additional.htm" target="_blank">額外函數文件</a>中支援的正規表式。</p></td></tr><tr><td>資料庫限制</td><td><p>可以為以下資料來源類型使用拆分和自訂拆分命令：Tableau 資料擷取、Microsoft Excel、文字檔、PDF 檔、Salesforce、OData、Microsoft Azure Market Place、Google Analytics (分析)、Vertica、Oracle、MySQL、PostgreSQL、Teradata、Amazon Redshift、Aster Data、Google Big Query、Cloudera Hadoop Hive、Hortonworks Hive 和 Microsoft SQL Server。</p><p>某些資料來源在拆分字串時會有限制。請參閱本主題後面的 SPLIT 函數限制。</p></td></tr></tbody></table>

### STARTSWITH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>STARTSWITH(string, substring)</code></td></tr><tr><td>輸出</td><td>布林值</td></tr><tr><td>定義</td><td>如果 <code>string</code> 以 <code>substring</code> 開頭，則返回 true。會忽略前導空格。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">STARTSWITH("Matador, "Ma") = TRUE</pre></td></tr><tr><td>說明</td><td>另請參閱 <a href="#CONTAINS" class="xref">CONTAINS</a>，以及<a href="https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_additional.htm" target="_blank">額外功能文件</a>中支援的正規表式。</td></tr></tbody></table>

### TRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>TRIM(string)</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>傳回提供的 <code>&lt;string&gt;</code>，且移除前導和尾端空格。</td></tr><tr><td>範例</td><td><pre>TRIM(" Calculation ") = "Calculation"</pre></td></tr><tr><td>說明</td><td>另請參閱 <a href="#LTRIM" class="xref">LTRIM</a> 和 <a href="#RTRIM" class="xref">RTRIM</a>。</td></tr></tbody></table>

### UPPER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>UPPER(string)</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>傳回提供的 <code>&lt;string&gt;</code>，且全為大寫字元。</td></tr><tr><td>範例</td><td><pre>UPPER("Calculation") = "CALCULATION"</pre></td></tr><tr><td>說明</td><td>另請參閱 <a href="#PROPER" class="xref">PROPER</a> 和 <a href="#LOWER" class="xref">LOWER</a>。</td></tr></tbody></table>

日期函數

**附註**：日期函數不考慮設定的會計年度開始。請參閱[會計日期](https://help.tableau.com/current/pro/desktop/zh-tw/dates_fiscal.htm)。

### DATE

將字串和數字運算式轉換為日期的類型轉換函式，只要它們是可識別的格式。

<table class="table--plain"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>DATE(expression)</code></td></tr><tr><td>輸出</td><td>日期</td></tr><tr><td>定義</td><td>在指定數字、字串或日期 <code>&lt;expression&gt;</code> 的情況下傳回日期。</td></tr><tr><td>範例</td><td><pre>DATE([Employee Start Date])</pre><pre>DATE("September 22, 2018") </pre><pre xml:space="preserve">DATE("9/22/2018")</pre><pre>DATE(#2018-09-22 14:52#)</pre></td></tr><tr><td>說明</td><td><p>與 <code><a href="#DATEPARS" class="xref">DATEPARSE</a></code> 不同，不需要提供模式，因為 <code>DATE</code> 會自動識別許多標準日期格式。但是，如果 <code>DATE</code> 無法識別輸入，請嘗試使用 <code>DATEPARSE</code> 並指定格式。</p><p><code><a href="#MAKEDATE" class="xref">MAKEDATE</a></code> 是另一個類似的函式，但 <code>MAKEDATE</code> 需要輸入年、月和日的數值。</p></td></tr></tbody></table>

### DATEADD

將指定數量的日期部分（月、日等）添加到開始日期。

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>DATEADD(date_part, interval, date)</code></td></tr><tr><td>輸出</td><td>日期</td></tr><tr><td>定義</td><td>傳回新增 <code>&lt;interval&gt;</code> 至該日期指定 <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code> 的 <code>&lt;date&gt;</code>。例如，將開始日期新增三個月或 12 天。</td></tr><tr><td>範例</td><td><p>將所有到期日期推遲一週</p><pre>DATEADD('week', 1, [due date])</pre><p>在 2021 年 2 月 20 日的基礎上增加 280 天</p><pre xml:space="preserve">DATEADD('day', 280, #2/20/21#) = #November 27, 2021#</pre></td></tr><tr><td>說明</td><td>支援 ISO 8601 日期。</td></tr></tbody></table>

### DATEDIFF

傳回兩個日期之間的日期部分數（週、年等）。

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>DATEDIFF(date_part, date1, date2, [start_of_week])</code></td></tr><tr><td>輸出</td><td>整數</td></tr><tr><td>定義</td><td>返回 <code>&lt;date1&gt;</code> 與 <code>&lt;date2&gt;</code> 之差（以 <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code> 的單位表示）。例如，減去某人進入和離開樂隊的日期，以查看他們留在樂隊中的時間。</td></tr><tr><td>範例</td><td><p>1986 年 3 月 25 日至 2021 年 2 月 20 日之間的天數</p><pre>DATEDIFF('day', #3/25/1986#, #2/20/2021#) = 12,751</pre><p>一個人在樂隊里呆了多少個月</p><pre>DATEDIFF('month', [date joined band], [date left band])</pre></td></tr><tr><td>說明</td><td>支援 ISO 8601 日期。</td></tr></tbody></table>

### DATENAME

將指定日期部分的名稱作為離散字串傳回。

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>DATENAME(date_part, date, [start_of_week])</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>以字串的形式返回 <code>&lt;date&gt;</code> 的 <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code>。</td></tr><tr><td>範例</td><td><pre>DATENAME('year', #3/25/1986#) = "1986"</pre><pre>DATENAME('month', #1986-03-25#) = "March"</pre></td></tr><tr><td>說明</td><td><p>支援 ISO 8601 日期。</p><p><a href="#DATEPART" class="xref">DATEPART</a> 是非常相似的計算，它將指定日期部分的值作為連續整數傳回。<code>DATEPART</code> 可以更快，因為它是數字運算。</p><p>透過變更計算結果的屬性（維度或度量、連續或離散）和日期格式，可以將 <code>DATEPART</code> 和 <code>DATENAME</code> 的結果格式設定為相同。</p><p><a href="#DATEPARS" class="xref">DATEPARSE</a> 是反函數，它會接受字串值並將其格式化為日期。</p></td></tr></tbody></table>

### DATEPARSE

將特定格式的字串作為日期傳回。

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>DATEPARSE(date_format, date_string)</code></td></tr><tr><td>輸出</td><td>日期</td></tr><tr><td>定義</td><td><code>&lt;date_format&gt;</code> 引數會描述 <code>&lt;date_string&gt;</code> 欄位的排列方式。由於字串欄位的排序方式可以多種多樣，因此 <code>&lt;date_format&gt;</code> 必須完全符合。有關完整詮釋格式設定詳情，請參閱<a href="https://help.tableau.com/current/pro/desktop/zh-tw/data_dateparse.htm" target="_blank">將欄位轉換為日期欄位</a>。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">DATEPARSE('yyyy-MM-dd', "1986-03-25") = #March 25, 1986#</pre></td></tr><tr><td>說明</td><td><p><code><a href="#top" class="xref">DATE</a></code> 是一個類似的函數，可以自動識別許多標準日期格式。如果 <code>DATE</code> 無法識別輸入模式，則 <code>DATEPARSE</code> 可能是更好的選擇。</p><p><code><a href="#MAKEDATE" class="xref">MAKEDATE</a></code> 是另一個類似的函式，但 <code>MAKEDATE</code> 需要輸入年、月和日的數值。</p><p>將日期分開並傳回其部分值的反函數是 <code><a href="#DATEPART" class="xref">DATEPART</a></code>（整數輸出）和 <code><a href="#DATENAME" class="xref">DATENAME</a></code>（字串輸出）。</p></td></tr><tr><td>資料庫限制</td><td><p><code>DATEPARSE</code> 可透過以下連接器獲得：非舊版 Excel 和文字檔連線、Amazon EMR Hadoop Hive、Cloudera Hadoop、Google 試算表、Hortonworks Hadoop Hive、MapR Hadoop Hive、MySQL、Oracle、PostgreSQL 以及 Tableau 資料擷取。有些格式可能並非適用於所有連線。</p><p>Hive 變體不支援 <code>DATEPARSE</code>。僅支援 Denodo、Drill 和 Snowflake。</p></td></tr></tbody></table>

### DATEPART

將指定日期部分的名稱作為整數傳回。

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>DATEPART(date_part, date, [start_of_week])</code></td></tr><tr><td>輸出</td><td>整數</td></tr><tr><td>定義</td><td>以整數的形式返回 <code>&lt;date&gt;</code> 的 <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code>。</td></tr><tr><td>範例</td><td><pre>DATEPART('year', #1986-03-25#) = 1986</pre><pre>DATEPART('month', #1986-03-25#) = 3</pre></td></tr><tr><td>說明</td><td><p>支援 ISO 8601 日期。</p><p><code><a href="#DATENAME" class="xref">DATENAME</a></code> 是非常相似的計算，它將指定日期部分的名稱作為離散字串傳回。<code>DATEPART</code> 可以更快，因為它是數字運算。透過變更欄位的屬性（維度或度量、連續或離散）和日期格式，可以將 <code>DATEPART</code> 和 <code>DATENAME</code> 的結果格式設定為相同。</p><p><code><a href="#DATEPARS" class="xref">DATEPARSE</a></code> 是反函數，它會接受字串值並將其格式化為日期。</p></td></tr></tbody></table>

### DATETRUNC

這個函式可以被認為是日期四捨五入。它需要一個特定的日期並以所需的特異性傳回該日期的版本。因為每個日期都必須具有日、月、季度和年的值，所以 `DATETRUNC` 將值設定為每個日期部分的最小值，直到指定的日期部分。請參閱該範例了解更多資訊。

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>DATETRUNC(date_part, date, [start_of_week])</code></td></tr><tr><td>輸出</td><td>日期</td></tr><tr><td>定義</td><td>按 <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code> 指定的準確度截斷 <code>&lt;date&gt;</code>。此函式傳回新日期。例如，以月份層級截斷處於月份中間的日期時，此函式傳回當月的第一天。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">DATETRUNC('day', #9/22/2018#) = #9/22/2018#</pre><pre xml:space="preserve">DATETRUNC('iso-week', #9/22/2018#) = #9/17/2018#</pre><p>（包含 2018 年 9 月 22 日的那一週中的星期一）</p><pre xml:space="preserve">DATETRUNC(quarter, #9/22/2018#) = #7/1/2018# </pre><p>（包含 9/22/2018 的那個季度的第一天）</p><p class="note">附註：如果是週和 ISO 週數，則使用 <code>start_of_week</code>。ISO 週數始終從星期一開始。對於此範例的地區設定，未指定 <code>start_of_week</code> 表示該週從星期日開始。</p></td></tr><tr><td>說明</td><td><p>支援 ISO 8601 日期。</p><p>您不該使用 <code>DATETRUNC</code> 停止在視覺效果中為日期時間欄位顯示時間。如果要截斷日期的顯示而不是捨入其準確性，請<a href="https://help.tableau.com/current/pro/desktop/zh-tw/dates_custom_date_formats.htm" target="_blank">調整格式</a>。</p><p>例如，<code>DATETRUNC('day', #5/17/2022 3:12:48 PM#)</code> ，如果在視覺效果中格式化為顯示秒數，將顯示為 <code>5/17/2022 12:00:00 AM</code>。該值被截斷為天，但顯示為秒。</p></td></tr></tbody></table>

### DAY

以整數的形式傳回月份的天 (1-31)。

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>DAY(date)</code></td></tr><tr><td>輸出</td><td>整數</td></tr><tr><td>定義</td><td>以整數的形式傳回給定 <code>&lt;date&gt;</code> 的天。</td></tr><tr><td>範例</td><td><pre>Day(#September 22, 2018#) = 22</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#WEEK" class="xref">WEEK</a></code>、<code><a href="#MONTH" class="xref">MONTH</a></code>、<code><a href="#QUARTER" class="xref">季度</a></code>、<code><a href="#YEAR" class="xref">YEAR</a></code>，以及 ISO 等值。</td></tr></tbody></table>

### ISDATE

檢查字串是否是有效的日期格式。

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ISDATE(string)</code></td></tr><tr><td>輸出</td><td>布林值</td></tr><tr><td>定義</td><td>如果給定 <code>&lt;string&gt;</code> 為有效日期，則傳回 true。</td></tr><tr><td>範例</td><td><pre>ISDATE(09/22/2018) = true</pre><pre>ISDATE(22SEP18) = false</pre></td></tr><tr><td>說明</td><td>必需的參數必須是字串。ISDATE 不能用於具有日期資料類型的欄位 - 計算將傳回錯誤。</td></tr></tbody></table>

### ISOQUARTER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ISOQUARTER(date)</code></td></tr><tr><td>輸出</td><td>整數</td></tr><tr><td>定義</td><td>以整數形式傳回給定 <code>&lt;date&gt;</code> 基於 ISO8601 週的季度。</td></tr><tr><td>範例</td><td><pre>ISOQUARTER(#1986-03-25#) = 1</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>、<code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>、<code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code>，以及非 ISO 等值。</td></tr></tbody></table>

### ISOWEEK

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ISOWEEK(date)</code></td></tr><tr><td>輸出</td><td>整數</td></tr><tr><td>定義</td><td>以整數形式傳回給定 <code>&lt;date&gt;</code> 基於 ISO8601 週的週。</td></tr><tr><td>範例</td><td><pre>ISOWEEK(#1986-03-25#) = 13</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>、<code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>、<code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code>，以及非 ISO 等值。</td></tr></tbody></table>

### ISOWEEKDAY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ISOWEEKDAY(date)</code></td></tr><tr><td>輸出</td><td>整數</td></tr><tr><td>定義</td><td>以整數形式傳回給定 <code>&lt;date&gt;</code> 基於 ISO8601 週的平日。</td></tr><tr><td>範例</td><td><pre>ISOWEEKDAY(#1986-03-25#) = 2</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>、<code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>、<code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code>，以及非 ISO 等值。</td></tr></tbody></table>

### ISOYEAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ISOYEAR(date)</code></td></tr><tr><td>輸出</td><td>整數</td></tr><tr><td>定義</td><td>以整數形式傳回給定 <code>&lt;date&gt;</code> 基於 ISO8601 週的年。</td></tr><tr><td>範例</td><td><pre>ISOYEAR(#1986-03-25#) = 1,986</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>、<code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>、<code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>，以及非 ISO 等值。</td></tr></tbody></table>

### MAKEDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>MAKEDATE(year, month, day)</code></td></tr><tr><td>輸出</td><td>日期</td></tr><tr><td>定義</td><td>傳回一個依據指定 <code>&lt;year&gt;</code>、<code>&lt;month&gt;</code> 和 <code>&lt;day&gt;</code> 構造的日期值。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">MAKEDATE(1986,3,25) = #1986-03-25#</pre></td></tr><tr><td>說明</td><td><p class="note"><b>請注意</b>：輸入錯誤的值會被調整成日期，例如 <code>MAKEDATE(2020,4,31) = May 1, 2020</code>，而不是傳回沒有 4 月 31 日的錯誤。</p><p>可用於 Tableau 擷取。檢查在其他資料來源中的可用性。</p><p><code>MAKEDATE</code> 需要日期部分的數字輸入。如果您的資料是一個應該是日期的字串，請嘗試使用 <code><a href="#top" class="xref">DATE</a></code> 函數。<code>DATE</code> 自動識別許多標準日期格式。如果 <code>DATE</code> 無法識別輸入，請嘗試使用 <code><a href="#DATEPARS" class="xref">DATEPARSE</a></code>。</p></td></tr></tbody></table>

### MAKEDATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>MAKEDATETIME(date, time)</code></td></tr><tr><td>輸出</td><td>日期時間</td></tr><tr><td>定義</td><td>傳回合併 <code>&lt;date&gt;</code> 和 <code>&lt;time&gt;</code> 的日期時間。日期可以是 date、datetime 或 string 類型。時間必須是 datetime。</td></tr><tr><td>範例</td><td><pre>MAKEDATETIME("1899-12-30", #07:59:00#) = #12/30/1899 7:59:00 AM#</pre><pre>MAKEDATETIME([Date], [Time]) = #1/1/2001 6:00:00 AM#</pre></td></tr><tr><td>說明</td><td><p>附注：此功能僅適用於與 MySQL 相容的連線（對於 Tableau 為 MySQL 和 Amazon Aurora）。</p><p><code><a href="#MAKETIME" class="xref">MAKETIME</a></code> 為可用於 Tableau 資料擷取和其他一些資料來源的類似函數。</p></td></tr></tbody></table>

### MAKETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>MAKETIME(hour, minute, second)</code></td></tr><tr><td>輸出</td><td>日期時間</td></tr><tr><td>定義</td><td>傳回一個依據指定 <code>&lt;hour&gt;</code>、<code>&lt;minute&gt;</code> 和 <code>&lt;second&gt;</code> 構造的日期值。</td></tr><tr><td>範例</td><td><pre>MAKETIME(14, 52, 40) = #1/1/1899 14:52:40#</pre></td></tr><tr><td>說明</td><td><p>由於 Tableau 不支援時間資料類型，僅支援日期時間，因此輸出為日期時間。該欄位的日期部分將是 1/1/1899。</p><p>與 <code><a href="#MAKEDATETIME" class="xref">MAKEDATETIME</a></code> 類似的函數，僅適用於 MYSQL 相容的連線。</p></td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>MAX(expression)</code> 或 <code>MAX(expr1, expr2)</code></td></tr><tr><td>輸出</td><td>與引數相同的資料類型，若引數的任何部分為 NULL，則為 <code>NULL</code>。</td></tr><tr><td>定義</td><td><p>傳回兩個引數（必須為相同資料類型）中的較大值。</p><p><code>MAX</code> 也可以作為彙總套用於單一欄位。</p></td></tr><tr><td>範例</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>說明</td><td><p><b>對於字串</b></p><p><code>MAX</code> 通常是按字母順序排在最後的值。</p><p class="note">對於資料庫資料來源，<code>MAX</code> 字串值是資料庫為欄定義的排序順序中的最高值。</p><p><b>對於日期</b></p><p>對於日期，<code>MAX</code> 是最近的日期。如果 <code>MAX</code> 是彙總，結果不會有日期階層。如果 <code>MAX</code> 是比較，結果將保留日期階層。</p><p><b>作為彙總</b></p><p><code>MAX(expression)</code> 為彙總函數，會傳回單一彙總結果。這在視覺效果中顯示為 <code>AGG(expression)</code>。</p><p><b>作為比較</b></p><p><code>MAX(expr1, expr2)</code> 會比較兩個值，並傳回一個列層級值。</p><p>另請參閱 <code><a href="#MIN" class="xref">MIN</a></code>。</p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>MIN(expression)</code> 或 <code>MIN(expr1, expr2)</code></td></tr><tr><td>輸出</td><td>與引數相同的資料類型，若引數的任何部分為 NULL，則為 <code>NULL&nbsp;</code>。</td></tr><tr><td>定義</td><td><p>傳回兩個引數（必須為相同資料類型）的最小值。</p><p><code>MIN </code> 也可以作為彙總套用於單一欄位。</p></td></tr><tr><td>範例</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>說明</td><td><p><b>對於字串</b></p><p><code>MIN</code> 通常是按字母順序排列在最前面的值。</p><p class="note">對於資料庫資料來源，<code>MIN</code> 字串值是資料庫為欄定義的排序順序中的最低值。</p><p><b>對於日期</b></p><p>對於日期，<code>MIN</code> 是最早的日期。如果 <code>MIN</code> 是彙總，結果不會有日期階層。如果 <code>MIN</code> 是比較，結果將保留日期階層。</p><p><b>作為彙總</b></p><p><code>MIN(expression)</code> 為彙總函數，會傳回單一彙總結果。這在視覺效果中顯示為 <code>AGG(expression)</code>。</p><p><b>作為比較</b></p><p><code>MIN(expr1, expr2)</code> 會比較兩個值，並傳回一個列層級值。</p><p>另請參閱 <code><a href="#MAX" class="xref">MAX</a></code>。</p></td></tr></tbody></table>

### MONTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>MONTH(date)</code></td></tr><tr><td>輸出</td><td>整數</td></tr><tr><td>定義</td><td>以整數的形式傳回給定 <code>&lt;date&gt;</code> 的月份。</td></tr><tr><td>範例</td><td><pre>MONTH(#1986-03-25#) = 3</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#DAY" class="xref">DAY</a></code>、<code><a href="#WEEK" class="xref">WEEK</a></code>、<code><a href="#QUARTER" class="xref">季度</a></code>、<code><a href="#YEAR" class="xref">YEAR</a></code>，以及 ISO 等值</td></tr></tbody></table>

### NOW

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>NOW()</code></td></tr><tr><td>輸出</td><td>日期時間</td></tr><tr><td>定義</td><td>傳回目前本機系統日期和時間。</td></tr><tr><td>範例</td><td><pre>NOW() = 1986-03-25 1:08:21 PM</pre></td></tr><tr><td>說明</td><td><p><code>NOW</code> 沒有採用引數。</p><p>另請參閱 <code><a href="#TODAY" class="xref">TODAY</a></code>，這是一個類似的計算，它傳回日期而不是日期時間。</p><p>如果資料來源是即時連線，則係統日期和時間可能位於另一個時區。有關如何聯接資料的詳情，請參閱<a href="https://kb.tableau.com/articles/issue/now-function-returns-utc-time?lang=zh-tw">知識庫</a>。</p></td></tr></tbody></table>

### 季度

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>QUARTER(date)</code></td></tr><tr><td>輸出</td><td>整數</td></tr><tr><td>定義</td><td>以整數的形式傳回給定 <code>&lt;date&gt;</code> 的季度。</td></tr><tr><td>範例</td><td><pre>QUARTER(#1986-03-25#) = 1</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#DAY" class="xref">DAY</a></code>、<code><a href="#WEEK" class="xref">WEEK</a></code>、<code><a href="#MONTH" class="xref">MONTH</a></code>、<code><a href="#YEAR" class="xref">YEAR</a></code>，以及 ISO 等值</td></tr></tbody></table>

### TODAY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>TODAY()</code></td></tr><tr><td>輸出</td><td>日期</td></tr><tr><td>定義</td><td>傳回目前本機系統日期。</td></tr><tr><td>範例</td><td><pre>TODAY() = 1986-03-25</pre></td></tr><tr><td>說明</td><td><p><code>TODAY</code> 沒有採用引數。</p><p>另請參閱 <a href="#NOW" class="xref">NOW</a>，這是一個類似的計算，它傳回日期時間而不是日期。</p><p>如果資料來源是即時連線，則係統日期可能位於另一個時區。有關如何聯接資料的詳情，請參閱<a href="https://kb.tableau.com/articles/issue/now-function-returns-utc-time?lang=zh-tw">知識庫</a>。</p></td></tr></tbody></table>

### WEEK

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>WEEK(date)</code></td></tr><tr><td>輸出</td><td>整數</td></tr><tr><td>定義</td><td>以整數的形式傳回給定 <code>&lt;date&gt;</code> 的週。</td></tr><tr><td>範例</td><td><pre>WEEK(#1986-03-25#) = 13</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#DAY" class="xref">DAY</a></code>、<code><a href="#MONTH" class="xref">MONTH</a></code>、<code><a href="#QUARTER" class="xref">季度</a></code>、<code><a href="#YEAR" class="xref">YEAR</a></code>，以及 ISO 等值</td></tr></tbody></table>

### YEAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>YEAR(date)</code></td></tr><tr><td>輸出</td><td>整數</td></tr><tr><td>定義</td><td>以整數的形式傳回給定 <code>&lt;date&gt;</code> 的年份。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">YEAR(#1986-03-25#) = 1,986</pre></td></tr><tr><td>說明</td><td>另請參閱 <code><a href="#DAY" class="xref">DAY</a></code>、<code><a href="#WEEK" class="xref">WEEK</a></code>、<code><a href="#MONTH" class="xref">MONTH</a></code>、<code><a href="#QUARTER" class="xref">季度</a></code>，以及 ISO 等值</td></tr></tbody></table>

## date\_part

Tableau 中的許多日期函數都採用引數 `date_part`，它是一個字串常數，告訴函數要考慮日期的哪一部分，例如日、週、季度等。可以使用的有效 `date_part` 值包括：

| date\_part | 值 |
| --- | --- |
| `'year'` | 四位數年份 |
| `'quarter'` | 1-4 |
| `'month'` | 1-12 或「一月」、「二月」等 |
| `'dayofyear'` | 一年中的第幾天；1 月 1 日為 1、2 月 1 日為 32，依此類推 |
| `'day'` | 1-31 |
| `'weekday'` | 1-7 或「週日」、「週一」等 |
| `'week'` | 1-52 |
| `'hour'` | 0-23 |
| `'minute'` | 0-59 |
| `'second'` | 0-60 |
| `'iso-year'` | 4 位數 ISO 8601 年份 |
| `'iso-quarter'` | 1-4 |
| `'iso-week'` | 1-52，一週的開始始終是週一 |
| `'iso-weekday'` | 1-7，一週的開始始終是週一 |

邏輯函數

### AND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>&lt;expr1&gt; AND &lt;expr2&gt;</code></td></tr><tr><td>定義</td><td>對兩個運算式執行邏輯合取運算。（如果雙方都為 true，則邏輯測試傳回 true。）</td></tr><tr><td>輸出</td><td>布林值（TRUE 或 FALSE）</td></tr><tr><td>範例</td><td><pre>IF [Season] = "Spring" AND "[Season] = "Fall" <br>THEN "It's the apocalypse and footwear doesn't matter" <br>END</pre><p><i>「若（Season = Spring [季節 = 春季]）和（Season = Fall [季節 = 秋季]）同時為 TRUE，則傳回 It's the apocalypse and footwear doesn't matter [現在是世界末日，穿什麼鞋無關緊要]。」</i></p></td></tr><tr><td>說明</td><td><p>經常與 <a href="#IF" class="xref">IF</a> 和 <a href="#IIF" class="xref">IIF</a> 一起使用。另請參閱 <a href="#NOT" class="xref">NOT</a> 和 <a href="#OR" class="xref">或者</a>。</p><p>若兩個運算式均為 <code>TRUE</code>（即非 <code>FALSE</code> 或 <code>NULL</code>），則結果為 <code>TRUE</code>。如果任一運算式為 <code>NULL</code>，則結果為 <code>NULL</code>。在所有其他情況下，結果都為 <code>FALSE</code>。</p><p>若您建立一個計算，其中 <code>AND</code> 比較的結果顯示在工作表上，則 Tableau 會顯示 <code>TRUE</code> 和 <code>FALSE</code>。如果要變更此情況，請使用設定格式對話方塊中的「設定格式」區域。</p><p class="note"><b>附註</b>：<code>AND</code> 運算子採用<i>短路計算</i>。這表示如果第一個運算式計算為 <code>FALSE</code>，則根本不會計算第二個運算式。如果第二個運算式在第一個運算式為 <code>FALSE</code> 時產生錯誤，則這可能十分有用，因為在這種情況下從不計算第二個運算式。</p></td></tr></tbody></table>

### CASE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code><b>CASE</b> &lt;expression&gt; 
                        <br>WHEN &lt;value1&gt; THEN &lt;then1&gt; 
                        <br>WHEN &lt;value2&gt; THEN &lt;then2&gt; 
                        <br>...
                        <br>[ELSE &lt;default&gt;]<br>END</code></td></tr><tr><td>輸出</td><td>取決於 <code>&lt;then&gt;</code> 值的資料類型。</td></tr><tr><td>定義</td><td><p>計算 <code>expression</code>，並將其與指定選項（<code>&lt;value1&gt;</code>、<code>&lt;value2&gt;</code> 等）進行比較。遇到與運算式相符的 <code>value</code> 時，CASE 會傳回對應的 <code>return</code>。若未找到符合值，則傳回（可選）預設值。若沒有預設值且沒有值符合，則傳回 NULL。</p></td></tr><tr><td>範例</td><td><pre xml:space="preserve"><code><b>CASE</b> [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br>END</code></pre><p><i>「讓我們來看看 Season [季節] 欄位。若值為 Summer [夏季]，則傳回 Sandals [涼鞋]。若值為 Winter [冬季]，則傳回 Boots [靴子]。若計算中的選項均不符合 Season [季節] 欄位中的選項，則傳回 Sneakers [運動鞋]。」</i></p></td></tr><tr><td>說明</td><td><p>另請參閱 <a href="#IF" class="xref">IF</a> 和 <a href="#IIF" class="xref">IIF</a>。</p><p>與 <a href="#WHEN" class="xref">WHEN</a>、<a href="#THEN" class="xref">you can rerun the query or view</a>、<a href="#ELSE" class="xref">ELSE</a> 和 <a href="#END" class="xref">END</a> 一起使用。</p><blockquote><p>[!TIP]</p><p><b>提示</b>：很多時候，可以使用群組來取得與複雜的 CASE 函數相同的結果，或者使用 CASE 來取代原生分組功能，例如前面的範例。您可能想要測試哪種方法更適合您的情境。</p></blockquote></td></tr></tbody></table>

### ELSE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>CASE &lt;expression&gt; 
							<br>WHEN &lt;value1&gt; THEN &lt;then1&gt; 
							<br>WHEN &lt;value2&gt; THEN &lt;then2&gt; 
							<br>...
						<br>[<b>ELSE</b> &lt;default&gt;]<br>END</code></td></tr><tr><td>定義</td><td><code>IF</code> 或 <code>CASE</code> 運算式的可選部分，用於指定在所有測試運算式均不為 TRUE 時傳回的預設值。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br><b>ELSE</b>&nbsp;'Sneakers'&nbsp;<br>END</pre><pre>CASE [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br><b>ELSE</b> 'Sneakers' <br>END</pre></td></tr><tr><td>說明</td><td><p>與 <a href="#CASE" class="xref">CASE</a>、<a href="#WHEN" class="xref">WHEN</a>、<a href="#IF" class="xref">IF</a>、<a href="#ELSEIF" class="xref">ELSEIF</a>、<a href="#THEN" class="xref">you can rerun the query or view</a> 和 <a href="#END" class="xref">END</a> 一起使用</p><p><code>ELSE</code> 是 <code>CASE</code> 和 <code>IF</code> 的可選項。在未指定 <code>ELSE</code> 的計算中，若沒有一個 <code>&lt;test&gt;</code> 為 TRUE，則整個計算將傳回 NULL。</p><p><code>ELSE</code> 不需要條件（例如 <code>[Season] = "Winter"</code>），可以視為一種 NULL 處理形式。</p></td></tr></tbody></table>

### ELSEIF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>[<b>ELSEIF</b> &lt;test2&gt; THEN &lt;then2&gt;]</code></td></tr><tr><td>定義</td><td><code>IF</code> 運算式的可選部分，用於指定初始 IF 以外的附加條件。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">IF [Season] = "Summer" THEN 'Sandals' <br><b>ELSEIF</b> [Season] = "Winter" THEN 'Boots' <br><b>ELSEIF</b> [Season] = "Spring" THEN 'Sneakers' <br><b>ELSEIF</b> [Season] = "Autumn" THEN 'Sneakers'<br>ELSE 'Bare feet' <br>END</pre></td></tr><tr><td>說明</td><td><p>與 <a href="#IF" class="xref">IF</a>、<a href="#THEN" class="xref">you can rerun the query or view</a>、<a href="#ELSE" class="xref">ELSE</a> 和 <a href="#END" class="xref">END</a> 一起使用</p><p><code>ELSEIF</code> 可以被認為是額外的 <code>IF</code> 子句。<code>ELSEIF</code> 為可選項，並且可以重複多次。</p><p>與 <code>ELSE</code> 不同，<code>ELSEIF</code> 需要一個條件（例如 <code>[Season] = "Winter"</code>）。</p></td></tr></tbody></table>

### END

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>定義</td><td>用於關閉 <code>IF</code> 或 <code>CASE</code> 運算式。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br><b>END</b></pre><p><i>「若 Season = Summer [季節 = 夏季]，則傳回 Sandals [涼鞋]。如果不是，請看下一個運算式。若 Season = Winter [季節 = 冬季]，則傳回 Boots [靴子]。若兩個運算式均不為 TRUE，則傳回 Sneakers [運動鞋]。」</i></p><pre>CASE [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br><b>END</b></pre><p><i><i>「讓我們來看看 Season [季節] 欄位。若值為 Summer [夏季]，則傳回 Sandals [涼鞋]。若值為 Winter [冬季]，則傳回 Boots [靴子]。若計算中的選項均不符合 Season [季節] 欄位中的選項，則傳回 Sneakers [運動鞋]。」</i></i></p></td></tr><tr><td>說明</td><td><p>與 <a href="#CASE" class="xref">CASE</a>、<a href="#WHEN" class="xref">WHEN</a>、<a href="#IF" class="xref">IF</a>、<a href="#ELSEIF" class="xref">ELSEIF</a>、<a href="#THEN" class="xref">you can rerun the query or view</a> 和 <a href="#ELSE" class="xref">ELSE</a> 一起使用。</p></td></tr></tbody></table>

### IF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code><b>IF</b> &lt;test1&gt; THEN &lt;then1&gt; <br>[ELSEIF &lt;test2&gt; THEN &lt;then2&gt;...]<br>[ELSE &lt;default&gt;] <br>END</code></td></tr><tr><td>輸出</td><td>取決於 <code>&lt;then&gt;</code> 值的資料類型。</td></tr><tr><td>定義</td><td><p>測試一系列運算式，並為第一個為 TRUE 的 <code>&lt;test&gt;</code> 傳回 <code>&lt;then&gt;</code> 值。</p></td></tr><tr><td>範例</td><td><pre xml:space="preserve">IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br><b>END</b></pre><p><i>「若 Season = Summer [季節 = 夏季]，則傳回 Sandals [涼鞋]。若不是，查看下一個運算式。若 Season = Winter [季節 = 冬季]，則傳回 Boots [靴子]。若兩個運算式均不為 TRUE，則傳回 Sneakers [運動鞋]。」</i></p></td></tr><tr><td>說明</td><td><p>另請參閱 <a href="#IF" class="xref">IF</a> 和 <a href="#IIF" class="xref">IIF</a>。</p><p>與 <a href="#ELSEIF" class="xref">ELSEIF</a>、<a href="#THEN" class="xref">you can rerun the query or view</a>、<a href="#ELSE" class="xref">ELSE</a> 和 <a href="#END" class="xref">END</a> 一起使用</p></td></tr></tbody></table>

### IFNULL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>IFNULL(expr1, expr2)</code></td></tr><tr><td>輸出</td><td>取決於 <code>&lt;expr&gt;</code> 值的資料類型。</td></tr><tr><td>定義</td><td><p>若 <code>&lt;expr1&gt;</code> 不為 NULL，則傳回該運算式，否則傳回 <code>&lt;expr2&gt;</code>。</p></td></tr><tr><td>範例</td><td><pre xml:space="preserve">IFNULL([Assigned Room], "TBD")</pre><p><i>「如果『指派的房間』欄位不是 Null，傳回其值。如果『指派的房間』欄位為 Null，則傳回 TBD。」</i></p></td></tr><tr><td>說明</td><td><p>與 <a href="#ISNULL" class="xref">ISNULL</a> 進行比較。<code>IFNULL</code> 會始終傳回一個值。<code>ISNULL</code> 會傳回一個布林值（TRUE 或 FALSE）。</p><p>另請參閱 <a href="#ZN" class="xref">ZN</a>。</p></td></tr></tbody></table>

### IIF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code><b>IIF</b>(&lt;test&gt;, &lt;then&gt;, &lt;else&gt;, [&lt;unknown&gt;])</code></td></tr><tr><td>輸出</td><td>取決於運算式中值的資料類型。</td></tr><tr><td>定義</td><td>檢查是否符合條件 (<code>&lt;test&gt;</code>)，若測試為 TRUE，則傳回 <code>&lt;then&gt;</code>；若測試為 FALSE，則傳回 <code>&lt;else&gt;</code>；若測試為 NULL，則傳回 <code>&lt;unknown&gt;</code> 的可選值。若未指定可選的 unknown，則 <code>IIF</code> 傳回 NULL。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">IIF([Season] = 'Summer', 'Sandals', 'Other footwear')</pre><p><i>「若 Season = Summer [季節 = 夏季]，則傳回 Sandals [涼鞋]。若不是，傳回其他鞋類」</i></p><pre xml:space="preserve">IIF([Season] = 'Summer', 'Sandals', <br>   IIF('Season' = 'Winter', 'Boots',  'Other footwear')<br>)</pre><p><i>「若 Season = Summer [季節 = 夏季]，則傳回 Sandals [涼鞋]。如果不是，請看下一個運算式。若 Season = Winter [季節 = 冬季]，則傳回 Boots [靴子]。若兩者均不為 TRUE，則傳回『運動鞋』。」</i></p><pre xml:space="preserve">IIF('Season' = 'Summer', 'Sandals', <br>   IIF('Season' = 'Winter', 'Boots',  <br>      IIF('Season' = 'Spring', 'Sneakers', 'Other footwear')<br>   )<br>)</pre><p><i>「若 Season = Summer [季節 = 夏季]，則傳回 Sandals [涼鞋]。如果不是，請看下一個運算式。若 Season = Winter [季節 = 冬季]，則傳回 Boots [靴子]。若兩個運算式均不為 TRUE，則傳回 Sneakers [運動鞋]。」</i></p></td></tr><tr><td>說明</td><td><p>另請參閱 <a href="#IF" class="xref">IF</a> 和 <a href="#CASE" class="xref">CASE</a>。</p><p><code>IIF</code> 沒有與 <code>ELSEIF</code> 等效的項（如 <code>IF</code>）或重複的 <code>WHEN</code> 子句（如 <code>CASE</code>）。相反，可以透過將 <code>IIF</code> 陳述式巢套為 <code>&lt;unknown&gt;</code> 元素來按順序計算多個測試。系統會傳回第一個（最外面的）TRUE。</p><p>也就是說，在下面的計算中，結果將為 Red [紅色]，而不是 Orange [橙色]，因為一旦 A=A 計算為 TRUE，運算式就會停止計算：</p><p><code>IIF('A' = 'A', 'Red', IIF('B' = 'B', 'Orange',  IIF('C' = 'D', 'Yellow', 'Green')))</code></p></td></tr></tbody></table>

### IN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>&lt;expr1&gt; IN &lt;expr2&gt;</code></td></tr><tr><td>輸出</td><td>布林值（TRUE 或 FALSE）</td></tr><tr><td>定義</td><td>若 <code>&lt;expr1&gt;</code> 中的任何值與 <code>&lt;expr2&gt;</code> 中的任何值相符，則傳回 <code>TRUE</code>。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">SUM([Cost]) IN&nbsp;(1000, 15, 200)</pre><p><i>「『成本』欄位的值是 1000、15 還是 200？」</i></p><pre xml:space="preserve">[Field] IN&nbsp;[Set]</pre><p><i>「該欄位的值是否存在於集合中？」</i></p></td></tr><tr><td>說明</td><td><p><code>&lt;expr2&gt;</code> 中的值可以為固定的常值清單或合併欄位。</p><p>另請參閱 <a href="#WHEN" class="xref">WHEN</a>。</p></td></tr></tbody></table>

### ISDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ISDATE(string)</code></td></tr><tr><td>輸出</td><td>布林值（TRUE 或 FALSE）</td></tr><tr><td>定義</td><td>若 <code>&lt;string&gt;</code> 為有效日期，則傳回 TRUE。輸入運算式必須為字串（文字）欄位。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">ISDATE("2018-09-22")</pre><p><i>「字串 2018-09-22 是否為格式正確的日期？」</i></p></td></tr><tr><td>說明</td><td><p>是否被視為有效日期取決於對計算進行求值之系統的<a href="https://help.tableau.com/current/server/zh-tw/lang_intro.htm" target="_blank">地區設定</a>。例如：</p><p>在美國：</p><ul><li><code>ISDATE("2018-09-22") = TRUE</code></li><li><code>ISDATE("2018-22-09") = FALSE</code></li></ul><p>在英國： </p><ul><li><code>ISDATE("2018-09-22") = FALSE</code></li><li><code>ISDATE("2018-22-09") = TRUE</code></li></ul><p></p></td></tr></tbody></table>

### ISNULL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ISNULL(expression)</code></td></tr><tr><td>輸出</td><td>布林值（TRUE 或 FALSE）</td></tr><tr><td>定義</td><td><p>若 <code>&lt;expression&gt;</code> 為 NULL（不包含有效資料），則傳回 TRUE。</p></td></tr><tr><td>範例</td><td><pre xml:space="preserve">ISNULL([Assigned Room])</pre><p><i>「『指派的房間』欄位是否為 Null？」</i></p></td></tr><tr><td>說明</td><td><p>與 <a href="#IFNULL" class="xref">IFNULL</a> 進行比較。<code>IFNULL</code> 會始終傳回一個值。<code>ISNULL</code> 傳回布林值。</p><p>另請參閱 <a href="#ZN" class="xref">ZN</a>。</p></td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>MAX(expression)</code> 或 <code>MAX(expr1, expr2)</code></td></tr><tr><td>輸出</td><td>與引數相同的資料類型，若引數的任何部分為 NULL，則為 <code>NULL&nbsp;</code>。</td></tr><tr><td>定義</td><td><p>傳回兩個引數中的最大值，這兩個引數必須具有相同的資料類型。</p><p><code>MAX</code> 也可以作為彙總套用於單一欄位。</p></td></tr><tr><td>範例</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>說明</td><td><p><b>對於字串</b></p><p><code>MAX</code> 通常是按字母順序排在最後的值。</p><p class="note">對於資料庫資料來源，<code>MAX</code> 字串值是資料庫為欄定義的排序順序中的最高值。</p><p><b>對於日期</b></p><p>對於日期，<code>MAX</code> 是最近的日期。如果 <code>MAX</code> 是彙總，結果不會有日期階層。如果 <code>MAX</code> 是比較，結果將保留日期階層。</p><p><b>作為彙總</b></p><p><code>MAX(expression)</code> 為彙總函數，會傳回單一彙總結果。這在視覺效果中顯示為 <code>AGG(expression)</code>。</p><p><b>作為比較</b></p><p><code>MAX(expr1, expr2)</code> 會比較兩個值，並傳回一個列層級值。</p><p>另請參閱 <code><a href="#MIN" class="xref">MIN</a></code>。</p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>MIN(expression)</code> 或 <code>MIN(expr1, expr2)</code></td></tr><tr><td>輸出</td><td>與引數相同的資料類型，若引數的任何部分為 NULL，則為 <code>NULL&nbsp;</code>。</td></tr><tr><td>定義</td><td><p>傳回兩個引數（必須為相同資料類型）的最小值。</p><p><code>MIN </code> 也可以作為彙總套用於單一欄位。</p></td></tr><tr><td>範例</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>說明</td><td><p><b>對於字串</b></p><p><code>MIN</code> 通常是按字母順序排列在最前面的值。</p><p class="note">對於資料庫資料來源，<code>MIN</code> 字串值是資料庫為欄定義的排序順序中的最低值。</p><p><b>對於日期</b></p><p>對於日期，<code>MIN</code> 是最早的日期。如果 <code>MIN</code> 是彙總，結果不會有日期階層。若 <code>MIN</code> 為比較，結果將保留日期階層。</p><p><b>作為彙總</b></p><p><code>MIN(expression)</code> 為彙總函數，會傳回單一彙總結果。這在視覺效果中顯示為 <code>AGG(expression)</code>。</p><p><b>作為比較</b></p><p><code>MIN(expr1, expr2)</code> 會比較兩個值，並傳回一個列層級值。</p><p>另請參閱 <code><a href="#MAX" class="xref">MAX</a></code>。</p></td></tr></tbody></table>

### NOT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>NOT&nbsp;&lt;expression&gt;</code></td></tr><tr><td>輸出</td><td>布林值（TRUE 或 FALSE）</td></tr><tr><td>定義</td><td>對一個運算式執行邏輯非運算。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">IF <b>NOT</b> [Season] = "Summer" <br>THEN 'Don't wear sandals' <br>ELSE&nbsp;'Wear sandals'&nbsp;<br><b>END</b></pre><p><i>「如果『季節』不等於『夏天』，就傳回『不要』穿涼鞋。如果不是，就傳回『穿』涼鞋。」</i></p></td></tr><tr><td>說明</td><td><p>常與 <a href="#IF" class="xref">IF</a> 和 <a href="#IIF" class="xref">IIF</a> 一起使用。另請參閱 <a href="#top" class="xref">DATE</a> 和 <a href="#OR" class="xref">或者</a>。</p></td></tr></tbody></table>

### 或者

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>&lt;expr1&gt; OR &lt;expr2&gt;</code></td></tr><tr><td>輸出</td><td>布林值（TRUE 或 FALSE）</td></tr><tr><td>定義</td><td>對兩個運算式執行邏輯析取操作。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">IF [Season] = "Spring"&nbsp;<b>OR</b>&nbsp;[Season] = "Fall" <br>THEN&nbsp;"Sneakers" <br>END</pre><p><i>「如果 (Season = Spring) 或 (Season = Fall) 為 true，則傳回 Sneakers。」</i></p></td></tr><tr><td>說明</td><td><p>常與 <a href="#IF" class="xref">IF</a> 和 <a href="#IIF" class="xref">IIF</a> 一起使用。另請參閱 <a href="#top" class="xref">DATE</a> 和 <a href="#NOT" class="xref">NOT</a>。</p><p>如果任一運算式為 <code>TRUE</code>，則結果為 <code>TRUE</code>。如果兩個運算式都為 <code>FALSE</code>，則結果為 <code>FALSE</code>。如果兩個運算式都為 <code>NULL</code>，則結果為 <code>NULL</code>。</p><p>若您建立的計算在工作表上顯示 <code>OR</code> 比較的結果，則 Tableau 將顯示 TRUE 和 FALSE。如果要變更此情況，請使用設定格式對話方塊中的「設定格式」區域。</p><p class="note"><b>附註</b>：<code>OR</code> 運算子採用<em>短路計算</em>。這表示如果第一個運算式計算為 <code>TRUE</code>，則根本不會計算第二個運算式。如果第二個運算式在第一個運算式為 <code>TRUE</code> 時產生錯誤，則這可能十分有用，因為在這種情況下從不計算第二個運算式。</p></td></tr></tbody></table>

### you can rerun the query or view

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>IF &lt;test1&gt; <b>THEN</b> &lt;then1&gt; 
							<br>[ELSEIF &lt;test2&gt; <b>THEN</b> &lt;then2&gt;...]
							<br>[ELSE &lt;default&gt;] 
						<br>END</code></td></tr><tr><td>定義</td><td><code>IF</code>、<code>ELSEIF</code> 或 <code>CASE</code> 運算式的必要部分，用於定義在特定值或測試為 TRUE 時傳回的結果。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">IF [Season] = "Summer"&nbsp;<b>THEN</b>&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;<b>THEN</b>&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br>END</pre><p><i>「若 Season = Summer [季節 = 夏季]，則傳回 Sandals [涼鞋]。如果不是，請看下一個運算式。若 Season = Winter [季節 = 冬季]，則傳回 Boots [靴子]。若兩個運算式均不為 TRUE，則傳回 Sneakers [運動鞋]。」</i></p><pre>CASE [Season] <br>WHEN 'Summer' <b>THEN</b> 'Sandals' <br>WHEN 'Winter' <b>THEN</b> 'Boots' <br>ELSE 'Sneakers' <br>END</pre><p><i><i>「讓我們來看看 Season [季節] 欄位。若值為 Summer [夏季]，則傳回 Sandals [涼鞋]。若值為 Winter [冬季]，則傳回 Boots [靴子]。若計算中的選項均不符合 Season [季節] 欄位中的選項，則傳回 Sneakers [運動鞋]。」</i></i></p></td></tr><tr><td>說明</td><td><p>與 <a href="#CASE" class="xref">CASE</a>、<a href="#WHEN" class="xref">WHEN</a>、<a href="#IF" class="xref">IF</a>、<a href="#ELSEIF" class="xref">ELSEIF</a>、<a href="#THEN" class="xref">you can rerun the query or view</a>、<a href="#ELSE" class="xref">ELSE</a> 和 <a href="#END" class="xref">END</a> 一起使用</p></td></tr></tbody></table>

### WHEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>CASE &lt;expression&gt; 
							<br><b>WHEN</b> &lt;value1&gt; THEN &lt;then1&gt; 
							<br><b>WHEN</b> &lt;value2&gt; THEN &lt;then2&gt; 
							<br>...
						<br>[ELSE &lt;default&gt;]<br>END</code></td></tr><tr><td>定義</td><td><code>CASE</code> 運算式的必需部分。尋找第一個與 <code>&lt;expression&gt;</code> 相符的 <code>&lt;value&gt;</code>，並傳回對應的 <code>&lt;then&gt;</code>。</td></tr><tr><td>範例</td><td><pre>CASE [Season] <br><b>WHEN</b> 'Summer' THEN 'Sandals' <br><b>WHEN</b> 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br>END</pre><p><i>「讓我們來看看 Season [季節] 欄位。若值為 Summer [夏季]，則傳回 Sandals [涼鞋]。若值為 Winter [冬季]，則傳回 Boots [靴子]。若計算中的選項均不符合 Season [季節] 欄位中的選項，則傳回 Sneakers [運動鞋]。」</i></p></td></tr><tr><td>說明</td><td><p>與 <a href="#CASE" class="xref">CASE</a>、<a href="#THEN" class="xref">you can rerun the query or view</a>、<a href="#ELSE" class="xref">ELSE</a> 和 <a href="#END" class="xref">END</a> 一起使用。</p><p><code>CASE</code> 也支援 <code>WHEN IN</code> 建構，例如：</p><pre xml:space="preserve">CASE &lt;expression&gt; <br><b>WHEN IN</b> &lt;set1&gt; THEN &lt;then1&gt; <br><b>WHEN IN</b> &lt;combinedfield&gt; THEN &lt;then2&gt; <br>... <br>ELSE &lt;default&gt; <br>END</pre><p><code>WHEN IN</code> 比較的值必須是集合、常值清單或合併欄位。另請參閱 <a href="#IN" class="xref">IN</a>。</p></td></tr></tbody></table>

### ZN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ZN(expression)</code></td></tr><tr><td>輸出</td><td>取決於 <code>&lt;expression&gt;</code> 的資料類型，或為 0。</td></tr><tr><td>定義</td><td>若 &lt;expression&gt; 不為 NULL，則傳回該運算式，否則傳回 0。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">ZN([Test Grade])</pre><p><i>「若測驗成績不為 NULL，則傳回其值。若測驗成績為 NULL，則傳回 0。」</i></p></td></tr><tr><td>說明</td><td><p><code>ZN</code> 是 <a href="#IFNULL" class="xref">IFNULL</a> 的特殊情況，其中若運算式為 NULL，則替代項始終為 0，而不是在計算中指定。</p><p><code>ZN</code> 在執行額外計算時特別有用，並且 NULL 會讓整個計算為 NULL。但是，請謹慎，將這些結果解譯為 NULL 並不總是與 0 同義，並且可能表示缺失資料。</p><p>另請參閱 <a href="#ISNULL" class="xref">ISNULL</a>。</p></td></tr></tbody></table>

彙總函式

### ATTR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ATTR(expression)</code></td></tr><tr><td>定義</td><td>如果它的所有列都有一個值，則返回該運算式的值。否則返回星號。會忽略 Null 值。</td></tr></tbody></table>

### AVG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>AVG(expression)</code></td></tr><tr><td>定義</td><td>返回運算式中所有值的平均值。會忽略 Null 值。</td></tr><tr><td>說明</td><td><code>AVG</code> 只能用於數字欄位。</td></tr></tbody></table>

### 收集

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>COLLECT(spatial)</code></td></tr><tr><td>定義</td><td>將參數欄位中的值組合在一起的彙總計算。會忽略 Null 值。</td></tr><tr><td>說明</td><td><code>COLLECT</code> 只能用於空間欄位。</td></tr></tbody></table>

### CORR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>CORR(expression1, expression2)</code></td></tr><tr><td>輸出</td><td>從 -1 到 1 的數字</td></tr><tr><td>定義</td><td>返回兩個運算式的皮爾森相關係數。</td></tr><tr><td>範例</td><td><pre>example</pre></td></tr><tr><td>說明</td><td><p>皮爾森相關係數衡量兩個變數之間的線性關係。結果範圍為 -1 至 +1（包括 -1 和 +1），其中 1 表示精確的正向線性關係，0 表示變異數之間沒有線性關係，而 −1 表示精確的反向關係。</p><p>CORR 結果的平方等於線性趨勢線模型的 R 平方值。請參閱<a href="https://help.tableau.com/current/pro/desktop/zh-tw/trendlines_add.htm#Terms" target="_blank">趨勢線模型術語</a>。</p><p><b>與表範圍 LOD 運算式一起使用：</b></p><p>您可以使用 CORR 來視覺化分解散點中的關聯性 <a href="https://help.tableau.com/current/pro/desktop/zh-tw/calculations_calculatedfields_lod.htm#Table" target="_blank">表範圍的詳細資料層級運算式</a>。例如：</p><pre>{CORR(Sales, Profit)}</pre><p>借助詳細層級運算式，關聯將在所有列上執行。如果您使用像 <code>CORR(Sales, Profit)</code>（不帶兩邊的方括號可使其成為詳細層級運算式）這樣的公式，檢視將顯示散點圖中每個單獨的點與其他每個點（未定義）的關聯。</p></td></tr><tr><td>資料庫限制</td><td><p><code>CORR</code> 適用於以下資料來源：Tableau 資料擷取、Cloudera Hive、EXASolution、Firebird（版本 3.0 及更高版本）、Google BigQuery、Hortonworks Hadoop Hive、IBM PDA (Netezza)、Oracle、PostgreSQL、Presto、SybaseIQ、Teradata、Vertica。</p><p>對於其他資料來源，請考慮擷取資料或使用 <code>WINDOW_CORR</code>。請參閱<a href="https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_tablecalculation.htm" target="_blank">表計算函數</a>。</p></td></tr></tbody></table>

### COUNT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>COUNT(expression)</code></td></tr><tr><td>定義</td><td>傳回項目數量。不對 Null 值計數。</td></tr></tbody></table>

### COUNTD

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>COUNTD(expression)</code></td></tr><tr><td>定義</td><td>返回群組中不同項目的數量。不對 Null 值計數。</td></tr></tbody></table>

### COVAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>COVAR(expression1, expression2)</code></td></tr><tr><td>定義</td><td>傳回兩個運算式的<i>樣本</i>共變異數。</td></tr><tr><td>說明</td><td><p>共變數對兩個變數的共同變化方式進行量化。正共變數指明兩個變數趨向於向同一方向移動，平均來說，即一個變數的較大值趨向於與另一個變數的較大值對應。<i>樣本共變異數</i>使用非空資料點的數量 n - 1 來規範化共變異數計算，而不是使用母體共變異數（可用於 <code>COVARP</code> 函數）所使用的 n。當資料是用於估算較大總體的共變數的隨機樣本時，則樣本共變數是合適的選取。</p><p>如果 <code>&lt;expression1&gt;</code> 和 <code>&lt;expression2&gt;</code> 相同 — 例如 <code>COVAR([profit], [profit])</code>，<code>COVAR</code> 將傳回一個值，指明值分佈的廣泛程度。</p><p><code>COVAR(X, X)</code> 的值等於 <code>VAR(X)</code> 的值，也等於 <code>STDEV(X)^2</code> 的值。</p></td></tr><tr><td>資料庫限制</td><td><p><code>COVAR</code> 適用於以下資料來源：Tableau 資料擷取、Cloudera Hive、EXASolution、Firebird（版本 3.0 及更高版本）、Google BigQuery、Hortonworks Hadoop Hive、IBM PDA (Netezza)、Oracle、PostgreSQL、Presto、SybaseIQ、Teradata、Vertica。</p><p>對於其他資料來源，請考慮擷取資料或使用 <code>WINDOW_COVAR</code>。請參閱<a href="https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_tablecalculation.htm" target="_blank">表計算函數</a>。</p></td></tr></tbody></table>

### COVARP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>COVARP(expression 1, expression2)</code></td></tr><tr><td>定義</td><td>傳回兩個運算式的<i>母體</i>共變異數。</td></tr><tr><td>說明</td><td><p>共變數對兩個變數的共同變化方式進行量化。正共變數指明兩個變數趨向於向同一方向移動，平均來說，即一個變數的較大值趨向於與另一個變數的較大值對應。<i>母體共變異數</i>為樣本共變異數乘以 (n-1)/n，其中 n 是非 null 資料點的總數。如果存在可用於所有相關項目的資料，則母體共變異數是合適的選取，與之相反，在只有隨機項目子集的情況下，樣本共變異數（及 <code>COVAR</code> 函數）較為適合。</p><p>如果 <code>&lt;expression1&gt;</code> 和 <code>&lt;expression2&gt;</code> 相同 — 例如 <code>COVARP([profit], [profit])</code>，<code>COVARP</code> 將傳回一個值，指明值分佈的廣泛程度。附註：<code>COVARP(X, X)</code> 附註：的值等於 <code>VARP(X)</code> 的值，也等於 <code>STDEVP(X)^2</code> 的值。</p></td></tr><tr><td>資料庫限制</td><td><p><code>COVARP</code> 適用於以下資料來源：Tableau 資料擷取、Cloudera Hive、EXASolution、Firebird（版本 3.0 及更高版本）、Google BigQuery、Hortonworks Hadoop Hive、IBM PDA (Netezza)、Oracle、PostgreSQL、Presto、SybaseIQ、Teradata、Verez</p><p>對於其他資料來源，請考慮擷取資料或使用 <code>WINDOW_COVAR</code>。請參閱<a href="https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_tablecalculation.htm" target="_blank">表計算函數</a>。</p></td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>MAX(expression)</code> 或 <code>MAX(expr1, expr2)</code></td></tr><tr><td>輸出</td><td>與引數相同的資料類型，若引數的任何部分為 NULL，則為 <code>NULL&nbsp;</code>。</td></tr><tr><td>定義</td><td><p>傳回兩個引數中的最大值，這兩個引數必須具有相同的資料類型。</p><p><code>MAX</code> 也可以作為彙總套用於單一欄位。</p></td></tr><tr><td>範例</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>說明</td><td><p><b>對於字串</b></p><p><code>MAX</code> 通常是按字母順序排在最後的值。</p><p class="note">對於資料庫資料來源，<code>MAX</code> 字串值是資料庫為欄定義的排序順序中的最高值。</p><p><b>對於日期</b></p><p>對於日期，<code>MAX</code> 是最近的日期。如果 <code>MAX</code> 是彙總，結果不會有日期階層。如果 <code>MAX</code> 是比較，結果將保留日期階層。</p><p><b>作為彙總</b></p><p><code>MAX(expression)</code> 為彙總函數，會傳回單一彙總結果。這在視覺效果中顯示為 <code>AGG(expression)</code>。</p><p><b>作為比較</b></p><p><code>MAX(expr1, expr2)</code> 會比較兩個值，並傳回一個列層級值。</p><p>另請參閱 <code><a href="#MIN" class="xref">MIN</a></code>。</p></td></tr></tbody></table>

### MEDIAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>MEDIAN(expression)</code></td></tr><tr><td>定義</td><td>返回運算式在所有記錄中的中位數。會忽略 Null 值。</td></tr><tr><td>說明</td><td><code>MEDIAN</code> 只能用於數字欄位。</td></tr><tr><td>資料庫限制</td><td><p><code>MEDIAN</code> <b>不</b>適用於下列資料來源：Access、Amazon Redshift、Cloudera Hadoop、HP Vertica、IBM DB2、IBM PDA (Netezza)、Microsoft SQL Server、MySQL、SAP HANA、Teradata。</p><p>對於其他資料來源類型，可以將資料擷取到擷取檔案以使用此函數。請參閱<a href="https://help.tableau.com/current/pro/desktop/zh-tw/extracting_data.htm" target="_blank">擷取您的資料</a>。</p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>MIN(expression)</code> 或 <code>MIN(expr1, expr2)</code></td></tr><tr><td>輸出</td><td>與引數相同的資料類型，若引數的任何部分為 NULL，則為 <code>NULL&nbsp;</code>。</td></tr><tr><td>定義</td><td><p>傳回兩個引數（必須為相同資料類型）的最小值。</p><p><code>MIN </code> 也可以作為彙總套用於單一欄位。</p></td></tr><tr><td>範例</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>說明</td><td><p><b>對於字串</b></p><p><code>MIN</code> 通常是按字母順序排列在最前面的值。</p><p class="note">對於資料庫資料來源，<code>MIN</code> 字串值是資料庫為欄定義的排序順序中的最低值。</p><p><b>對於日期</b></p><p>對於日期，<code>MIN</code> 是最早的日期。如果 <code>MIN</code> 是彙總，結果不會有日期階層。如果 <code>MIN</code> 是比較，結果將保留日期階層。</p><p><b>作為彙總</b></p><p><code>MIN(expression)</code> 為彙總函數，會傳回單一彙總結果。這在視覺效果中顯示為 <code>AGG(expression)</code>。</p><p><b>作為比較</b></p><p><code>MIN(expr1, expr2)</code> 會比較兩個值，並傳回一個列層級值。</p><p>另請參閱 <code><a href="#MAX" class="xref">MAX</a></code>。</p></td></tr></tbody></table>

### PERCENTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>PERCENTILE(expression, number)</code></td></tr><tr><td>定義</td><td>從給定運算式傳回與指定 <code>&lt;number&gt;</code> 對應的百分位數值。<code>&lt;number&gt;</code> 必須介於 0 到 1 之間（含 0 和 1）並且必須是數字常數。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">PERCENTILE([Score], 0.9)</pre></td></tr><tr><td>資料庫限制</td><td><p>此功能適用於以下資料來源：非舊版 Microsoft Excel 和文字檔案連線、擷取和僅擷取資料來源類型（例如 Google Analytics、OData 或 Salesforce）、Sybase IQ 15.1 及更高版本資料來源、Oracle 10 及更高版本的資料來源、Cloudera Hive 和Hortonworks Hadoop Hive 資料來源、EXASolution 4.2 及更高版本的資料來源。</p><p>對於其他資料來源類型，可以將資料擷取到擷取檔案以使用此函數。請參閱<a href="https://help.tableau.com/current/pro/desktop/zh-tw/extracting_data.htm" target="_blank">擷取您的資料</a>。</p></td></tr></tbody></table>

### STDEV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>STDEV(expression)</code></td></tr><tr><td>定義</td><td>基於群體樣本返回給定運算式中所有值的統計標準差。</td></tr></tbody></table>

### STDEVP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>STDEVP(expression)</code></td></tr><tr><td>定義</td><td>基於有偏差群體返回給定運算式中所有值的統計標準差。</td></tr></tbody></table>

### SUM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>SUM(expression)</code></td></tr><tr><td>定義</td><td>返回運算式中所有值的總計。會忽略 Null 值。</td></tr><tr><td>說明</td><td><code>SUM</code> 只能用於數字欄位。</td></tr></tbody></table>

### VAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>VAR(expression)</code></td></tr><tr><td>定義</td><td>基於群體樣本返回給定運算式中所有值的統計變異數。</td></tr></tbody></table>

### VARP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>VARP(expression)</code></td></tr><tr><td>定義</td><td>對整個群體返回給定運算式中所有值的統計變異數。</td></tr></tbody></table>

使用者函數

### FULLNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>FULLNAME( )</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td><p>返回目前使用者的全名。</p></td></tr><tr><td>範例</td><td><pre>FULLNAME( )</pre><p>這樣會傳回已登入的使用者的全名，例如「Hamlin Myrer」。</p><pre xml:space="preserve">[Manager] = FULLNAME( )</pre><p>如果經理「Hamlin Myrer」已登入，則僅檢視中的「經理」欄位包含「Hamlin Myrer」時，此範例才會傳回 TRUE。</p></td></tr><tr><td>說明</td><td><p>此函數會檢查：</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 和 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>：已登入的使用者的全名</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>：使用者的本機或網路全名</li></ul><p><b>使用者篩選器</b></p><p>用作篩選器時，計算欄位（例如 <code>[Username field] = FULLNAME( )</code>）可用於建立使用者篩選器，該篩選器僅顯示與登入伺服器的人員相關的資料。</p></td></tr></tbody></table>

### ISFULLNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ISFULLNAME("User Full Name")</code></td></tr><tr><td>輸出</td><td>布林值</td></tr><tr><td>定義</td><td><p>如果目前使用者的全名與指定的全名相符，傳回 <code>TRUE</code>；如果不相符，則傳回 <code>FALSE</code>。</p></td></tr><tr><td>範例</td><td><pre>ISFULLNAME("Hamlin Myrer")</pre></td></tr><tr><td>說明</td><td><p><code>&lt;"User Full Name"&gt;</code> 引數必須為文字字串，而不是欄位。</p><p>此函數會檢查：</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 和 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>：登入使用者的全名</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>：使用者的本機或網路全名</li></ul></td></tr></tbody></table>

### ISMEMBEROF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ISMEMBEROF("Group Name")</code></td></tr><tr><td>輸出</td><td>布林值或 NULL</td></tr><tr><td>定義</td><td><p>若目前使用 Tableau 的人員是與指定字串相符的群組的成員，則傳回 <code>TRUE</code>；若不是成員，則傳回 <code>FALSE</code>；若未登入，則傳回 <code>NULL</code>。</p></td></tr><tr><td>範例</td><td><pre>ISMEMBEROF('Superstars')</pre><pre>ISMEMBEROF('domain.lan\Sales')</pre></td></tr><tr><td>說明</td><td><p><code>&lt;"Group Full Name"&gt;</code> 引數必須為文字字串，而不是欄位。</p><p>若使用者已登入 <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 或 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>，則群組成員資格由 Tableau 群組決定。若指定字串是「All Users」，則函數將傳回 TRUE</p><p><code>ISMEMBEROF( )</code> 函數也接受 Active Directory 網域。必須使用群組名稱在計算中宣告 Active Directory 網域。</p><p>若對使用者的群組成員資格進行變更，則基於群組成員資格的資料變更會反映在具有新工作階段的工作簿或檢視中。現有工作階段將反映過時資料。</p></td></tr></tbody></table>

### ISUSERNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ISUSERNAME("username")</code></td></tr><tr><td>輸出</td><td>布林值</td></tr><tr><td>定義</td><td>若目前使用者的使用者名稱與指定的使用者名稱相符，則傳回 <code>TRUE</code>；若不相符，則傳回 <code>FALSE</code>。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">ISUSERNAME("hmyrer")</pre></td></tr><tr><td>說明</td><td><p><code>&lt;"username"&gt;</code> 引數必須為文字字串，而不是欄位。</p><p>此函數會檢查：</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 和 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>：登入使用者的使用者名稱</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>：使用者的本機或網路使用者名稱</li></ul></td></tr></tbody></table>

### USERDOMAIN( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>USERDOMAIN(&nbsp;)</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>傳回目前使用者的網域。</td></tr><tr><td>說明</td><td><p>此函數會檢查：</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 和 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>：登入使用者的使用者網域</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>：本機網域（若使用者位於網域上）</li></ul></td></tr></tbody></table>

### USERNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>USERNAME( )</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>返回目前使用者的使用者名。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">USERNAME( )</pre><p>此函數會傳回登入使用者的使用者名稱，例如「hmyrer」。</p><pre xml:space="preserve">[Manager] = USERNAME( )</pre><p>若經理「hmyrer」已登入，則僅當檢視中的「經理」欄位包含「hmyrer」時，此範例才會傳回 TRUE。</p></td></tr><tr><td>說明</td><td><p>此函數會檢查：</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 和 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>：登入使用者的使用者名稱</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>：使用者的本機或網路使用者名稱</li></ul><p><b>使用者篩選器</b></p><p>用作篩選器時，計算欄位（例如 <code>[Username field] = USERNAME( )</code>）可用於建立使用者篩選器，該篩選器僅顯示與登入伺服器的人員相關的資料。</p></td></tr></tbody></table>

### USERATTRIBUTE

**附註**：使用此功能前，請參閱 [控制和自訂資料存取的使用者屬性函數](https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_user.htm#user_attributes)。有關詳細資訊，視您的工作流程而定，請參閱內嵌 API v3 說明中的 [驗證和內嵌檢視](https://help.tableau.com/current/api/embedding_api/zh-tw/docs/embedding_api_auth.html) 、Tableau Cloud [OIDC](https://help.tableau.com/current/online/zh-tw/openid_auth_server_config.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/online/zh-tw/saml_config_site.htm#user_attributes) 主題或 Tableau Server [OIDC](https://help.tableau.com/current/server/zh-tw/openid_auth_requirements.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/server/zh-tw/config_saml.htm#user_attributes) 主題。

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>USERATTRIBUTE('attribute_name')</code></td></tr><tr><td>輸出</td><td>字串或 NULL</td></tr><tr><td>定義</td><td><p>如果 <code>&lt;'attribute_name'&gt;</code> 是 JWT（透過已連線應用程式、UAT、OIDC 宣告）或 SAML XML 回應的一部分，則計算傳回 <code>&lt;'attribute_name'&gt;</code> 的第一個值。</p><p>若 <code>&lt;'attribute_name'&gt;</code> 不存在，則會傳回 NULL。</p></td></tr><tr><td>範例</td><td><p>假設「Region（區域）」是包含在 JWT 或 SAML 回應中並傳遞給 Tableau 的使用者屬性。</p><p>作為工作簿作者，可以將視覺效果設定為根據指定區域篩選資料。在該篩選器中，可以參考以下計算。</p><pre xml:space="preserve">[Region] = USERATTRIBUTE("Region")</pre><p>來自西部區域的使用者 2 檢視內嵌視覺效果時，Tableau 僅顯示西部區域的適當資料。</p></td></tr><tr><td>說明</td><td>若想要 <code>&lt;'attribute_name'&gt;</code> 傳回多個值，則可以使用 <code>USERATTRIBUTEINCLUDES</code> 函數。</td></tr></tbody></table>

### USERATTRIBUTEINCLUDES

**附註**：使用此功能前，請參閱 [控制和自訂資料存取的使用者屬性函數](https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_user.htm#user_attributes)。有關詳細資訊，視您的工作流程而定，請參閱內嵌 API v3 說明中的 [驗證和內嵌檢視](https://help.tableau.com/current/api/embedding_api/zh-tw/docs/embedding_api_auth.html) 、Tableau Cloud [OIDC](https://help.tableau.com/current/online/zh-tw/openid_auth_server_config.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/online/zh-tw/saml_config_site.htm#user_attributes) 主題或 Tableau Server [OIDC](https://help.tableau.com/current/server/zh-tw/openid_auth_requirements.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/server/zh-tw/config_saml.htm#user_attributes) 主題。

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')</code></td></tr><tr><td>輸出</td><td>布林值</td></tr><tr><td>定義</td><td><p>若以下兩個條件均為 TRUE，則傳回 <code>TRUE</code>：</p><ul><li><code>&lt;'attribute_name'&gt;</code> 是傳遞給 Tableau 的 JWT（透過已連線應用程式、UAT、OIDC 宣告）或 SAML XML 回應的一部分</li><li><code>&lt;'attribute_name'&gt;</code> 的其中一個值等於 <code>&lt;'expected_value'&gt;</code>。</li></ul><p>否則傳回 <code>FALSE</code>。</p></td></tr><tr><td>範例</td><td><p>假設「Region（區域）」是包含在 JWT 或 SAML 回應中並傳遞給 Tableau 的使用者屬性。</p><p>作為工作簿作者，可以將視覺效果設定為根據指定區域篩選資料。在該篩選器中，可以參考以下計算。</p><pre xml:space="preserve">USERATTRIBUTEINCLUDES('Region', [Region])</pre><p>若來自西部區域的使用者 2 存取內嵌視覺效果，Tableau 將檢查 Region 使用者屬性是否與 [Region] 欄位值之一相符。若為 true，可視化會顯示適當資料。</p><p>來自北部區域的使用者 3 存取相同的視覺效果時，她無法看到任何資料，因為與 [Region] 欄位值不相符。</p></td></tr></tbody></table>

表計算

### FIRST( )

* * *

返回從目前列到分區中第一列的列數。例如，以下的檢視顯示每季度銷售額。在 Date 分區中計算 FIRST() 時，第一列與第二列之間的偏移為 -1。

![先進行資料表計算。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_first.png)

#### 範例

目前列索引為 3 時，`FIRST() = -2`。

### INDEX( )

* * *

返回分區中目前列的索引，不包含與值有關的任何排序。第一個列索引從 1 開始。例如，下表顯示每季度銷售額。當在 Date 分區中計算 INDEX() 時，各列的索引分別為 1、2、3、4 等。

![資料表計算索引。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_index.png)

#### 範例

對於分區中的第三列，`INDEX() = 3`。

### LAST( )

* * *

返回從目前列到分區中最後一列的列數。例如，下表顯示每季度銷售額。在 Date 分區中計算 LAST() 時，最後一列與第二列之間的偏移為 5。

![最後進行資料表計算。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_last.png)

#### 範例

目前列索引為 3（共 7 列）時，`LAST() = 4`。

### LOOKUP(expression, \[offset\])

* * *

返回目標列（指定為與目前列的相對偏移）中運算式的值。使用 FIRST() + n 和 LAST() - n 作為相對於分區中第一列/最後一列的目標偏移量定義的一部分。如果省略了 `offset`，則可以在欄位功能表上設定要比較的列。如果無法確定目標列，則此函數返回 NULL。

以下的檢視顯示每季度銷售額。當在 Date 分區中計算 `LOOKUP (SUM(Sales), 2)` 時，每列都會顯示接下來 2 個季度的銷售額值。

![資料表計算查閱。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_lookup.png)

#### 範例

`LOOKUP(SUM([Profit]), FIRST()+2)` 計算分區第三列中的 SUM(Profit)。

### MODEL\_EXTENSION 函數

模型擴充功能函數：

- MODEL\_EXTENSION\_BOOL
- MODEL\_EXTENSION\_INT
- MODEL\_EXTENSION\_REAL
- MODEL\_EXTENSION\_STR

用於將資料傳遞到外部服務（例如 R、TabPy 或 Matlab）中已部署模型。請參閱[儀表板擴充功能](https://help.tableau.com/current/pro/desktop/zh-tw/r_connection_manage.htm)。

### MODEL\_PERCENTILE(target\_expression, predictor\_expression(s))

* * *

傳回預期值的概率（介於 0 和 1 之間）小於或等於目標運算式和其他預測值定義的觀測標記。這是後驗預測分佈函數，也稱為累積分佈函數 (CDF)。

此函數是 MODEL\_QUANTILE 的反函數。有關預測建模函數的資訊，請參閱[預測建模函數在 Tableau 中的運作方式](https://help.tableau.com/current/pro/desktop/zh-tw/predictions_overview.htm)。

#### 範例

以下公式可傳回銷售額總合標記的分位數，並根據訂單數進行調整。

`MODEL_PERCENTILE(SUM([Sales]), COUNT([Orders]))`

### MODEL\_QUANTILE(quantile, target\_expression, predictor\_expression(s))

* * *

在指定的分位數傳回目標運算式和其他預測值定義的可能範圍內的目標數值。這是後驗預測分位數。

此函數是 MODEL\_PERCENTILE 的反函數。有關預測建模函數的資訊，請參閱[預測建模函數在 Tableau 中的運作方式](https://help.tableau.com/current/pro/desktop/zh-tw/predictions_overview.htm)。

#### 範例

以下公式可傳回預測銷售額總和的中位數 (0.5)，並根據訂單數進行調整。

`MODEL_QUANTILE(0.5, SUM([Sales]), COUNT([Orders]))`

### PREVIOUS\_VALUE(expression)

* * *

返回此計算在上一列中的值。如果目前列是分區的第一列，則返回給定運算式。

#### 範例

`SUM([Profit]) * PREVIOUS_VALUE(1)` 計算 SUM(Profit) 的執行產品。

### RANK(expression, \['asc' | 'desc'\])

* * *

返回分區中目前列的標準競爭排名。為相同的值指派相同的排名。使用可選的 `'asc' | 'desc'` 參數指定昇冪或降冪順序。預設為降冪。

利用此函數，將對值集 (6, 9, 9, 14) 進行排名 (4, 2, 2, 1)。

在排名函數中，會忽略 Null。它們不進行編號，且不計入百分位排名計算的總記錄數中。

有關不同排名選項的資訊，請參閱[排名計算](https://help.tableau.com/current/pro/desktop/zh-tw/calculations_tablecalculations_definebasic_runningtotal.htm#Rank)。

#### 範例

下圖顯示對一組值執行各種排名函數（RANK、RANK\_DENSE、RANK\_MODIFIED、RANK\_PERCENTILE 和 RANK\_UNIQUE）的效果。資料集包含 14 名學生（學生 A 到 N）的相關資訊；「Age」欄顯示每個學生的目前年齡（所有學生都介於 17 歲和 20 歲之間）。其餘的欄會顯示每個排名函數對年齡值集的影響，並始終假定函數的預設順序（昇冪或降冪）。

![使用不同排名方法對學生年齡排名進行比較的資料表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/rank_compare.png)

### RANK\_DENSE(expression, \['asc' | 'desc'\])

* * *

返回分區中目前列的密集排名。為相同的值指派相同的排名，但不會向數字序列中插入間距。使用可選的 `'asc' | 'desc'` 參數指定昇冪或降冪順序。預設為降冪。

利用此函數，將對值集 (6, 9, 9, 14) 進行排名 (3, 2, 3, 1)。

在排名函數中，會忽略 Null。它們不進行編號，且不計入百分位排名計算的總記錄數中。

有關不同排名選項的資訊，請參閱[排名計算](https://help.tableau.com/current/pro/desktop/zh-tw/calculations_tablecalculations_definebasic_runningtotal.htm#Rank)。

### RANK\_MODIFIED(expression, \['asc' | 'desc'\])

* * *

返回分區中目前列的調整後競爭排名。為相同的值指派相同的排名。使用可選的 `'asc' | 'desc'` 參數指定昇冪或降冪順序。預設為降冪。

利用此函數，將對值集 (6, 9, 9, 14) 進行排名 (4, 3, 3, 1)。

在排名函數中，會忽略 Null。它們不進行編號，且不計入百分位排名計算的總記錄數中。

有關不同排名選項的資訊，請參閱[排名計算](https://help.tableau.com/current/pro/desktop/zh-tw/calculations_tablecalculations_definebasic_runningtotal.htm#Rank)。

### RANK\_PERCENTILE(expression, \['asc' | 'desc'\])

* * *

返回分區中目前列的百分位排名。使用可選的 `'asc' | 'desc'` 參數指定昇冪或降冪順序。預設為昇冪。

利用此函數對對值集 (6, 9, 9, 14) 進行排名 (0.00, 0.67, 0.67, 1.00)。

在排名函數中，會忽略 Null。它們不進行編號，且不計入百分位排名計算的總記錄數中。

有關不同排名選項的資訊，請參閱[排名計算](https://help.tableau.com/current/pro/desktop/zh-tw/calculations_tablecalculations_definebasic_runningtotal.htm#Rank)。

### RANK\_UNIQUE(expression, \['asc' | 'desc'\])

* * *

返回分區中目前列的唯一排名。為相同的值指派相同的排名。使用可選的 `'asc' | 'desc'` 參數指定昇冪或降冪順序。預設為降冪。

利用此函數，將對值集 (6, 9, 9, 14) 進行排名 (4, 2, 3, 1)。

在排名函數中，會忽略 Null。它們不進行編號，且不計入百分位排名計算的總記錄數中。

有關不同排名選項的資訊，請參閱[排名計算](https://help.tableau.com/current/pro/desktop/zh-tw/calculations_tablecalculations_definebasic_runningtotal.htm#Rank)。

### RUNNING\_AVG(expression)

* * *

返回給定運算式從分區中第一列到目前列的執列平均值。

以下的檢視顯示每季度銷售額。當在 Date 分區中計算 `RUNNING_AVG(SUM([Sales])` 時，結果為每個季度的銷售額值的執行平均值。

![使用移動平均值的資料表計算。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_runningavg.png)

#### 範例

`RUNNING_AVG(SUM([Profit]))` 計算 SUM(Profit) 的執行平均值。

### RUNNING\_COUNT(expression)

* * *

返回給定運算式從分區中第一列到目前列的執行計數。

#### 範例

`RUNNING_COUNT(SUM([Profit]))` 計算 SUM(Profit) 的執行計數。

### RUNNING\_MAX(expression)

* * *

返回給定運算式從分區中第一列到目前列的執行最大值。

![使用執行最大值的資料表計算。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_runningmax.png)

#### 範例

`RUNNING_MAX(SUM([Profit]))` 計算 SUM(Profit) 的執行最大值。

### RUNNING\_MIN(expression)

* * *

返回給定運算式從分區中第一列到目前列的執行最小值。

![使用執行最小值的資料表計算。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_runningmin.png)

#### 範例

`RUNNING_MIN(SUM([Profit]))` 計算 SUM(Profit) 的執行最小值。

### RUNNING\_SUM(expression)

* * *

返回給定運算式從分區中第一列到目前列的執行總計。

![使用執行總和的資料表計算。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_runningsum.png)

#### 範例

`RUNNING_SUM(SUM([Profit]))` 計算 SUM(Profit) 的執行總計

### SIZE()

* * *

返回分區中的列數。例如，以下的檢視顯示每季度銷售額。在 Date 分區中有七列，因此 Date 分區的 Size() 為 7。

![資料表計算大小。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_size.png)

#### 範例

目前分區包含五列時 `SIZE() = 5`。

### SCRIPT\_ functions

該指令碼函數：

- SCRIPT\_BOOL
- SCRIPT\_INT
- SCRIPT\_REAL
- SCRIPT\_STRING

用於將資料傳遞到外部服務，比如 R、TabPy 或 Matlab。請參閱[儀表板擴充功能](https://help.tableau.com/current/pro/desktop/zh-tw/r_connection_manage.htm)。

### TOTAL(expression)

* * *

返回表計算分區內運算式的總計。

#### 範例

假定您從此檢視開始：

![資料表計算總計。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_total.png)

您可以開啟計算編輯器並建立名為「總額」的新欄位。

![銷售總額的資料表計算。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_total2.png)

然後可以將「總額」拖到「文字」上以替換 SUM(Sales)。您的檢視會發生變更，使其總計值基於預設的「計算依據」值：

![資料表計算已新增至視覺效果。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_total3.png)

這會產生問題，預設的「計算依據」值是什麼？如果在「資料」窗格中以右鍵按一下（在 Mac 上按一下 Control ）「總額」，並選取「編輯」，則會提供一點額外的資訊：

![銷售總額的資料表計算。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_total4.png)

預設的「計算依據」值是「表(橫穿)」。結果是，「總額」會匯總每個表列的值。因此，您看到的每一列的值是表原始版本中值的總和。

原始表內 2011/Q1 列中的值為 $8601、$6579、$44262 和 $15006。在「總額」替換 SUM(Sales) 之後，表中的值都為 $74,448，這是四個原始值的總和。

請注意，將「總額」拖到「文字」上之後「總額」旁邊會出現小三角：

![資料表計算已新增至視覺效果，並顯示在標記卡上。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_total5.png)

這表明該欄位正在使用資料表計算。您可以以右鍵按一下欄位並選取「編輯表計算」，以將您的函數重定向到不同的「計算依據」值。例如，可以將其設定為「表(向下)」。在此情況下，您的表將如下所示：

![資料表計算已新增至視覺效果，並顯示在標記卡上。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_total6.png)

### TOTAL(expression)

* * *

返回表計算分區內運算式的總計。

#### 範例

假定您從此檢視開始：

![資料表計算總計。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_total.png)

您可以開啟計算編輯器並建立名為「總額」的新欄位。

![銷售總額的資料表計算。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_total2.png)

然後可以將「總額」拖到「文字」上以替換 SUM(Sales)。您的檢視會發生變更，使其總計值基於預設的「計算依據」值：

![資料表計算已新增至視覺效果。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_total3.png)

這會產生問題，預設的「計算依據」值是什麼？如果在「資料」窗格中以右鍵按一下（在 Mac 上按一下 Control ）「總額」，並選取「編輯」，則會提供一點額外的資訊：

![銷售總額的資料表計算。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_total4.png)

預設的「計算依據」值是「表(橫穿)」。結果是，「總額」會匯總每個表列的值。因此，您看到的每一列的值是表原始版本中值的總和。

原始表內 2011/Q1 列中的值為 $8601、$6579、$44262 和 $15006。在「總額」替換 SUM(Sales) 之後，表中的值都為 $74,448，這是四個原始值的總和。

請注意，將「總額」拖到「文字」上之後「總額」旁邊會出現小三角：

![資料表計算已新增至視覺效果，並顯示在標記卡上。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_total5.png)

這表明該欄位正在使用資料表計算。您可以以右鍵按一下欄位並選取「編輯表計算」，以將您的函數重定向到不同的「計算依據」值。例如，可以將其設定為「表(向下)」。在此情況下，您的表將如下所示：

![資料表計算已新增至視覺效果，並顯示在標記卡上。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_total6.png)

### WINDOW\_AVG(expression, \[start, end\])

* * *

返回視窗中運算式的平均值。視窗定義為與目前列的偏移。使用 FIRST()+n 和 LAST()-n 表示與分區中第一列或最後一列的偏移。如果省略了 start 和 end，則使用整個分區。

有等效的彙總函式：AVG。請參閱 [Tableau 函數（按字母順序）](https://help.tableau.com/current/pro/desktop/zh-tw/functions_all_alphabetical.htm)。

#### 範例

以下公式傳回從前兩行到目前列的 **SUM(Profit)** 視窗平均值。

`WINDOW_AVG(SUM[Profit]), -2, 0)`

### WINDOW\_CORR(expression1, expression2, \[start, end\])

* * *

返回視窗內兩個運算式的皮爾森相關係數。視窗定義為與目前列的偏移。使用 FIRST()+n 和 LAST()-n 表示與分區中第一列或最後一列的偏移。如果省略了 start 和 end，則使用整個分區。

皮爾森相關係數衡量兩個變數之間的線性關係。結果範圍為 -1 至 +1（包括 -1 和 +1），其中 1 表示精確的正向線性關係，比如一個變數中的正向變更即表示另一個變數中對應量級的正向變更，0 表示變異數之間沒有線性關係，而 −1 表示精確的反向關係。

有一個等效的彙總函式：CORR。請參閱 [Tableau 函數（按字母順序）](https://help.tableau.com/current/pro/desktop/zh-tw/functions_all_alphabetical.htm)。

#### 範例

以下公式返回 SUM(Profit) 和 SUM(Sales) 從前五列到目前列的皮爾森相關係數。

`WINDOW_CORR(SUM[Profit]), SUM([Sales]), -5, 0)`

### WINDOW\_COUNT(expression, \[start, end\])

* * *

返回視窗中運算式的計數。視窗用與目前列的偏移定義。使用 FIRST()+n 和 LAST()-n 表示與分區中第一列或最後一列的偏移。如果省略了開頭和結尾，則使用整個分區。

#### 範例

`WINDOW_COUNT(SUM([Profit]), FIRST()+1, 0)` 計算從第二列到目前列的 SUM(Profit) 計數

### WINDOW\_COVAR(expression1, expression2, \[start, end\])

* * *

返回視窗內兩個運算式的_樣本共變數_。視窗定義為與目前列的偏移。使用 FIRST()+n 和 LAST()-n 表示與分區中第一列或最後一列的偏移。如果省略了 start 和 end 參數，則視窗為整個分區。

樣本共變數使用非空資料點的數量 n - 1 來規範化共變數計算，而不是使用總體共變數（及 WINDOW\_COVARP 函數）所使用的 n。當資料是用於估算較大總體的共變數的隨機樣本時，則樣本共變數是合適的選取。

有一個等效的彙總函式：COVAR。請參閱 [Tableau 函數（按字母順序）](https://help.tableau.com/current/pro/desktop/zh-tw/functions_all_alphabetical.htm)。

#### 範例

以下公式返回 SUM(Profit) 和 SUM(Sales) 從前兩列到目前列的樣本共變數。

`WINDOW_COVAR(SUM([Profit]), SUM([Sales]), -2, 0)`

### WINDOW\_COVARP(expression1, expression2, \[start, end\])

* * *

返回視窗內兩個運算式的_總體共變數_。視窗定義為與目前列的偏移。使用 FIRST()+n 和 LAST()-n 表示與分區中第一列或最後一列的偏移。如果省略了 start 和 end，則使用整個分區。

母體共變異數為樣本共變異數乘以 (n-1)/n，其中 n 是非 null 資料點的總數。如果存在可用於所有相關項的資料，則母體共變異數是合適的選取，與之相反，在只有隨機項子集的情況下，樣本共變異數（及 WINDOW\_COVAR 函數）較為適合。

有一個等效的彙總函式：COVARP。[Tableau 函數（按字母順序）](https://help.tableau.com/current/pro/desktop/zh-tw/functions_all_alphabetical.htm)

#### 範例

以下公式返回 SUM(Profit) 和 SUM(Sales) 從前兩列到目前列的總體共變數。

`WINDOW_COVARP(SUM([Profit]), SUM([Sales]), -2, 0)`

### WINDOW\_MEDIAN(expression, \[start, end\])

* * *

返回視窗中運算式的中值。視窗用與目前列的偏移定義。使用 FIRST()+n 和 LAST()-n 表示與分區中第一列或最後一列的偏移。如果省略了開頭和結尾，則使用整個分區。

例如，以下的檢視顯示每季度利潤。Date 分區中的視窗中值返回所有日期的中值利潤。

![使用視窗中位數運算子的資料表計算。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_windowmedian.png)

#### 範例

`WINDOW_MEDIAN(SUM([Profit]), FIRST()+1, 0)` 計算從第二列到目前列的 SUM(Profit) 中值。

### WINDOW\_MAX(expression, \[start, end\])

* * *

返回視窗中運算式的最大值。視窗用與目前列的偏移定義。使用 FIRST()+n 和 LAST()-n 表示與分區中第一列或最後一列的偏移。如果省略了開頭和結尾，則使用整個分區。

例如，以下的檢視顯示每季度銷售額。Date 分區中的視窗最大值返回所有日期間的最大銷售額。

![使用視窗最大值運算子的資料表計算。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_windowmax.png)

#### 範例

`WINDOW_MAX(SUM([Profit]), FIRST()+1, 0)` 計算從第二列到目前列的 SUM(Profit) 最大值。

### WINDOW\_MIN(expression, \[start, end\])

* * *

返回視窗中運算式的最小值。視窗用與目前列的偏移定義。使用 FIRST()+n 和 LAST()-n 表示與分區中第一列或最後一列的偏移。如果省略了開頭和結尾，則使用整個分區。

例如，以下的檢視顯示每季度銷售額。Date 分區中的視窗最小值返回所有日期間的最小銷售額。

![使用視窗最小值運算子的資料表計算。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_windowmin.png)

#### 範例

`WINDOW_MIN(SUM([Profit]), FIRST()+1, 0)` 計算從第二列到目前列的 SUM(Profit) 最小值。

### WINDOW\_PERCENTILE(expression, number, \[start, end\])

* * *

返回與視窗中指定百分位元相對應的值。視窗用與目前列的偏移定義。使用 FIRST()+n 和 LAST()-n 表示與分區中第一列或最後一列的偏移。如果省略了開頭和結尾，則使用整個分區。

#### 範例

`WINDOW_PERCENTILE(SUM([Profit]), 0.75, -2, 0)` 返回 SUM(Profit) 的前面兩列到目前列的第 75 個百分位。

### WINDOW\_STDEV(expression, \[start, end\])

* * *

返回視窗中運算式的樣本標準差。視窗用與目前列的偏移定義。使用 FIRST()+n 和 LAST()-n 表示與分區中第一列或最後一列的偏移。如果省略了開頭和結尾，則使用整個分區。

#### 範例

`WINDOW_STDEV(SUM([Profit]), FIRST()+1, 0)` 計算從第二列到目前列的 SUM(Profit) 標準差。

### WINDOW\_STDEVP(expression, \[start, end\])

* * *

返回視窗中運算式的有偏差標準差。視窗用與目前列的偏移定義。使用 FIRST()+n 和 LAST()-n 表示與分區中第一列或最後一列的偏移。如果省略了開頭和結尾，則使用整個分區。

#### 範例

`WINDOW_STDEVP(SUM([Profit]), FIRST()+1, 0)` 計算從第二列到目前列的 SUM(Profit) 標準差。

### WINDOW\_SUM(expression, \[start, end\])

* * *

返回視窗中運算式的總計。視窗用與目前列的偏移定義。使用 FIRST()+n 和 LAST()-n 表示與分區中第一列或最後一列的偏移。如果省略了開頭和結尾，則使用整個分區。

例如，以下的檢視顯示每季度銷售額。Date 分區中計算的視窗總計返回所有季度的銷售額總計。

![使用視窗總和運算子的資料表計算。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tablecalc_windowsum.png)

#### 範例

`WINDOW_SUM(SUM([Profit]), FIRST()+1, 0)` 計算從第二列到目前列的 SUM(Profit) 總和。

### WINDOW\_VAR(expression, \[start, end\])

* * *

返回視窗中運算式的樣本變異數。視窗用與目前列的偏移定義。使用 FIRST()+n 和 LAST()-n 表示與分區中第一列或最後一列的偏移。如果省略了開頭和結尾，則使用整個分區。

#### 範例

`WINDOW_VAR((SUM([Profit])), FIRST()+1, 0)` 計算從第二列到目前列的 SUM(Profit) 變異數。

### WINDOW\_VARP(expression, \[start, end\])

* * *

返回視窗中運算式的有偏差變異數。視窗用與目前列的偏移定義。使用 FIRST()+n 和 LAST()-n 表示與分區中第一列或最後一列的偏移。如果省略了開頭和結尾，則使用整個分區。

#### 範例

`WINDOW_VARP(SUM([Profit]), FIRST()+1, 0)` 計算從第二列到目前列的 SUM(Profit) 變異數。

直通函數 (RAWSQL)

這些 RAWSQL 直通函數直接將 SQL 運算式傳送到資料庫，而無需先由 Tableau 解譯。如果您有 Tableau 不能識別的自訂資料庫函數，則可以使用直通函式呼叫這些自訂函數。

由於 Tableau 不會解譯運算式，因此必須在必要時定義彙總。需要傳遞彙總運算式時，可以使用函數的 `RAWSQLAGG` 版本。

RAWSQL 直通函數可能不適用於同盟（跨不同資料庫合併）或已發佈資料來源。

## RAWSQL 語法

RAWSQL 函數有兩種類型，分解函數和彙總函數。這在函數名稱的第一部分 _RAWSQL_ 或 _RAWSQLAGG_ 中指定。函數名稱的最後一部分是輸出類型，例如 _BOOL_、_STR_ 或 _INT_。在所有 RAWSQL 函數中，引數都為 `"sql_expr", [arg1], ...[arg2]`。編寫函數時，可以使用替代語法 `%n` 插入正確的欄位名稱或運算式。

### %n 替代語法

您的資料庫不會理解在 Tableau 中顯示的欄位名稱。因為 Tableau 不會解釋在直通函數中的 SQL 運算式，所以在運算式中使用 Tableau 欄位名稱可能會導致錯誤。使用 `%n` 將 Tableau 計算的正確欄位名稱或運算式插入傳遞 SQL 中。

例如，假設您有一個計算一組中值的函數，則可以對 Tableau 資料欄 \[Sales\] 呼叫該函數，如下所示：

RAWSQLAGG\_REAL("MEDIAN(%1)", \[Sales\])

- `REALSQLAGG` 因為您想要指定彙總。
- `REAL` 因為輸出是數字，不一定是整數。
- `MEDIAN` 是彙總。
- `%1` 是 `[Sales]` 的預留位置。

## RAWSQL 函數

SQL 運算式直接傳遞給基礎資料庫。在 SQL 運算式中將 %n 用作資料庫值的替換語法。

Tableau 中提供了以下 RAWSQL 函數：

### RAWSQL\_BOOL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>RAWSQL_BOOL("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>輸出</td><td>布林值</td></tr><tr><td>定義</td><td>從給定 SQL 運算式返回布林結果。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">RAWSQL_BOOL("%1 &gt; %2", [Sales], [Profit])</pre><p>在範例中，%1 等於 [Sales]，%2 等於 [Profit]。</p></td></tr></tbody></table>

### RAWSQLAGG\_BOOL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>RAWSQLAGG_BOOL("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>輸出</td><td>布林值</td></tr><tr><td>定義</td><td>從給定彙總 SQL 運算式返回布林結果。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">RAWSQLAGG_BOOL("SUM( %1) &gt;SUM( %2)", [Sales], [Profit]) </pre><p>在範例中，%1 等於 [Sales]，%2 等於 [Profit]。</p></td></tr></tbody></table>

### RAWSQL\_DATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>RAWSQL_DATE("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>輸出</td><td>Date（日期）</td></tr><tr><td>定義</td><td>從給定 SQL 運算式傳回日期結果。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">RAWSQL_DATE("%1", [Order Date])</pre><p>在下例中，%1 等於 [Order Date]。</p></td></tr></tbody></table>

### RAWSQLAGG\_DATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>RAWSQLAGG_DATE("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>輸出</td><td>Date（日期）</td></tr><tr><td>定義</td><td>從給定彙總 SQL 運算式傳回日期結果</td></tr><tr><td>範例</td><td><pre xml:space="preserve">RAWSQLAGG_DATE("MAX(%1)", [Order Date])</pre><p>在下例中，%1 等於 [Order Date]。</p></td></tr></tbody></table>

### RAWSQL\_DATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>RAWSQL_DATETIME("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>輸出</td><td>日期時間</td></tr><tr><td>定義</td><td>從給定 SQL 運算式傳回日期時間結果。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">RAWSQL_DATETIME("%1", [Order Date])</pre><p>在下例中，%1 等於 [Order Date]。</p></td></tr></tbody></table>

### RAWSQLAGG\_DATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>RAWSQLAGG_DATETIME("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>輸出</td><td>日期時間</td></tr><tr><td>定義</td><td>從給定彙總 SQL 運算式傳回日期時間結果。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">RAWSQLAGG_DATETIME("MIN(%1)", [Order Date])</pre><p>在下例中，%1 等於 [Order Date]。</p></td></tr></tbody></table>

### RAWSQL\_INT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>RAWSQL_INT("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>輸出</td><td>整數</td></tr><tr><td>定義</td><td>從給定 SQL 運算式返回整數結果。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">RAWSQL_INT("500 + %1", [Sales])</pre><p>在下例中，%1 等於 [Sales]。</p></td></tr></tbody></table>

### RAWSQLAGG\_INT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>RAWSQLAGG_INT("sql_expr", [arg1,] …[argN])</code></td></tr><tr><td>輸出</td><td>整數</td></tr><tr><td>定義</td><td>從給定彙總 SQL 運算式返回整數結果。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">RAWSQLAGG_INT("500 + SUM(%1)", [Sales])</pre><p>在下例中，%1 等於 [Sales]。</p></td></tr></tbody></table>

### RAWSQL\_REAL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>RAWSQL_REAL("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>從給定 SQL 運算式傳回數字結果。</td></tr><tr><td>範例</td><td><pre>RAWSQL_REAL("-123.98 * %1", [Sales])</pre><p>在下例中，%1 等於 [Sales]</p></td></tr></tbody></table>

### RAWSQLAGG\_REAL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>RAWSQLAGG_REAL("sql_expr", [arg1,] …[argN])</code></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>從給定彙總 SQL 運算式傳回數字結果。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">RAWSQLAGG_REAL("SUM( %1)", [Sales])</pre><p>在下例中，%1 等於 [Sales]。</p></td></tr></tbody></table>

### RAWSQL\_SPATIAL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>RAWSQL_SPATIAL("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>輸出</td><td>空間</td></tr><tr><td>定義</td><td>從給定 SQL 運算式傳回空間結果。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">RAWSQL_SPATIAL("%1", [Geometry])</pre><p>在本例中，%1 等於 [Geometry]。</p></td></tr><tr><td>附註</td><td>此函數沒有 <code>RAWSQLAGG</code> 版本。</td></tr></tbody></table>

### RAWSQL\_STR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>RAWSQL_STR("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>從給定 SQL 運算式傳回字串。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">RAWSQL_STR("%1", [Customer Name])</pre><p>在下例中，%1 等於 [Customer Name]。</p></td></tr></tbody></table>

### RAWSQLAGG\_STR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>RAWSQLAGG_STR("sql_expr", [arg1,] …[argN])</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>從給定彙總 SQL 運算式傳回字串。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">RAWSQLAGG_STR("AVG(%1)", [Discount])</pre><p>在此範例中，%1 等於 [Discount]。</p></td></tr></tbody></table>

空間函數

空間函數允許您執行進階空間分析並將空間檔案與其他格式的資料（如文字檔案或試算表）相結合。

### AREA

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>AREA(Spatial Polygon, 'units')</code></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>傳回 <code>&lt;spatial polygon&gt;</code> 的總表面積。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">AREA([Geometry], 'feet')</pre></td></tr><tr><td>說明</td><td><p>支援的單位名稱（計算時必須用引號括起來，例如 <code>'miles'</code>）：</p><ul><li><i>公尺</i>：meters、metres、m</li><li><i>公里</i>：kilometers、kilometres、km</li><li><i>英里</i>：miles、mi</li><li><i>英尺</i>：feet、ft</li></ul><p></p></td></tr></tbody></table>

### BUFFER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>BUFFER(Spatial point, distance, 'units')</code><p><code>BUFFER(Spatial linestring, distance, 'units')</code></p><p><code>BUFFER(Spatial polygon, distance, 'units')</code></p><ul><li><i>公尺</i>：meters、metres、m</li><li><i>公里</i>：kilometers、kilometres、km</li><li><i>英里</i>：miles、mi</li><li><i>英尺</i>：feet、ft</li></ul></td></tr><tr><td>輸出</td><td>幾何圖形</td></tr><tr><td>定義</td><td><p>對於空間點，傳回以 <code>&lt;spatial point&gt;</code> 為中心的多邊形圖形，半徑由 <code>&lt;distance&gt;</code> 和 <code>&lt;unit&gt;</code> 值決定。</p><p>對於 Linestring，計算透過包含距 Linestring 的半徑距離內的所有點而形成的多邊形。</p><p>對於多邊形，計算的多邊形是每個給定多邊形的內嵌（負距離）或開始（正距離）。</p></td></tr><tr><td>範例</td><td><pre xml:space="preserve">BUFFER([Spatial Point Geometry], 25, 'mi')</pre><pre xml:space="preserve">BUFFER(MAKEPOINT(47.59, -122.32), 3, 'km')</pre><pre xml:space="preserve">BUFFER(MAKELINE(MAKEPOINT(0, 20),MAKEPOINT (30, 30)),20,'km'))</pre></td></tr><tr><td>說明</td><td><p>支援的單位名稱（計算時必須用引號括起來，例如 <code>'miles'</code>）：</p><ul><li><i>公尺</i>：meters、metres、m</li><li><i>公里</i>：kilometers、kilometres、km</li><li><i>英里</i>：miles、mi</li><li><i>英尺</i>：feet、ft</li></ul></td></tr></tbody></table>

### DIFFERENCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>DIFFERENCE(Spatial, Spatial)</code></td></tr><tr><td>輸出</td><td>空間多邊形</td></tr><tr><td>定義</td><td>計算當第二個參數中的所有區域從重疊區域中的第一個參數中劃分出來時剩餘的區域部分。捨棄第二個參數中不重疊的區域。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">DIFFERENCE(Spatial Polygon1, Spatial Polygon2)</pre></td></tr><tr><td>說明</td><td><p>支援空間多邊形與多邊形，不支援空間點或線。</p></td></tr></tbody></table>

### DISTANCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>DISTANCE(SpatialPoint1, SpatialPoint2, 'units')</code></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>傳回指定 <code>&lt;unit&gt;</code> 中兩點之間的距離度量。</td></tr><tr><td>範例</td><td><pre>DISTANCE([Origin Point],[Destination Point], 'km')</pre></td></tr><tr><td>說明</td><td><p>支援的單位名稱（計算時必須用引號括起來，例如 <code>'miles'</code>）：</p><ul><li><i>公尺</i>：meters、metres、m</li><li><i>公里</i>：kilometers、kilometres、km</li><li><i>英里</i>：miles、mi</li><li><i>英尺</i>：feet、ft</li></ul></td></tr><tr><td>資料庫限制</td><td>此函數只能透過即時連線建立，但若資料來源轉換為擷取，則此函數將繼續工作。</td></tr></tbody></table>

### INTERSECTION

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>INTERSECTION (spatial, spatial)</code></td></tr><tr><td>輸出</td><td>多邊形</td></tr><tr><td>定義</td><td>計算並傳回第二個參數中與第一個參數中的區域重疊的區域部分。</td></tr><tr><td>範例</td><td><tt>INTERSECTION (Spatial Polygon1, Spatial Polygon2)</tt></td></tr><tr><td>說明</td><td>支援空間多邊形與多邊形，不支援空間點或線。</td></tr></tbody></table>

### INTERSECTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>INTERSECTS (geometry1, geometry2)</code></td></tr><tr><td>輸出</td><td>布林值</td></tr><tr><td>定義</td><td>傳回 TRUE 或 FALSE，指示兩個幾何圖形在空間中是否重疊。</td></tr><tr><td>說明</td><td>支援的組合：點/多邊形、線/多邊形和多邊形/多邊形。</td></tr></tbody></table>

### LENGTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>LENGTH(geometry, 'units')</code></td></tr><tr><td>輸出</td><td>數字</td></tr><tr><td>定義</td><td>使用指定的 <code>&lt;units&gt;</code> 傳回 <code>&lt;geometry&gt;</code> 中的一個或多個線串的大地測量路徑長度。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">LENGTH([Spatial], 'metres')</pre></td></tr><tr><td>說明</td><td>若幾何圖形引數沒有線串，則結果為 <code>&lt;NaN&gt;</code>，但允許使用其他元素。</td></tr></tbody></table>

### MAKELINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code></td></tr><tr><td>輸出</td><td>幾何圖形（線）</td></tr><tr><td>定義</td><td>在兩點之間產生線標記</td></tr><tr><td>範例</td><td><pre>MAKELINE(MAKEPOINT(47.59, -122.32), MAKEPOINT(48.5, -123.1))</pre></td></tr><tr><td>說明</td><td>對於建立出發地-目的地地圖很有用。</td></tr></tbody></table>

### MAKEPOINT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>MAKEPOINT(latitude, longitude, [SRID])</code></td></tr><tr><td>輸出</td><td>幾何圖形（點）</td></tr><tr><td>定義</td><td><p>將 <code>&lt;latitude&gt;</code> 和 <code>&lt;longitude&gt;</code> 欄的資料轉換為空間物件。</p><p>若新增可選的 <code>&lt;SRID&gt;</code> 引數，則輸入可以是其他投影地理座標。</p></td></tr><tr><td>範例</td><td><pre>MAKEPOINT(48.5, -123.1)</pre><pre xml:space="preserve">MAKEPOINT([AirportLatitude], [AirportLongitude])</pre><pre xml:space="preserve">MAKEPOINT([Xcoord],[Ycoord], 3493)</pre></td></tr><tr><td>說明</td><td><p><code>MAKEPOINT</code> 無法使用自動產生的緯度和經度欄位。資料來源必須以原生方式包含座標。</p><p><code>SRID</code> 是一種空間參考識別碼，使用 <a href="https://epsg.io/" target="_blank">ESPG 參考系統代碼</a>來指定座標系統。若未指定 <code>SRID</code>，則假定為 WGS84，且參數被視為以度為單位的緯度/經度。</p><p>可以使用 <code>MAKEPOINT</code> 在空間上啟用資料來源，以便可以使用空間聯結將其與空間檔案聯結。有關詳情，請參閱<a href="https://help.tableau.com/current/pro/desktop/zh-tw/maps_spatial_join.htm" class="xref">在 Tableau 中聯接空間檔案</a>。</p></td></tr></tbody></table>

### NO\_CUTOUTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>NO_CUTOUTS (spatial)</code></td></tr><tr><td>輸出</td><td>已更正的空間多邊形</td></tr><tr><td>定義</td><td>如果平面地球解譯需要多邊形反演，則傳回更正的空間多邊形；否則，傳回原始值。</td></tr><tr><td>說明</td><td><p>Keyhole 標記語言 (.kml) 等空間檔案格式要求多邊形邊界遵循特定的座標方向。如果資料集反向繪製邊界，Tableau 會將外部空間解讀為形狀。<code>NO_CUTOUTS</code> 會對這些座標重新排序以還原正確的版面配置。</p></td></tr></tbody></table>

### OUTLINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>OUTLINE(spatial polygon)</code></td></tr><tr><td>輸出</td><td>幾何圖形</td></tr><tr><td>定義</td><td>將多邊形幾何圖形轉換為線串。</td></tr><tr><td>說明</td><td><p>對於為輪廓建立單獨的圖層很有用，該圖層的樣式可以與填充不同。</p><p>支援複多邊形內的多邊形。</p></td></tr></tbody></table>

### PARSE\_WKT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>PARSE_WKT (String)</code></td></tr><tr><td>輸出</td><td>空間（地理）</td></tr><tr><td>定義</td><td>將包含地理實體（例如點、linestring 或多邊形）的已知文字 (WKT) 表示形式的文字字串欄位轉換為空間值。</td></tr><tr><td>說明</td><td><p>座標假設使用 WGS-84 緯度和經度。有關 WKT 的詳情，請參閱<a href="https://en.wikipedia.org/wiki/Well-known_text_representation_of_geometry">幾何圖形的已知文字表示</a>。</p></td></tr></tbody></table>

### SHAPETYPE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>SHAPETYPE(geometry)</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>傳回描述空間 <code>&lt;geometry&gt;</code> 結構的字串，例如 Empty（空白）、Point（點）、MultiPoint（多點）、LineString（線串）、MultiLinestring（多線串）、Polygon（多邊形）、MultiPolygon（複多邊形）、Mixed（混合）與 Unsupported（不支援）。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">SHAPETYPE(MAKEPOINT(48.5, -123.1)) = "Point"</pre></td></tr></tbody></table>

### SYMDIFFERENCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>SYMDIFFERENCE(spatial, spatial)</code></td></tr><tr><td>輸出</td><td>幾何圖形</td></tr><tr><td>定義</td><td>計算第二個參數中與第一個參數中的區域重疊的區域的任何部分，並從兩者中捨棄。從兩個參數傳回區域的剩餘部分。</td></tr><tr><td>範例</td><td><p><code>SYMDIFFERENCE(Spatial Polygon1, Spatial Polygon2)</code></p></td></tr></tbody></table>

### UNION

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>UNION(spatial 1, [spatial 2])</code></td></tr><tr><td>輸出</td><td>幾何圖形</td></tr><tr><td>定義</td><td>透過融合相鄰或重疊的邊界，將空間幾何圖形合併為單一空間幾何圖形。</td></tr><tr><td>說明</td><td><p>與一個引數 (<code>UNION(spatial)</code>) 搭配使用時，<code>UNION </code>可作為彙總函數，跨列合併欄位中的所有空間物件。</p><p>與兩個引數 (<code>UNION(spatial1, spatial2)</code>) 搭配使用時，<code>UNION </code>會合併兩個不同的空間欄位或幾何圖形。</p><p>對於點和串線，<code>UNION </code>會將所有元素合併為單一集合。對於多邊形，重疊或接觸的圖形會融合為單一多邊形或複多邊形。</p></td></tr></tbody></table>

### 驗證

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>VALIDATE(spatial geometry)</code></td></tr><tr><td>輸出</td><td>幾何圖形</td></tr><tr><td>定義</td><td>確認空間值中幾何圖形的拓樸是否正確。如果由於多邊形週長自相交等問題導致該值無法用於分析，則結果將為空。如果幾何圖形正確，結果將是原始幾何圖形。</td></tr><tr><td>範例</td><td><p><code>UNION(VALIDATE([Geometry]))</code></p></td></tr></tbody></table>

其他函數

另請參閱：[傳遞函數（RAWSQL）](https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_passthrough.htm)。

## 規則運算式 

有關規則運算式語法的資訊，請參閱資料來源的文件。對於 Tableau 擷取，規則運算式語法遵守 ICU（Unicode 國際化組件）的標準，ICU 是用於 Unicode 支援、軟體國際化和軟體全球化的成熟 C/C++ 和 Java 庫開源專案。請參閱線上 ICU 使用者指南中的[規則運算式](http://userguide.icu-project.org/strings/regexp)頁面。

### REGEXP\_REPLACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>REGEXP_REPLACE(string, pattern, replacement)</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>返回給定字串的副本，其中規則運算式模式被替換字串取代。</td></tr><tr><td>範例</td><td><pre>REGEXP_REPLACE('abc 123', '\s', '-') = 'abc-123'</pre></td></tr><tr><td>說明</td><td><p>此函數可用於文字檔、Hadoop Hive、Google BigQuery、PostgreSQL、Tableau 擷取、Microsoft Excel、Salesforce、Vertica、Pivotal Greenplum、Teradata（版本 14.1 及更高版本）、Snowflake 和 Oracle 資料來源。</p><p>對於 Tableau 擷取，模式和替換字串必須為常量。</p></td></tr></tbody></table>

### REGEXP\_MATCH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>REGEXP_MATCH(string, pattern)</code></td></tr><tr><td>輸出</td><td>布林值</td></tr><tr><td>定義</td><td>如果指定的字串的子字串匹配規則運算式模式，則返回 true。</td></tr><tr><td>範例</td><td><pre>REGEXP_MATCH('-([1234].[The.Market])-','\[\s*(\w*\.)(\w*\s*\])')=true</pre></td></tr><tr><td>說明</td><td><p>此函數可用於文字檔、Google BigQuery、PostgreSQL、Tableau 擷取、Microsoft Excel、Salesforce、Vertica、Pivotal Greenplum、Teradata（版本 14.1 及更高版本）、Impala 2.3.0（透過 Cloudera Hadoop 資料來源）、Snowflake 和 Oracle 資料來源。</p><p>對於 Tableau 擷取，模式必須為常量。</p></td></tr></tbody></table>

### REGEXP\_EXTRACT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>REGEXP_EXTRACT(string, pattern)</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>返回與規則運算式模式匹配的字串部分。</td></tr><tr><td>範例</td><td><pre>REGEXP_EXTRACT('abc 123', '[a-z]+\s+(\d+)') = '123'</pre></td></tr><tr><td>說明</td><td><p>此函數可用於文字檔、Hadoop Hive、Google BigQuery、PostgreSQL、Tableau 擷取、Microsoft Excel、Salesforce、Vertica、Pivotal Greenplum、Teradata（版本 14.1 及更高版本）、Snowflake 和 Oracle 資料來源。</p><p>對於 Tableau 擷取，模式必須為常量。</p></td></tr></tbody></table>

### REGEXP\_EXTRACT\_NTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>REGEXP_EXTRACT_NTH(string, pattern, index)</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>返回與規則運算式模式匹配的字串部分。子字串匹配到第 n 個捕獲群組，其中 n 是給定的索引。如果索引為 0，則返回整個字串。</td></tr><tr><td>範例</td><td><pre>REGEXP_EXTRACT_NTH('abc 123', '([a-z]+)\s+(\d+)', 2) = '123'</pre></td></tr><tr><td>說明</td><td><p>此函數可用於文字檔、PostgreSQL、Tableau 擷取、Microsoft Excel、Salesforce、Vertica、Pivotal Greenplum、Teradata（版本 14.1 及更高版本）和 Oracle 資料來源。</p><p>對於 Tableau 擷取，模式必須為常量。</p></td></tr></tbody></table>

## Hadoop Hive 的特定函數

**附註：**只有 PARSE\_URL 和 PARSE\_URL\_QUERY 函數可用於 Cloudera Impala 資料來源。

### GET\_JSON\_OBJECT(JSON 字串, JSON 路徑)

根據 JSON 路徑返回 JSON 字串中的 JSON 物件。

### PARSE\_URL(字串, url\_part)

返回給定 URL 字串的組成部分（由 url\_part 定義）。有效的 url\_part 值包括：'HOST'、'PATH'、'QUERY'、'REF'、'PROTOCOL'、'AUTHORITY'、'FILE' 和 'USERINFO'。

範例

`PARSE_URL('http://www.tableau.com', 'HOST') = 'www.tableau.com'`

### PARSE\_URL\_QUERY(字串, 金鑰)

返回給定 URL 字串中的指定查詢參數的值。查詢參數由金鑰定義。

範例

`PARSE_URL_QUERY('http://www.tableau.com?page=1&cat=4', 'page') = '1'`

### XPATH\_BOOLEAN(XML 字串, XPath 運算式字串)

如果 XPath 運算式匹配節點或計算為 true，則返回 true。

範例

`XPATH_BOOLEAN('<values> <value id="0">1</value><value id="1">5</value>', 'values/value[@id="1"] = 5') = true`

### XPATH\_DOUBLE(XML 字串, XPath 運算式字串)

返回 XPath 運算式的浮點值。

範例

`XPATH_DOUBLE('<values><value>1.0</value><value>5.5</value> </values>', 'sum(value/*)') = 6.5`

### XPATH\_FLOAT(XML 字串, XPath 運算式字串)

返回 XPath 運算式的浮點值。

範例

`XPATH_FLOAT('<values><value>1.0</value><value>5.5</value> </values>','sum(value/*)') = 6.5`

### XPATH\_INT(XML 字串, XPath 運算式字串)

返回 Xpath 運算式的數值；或者，如果 Xpath 運算式無法計算為數字，則返回零。

範例

`XPATH_INT('<values><value>1</value><value>5</value> </values>','sum(value/*)') = 6`

### XPATH\_LONG(XML 字串, XPath 運算式字串)

返回 Xpath 運算式的數值；或者，如果 Xpath 運算式無法計算為數字，則返回零。

範例

`XPATH_LONG('<values><value>1</value><value>5</value> </values>','sum(value/*)') = 6`

### XPATH\_SHORT(XML 字串, XPath 運算式字串)

返回 Xpath 運算式的數值；或者，如果 Xpath 運算式無法計算為數字，則返回零。

範例

`XPATH_SHORT('<values><value>1</value><value>5</value> </values>','sum(value/*)') = 6`

### XPATH\_STRING(XML 字串, XPath 運算式字串)

返回第一個匹配節點的文字。

範例

`XPATH_STRING('<sites ><url domain="org">http://www.w3.org</url> <url domain="com">http://www.tableau.com</url></sites>', 'sites/url[@domain="com"]') = 'http://www.tableau.com'`

## Google BigQuery 的特定函數

### DOMAIN(string\_url)

在給定 URL 字串的情況下返回作為字串的網域。

範例

`DOMAIN('http://www.google.com:80/index.html') = 'google.com'`

### GROUP\_CONCAT(運算式)

將來自每個記錄的值連線為一個由逗號分隔的字串。此函數在處理字串時的作用類似於 SUM()。

範例

`GROUP_CONCAT(Region) = "Central,East,West"`

### HOST(string\_url)

在給定 URL 字串的情況下返回作為字串的主機名稱。

範例

`HOST('http://www.google.com:80/index.html') = 'www.google.com:80'`

### LOG2(數字)

返回數字的對數底 2。

範例

`LOG2(16) = '4.00'`

### LTRIM\_THIS(字串, 字串)

返回第一個字串（移除了在前導位置出現的任何第二個字串）。

範例

`LTRIM_THIS('[-Sales-]','[-') = 'Sales-]'`

### RTRIM\_THIS(字串, 字串)

返回第一個字串（移除了在尾隨位置出現的任何第二個字串）。

範例

`RTRIM_THIS('[-Market-]','-]') = '[-Market'`

### TIMESTAMP\_TO\_USEC(運算式)

將 TIMESTAMP 資料類型轉換為 UNIX 時間戳記（以微秒為單位）。

範例

`TIMESTAMP_TO_USEC(#2012-10-01 01:02:03#)=1349053323000000`

### USEC\_TO\_TIMESTAMP(運算式)

將 UNIX 時間戳記（以微秒為單位）轉換為 TIMESTAMP 資料類型。

範例

`USEC_TO_TIMESTAMP(1349053323000000) = #2012-10-01 01:02:03#`

### TLD(string\_url)

在給定 URL 字串的情況下返回頂層網域以及 URL 中的任何國家/地區網域。

範例

`TLD('http://www.google.com:80/index.html') = '.com'`

`TLD('http://www.google.co.uk:80/index.html') = '.co.uk'`

  
  

## 想要瞭解函數的更多資訊？

請閱讀[函數主題](https://help.tableau.com/current/pro/desktop/zh-tw/functions.htm)。

## 另請參閱

[Tableau 函數（按字母順序）](https://help.tableau.com/current/pro/desktop/zh-tw/functions_all_alphabetical.htm)