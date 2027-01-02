---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 69f3f4c74ad1a90dcb6630725fe7616eb6d17d14d45b30f05d5ce6f4affef6b2
title: Coercions 型 (dw::util::Coercions)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-coercions-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3ade0743f73894200d3595386b70705734402a99df5c63c7d57af86e5716f505
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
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
<td class="tableblock halign-left valign-top"><p class="tableblock">MillisOrSecs</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>type MillisOrSecs = "milliseconds" | "seconds"</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>単位を ​<code>"milliseconds"</code>​ または ​<code>"seconds"</code>​ に設定するために使用される型。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PeriodUnits</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>type PeriodUnits = "hours" | "minutes" | "seconds" | "milliseconds" | "nanos"</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>Period</code>​ 値の単位を ​<code>"hours"</code>​、​<code>"minutes"</code>​、​<code>"seconds"</code>​、​<code>"milliseconds"</code>​、または ​<code>"nanos"</code>​ に設定するために使用される型。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RoundingMode</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>type RoundingMode = "UP" | "DOWN" | "CEILING" | "FLOOR" | "HALF_UP" | "HALF_DOWN" | "HALF_EVEN"</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>小数値を切り上げまたは切り下げるときに使用される型。</p>
</div></div></td>
</tr>
</tbody>
</table>