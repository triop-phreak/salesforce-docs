---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9dbb8200f4cd3700f7a63097c554cc154b1b7fd5264891dc8c29a54e52d3efe
title: 日期函式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/functions_functions_date.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/functions_functions_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6b208b8442baf772a9179233d38af377a28c41866500127f6d53d70a1a9e1f8
description: Reference for Tableau date functions used in calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[跳至主要內容](#main-content)

# 日期函式

日期是許多資料來源中的常見元素。如果欄位包含可識別的日期，它將具有**日期**或**日期時間**資料類型。在視覺化項中使用日期欄位時，它們將獲得一組特殊的功能，包括自動日期層次結構向下鑽取、特定於日期的過濾器選項和專門的日期格式選項。在計算中使用日期通常需要使用具體日期函數。

## 熟悉其他日期概念

日期函式有時會引用特定於日期的元素，包括 `date_part` 參數、可選 `[start_of_week]` 參數和日期常值 (#)。這些將在本主題的末尾更詳細地介紹。

還有其他幾個可能感興趣但不屬於日期函式的主題：

- 格式化日期在視覺化項中的顯示方式：[自訂日期格式](https://help.tableau.com/current/public/desktop/zh-tw/dates_custom_date_formats.htm)
- 有關詳情，請參閱[資料來源的日期屬性](https://help.tableau.com/current/public/desktop/zh-tw/date_properties.htm)
- 使用會計日期：[會計日期](https://help.tableau.com/current/public/desktop/zh-tw/dates_fiscal.htm)
- 使用 ISO-8601 日曆： [ISO-8601 以週為基準的日曆](https://help.tableau.com/current/public/desktop/zh-tw/dates_calendar.htm)

> [!TIP]
> 
> **提示**：您的欄位是否已被識別為日期（其資料窗格含日期圖示）？以及您是否正在嘗試控制其在視覺效果中的顯示方式？您可能需要對其設定格式而不是使用日期函數。例如，希望將 22Sept2024 顯示為 09/24。這是透過格式化日期而不是計算來處理的。  
>   
> 請參閱[自訂日期格式](https://help.tableau.com/current/public/desktop/zh-tw/dates_custom_date_formats.htm) 以及使用日期欄位的相關主題。您可以使用此頁面中的日期函數操作日期計算字段，而不是設定其顯示格式。

## Tableau 提供的日期函數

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

## `[start_of_week]` 參數

有些函式有可選參數 `[start_of_week]`。可使用 `start_of_week` 指定將哪一天視為一週的第一天，例如「星期日」或「星期一」。如果省略，一週的開始由資料來源確定。請參閱[資料來源的日期屬性](https://help.tableau.com/current/public/desktop/zh-tw/date_properties.htm)。

參看以下範例，9 月 22 日是星期日，9 月 24 日是星期二。DATEDIFF 函式用於計算這些日期之間的週數。

`DATEDIFF('week', #2013-09-22#, #2013-09-24#, 'monday') = 1`

- 因為 start\_of\_week 是「星期一」，所以這些日期在不同的週內。

`DATEDIFF('week', #2013-09-22#, #2013-09-24#, 'sunday') = 0`

- 因為 start\_of\_week 是「星期日」，所以這些日期在同一週。

## 日期常值 (#)

範例通常在日期運算式中使用井號 (#)。這是日期常值，類似於對文本字串使用引號，它告訴 Tableau 符號內的值是日期。

如果沒有日期常值，日期可能會被解釋為各種其他資料類型。例如：

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">格式</td><td style="font-weight: bold;">資料類型</td><td style="font-weight: bold;">值</td></tr><tr><td>'March 25, 1986'</td><td>字串</td><td>'March 25, 1986'</td></tr><tr><td>#3/25/1986#</td><td>Date（日期）</td><td>#3/25/1986#</td></tr><tr><td>03/25/1986</td><td>浮動小數位數</td><td>0.00006042</td></tr><tr><td>1986-03-25</td><td>整數</td><td>1,958</td></tr><tr><td>March 25, 1986</td><td>-</td><td>無效</td></tr></tbody></table>

![突出顯示各種日期格式圖示的資料窗格。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/datefunc_dateformats.png)

如需更多資訊，請參閱[文字運算式語法](https://help.tableau.com/current/public/desktop/zh-tw/functions_operators.htm#literals)。

## 建立日期計算

練習使用 Superstore 樣本資料來源建立日期計算。

1. 在 Tableau Desktop 中，連線到 Tableau 附帶的 **\[Sample - Superstore\]** 已儲存資料來源。
2. 開啟工作表。
3. 從 \[**資料**\] 窗格中的 \[維度\] 下，將 \[Order Date\] （訂單日期）拖到 \[列\] 架。
4. 在 \[列\] 架上，按一下 \[**YEAR(Order Date)**\] 欄位上的加號圖示 (**+**)。
    
    \[QUARTER(Order Date)\] 將新增到 \[列\] 架，並且檢視將更新。
    
    ![按年份和季度顯示訂單資料的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/datefunctions2.png)
5. 在 \[列\] 架上，按一下 \[QUARTER(Order Date)\] 欄位上的加號圖示 (**+**)，以下鑽到 \[MONTH(Order Date)\] 。
    
    ![顯示訂單日期的年份、季度和月份的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/datefunctions3.png)
6. 選取 \[分析\] \> \[建立計算欄位\]。
7. 在開啟的計算編輯器中，執行以下操作：

- 將計算欄位命名為 \[Quarter Date\] （季度日期）。
- 輸入以下公式：`DATETRUNC('quarter', [Order Date])`
- 完成後，按一下 **\[確定\]**。
    
    新的日期計算將出現在 \[**資料**\] 窗格中的 \[**維度**\] 下。就像其他欄位一樣，您可以在一個或多個視覺效果中使用該欄位。

9. 從 \[**資料**\] 窗格中的 \[維度\] 下，將 \[Quarter Date\] （季度日期）拖到 \[列\] 架，並將其放在 \[MONTH(Order Date)\] 右側。視覺效果將更新為包含年份值。這是因為 Tableau 將日期資料累積到最高詳細層級。
10. 在 \[列\] 架上，以右鍵按一下 \[YEAR(Quarter Date)\] ，並選取 \[精確日期\] 。
11. 在 \[列\] 架上，再次以右鍵按一下 \[YEAR(Quarter Date)\] ，並選取 \[離散\] 。
    
    視覺效果將更新為包含表中每一列的準確季度日期。
    
    ![按年、季、月和季日期顯示訂單日期的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/datefunctions1.png)