---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8b4f308029d72ca4da35d634050d9617b0a958b9fba81fa76736e7d80ef0f2c3
title: Timer (dw::util::Timer)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-timer.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-timer
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e4e765fc07d28a0bba272cb4c5c02821e919e1244df5b44ffdfa0b310d820430
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# Timer (dw::util::Timer)

このユーティリティモジュールには、時間を測定するための関数が含まれています。

このモジュールを使用するには、DataWeave コードにインポートする必要があります。その方法として、たとえば、行 ​`import * from dw::util::Timer`​ を DataWeave スクリプトの ヘッダーに追加します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.8/dw-timer-functions-currentmilliseconds" class="xref page">currentMilliseconds</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">現在の時刻をミリ秒単位で返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.8/dw-timer-functions-duration" class="xref page">duration</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力関数を実行し、その関数の実行時間 (ミリ秒) と結果を含むオブジェクトを返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.8/dw-timer-functions-time" class="xref page">time</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力関数を実行し、その関数の実行の開始時刻と終了時刻が含まれる ​<code>TimeMeasurement</code>​ オブジェクトと関数の結果を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.8/dw-timer-functions-tomilliseconds" class="xref page">toMilliseconds</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された日時のミリ秒での表現を返します。</p></td>
</tr>
</tbody>
</table>

## [](#型)型

- [Timer の型](https://docs.mulesoft.com/jp/dataweave/2.8/dw-timer-types)