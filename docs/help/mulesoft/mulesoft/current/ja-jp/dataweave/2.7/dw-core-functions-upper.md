---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 18c0a144a4274e4d70460dcba1680afab46da323ee8ba721719c5b0ce44db145
title: upper
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.7/dw-core-functions-upper.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.7/dw-core-functions-upper
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ad520f01151075237823da80c6498bd69b06ada7e7c18b8b10aee80d2e8cc39b
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.7"
latest: false
---
# upper

## [](#upper1)upper(text: String): String

指定された文字列を大文字で返します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>text</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">大文字に変換する文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、小文字を大文字に変換します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---
{ "name" : upper("mulesoft") }
```

#### [](#出力)出力

```JSON
{ "name": "MULESOFT" }
```

## [](#upper2)upper(value: Null): Null

`upper`​ を ​`null`​ 値に使用できるようにするヘルパー関数。