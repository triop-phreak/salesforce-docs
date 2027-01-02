---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b2093d2884492f8ba93ded06519ec0e689cc12316a96da7f305a4543d132f9f8
title: sum
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-core-functions-sum.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-core-functions-sum
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 464a6003de1e600473662704fce8b3c23869de9e74f9021d9cf45c111819ef3e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# sum

## [](#sum1)sum(@StreamCapable values: Array<Number>): Number

配列内の数値の合計を返します。

配列が空の場合は ​`0`​ を返し、配列内に数値以外の値がある場合はエラーになります。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>values</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">数値の入力配列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、入力配列内の値の合計を返します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---
sum([1, 2, 3])
```

#### [](#出力)出力

```JSON
6
```