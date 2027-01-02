---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6ac22f78fb5201891a78b4272389811a44f1c32d4b7824372b3a2795d595d23b
title: typeOf
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-core-functions-typeof.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-core-functions-typeof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 13a6c931ab44528c91a833d2e55e8759f7c09990277b9a03acf8cbcb35a47480
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# typeOf

## [](#typeof1)typeOf(T): Type<T>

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