---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5ecc3c5f636d4bdf8b0ef68d3f4523d81468bf72f6ab0a1fe5a29ea3348a0fa1
title: Timer 型 (dw::util::Timer)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-timer-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-timer-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d248819914c160e87f10640035f16cff2d6829c940df36bc9ea550169471e8a5
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# Timer 型 (dw::util::Timer)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type DurationMeasurement = { time: Number, result: T }</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関数コールの実行時間と結果が含まれる戻り値のデータ型。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TimeMeasurement</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type TimeMeasurement = { start: DateTime, result: T, end: DateTime }</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関数コールの開始時刻、終了時刻、結果が含まれる戻り値のデータ型。</p></td>
</tr>
</tbody>
</table>