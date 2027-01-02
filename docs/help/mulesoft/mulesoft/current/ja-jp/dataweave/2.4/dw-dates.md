---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 31c99ca2dd7f0e43eb37d9d8715ec6e4d183d45873f8abcc79720c885d33b687
title: Dates (dw::core::Dates)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-dates.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a5a0b9dfbf0d6439e034e202b877a26e1925814422b9deef909b68a053ca4525
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# Dates (dw::core::Dates)

このモジュールには、日付を作成して操作するための関数が含まれます。

このモジュールを使用するには、DataWeave コードにインポートする必要があります。その方法として、たとえば、行 ​`import * from dw::core::Dates`​ を DataWeave スクリプトの ヘッダーに追加します。

_DataWeave バージョン 2.4.0 で導入されました。_​

## [](#関数)関数

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-atbeginningofday" class="xref page">atBeginningOfDay</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>入力内の ​<code>Time</code>​ 値を指定された​<em>日</em>​の開始に変更する新しい ​<code>DateTime</code>​ 値を返します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-atbeginningofhour" class="xref page">atBeginningOfHour</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>入力内の ​<code>Time</code>​ 値を指定された​<em>時間</em>​の開始に変更する新しい ​<code>DateTime</code>​ 値を返します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-atbeginningofmonth" class="xref page">atBeginningOfMonth</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>入力の ​<code>Day</code>​ 値を指定された​<em>月</em>​の初日に変更する新しい ​<code>DateTime</code>​ 値を返します。​<code>Time</code>​ 値も ​<code>00:00:00</code>​ に設定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-atbeginningofweek" class="xref page">atBeginningOfWeek</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>入力の ​<code>Day</code>​ 値と ​<code>Time</code>​ 値を指定された​<em>週</em>​の初日の開始に変更する新しい ​<code>DateTime</code>​ 値を返します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-atbeginningofyear" class="xref page">atBeginningOfYear</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>DateTime</code>​ 値を入力として取得し、入力内で指定された​<em>年</em>​の初日の ​<code>DateTime</code>​ 値を返します。​<code>Time</code>​ 値も ​<code>00:00:00</code>​ に設定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-date" class="xref page">date</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>year</code>​ 項目、​<code>month</code>​ 項目、​<code>day</code>​ 項目について指定された値から ​<code>Date</code>​ 値を作成します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-datetime" class="xref page">dateTime</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>year</code>​ 項目、​<code>month</code>​ 項目、​<code>day</code>​ 項目、​<code>hour</code>​ 項目、​<code>minutes</code>​ 項目、​<code>seconds</code>​ 項目、​<code>timezone</code>​ 項目について指定された値から ​<code>DateTime</code>​ 値を作成します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-localdatetime" class="xref page">localDateTime</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>year</code>​ 項目、​<code>month</code>​ 項目、​<code>day</code>​ 項目、​<code>hour</code>​ 項目、​<code>minutes</code>​ 項目、​<code>seconds</code>​ 項目について指定された値から ​<code>LocalDateTime</code>​ 値を作成します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-localtime" class="xref page">localTime</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>hour</code>​ 項目、​<code>minutes</code>​ 項目、​<code>seconds</code>​ 項目について指定された値から ​<code>LocalTime</code>​ 値を作成します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-time" class="xref page">time</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>hour</code>​ 項目、​<code>minutes</code>​ 項目、​<code>seconds</code>​ 項目、​<code>timezone</code>​ 項目について指定された値から ​<code>Time</code>​ 値を作成します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-today" class="xref page">today</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>今日の日付を ​<code>Date</code>​ 型として返します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-tomorrow" class="xref page">tomorrow</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>明日の日付を ​<code>Date</code>​ 型として返します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-yesterday" class="xref page">yesterday</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>昨日の日付を ​<code>Date</code>​ 型として返します。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#型)型

- [Dates 型](https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-types)