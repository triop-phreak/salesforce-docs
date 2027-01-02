---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e6a3bc1594cf2dfd4312761095dfd6de42df271f71755aaa4df9048b222ac2e4
title: Coercions 型 (dw::util::Coercions)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dw-coercions-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dw-coercions-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e81f87f93e4c942252b4a31747311646f8e1dbaee014a7dafc140266ec119bbc
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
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