---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 47c4b3effec87d208e3132e30a4091ed9a921965de01b6ff84d9f3de949a834b
title: typeOf
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-core-functions-typeof.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-core-functions-typeof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f2227985bfdb5b345bec080aa035d9c76520651be60278b85ec3d381e803ee54
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# typeOf

## [](#typeof1)typeOf<T>(value: T): Type<T>

値のプリミティブデータ型 (​`String`​ など) を返します。

値の型は、ランタイム表現から取得され、いずれかの算術型 (Intersection、Union、​`Any`​、または ​`Nothing`​) や型の別名にはなりません。存在する場合、値のメタデータは ​`typeOf`​ の結果に含まれます ( [「metadataOf」](https://docs.mulesoft.com/dataweave/latest/dw-types-functions-metadataof)​を参照)。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>value</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価する入力値。</p></td>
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

### [](#例-2)例

この例は、値の型が宣言時に使用される型に連動していないことを示しています。

#### [](#ソース-2)ソース

```DataWeave
%dw 2.0
output application/json

var x: String | Number = "clearly a string"
var y: "because" = "because"
---
[typeOf(x), typeOf(y)]
```

#### [](#出力-2)出力

```JSON
["String", "String"]
```