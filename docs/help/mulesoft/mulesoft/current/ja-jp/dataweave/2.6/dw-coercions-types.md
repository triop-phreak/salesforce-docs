---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8afe1ba195fa813876d5d5180f94c218048f98f667a245be424759aa5535217f
title: Coercions 型 (dw::util::Coercions)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.6/dw-coercions-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.6/dw-coercions-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bc7292887c0e95d94e99cd8969f11566166e78bcdaf1a08f6a9ad8273fdf1abf
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
# Coercions 型 (dw::util::Coercions)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 33.3333%;">
<col style="width: 50.0001%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">定義</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">フォーマッター</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Formatter = { format?: String, locale?: String }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Dates</code>​ 型と ​<code>Number</code>​ の書式設定に使用される型。
次の項目がサポートされています。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>format</code>​: (省略可能) 日付または時刻で使用する ISO-8601 書式設定。
たとえば、このパラメーターでは Java 8 の ​<code>java.time.format</code>​ に基づいた文字パターンを受け入れます。
​<code>null</code>​ 値はこの値に対して無効です。</p>
</li>
<li>
<p><code>locale</code>​: (省略可能) 使用する ISO 3166 国コード (​<code>US</code>​、​<code>AR</code>​、​<code>ES</code>​ など)。​<code>null</code>​ または欠落値では JVM のデフォルトが使用されます。​<code>eeee</code>​ や ​<code>MMMM</code>​ などの翻訳可能な形式を渡すと、​<code>locale</code>​ (​<code>"ES</code>​ など) は対応する数値をローカライズ済みの文字列に変換します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MillisOrSecs</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type MillisOrSecs = "milliseconds" | "seconds"</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>単位を ​<code>"milliseconds"</code>​ または ​<code>"seconds"</code>​ に設定するために使用される型。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PeriodUnits</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type PeriodUnits = "hours" | "minutes" | "seconds" | "milliseconds" | "nanos"</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Period</code>​ 値の単位を ​<code>"hours"</code>​、​<code>"minutes"</code>​、​<code>"seconds"</code>​、​<code>"milliseconds"</code>​、または ​<code>"nanos"</code>​ に設定するために使用される型。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RoundingMode</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type RoundingMode = "UP" | "DOWN" | "CEILING" | "FLOOR" | "HALF_UP" | "HALF_DOWN" | "HALF_EVEN"</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>小数値を切り上げまたは切り下げるときに使用される型。</p>
</div></div></td>
</tr>
</tbody>
</table>