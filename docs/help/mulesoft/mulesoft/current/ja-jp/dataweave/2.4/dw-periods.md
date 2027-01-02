---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 41a2074482b1dca9c0ebf5283ea5f1be51f3d997a8c1d30c470ad4a662cf58d3
title: Periods (dw::core::Periods)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-periods.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-periods
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e46b1b22531357a930e262d5a32ac8c367db0fb3442aefcc9bfdd1cbc21fb807
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# Periods (dw::core::Periods)

このモジュールには、Period (期間) 値を操作して作成するための関数が含まれています。

このモジュールを使用するには、DataWeave コードにインポートする必要があります。その方法として、たとえば、行 ​`import * from dw::core::Periods`​ を DataWeave スクリプトの ヘッダーに追加します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-periods-functions-between" class="xref page">between</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 つの Date (日付) 値間の年数、月数、日数で構成される Period (期間) (P) 値を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-periods-functions-days" class="xref page">days</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された日数から Period (期間) 値を作成します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-periods-functions-duration" class="xref page">duration</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">日数、時間数、分数、または秒数を表す Period (期間) 値を作成します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-periods-functions-hours" class="xref page">hours</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された時間数から Period (期間) 値を作成します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-periods-functions-minutes" class="xref page">minutes</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された分数から Period (期間) 値を作成します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-periods-functions-months" class="xref page">months</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された月数から Period (期間) 値を作成します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-periods-functions-period" class="xref page">period</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ISO-8601 カレンダーシステムの日付ベースの年数、月数、日数として Period (期間) 値を作成します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-periods-functions-seconds" class="xref page">seconds</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された秒数から Period (期間) 値を作成します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-periods-functions-years" class="xref page">years</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された年数から Period (期間) 値を作成します。</p></td>
</tr>
</tbody>
</table>