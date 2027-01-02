---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2d7e037bb4224d3898c64e5c198fc28c9df921ac6fe42d2337e6da508a6ccab0
title: namesOf
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-core-functions-namesof.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-core-functions-namesof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7167854861b36e476cfa4c9f81fca772cf0a66d819c491266747046036c43722
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# namesOf

## [](#namesof1)namesOf(Object): Array<String>

特定のオブジェクト内のすべてのキーの名前が含まれる文字列の配列を返します。

_DataWeave 2.3.0 で導入されました。Mule 4.3 以降でサポートされます。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>obj</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価するオブジェクト。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、入力オブジェクト内のキー - 値ペアからのキーを返します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---
{ "namesOf" : namesOf({ "a" : true, "b" : 1}) }
```

#### [](#出力)出力

```JSON
{ "namesOf" : ["a","b"] }
```