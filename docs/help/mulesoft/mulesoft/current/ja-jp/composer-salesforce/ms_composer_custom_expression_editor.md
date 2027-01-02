---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e113945f1531d308ba10d2e7d93a5130dc63bea5d63e9fdb5c0f702f494b3b0a
title: フローの数式のビルド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer-salesforce/ms_composer_custom_expression_editor.md
canonical_url: https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_custom_expression_editor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: af1938d61f36c80b63ce3bbc20f392ccbf45d4781de139b4f7298f7da2069623
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
# フローの数式のビルド

コンポーザーでデータを操作するには、​_式_​をビルドして​_関数_​を適用します。​**カスタム式エディター**​を使用して、関数と数学演算子を含む式を作成します。このエディターを使用して、単語を切り捨てたり、語句を大文字にしたり、日付を設定したりします。

フローの数式をビルドするときは、次の点に注意してください。

- 関数をネストして、関数の別の関数コールの入力パラメーターを使用できます。
- コンポーザーで使用される Composer 関数は、 [DataWeave](https://docs.mulesoft.com/dataweave/2.3/dw-operators)​ を使用してビルドされます。
- Composer 関数は、空白スペースを数式内の空白スペース文字として処理します。

## [](#文字列関数)文字列関数

**カスタム式エディター**​は、次の ​`string`​ 数式と演算子をサポートしています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">関数名</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
<th class="tableblock halign-left valign-top">パラメーター定義</th>
<th class="tableblock halign-left valign-top">入力データ型パラメーター</th>
<th class="tableblock halign-left valign-top">出力データ型</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">lower</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された文字列を小文字で返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>lower(COMPOSER) = composer</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text: String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">upper</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された文字列を大文字で返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>upper(composer) = COMPOSER</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text: String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">capitalize</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">文字列内の各単語の先頭を大文字にします。さらに、単語間のアンダースコアを削除し、先頭が大文字の単語の前にスペースを挿入します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>capitalize(name) = Name</code><br></p>
<p class="tableblock"><code>capitalize(firstName) = First Name</code><br></p>
<p class="tableblock"><code>capitalize(customer_first_name) = Customer First Name</code><br></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text: String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">trim</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">文字列の先頭と末尾に空白スペースがあれば、それを削除します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>trim(&lt;long example text&gt;) = this example long text</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text: String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">first</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">文字列の先頭からの指定文字数の文字を返します。この数が文字列内の文字数以上の場合、この関数では文字列全体を返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>first(Hello Composer!, 5) = Hello</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text: String<br></p>
<p class="tableblock">numCharacters: Number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">last (最後)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">テキスト文字列の末尾からの指定文字数の文字を返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>last(Hello Composer!, 9) = Composer!</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text: String<br></p>
<p class="tableblock">numCharacters: Number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">substitute</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リテラル検索文字列に一致するすべてのサブ文字列を指定された置換文字列に置き換えます。置換は、文字列の先頭から末尾に向かって行われます。たとえば、文字列 ​<code>aaa</code>​ 内の ​<code>aa</code>​ を ​<code>b</code>​ に置き換えた結果は ​<code>ab</code>​ ではなく ​<code>ba</code>​ です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>substitute(Composer, o, O) = COmpOser</code><br></p>
<p class="tableblock"><code>substitute(Composer, a, Example) = Composer</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text: String<br></p>
<p class="tableblock">target: String<br></p>
<p class="tableblock">replacement: String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fromStringToBoolean</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">文字列入力値をブール値に変換します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>fromStringToBoolean(true) = true</code><br></p>
<p class="tableblock"><code>fromStringToBoolean(FALSE) = false</code><br></p>
<p class="tableblock"><code>fromStringToBoolean(TrUe) = true</code><br></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text: String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fromStringToDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">文字列入力値を日付値に変換します。形式とロケールを受け入れます。形式パラメーターは、入力文字列の形式を表します。<br></p>
<p class="tableblock">デフォルトの形式は ​<code>uuuu-MM-dd</code>​ で、デフォルトのロケールは en-US です。ただし、これらのデフォルトは変更できます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>fromStringToDate(2021-03-15, uuuu-MM-dd, en-US) = 2021-03-15</code><br></p>
<p class="tableblock"><code>fromStringToDate(2021/15/03, uuuu/dd/MM, en-US) = 2021-03-15</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Format (形式): 形式パラメーターは、入力文字列の形式を表します。このパラメーターでは、ISO-8601 に基づいた Java 文字パターンを受け入れます。​<code>2011-12-03</code>​ などの日付値の形式は ​<code>uuuu-MM-dd</code>​ となります。<br></p>
<p class="tableblock">Locale (ロケール): 使用する省略可能な ISO 3166 国コード (​<code>en-US</code>​、​<code>AR</code>​、​<code>ES</code>​ など)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text: String<br></p>
<p class="tableblock">format: String<br></p>
<p class="tableblock">locale: String<br></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fromStringToDateTime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">文字列入力値を日時値に変換します。
形式とロケールを受け入れます。形式パラメーターは、入力文字列の形式を表します。
デフォルトの形式は ​<code>uuuu-MM-dd’T’HH:mm:ssz</code>​ で、デフォルトのロケールは en-US です。ただし、これらのデフォルトは変更できます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>fromStringToDateTime(2021-03-15T23:57:59Z,uuuu-MM-dd’T’HH:mm:ssz,US) =  2021-03-15T23:57:59Z</code><br></p>
<p class="tableblock"><code>fromStringToDateTime(2021-03-15 23:57:59Z,uuuu-MM-dd HH:mm:ssz,en-US) = 2021-03-15T23:57:59Z</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Format (形式): 形式パラメーターは、入力文字列の形式を表します。このパラメーターでは、ISO-8601 に基づいた Java 文字パターンを受け入れます。​<code>2011-12-03T10:15:30.000000+01:00</code>​ などの日時値の形式は ​<code>uuuu-MM-dd HH:mm:ssz</code>​ となります。<br></p>
<p class="tableblock">Locale (ロケール): 使用する省略可能な ISO 3166 国コード (​<code>en-US</code>​、​<code>AR</code>​、​<code>ES</code>​ など)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text: String<br></p>
<p class="tableblock">format: String<br>
locale: String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fromStringToNumber</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">文字列入力値を数値に変換します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>fromStringToNumber(1) = 1</code><br></p>
<p class="tableblock"><code>fromStringToNumber(0.05) = 0.05</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text: String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">emptyString</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">空の文字列を返します。<br></p>
<p class="tableblock">emptyString 関数は、他の関数への入力パラメーターとしての使用など、空の文字列が必要な場合に使用できます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>-</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>-</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">substring</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された ​<code>from</code>​ インデックスの文字から ​<code>until</code>​ インデックスの前の最後の文字までのサブ文字列を返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>substring(Hello Composer, 6, 14) = Composer</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text: String
from: Number
until: Number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
</tbody>
</table>

`string`​ 項目では、演算子リストから選択した ​`number`​ 式を使用できます。ただし、式は括弧で囲む必要があります。たとえば、演算子リストから ​`+`​ が選択されている場合、​`abc(9+9)`​ を入力できます。この文字列は ​`abc18`​ として表示されます。

## [](#数値関数)数値関数

**カスタム式エディター**​では、演算子リストから選択された数学演算子 (+、-、\*、または /) は、文字列として入力および解決された演算子とは異なります。たとえば、エントリ ​`9+9`​ は ​`18`​ ではなく文字列とみなされます。算術演算子を使用するには、演算子リストから選択するか、Enter キー、Tab キー、またはマウスと先行入力を使用して選択します。

**カスタム式エディター**​は、次の ​`number`​ 数式と演算子をサポートしています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">関数名</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
<th class="tableblock halign-left valign-top">パラメーター定義</th>
<th class="tableblock halign-left valign-top">入力データ型パラメーター</th>
<th class="tableblock halign-left valign-top">出力データ型</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">round</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">数値を最も近い整数に丸めます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>round(1.2) = 1</code><br></p>
<p class="tableblock"><code>round(4.6) = 5</code><br></p>
<p class="tableblock"><code>round(3.5) = 4</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">number: Number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ceil</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">数値を最も近い整数に切り上げます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ceil(1.2) = 2</code><br></p>
<p class="tableblock"><code>ceil(3) = 3</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">number: Number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">floor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">数値を最も近い整数に切り捨てます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>floor(2.2) = 2</code><br></p>
<p class="tableblock"><code>floor(3) = 3</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">number: Number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">数値の絶対値を返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>abs(-3.4) = 3.4</code><br></p>
<p class="tableblock"><code>abs(2) = 2</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">number: Number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fromNumberToString</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">数値 (整数または小数) を文字列値に変換します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>fromNumberToString(1) = 1</code><br></p>
<p class="tableblock"><code>fromNumberToString(0.05) = 0.05</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">number: Number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fromNumberToDateTime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">数値入力値を日時値に変換します。ミリ秒または秒を単位として使用します。デフォルト単位は秒です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>fromDateTimeToNumber(1443743879, seconds) = 2015-10-01T23:57:59Z</code><br></p>
<p class="tableblock"><code>fromDateTimeToNumber(1443743879000, milliseconds) = 2015-10-01T23:57:59Z</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unit (単位): 変換に使用する時間の単位: 「milliseconds (ミリ秒)」または「seconds (秒)」。デフォルト単位は「seconds (秒)」です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">unit: String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
</tr>
</tbody>
</table>

## [](#日付関数)日付関数

**カスタム式エディター**​で、​`date`​ および ​`dateTime`​ データピルは入力としてのみ使用できます。日付を手動で入力することはできません。

**カスタム式エディター**​は、次の ​`date`​ および ​`dateTime`​ 数式と演算子をサポートしています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">関数名</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
<th class="tableblock halign-left valign-top">パラメーター定義</th>
<th class="tableblock halign-left valign-top">入力データ型パラメーター</th>
<th class="tableblock halign-left valign-top">出力データ型</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">today</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">今日の日付を日付種別として返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>today() = 2021-03-15</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">now</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">現在の日付と時刻で日時値を返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>now() = 2021-03-15T18:23:20</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">addDays</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された日数を増分または減分した日付値を作成して返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>addDays(today(), 3) = 2021-03-18</code><br></p>
<p class="tableblock"><code>addDays(2021-03-15, -4) = 2021-03-11</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">date: Date<br></p>
<p class="tableblock">numDays: number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">addDays</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された日数を増分または減分した日時値を作成して返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>addDays(now(), 3) = 2021-03-18T18:23:20</code><br></p>
<p class="tableblock"><code>addDays(2021-03-15T18:23:20, 3) = 2021-03-18T18:23:20</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dateTime: DateTime<br></p>
<p class="tableblock">numDays: number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">addMonths</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された月数を増分または減分した日付値を作成して返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>addMonths(today(), 3) = 2021-06-15</code><br></p>
<p class="tableblock"><code>addMonths(2021-03-15, -4) = 2020-12-15</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">date: Date<br></p>
<p class="tableblock">numMonths: number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">addMonths</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された月数を増分または減分した日時値を作成して返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>addMonths(now(), 3) = 2021-06-15T18:23:20</code><br></p>
<p class="tableblock"><code>addMonths(2021-03-15T18:23:20, -4) = 2020-12-15T18:23:20</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dateTime: DateTime<br></p>
<p class="tableblock">numMonths: number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">addYears</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された年数を増分または減分した日付値を作成して返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>addYears(today(), 1) = 2022-03-15</code><br></p>
<p class="tableblock"><code>addYears(2021-03-15, -1) = 2020-03-15</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">date: Date<br></p>
<p class="tableblock">numYears: number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">addYears</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された年数を増分または減分した日時値を作成して返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>addYears(now(), 3) = 2024-03-15T18:23:20</code><br></p>
<p class="tableblock"><code>addYears(2021-03-15T18:23:20, -1) = 2020-03-15T18:23:20</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dateTime: DateTime<br></p>
<p class="tableblock">numYears: number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">addHours</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された時間数を増分または減分した日時値を作成して返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>addHours(now(), 1) = 2021-03-15T23:23:20</code><br></p>
<p class="tableblock"><code>addHours(2021-03-15T22:23:20, 3) = 2021-03-16T01:23:20</code><br></p>
<p class="tableblock"><code>addHours(2021-03-15T22:23:20, -4) = 2021-03-15T18:23:20</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dateTime: DateTime<br></p>
<p class="tableblock">numHours: number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">addMinutes</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された分数を増分または減分した日時値を作成して返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>addMinutes(now(), 5) = 2021-03-15T18:33:20</code><br></p>
<p class="tableblock"><code>addMinutes(2021-03-15T23:45:00,15) = 2021-03-16T00:00:00</code><br></p>
<p class="tableblock"><code>addMinutes(2021-03-15T18:23:20, -30) = 2021-03-15T17:53:20</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dateTime: DateTime<br></p>
<p class="tableblock">numMinutes: number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">addSeconds</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された秒数を増分または減分した日時値を作成して返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>addSeconds(now(), 30) = 2021-03-15T18:23:50</code><br></p>
<p class="tableblock"><code>addSeconds(2021-03-15T23:45:00,15) = 2021-03-15T23:45:30</code><br></p>
<p class="tableblock"><code>addSeconds(2021-03-15T18:23:20, -30) = 2021-03-15T18:22:50</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dateTime: DateTime<br></p>
<p class="tableblock">numSeconds: number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">beginningOfHour</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力内の時刻値を指定された時間の開始に変更する新しい日時値を返します。入力内の分および秒は 00:00 に変更されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>beginningOfHour(2021-03-15T18:23:20) = 2021-03-15T18:00:00</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dateTime: DateTime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">beginningOfDay</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力内の時刻値を指定された日の開始に変更する新しい日時値を返します。入力内の時間、分、秒は 00:00:00 に変更されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>beginningOfDay(2021-03-15T18:23:20) = 2021-03-15T00:00:00</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dateTime: DateTime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">beginningOfWeek</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力の日の値を指定された週の初日の開始に変更する新しい日付値を返します。この関数では、日曜日を週の初日として扱います。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>beginningOfWeek(2021-03-15) = 2021-03-14</code><br></p>
<p class="tableblock"><code>beginningOfWeek(today()) = 2021-03-14</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">date: Date</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">beginningOfWeek</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力の日の値と時刻値を指定された週の初日の開始に変更する新しい日時値を返します。この関数では、日曜日を週の初日として扱います。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>beginningOfWeek(2021-03-15T18:23:20) = 2021-03-14T00:00:00</code><br></p>
<p class="tableblock"><code>beginningOfWeek(now()) = 2021-03-14T00:00:00</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dateTime: DateTime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">beginningOfMonth</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力の日の値を指定された月の初日に変更する新しい日付値を返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>beginningOfMonth(2021-11-15) = 2021-11-01</code><br></p>
<p class="tableblock"><code>beginningOfMonth(today()) = 2021-03-01</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">date: Date</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">beginningOfMonth</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力の日の値を指定された月の初日に変更する新しい日時値を返します。入力内の日時は ​<code>01T00:00:00</code>​ に変更されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>beginningOfMonth(2021-03-15T18:23:20) = 2021-03-01T00:00:00</code><br></p>
<p class="tableblock"><code>beginningOfMonth(now()) = 2021-03-01T00:00:00</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dateTime: DateTime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">beginningOfYear</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力の日の値を指定された年の初日に変更する新しい日付値を返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>beginningOfYear(2021-11-15) = 2021-01-01</code><br></p>
<p class="tableblock"><code>beginningOfYear(today()) = 2021-01-01</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">date: Date</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">beginningOfYear</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力の月と日の値を指定された年の初日に変更する新しい日時値を返します。時刻値も ​<code>00:00:00</code>​ に設定します。入力内の月、日、時刻は ​<code>01-01T00:00:00</code>​ に変更されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>beginningOfYear(2021-03-15T18:23:20) = 2021-01-01T00:00:00</code><br></p>
<p class="tableblock"><code>beginningOfYear(now()) = 2021-01-01T00:00:00</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dateTime: DateTime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">daysBetween</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 つの日付間の日数を返します。終了日の値が開始日の値よりも前の場合、この 2 つの日付間の日数に等しい負数が返されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>daysBetween(2020-03-15, 2021-03-15) = 365</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">from: Date<br></p>
<p class="tableblock">to: Date</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">daysBetween</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 つの日時値間の日数を返します。終了日の値が開始日の値よりも前の場合、この 2 つの日時値間の日数に等しい負数が返されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>daysBetween(2020-03-15T18:23:20, 2021-03-15T02:23:20) = 365</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">from: DateTime<br></p>
<p class="tableblock">to: DateTime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">month</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">日付入力の月の数値を返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>month(2021-03-15) = 3</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">date: Date</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">month</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">日時入力の月の数値を返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>month(2021-03-15T18:23:20) = 3</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dateTime: DateTime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">year</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">日付入力の年の数値を返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>year(2021-03-15) = 2021</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">date: Date</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">year</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">日時入力の年の数値を返します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>year(2021-03-15T18:23:20) = 2021</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dateTime: DateTime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fromDateToString</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">日付入力値を文字列値に変換します。形式とロケールを受け入れます。形式パラメーターは、出力文字列の必須形式を表します。デフォルトの形式は ​<code>uuuu-MM-dd</code>​ で、デフォルトのロケールは en-US です。ただし、これらのデフォルトは変更できます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>fromDateToString(2021-03-15, uuuu-dd-MM, en-US) = 2021-15-03</code><br></p>
<p class="tableblock"><code>fromDateToString(2021-03-15, uuuu/MM/dd, en-US) = 2021/03/15</code><br></p>
<p class="tableblock"><code>fromDateToString(2021-03-15, eeee, dd MMMM, ES) = lunes, 15 marzo</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Format (形式): 日付で使用する ISO-8601 形式。出力文字列の目的の形式を表します。たとえば、このパラメーターでは Java 8 の java.time.format に基づいた文字パターンを受け入れます。デフォルト形式は ​<code>uuuu-MM-dd</code>​ です。<br></p>
<p class="tableblock">Locale (ロケール): 使用する省略可能な ISO 3166 国コード (​<code>en-US</code>​、​<code>AR</code>​、​<code>ES</code>​ など)。​<code>eeee</code>​ や ​<code>MMMM</code>​ などの翻訳可能な形式を渡すと、ロケール (​<code>ES</code>​ など) は対応する数値をローカライズ済みの文字列に変換します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">date: Date<br></p>
<p class="tableblock">format: String<br></p>
<p class="tableblock">locale: String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fromDateTimeToString</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">日時入力値を文字列値に変換します。形式とロケールを受け入れます。形式パラメーターは、出力文字列の目的の形式を表します。デフォルトの形式は ​<code>uuuu-MM-dd’T’HH:mm:ssz</code>​ で、デフォルトのロケールは en-US です。ただし、これらのデフォルトは変更できます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>fromDateTimeToString(2021-03-15T23:57:59Z, uuuu-MM-dd’T’HH:mm:ssz, en-US) = 2021-03-15T23:57:59Z</code><br></p>
<p class="tableblock"><code>fromDateTimeToString(2021-03-15T23:57:59Z, MMMM dd, ES) = marzo 15</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Format (形式): 日時で使用する ISO-8601 形式。出力文字列の目的の形式を表します。たとえば、このパラメーターでは Java 8 の java.time.format に基づいた文字パターンを受け入れます。デフォルト形式は ​<code>uuuu-MM-dd’T’HH:mm:ssz</code>​ です。
<br></p>
<p class="tableblock">Locale (ロケール): 使用する省略可能な ISO 3166 国コード (​<code>en-US</code>​、​<code>AR</code>​、​<code>ES</code>​ など)。​<code>eeee</code>​ や ​<code>MMMM</code>​ などの翻訳可能な形式を渡すと、ロケール (​<code>ES</code>​ など) は対応する数値をローカライズ済みの文字列に変換します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dateTime: DateTime<br></p>
<p class="tableblock">format: String<br></p>
<p class="tableblock">locale: String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fromDateTimeToNumber</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">日時入力値を数値に変換します。数値は、選択した単位に応じてミリ秒または秒になります。デフォルト単位は秒です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>fromDateTimeToNumber(2015-10-01T23:57:59Z, seconds) = 1443743879</code><br></p>
<p class="tableblock"><code>fromDateTimeToNumber(2015-10-01T23:57:59Z, milliseconds) = 1443743879000</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unit (単位): 変換に使用する時間の単位: 「milliseconds (ミリ秒)」または「seconds (秒)」。デフォルト単位は「seconds (秒)」です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dateTime: DateTime<br></p>
<p class="tableblock">unit: String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fromDateToDateTime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">日付入力値を日時に変換します。これは、時刻の追加によって行われます。デフォルトの時刻は T00:00:00Z です。すべての手動入力は UTC で解釈されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>fromDateToDateTime(2021-03-15, T00:00:00Z) = 2021-03-15T00:00:00Z</code><br></p>
<p class="tableblock"><code>fromDateToDateTime(2021-03-15, T23:57:59Z) = 2021-03-15T23:57:59Z</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">date: Date<br></p>
<p class="tableblock">time: String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
</tr>
</tbody>
</table>

## [](#list-functions)List Functions

**カスタム式エディター**​は、次の ​`List`​ 数式と演算子をサポートしています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">関数名</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
<th class="tableblock halign-left valign-top">パラメーター定義</th>
<th class="tableblock halign-left valign-top">入力データ型パラメーター</th>
<th class="tableblock halign-left valign-top">出力データ型</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">joinBy</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リストを 1 つの文字列値にマージし、指定された文字列をリストの各項目間の区切り文字として使用します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>joinBy([a, b, c], ,] = a, b, c</code>​</p>
<p class="tableblock"><code>joinBy([Hello, Composer] , - ) = Hello-Composer</code>​</p>
<p class="tableblock"><code>joinBy([Mr, Max, Mule], emptyString()) = MrMaxMule</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リスト区切り文字</p>
<p class="tableblock"><code>List</code>​ データピル、リストを返す関数 (​<code>splitBy</code>​ など)、または [ ] を関数のパラメーターとして手動で作成するリストを使用できます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リスト: List&lt;String&gt;</p>
<p class="tableblock">区切り文字: String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">splitBy</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力文字列の一部に一致する区切り文字列に基づいて、文字列を文字列のリストに分割します。</p>
<p class="tableblock">これにより、一致する文字列は、返されるリストから除外されます。区切り文字には、入力内の任意の文字を一致させることができます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>splitBy(Hello-Composer, -) = [Hello, Composer]</code>​</p>
<p class="tableblock"><code>splitBy(192.88.99.0, .) = [192, 88, 99, 0]</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">テキスト区切り文字</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text: String</p>
<p class="tableblock">区切り文字: String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">List&lt;String&gt;</p></td>
</tr>
</tbody>
</table>

## [](#data-types)データ型

コンポーザー項目が値として受け入れることができる値は、​_データ型_​です。コンポーザーでは、次のデータ型を使用できます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">データ型</th>
<th class="tableblock halign-left valign-top">定義</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>true</code>​ または ​<code>false</code>​ に評価されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">年、月、日を ​<code>yyyy-MM-dd</code>​ として保存します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">グリニッジ標準時 (GMT) を基準としたタイムゾーン内の日時を保存します。タイムゾーンには、時刻値に記号 ​<code>+</code>​ を含めるか、日付値に ​<code>-</code>​ 記号を含める必要があります。たとえば、マカオのタイムゾーンでの 2019 年 6 月 1 日午後 12 時 30 分は ​<code>2019-06-01T12:30:00+08:00</code>​ として表されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">List&lt;Object&gt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Get Records (レコードの取得)]</strong>​ アクションの出力など、オブジェクトのリストを返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">List&lt;Primitive&gt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プリミティブデータ型が含まれるリストを返します。使用できる項目のデータ型は、​<code>[Boolean (ブール)]</code>​、​<code>[Date (日付)]</code>​、​<code>[DateTime (日時)]</code>​、​<code>[Integer (整数)]</code>​、​<code>[Number (数値)]</code>​、​<code>[String (文字列)]</code>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.40129846432481707e-45 ～ 3.40282346638528860e+38 の範囲の浮動小数点数または整数のいずれかを保存します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">他のデータ型をプロパティ (​<code>boolean</code>​、​<code>date</code>​、​<code>number</code>​ など) として含めることができる複合データ型を指します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">テキスト、​<code>number</code>​ データ型ではない数値、または両方の組み合わせ (​<code>94u0sfjlk*(f!</code>​lkkjd​<code>, `​18005555555​</code>, or <code>​Fred</code> など) を保存します。</p></td>
</tr>
</tbody>
</table>

## [](#カスタム式エディターにアクセスする)カスタム式エディターにアクセスする

**カスタム式エディター**​にアクセスする手順は、次のとおりです。

1. **\[Composer Flows (コンポーザーフロー)\]**​ タブから、フローを開きます。
2. **\[編集\]**​ をクリックします。
3. アクション項目、クエリビルダーの値、または ​**\[If/Else Block (If/Else ブロック)\]**​ コントロールの値で、ドロップダウンメニューから ​**\[Custom Expression fx (カスタム式 fx)\]**​ を選択します。  
    **カスタム式エディター**​が表示されます。

## [](#add-custom-expression-to-an-action)アクションにカスタム式を追加する

カスタム式を追加するときは、​**\[Custom Expression Editor (カスタム式エディター)\]**​ ウィンドウの要素の上にカーソルを置き、役立つ提案やアプリケーション内サポートを含むコンテキストポップオーバーをトリガーします。

アクションにカスタム式を追加する手順は、次のとおりです。

1. **カスタム式エディター**​の左ペインで、次のいずれかのタブをクリックします。
    
    1. **Function (関数)**​: 関数を表示または検索
    2. **Data (データ)**​: 項目またはデータピルを表示または検索
    3. **Operator (演算子)**​: 演算子を表示または検索
2. 左ペインから、カスタム式の使用可能な関数、項目、データピル、または演算子を選択します。  
    右ペインの ​**\[<項目名>\]**​ ボックスに選択内容が表示されます。カスタム式の構文は自動的に検証されます。
3. **\[<項目名>\]**​ ボックスの式を別の項目で再利用する場合は、それをコピーします。
4. カスタム式を作成して検証したら、​**\[Apply (適用)\]**​ をクリックします。
5. **\[Save (保存)\]**​ をクリックします。  
    カスタム式が項目に追加されます。

## [](#カスタム式を編集する)カスタム式を編集する

アクション内の既存のカスタム式を編集する手順は、次のとおりです。

1. **\[Composer Flows (コンポーザーフロー)\]**​ タブから、フローを開きます。
2. **\[Edit (編集)\]**​ をクリックします。
3. カスタム式を含むアクション項目で、鉛筆アイコンをクリックします。  
    **カスタム式エディター**​が表示されます。
4. **カスタム式エディター**​の右ペインにある ​**\[<項目名>\]**​ ボックスで、既存のカスタム式を選択して削除するか、左ペインから項目を追加する場所にカーソルを置きます。
5. 左ペインで、使用可能な関数、項目、データピル、または演算子から選択します。  
    右ペインの ​**\[<項目名>\]**​ ボックスに選択内容が表示されます。編集したカスタム式の構文は自動的に検証されます。
6. カスタム式を編集して検証したら、​**\[Apply (適用)\]**​ をクリックします。
7. **\[Save (保存)\]**​ をクリックします。  
    カスタム式が編集されました。

## [](#カスタム式を削除する)カスタム式を削除する

アクション内の既存のカスタム式を削除する手順は、次のとおりです。

1. **\[Composer Flows (コンポーザーフロー)\]**​ タブから、フローを開きます。
2. **\[Edit (編集)\]**​ をクリックします。
3. カスタム式を含むアクション項目で、\[X\] アイコンをクリックします。  
    カスタム式が項目から削除されます。
4. 実装でこの項目に値を含める必要がある場合は、新しいカスタム式を追加するか、ドロップダウンメニューから値を選択します。
5. **\[Flow Details (フローの詳細)\]**​ ページで、​**\[Save (保存)\]**​ をクリックします。  
    カスタム式が削除されます。環境でカスタム式項目に値が必要な場合は、追加または選択内容が保存されます。

include:composer::\_partials/see-also.adoc\[\]