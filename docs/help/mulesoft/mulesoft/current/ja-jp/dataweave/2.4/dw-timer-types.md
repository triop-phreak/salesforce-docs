---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a7b0ad5c2c7edbfa66957b11c5fcd797b8289004211f90ddc66e2459b7bd2715
title: Timer 型 (dw::util::Timer)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-timer-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-timer-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 46c74900eeda313b5a1d18349ffb9901753e76735eb7af565242690f3f5e38b8
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# Timer 型 (dw::util::Timer)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">DurationMeasurement</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>type DurationMeasurement = { time: Number, result: T }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>関数コールの実行時間と結果が含まれる戻り値のデータ型。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TimeMeasurement</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>type TimeMeasurement = { start: DateTime, result: T, end: DateTime }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>関数コールの開始時刻、終了時刻、結果が含まれる戻り値のデータ型。</p>
</div></div></td>
</tr>
</tbody>
</table>