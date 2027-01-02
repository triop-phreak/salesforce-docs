---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1489c672447ce4f9f926184f29bbf87672ccff333176e7565e9c2e54a3e6bafb
title: lower
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-core-functions-lower.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-core-functions-lower
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e2035ce12125aa82414d74de458899f6ab475cd5e85a42cb208404a5fc9c994a
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# lower

## [](#lower1)lower(text: String): String

指定された文字列を小文字で返します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>text</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、大文字を小文字に変換します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---
{ "name" : lower("MULESOFT") }
```

#### [](#出力)出力

```JSON
{ "name": "mulesoft" }
```

## [](#lower2)lower(value: Null): Null

`lower`​ を ​`null`​ 値に使用できるようにするヘルパー関数。