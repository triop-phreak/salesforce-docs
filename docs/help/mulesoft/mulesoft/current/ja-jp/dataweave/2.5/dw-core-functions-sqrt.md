---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 578d4e7de9a544f0ca88d9bdff05ee1aba53022340a6b7b96e61520016d99cdc
title: sqrt
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dw-core-functions-sqrt.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dw-core-functions-sqrt
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 66d7596291f661c4095c3257f231e8918958e17b19975870296b807919ef9d7b
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# sqrt

## [](#sqrt1)sqrt(number: Number): Number

数値の平方根を返します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>number</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価する数値。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、数値の平方根を返します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---
[ sqrt(4), sqrt(25), sqrt(100) ]
```

#### [](#出力)出力

```JSON
[ 2.0, 5.0, 10.0 ]
```