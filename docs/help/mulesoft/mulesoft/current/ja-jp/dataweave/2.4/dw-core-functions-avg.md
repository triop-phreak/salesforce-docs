---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1bd21b0223adc0408bdf4078026d01101ef4db3fcd36fbf899a81e02f1f25cdf
title: avg
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-core-functions-avg.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-core-functions-avg
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 075f5cdb82f4261772a7f5aa245979e296ff528324c9560df098f3342c1f87c3
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# avg

## [](#avg1)avg(values: Array<Number>): Number

配列に含まれる数値の平均を返します。

配列が空か、配列に非数値が含まれる場合はエラーになります。

### [](#パラメーター)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>values</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">数値の入力配列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、複数の配列の平均を返します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---
{ a: avg([1, 1000]), b: avg([1, 2, 3]) }
```

#### [](#出力)出力

```JSON
{ "a": 500.5, "b": 2.0 }
```