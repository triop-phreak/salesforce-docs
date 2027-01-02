---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 438856ef6a282fc0fecd72414a2cb0d9e10985c0739c4c31bff192e0dd167440
title: Dates 型 (dw::core::Dates)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-dates-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8106e4510059680d97c835a949bec32fb7e00397db43a6f5a3dc771d04c95cfa
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# Dates 型 (dw::core::Dates)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">DateFactory</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>type DateFactory = { day: Number, month: Number, year: Number }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>選択可能な ​<code>day</code>​ キー、​<code>month</code>​ キー、​<code>year</code>​ キー、および対応する ​<code>Number</code>​ 値が含まれる型 (​<code>{day: 21, month: 1, year: 2021}</code>​ など)。
項目は ​<code>Number</code>​ 値を受け入れます。  ​<code>0</code>​ が前に付加された数値 (​<code>01</code>​ など) は無効です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTimeFactory</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>type DateTimeFactory = DateFactory &amp; LocalTimeFactory &amp; Zoned</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>DateFactory</code>​ 型、​<code>LocalTimeFactory</code>​ 型、​<code>Zoned</code>​ 型を組み合わせた型。たとえば、​<code>{day: 21, month: 1, year: 2021, hour: 8, minutes: 31, seconds: 55, timeZone : |-03:00|} as DateTimeFactory</code>​ は有効な ​<code>DateTimeFactory</code>​ 値です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">LocalDateTimeFactory</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>type LocalDateTimeFactory = DateFactory &amp; LocalTimeFactory</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>DateFactory</code>​ 型と ​<code>LocalTimeFactory</code>​ 型を組み合わせた型。たとえば、​<code>{day: 21, month: 1, year: 2021, hour: 8, minutes: 31, seconds: 55, timeZone : |-03:00|} as LocalDateTimeFactory</code>​ は有効な ​<code>LocalDateTimeFactory</code>​ 値です。​<code>timeZone</code>​ 項目は省略可能です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">LocalTimeFactory</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>type LocalTimeFactory = { hour: Number, minutes: Number, seconds: Number }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>選択可能な ​<code>hour</code>​ キー、​<code>minutes</code>​ キー、​<code>seconds</code>​ キー、および対応する ​<code>Number</code>​ 値が含まれる型 (​<code>{hour: 8, minutes: 31, seconds: 55}</code>​ など)。
項目は任意の ​<code>Number</code>​ 値を受け入れます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TimeFactory</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>type TimeFactory = LocalTimeFactory &amp; Zoned</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>LocalTimeFactory</code>​ 型と ​<code>Zoned</code>​ 型を組み合わせた型。たとえば、​<code>{hour: 8, minutes: 31, seconds: 55, timeZone : |-03:00|} as TimeFactory</code>​ は有効な ​<code>TimeFactory</code>​ 値です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Zoned (ゾーン)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>type Zoned = { timeZone: TimeZone }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>選択可能な ​<code>timeZone</code>​ キーと ​<code>TimeZone</code>​ 値が含まれる型 (​<code>{ timezone : |-03:00|}</code>​ など)。</p>
</div></div></td>
</tr>
</tbody>
</table>