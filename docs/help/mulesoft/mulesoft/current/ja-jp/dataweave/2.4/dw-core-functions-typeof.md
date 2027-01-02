---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 75d216dacebb36a7e70185fc9afb4e72cb83d28b28dedc6fdd3789a1206f7f6c
title: typeOf
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-core-functions-typeof.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-core-functions-typeof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1904e0bd3701d4d46cb11526cdfd6bd95a2dd7f44e063c6cb4c0268035f1482e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# typeOf

## [](#typeof1)typeOf<T>(value: T): Type<T>

値の型を返します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>value</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">string (文字列)、object (オブジェクト)、array (配列)、number (数値) などのサポートされている型。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、いくつかの入力値の型を識別します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---
[ typeOf("A b"), typeOf([1,2]), typeOf(34), typeOf(true), typeOf({ a : 5 }) ]
```

#### [](#出力)出力

```JSON
[ "String", "Array", "Number", "Boolean", "Object" ]
```