---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 680696d6e297398f3b64ee7c44439542aee5b35bba3c030d7370fbd226b87524
title: ceil
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-core-functions-ceil.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-core-functions-ceil
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a8e2ac49ee193d095acd56e75ce6bf6e592853b877a0f749bdb4b3ea1881bfef
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# ceil

## [](#ceil1)ceil(Number): Number

数値を最も近い整数に切り上げます。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>number</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">丸める数値。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、数値を最も近い整数に丸めます。​`2.1`​ は ​`3`​ に丸められています。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---

[ ceil(1.5), ceil(2.1), ceil(3) ]
```

#### [](#出力)出力

```JSON
[ 2, 3, 3 ]
```